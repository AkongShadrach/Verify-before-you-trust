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
