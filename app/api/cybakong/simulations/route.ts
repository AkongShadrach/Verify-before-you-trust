import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";
const ATTEMPTS = "cybakong_public_simulation_attempts";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
function admin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Public Simulation Lab storage is not configured.");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
}
async function currentUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  return error || !data.user ? null : data.user;
}

export async function GET() {
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to use the Simulation Lab." }, 401);
  try {
    const client = admin();
    const [{ data: scenarios, error: scenarioError }, { data: areas }, { data: attempts, error: attemptError }] = await Promise.all([
      client.from("simulation_scenarios")
        .select("id,slug,title,category,practical_category,skills,security_area_id,region,difficulty,scenario_text,choices,best_choice_index,explanation,learning_objective,warning_signs,sort_order")
        .eq("active", true).order("sort_order", { ascending: true }),
      client.from("security_areas").select("id,name").eq("active", true),
      client.from(ATTEMPTS).select("id,scenario_id,scenario_category,status,score,xp_awarded,started_at,completed_at")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(100),
    ]);
    if (scenarioError) throw scenarioError;
    if (attemptError) throw attemptError;
    const isPremium = await hasPublicCybaKongPremium(client, user.id);
    const usedScenarios = new Set((attempts ?? []).map((attempt) => attempt.scenario_id)).size;
    const areaNames = new Map((areas ?? []).map((area) => [area.id, area.name]));
    const safeScenarios = (scenarios ?? []).filter((scenario) =>
      Array.isArray(scenario.choices) && scenario.choices.length > 1 &&
      Number.isInteger(scenario.best_choice_index) &&
      scenario.best_choice_index >= 0 && scenario.best_choice_index < scenario.choices.length
    ).map((scenario) => ({
      id: scenario.id, slug: scenario.slug, title: scenario.title,
      category: scenario.practical_category || scenario.category || "General security",
      securityArea: scenario.security_area_id ? areaNames.get(scenario.security_area_id) ?? "General security" : "General security",
      region: scenario.region, difficulty: scenario.difficulty,
      scenarioText: scenario.scenario_text,
      choices: scenario.choices.map((choice: unknown) =>
        typeof choice === "string" ? choice :
        typeof choice === "object" && choice !== null && "text" in choice ? String((choice as {text: unknown}).text) : ""
      ).filter(Boolean),
      explanation: scenario.explanation,
      learningObjective: scenario.learning_objective,
      warningSigns: Array.isArray(scenario.warning_signs) ? scenario.warning_signs : [],
      skills: Array.isArray(scenario.skills) ? scenario.skills : [],
    }));
    return json({ scenarios: safeScenarios, attempts: attempts ?? [], entitlement: { isPremium }, usage: { scenariosUsed: usedScenarios, freeScenarioLimit: 2 } });
  } catch (cause) {
    console.error("[CybaKong public Simulation Lab] Read failed:", cause);
    return json({ error: "We could not load simulations right now." }, 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);
  const user = await currentUser();
  if (!user) return json({ error: "Sign in to use the Simulation Lab." }, 401);

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Provide a valid simulation action." }, 400);
  const input = body as Record<string, unknown>;
  const action = input.action;
  const client = admin();

  try {
    if (action === "start") {
      if (typeof input.scenarioId !== "string" || input.scenarioId.length > 180) return json({ error: "Choose a valid scenario." }, 400);
      const { data: scenario, error: scenarioError } = await client.from("simulation_scenarios")
        .select("id,category,practical_category,active").eq("id", input.scenarioId).eq("active", true).maybeSingle();
      if (scenarioError) throw scenarioError;
      if (!scenario) return json({ error: "This scenario is not available." }, 404);
      const { data, error } = await client.rpc("start_cybakong_public_simulation", {
        p_user_id: user.id,
        p_scenario_id: scenario.id,
        p_scenario_category: scenario.practical_category || scenario.category || "General security",
      });
      if (error) throw error;
      const result = (data ?? {}) as Record<string, unknown>;
      if (result.allowed === false) return json({
        error: "You have used your two free Simulation Lab scenarios. Your saved attempts remain available; additional scenarios will require CybaKong Premium.",
        code: "PREMIUM_REQUIRED", used: result.used, limit: result.limit,
      }, 402);
      return json({ attemptId: result.attemptId, resumed: Boolean(result.resumed) });
    }

    if (action === "answer") {
      if (typeof input.attemptId !== "string" || !Number.isInteger(input.choiceIndex) || (input.choiceIndex as number) < 0) {
        return json({ error: "Provide a valid attempt and answer." }, 400);
      }
      const { data: attempt, error: attemptError } = await client.from(ATTEMPTS)
        .select("id,scenario_id,status,metadata").eq("id", input.attemptId).eq("user_id", user.id).maybeSingle();
      if (attemptError) throw attemptError;
      if (!attempt || attempt.status !== "in_progress") return json({ error: "This simulation attempt is not active." }, 404);
      const { data: scenario, error: scenarioError } = await client.from("simulation_scenarios")
        .select("id,choices,best_choice_index,explanation,learning_objective,warning_signs")
        .eq("id", attempt.scenario_id).eq("active", true).maybeSingle();
      if (scenarioError) throw scenarioError;
      if (!scenario || !Array.isArray(scenario.choices) || (input.choiceIndex as number) >= scenario.choices.length) {
        return json({ error: "That answer is not part of this scenario." }, 400);
      }
      const { data: answerData, error: saveError } = await client.rpc("record_cybakong_public_simulation_answer", {
        p_user_id: user.id, p_attempt_id: attempt.id, p_choice_index: input.choiceIndex as number,
      });
      if (saveError) throw saveError;
      const savedAnswer = (answerData ?? {}) as Record<string, unknown>;
      const correct = savedAnswer.selectedChoiceIndex === scenario.best_choice_index;
      return json({
        correct,
        alreadyAnswered: Boolean(savedAnswer.alreadyAnswered),
        selectedChoiceIndex: savedAnswer.selectedChoiceIndex,
        explanation: scenario.explanation,
        learningObjective: scenario.learning_objective,
        warningSigns: Array.isArray(scenario.warning_signs) ? scenario.warning_signs : [],
      });
    }

    if (action === "complete") {
      if (typeof input.attemptId !== "string") return json({ error: "A valid attempt is required." }, 400);
      const { data: attempt, error: attemptError } = await client.from(ATTEMPTS)
        .select("id,scenario_id,status,metadata").eq("id", input.attemptId).eq("user_id", user.id).maybeSingle();
      if (attemptError) throw attemptError;
      if (!attempt) return json({ error: "Simulation attempt was not found." }, 404);
      const metadata = attempt.metadata && typeof attempt.metadata === "object" ? attempt.metadata as Record<string, unknown> : {};
      if (!Number.isInteger(metadata.selectedChoiceIndex)) return json({ error: "Answer the scenario before completing it." }, 409);
      const { data: scenario, error: scenarioError } = await client.from("simulation_scenarios")
        .select("id,best_choice_index,active").eq("id", attempt.scenario_id).maybeSingle();
      if (scenarioError) throw scenarioError;
      if (!scenario || !scenario.active) return json({ error: "This scenario is no longer available." }, 409);
      const score = metadata.selectedChoiceIndex === scenario.best_choice_index ? 100 : 0;
      const { data, error } = await client.rpc("complete_cybakong_public_simulation", {
        p_user_id: user.id, p_attempt_id: attempt.id, p_score: score, p_xp_reward: 50,
      });
      if (error) throw error;
      return json(data);
    }

    return json({ error: "Unsupported simulation action." }, 400);
  } catch (cause) {
    console.error("[CybaKong public Simulation Lab] Action failed:", cause);
    return json({ error: "We could not save this simulation action. Please try again." }, 503);
  }
}
