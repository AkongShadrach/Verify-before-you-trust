import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { SITE_SEARCH_LEARNING_ITEMS, SITE_SEARCH_STATIC_ITEMS } from "@/lib/site-search-index";
import { LEARNING_MODULES } from "@/lib/learning-curriculum";

type Result = {
  type: string;
  title: string;
  description: string;
  href: string;
  area?: string | null;
  score: number;
};

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60 * 1000;
const requestLog = new Map<string, number[]>();

function normalize(value: unknown) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function scoreText(item: { title: string; description: string; keywords?: string[]; area?: string | null; content?: string | null }, query: string) {
  const q = normalize(query);
  const title = normalize(item.title);
  const description = normalize(item.description);
  const keywords = normalize((item.keywords || []).join(" "));
  const area = normalize(item.area);
  const content = normalize(item.content);
  let score = 0;
  if (title === q) score += 1200;
  if (title.startsWith(q)) score += 650;
  if (title.includes(q)) score += 400;
  if (keywords === q) score += 350;
  if (keywords.includes(q)) score += 240;
  if (area === q) score += 220;
  if (area.includes(q)) score += 160;
  if (description.includes(q)) score += 110;
  if (content.includes(q)) score += 45;
  for (const token of q.split(/[^a-z0-9]+/).filter(Boolean)) {
    if (token.length < 2) continue;
    if (title.includes(token)) score += 90;
    else if (keywords.includes(token)) score += 55;
    else if (description.includes(token)) score += 25;
    else if (content.includes(token)) score += 8;
  }
  return score;
}

function clientKey(request: Request) {
  return request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown-client";
}

function limited(key: string) {
  const now = Date.now();
  const recent = (requestLog.get(key) || []).filter((time) => time > now - RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestLog.set(key, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(key, recent);
  return false;
}

export async function GET(request: Request) {
  if (limited(clientKey(request))) return NextResponse.json({ results: [], error: "Too many search requests. Please wait a moment." }, { status: 429, headers: { "Retry-After": "60" } });

  const query = new URL(request.url).searchParams.get("q")?.trim() || "";
  if (query.length < 2) return NextResponse.json({ results: [] });
  if (query.length > 100) return NextResponse.json({ results: [], error: "Search query is too long." }, { status: 400 });

  const moduleItems = LEARNING_MODULES.map((module) => ({ type: "Learning" as const, title: module.title, description: module.description, keywords: [module.area, module.path, module.knowledgeSlug || "", module.verifyFocus || "", ...(module.verifyMethods || [])], href: `/learn/${module.slug}`, area: module.area }));
  const staticItems = [...SITE_SEARCH_STATIC_ITEMS, ...SITE_SEARCH_LEARNING_ITEMS, ...moduleItems];
  const results: Result[] = staticItems.map((item) => ({
    ...item,
    score: scoreText(item, query),
  })).filter((item) => item.score > 0);

  if (supabase) {
    const pattern = `%${query}%`;
    const [knowledgeTitle, knowledgeCategory, knowledgeContent, scenarioTitle, scenarioCategory, scenarioText, scenarioObjective] = await Promise.all([
      supabase.from("knowledge_articles").select("slug,title,category,content,locale").eq("published", true).ilike("title", pattern).limit(40),
      supabase.from("knowledge_articles").select("slug,title,category,content,locale").eq("published", true).ilike("category", pattern).limit(40),
      supabase.from("knowledge_articles").select("slug,title,category,content,locale").eq("published", true).ilike("content", pattern).limit(40),
      supabase.from("simulation_scenarios").select("slug,title,category,scenario_text,learning_objective,warning_signs,security_area_id").eq("active", true).ilike("title", pattern).limit(40),
      supabase.from("simulation_scenarios").select("slug,title,category,scenario_text,learning_objective,warning_signs,security_area_id").eq("active", true).ilike("category", pattern).limit(40),
      supabase.from("simulation_scenarios").select("slug,title,category,scenario_text,learning_objective,warning_signs,security_area_id").eq("active", true).ilike("scenario_text", pattern).limit(40),
      supabase.from("simulation_scenarios").select("slug,title,category,scenario_text,learning_objective,warning_signs,security_area_id").eq("active", true).ilike("learning_objective", pattern).limit(40),
    ]);

    const knowledgeMap = new Map<string, NonNullable<typeof knowledgeTitle.data>[number]>();
    for (const source of [knowledgeTitle, knowledgeCategory, knowledgeContent]) {
      for (const article of source.data || []) {
        knowledgeMap.set(article.slug, article);
      }
    }
    for (const article of knowledgeMap.values()) {
      results.push({
        type: "Knowledge",
        title: article.title,
        description: String(article.content || "").replace(/\s+/g, " ").slice(0, 260),
        href: `/knowledge/${article.slug}`,
        area: article.category,
        score: scoreText({
          title: article.title,
          description: article.content || "",
          area: article.category,
          content: article.content,
        }, query) + 80,
      });
    }

    const scenarioMap = new Map<string, NonNullable<typeof scenarioTitle.data>[number]>();
    for (const source of [scenarioTitle, scenarioCategory, scenarioText, scenarioObjective]) {
      for (const scenario of source.data || []) {
        scenarioMap.set(scenario.slug, scenario);
      }
    }
    for (const scenario of scenarioMap.values()) {
      results.push({
        type: "Practice",
        title: scenario.title,
        description: scenario.learning_objective || String(scenario.scenario_text || "").replace(/\s+/g, " ").slice(0, 220),
        href: `/simulations?scenarios=${encodeURIComponent(scenario.slug)}`,
        area: scenario.category,
        score: scoreText({
          title: scenario.title,
          description: scenario.learning_objective || "",
          area: scenario.category,
          content: `${scenario.scenario_text || ""} ${(scenario.warning_signs || []).join(" ")}`,
        }, query) + 35,
      });
    }
  }
  const deduped = new Map<string, Result>();
  for (const result of results) {
    const key = result.href;
    const previous = deduped.get(key);
    if (!previous || result.score > previous.score) deduped.set(key, result);
  }

  return NextResponse.json({
    results: Array.from(deduped.values()).sort((a, b) => b.score - a.score).slice(0, 24).map(({ score, ...result }) => result),
  });
}
