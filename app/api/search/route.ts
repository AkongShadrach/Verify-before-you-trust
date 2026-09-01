import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

type Article = {
  slug: string;
  title: string;
  category: string | null;
  content: string | null;
  locale: string | null;
};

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

  /*
   * TITLE MATCHES
   * These receive the strongest weighting because
   * the article is specifically about the searched topic.
   */

  if (title === q) {
    score += 1000;
  }

  if (title.startsWith(q)) {
    score += 500;
  }

  if (title.includes(q)) {
    score += 300;
  }

  /*
   * CATEGORY MATCH
   */

  if (category === q) {
    score += 250;
  }

  if (category.includes(q)) {
    score += 150;
  }

  /*
   * EXACT PHRASE IN CONTENT
   */

  if (content.includes(q)) {
    score += 50;
  }

  /*
   * Count repeated mentions in the content.
   * This helps distinguish articles that genuinely
   * discuss the topic from articles that mention it once.
   */

  if (q.length >= 3 && content) {
    const occurrences = content.split(q).length - 1;

    score += Math.min(occurrences * 5, 50);
  }

  return score;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("q")?.trim() || "";

  if (!query) {
    return NextResponse.json({
      results: [],
    });
  }

  if (query.length < 2) {
    return NextResponse.json({
      results: [],
    });
  }

  if (!supabase) {
    return NextResponse.json(
      {
        results: [],
        error: "Search service unavailable.",
      },
      { status: 503 }
    );
  }

  const pattern = `%${query}%`;

  const { data, error } = await supabase
    .from("knowledge_articles")
    .select("slug,title,category,content,locale,created_at")
    .eq("published", true)
    .or(
      `title.ilike.${pattern},category.ilike.${pattern},content.ilike.${pattern}`
    )
    .limit(50);

  if (error) {
    console.error("Site search error:", error);

    return NextResponse.json(
      {
        results: [],
        error: "Unable to complete search.",
      },
      { status: 500 }
    );
  }

  const articles = (data ?? []) as Article[];

  /*
   * Rank the results before sending them to the browser.
   */

  const rankedResults = articles
    .map((article) => ({
      article,
      score: scoreArticle(article, query),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      /*
       * If two articles have the same relevance,
       * keep newer content first where possible.
       */
      return 0;
    })
    .slice(0, 20)
    .map(({ article }) => ({
      slug: article.slug,
      title: article.title,
      category: article.category,
      locale: article.locale,
      excerpt: String(article.content || "")
        .replace(/\s+/g, " ")
        .slice(0, 220),
    }));

  return NextResponse.json({
    results: rankedResults,
  });
}