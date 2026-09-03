import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

type Article = {
  slug: string;
  title: string;
  category: string | null;
  content: string | null;
  locale: string | null;
  created_at?: string;
};

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60 * 1000;
const requestLog = new Map<string, number[]>();

function normalize(value: string | null | undefined) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function scoreArticle(article: Article, query: string) {
  const q = normalize(query);
  const title = normalize(article.title);
  const category = normalize(article.category);
  const content = normalize(article.content);

  let score = 0;

  if (title === q) score += 1000;
  if (title.startsWith(q)) score += 500;
  if (title.includes(q)) score += 300;
  if (category === q) score += 250;
  if (category.includes(q)) score += 150;
  if (content.includes(q)) score += 50;

  if (q.length >= 3 && content) {
    const occurrences = content.split(q).length - 1;
    score += Math.min(occurrences * 5, 50);
  }

  return score;
}

function getClientKey(request: Request) {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown-client"
  );
}

function isRateLimited(clientKey: string) {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (requestLog.get(clientKey) || []).filter((time) => time > windowStart);

  if (recent.length >= RATE_LIMIT) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);
  return false;
}

export async function GET(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { results: [], error: "Too many search requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  if (query.length > 100) {
    return NextResponse.json({ results: [], error: "Search query is too long." }, { status: 400 });
  }

  if (!supabase) {
    return NextResponse.json(
      { results: [], error: "Search service unavailable." },
      { status: 503 }
    );
  }

  const pattern = `%${query}%`;

  // Keep user input in a typed ilike parameter rather than interpolating it
  // into PostgREST's .or() filter expression. This avoids treating filter
  // grammar characters supplied by a caller as query syntax.
  const [titleResult, categoryResult, contentResult] = await Promise.all([
    supabase
      .from("knowledge_articles")
      .select("slug,title,category,content,locale,created_at")
      .eq("published", true)
      .ilike("title", pattern)
      .limit(50),
    supabase
      .from("knowledge_articles")
      .select("slug,title,category,content,locale,created_at")
      .eq("published", true)
      .ilike("category", pattern)
      .limit(50),
    supabase
      .from("knowledge_articles")
      .select("slug,title,category,content,locale,created_at")
      .eq("published", true)
      .ilike("content", pattern)
      .limit(50),
  ]);

  const firstError = titleResult.error || categoryResult.error || contentResult.error;
  if (firstError) {
    console.error("Site search error:", firstError);
    return NextResponse.json(
      { results: [], error: "Unable to complete search." },
      { status: 500 }
    );
  }

  const bySlug = new Map<string, Article>();
  for (const article of [
    ...(titleResult.data || []),
    ...(categoryResult.data || []),
    ...(contentResult.data || []),
  ] as Article[]) {
    bySlug.set(article.slug, article);
  }

  const rankedResults = Array.from(bySlug.values())
    .map((article) => ({ article, score: scoreArticle(article, query) }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return String(b.article.created_at || "").localeCompare(String(a.article.created_at || ""));
    })
    .slice(0, 20)
    .map(({ article }) => ({
      slug: article.slug,
      title: article.title,
      category: article.category,
      locale: article.locale,
      excerpt: String(article.content || "").replace(/\s+/g, " ").slice(0, 220),
    }));

  return NextResponse.json({ results: rankedResults });
}
