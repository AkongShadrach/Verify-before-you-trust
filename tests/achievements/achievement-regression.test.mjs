import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const readMigration = (name) =>
  readFileSync(new URL(`../../supabase/migrations/${name}`, import.meta.url), "utf8");

const awardSql = readMigration("20261015220000_award_challenge_badge_once.sql");
const evaluatorSql = readMigration("20261017090000_add_sequence_based_achievement_requirements.sql");
const sequenceConfigSql = readMigration("20261017093000_configure_advanced_achievement_sequences.sql");

test("badge award is idempotent and XP is only granted after a new earned row", () => {
  assert.match(awardSql, /on conflict \(user_id, badge_id\) do nothing\s+returning badge_id into v_inserted_badge_id/i);
  assert.match(awardSql, /if v_inserted_badge_id is null then\s+return false;/i);
  assert.match(awardSql, /if not found then\s+return false;/i);
  assert.match(awardSql, /on conflict \(user_id\) do update/i);
});

test("advanced sequence requirements require all distinct configured slugs", () => {
  assert.match(evaluatorSql, /v_type='challenge_slugs_completed_all'/);
  assert.match(evaluatorSql, /v_type='mission_slugs_all'/);
  assert.match(evaluatorSql, /count\(distinct slug\)::integer/i);
  assert.match(evaluatorSql, /if coalesce\(v_complete,false\) then\s+v_awarded := public\.award_challenge_badge_once/i);
});

test("campaign lookup resets state before each badge lookup", () => {
  assert.match(evaluatorSql, /v_campaign_id := null;\s+select c\.id into v_campaign_id/i);
});

test("advanced achievement configuration is guarded and updates each target exactly once", () => {
  assert.match(sequenceConfigSql, /if v_count <> 3 then\s+raise exception/i);
  for (const slug of ["master-of-deception", "scam-survivor", "deception-destroyer"]) {
    assert.match(sequenceConfigSql, new RegExp(`where slug = '${slug}'`));
    assert.match(sequenceConfigSql, /get diagnostics v_count = row_count;\s+if v_count <> 1 then\s+raise exception/i);
  }
});

test("sequence awards use the current user's completed records only", () => {
  assert.match(evaluatorSql, /where a\.user_id=p_user_id and a\.status='completed'\s+and d\.slug in \(select jsonb_array_elements_text\(v_badge\.requirement->'challenge_slugs'\)\)/i);
  assert.match(evaluatorSql, /where m\.active=true\s+and m\.slug in \(select jsonb_array_elements_text\(v_badge\.requirement->'mission_slugs'\)\)/i);
  assert.match(evaluatorSql, /mp\.user_id=p_user_id and mp\.status='completed'/i);
});

test("sequence awards require every unique configured slug and reject empty lists", () => {
  assert.match(evaluatorSql, /jsonb_array_length\(v_badge\.requirement->'challenge_slugs'\) > 0/i);
  assert.match(evaluatorSql, /jsonb_array_length\(v_badge\.requirement->'mission_slugs'\) > 0/i);
  assert.match(evaluatorSql, /count\(distinct d\.slug\)::integer/i);
  assert.match(evaluatorSql, /count\(distinct m\.slug\)::integer/i);
});

test("already-earned badges are skipped before evaluating requirements", () => {
  assert.match(evaluatorSql, /not exists \(select 1 from public\.challenge_user_badges ub\s+where ub\.user_id=p_user_id and ub\.badge_id=b\.id\)/i);
});

test("advanced sequence migration maps only the three approved achievement slugs", () => {
  const expected = ["master-of-deception", "scam-survivor", "deception-destroyer"];
  for (const slug of expected) {
    assert.match(sequenceConfigSql, new RegExp("where slug = '" + slug + "'"));
  }
  assert.equal((sequenceConfigSql.match(/set requirement = jsonb_build_object\(/g) || []).length, 3);
});


test("advanced achievement sequence migration fails closed for missing or inactive content", () => {
  assert.match(sequenceConfigSql, /left join public\\.challenge_missions m on m\\.slug = required\\.slug and m\\.active = true/i);
  assert.match(sequenceConfigSql, /left join public\\.challenge_definitions d on d\\.slug = required\\.slug and d\\.active = true/i);
  assert.match(sequenceConfigSql, /Advanced achievement sequence references a missing or inactive mission/i);
  assert.match(sequenceConfigSql, /Scam Survivor sequence references a missing or inactive challenge/i);
});
