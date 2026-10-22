import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

const evaluatorPromise = read('../../supabase/migrations/20261017090000_add_sequence_based_achievement_requirements.sql');
const awardPromise = read('../../supabase/migrations/20261015220000_award_challenge_badge_once.sql');
const sequenceConfigPromise = read('../../supabase/migrations/20261017093000_configure_advanced_achievement_sequences.sql');
const cataloguePromise = read('../../supabase/migrations/20261016120000_canonicalize_30_achievement_catalogue.sql');
const levelsPromise = read('../../lib/game-levels.ts');
const preflightPromise = read('../../docs/achievements/achievement-reconciliation-preflight.sql');

test('evaluator explicitly supports required completed challenge sequences', async () => {
  const sql = await evaluatorPromise;
  assert.match(sql, /v_type\s*=\s*'challenge_slugs_completed_all'/);
  assert.match(sql, /a\.status\s*=\s*'completed'/);
  assert.match(sql, /count\(distinct slug\)::integer/);
  assert.match(sql, /v_awarded\s*:=\s*public\.award_challenge_badge_once/);
});

test('evaluator requires all listed active missions for mission sequences', async () => {
  const sql = await evaluatorPromise;
  assert.match(sql, /v_type\s*=\s*'mission_slugs_all'/);
  assert.match(sql, /m\.active\s*=\s*true/);
  assert.match(sql, /mp\.status\s*=\s*'completed'/);
  assert.match(sql, /count\(distinct slug\)::integer/);
});

test('campaign lookup resets its ID before resolving each campaign slug', async () => {
  const sql = await evaluatorPromise;
  assert.match(sql, /v_campaign_id\s*:=\s*null;\s*select c\.id into v_campaign_id/s);
});

test('badge awards are idempotent and XP is only applied after a new badge insert', async () => {
  const sql = await awardPromise;
  assert.match(sql, /on conflict \(user_id, badge_id\) do nothing/i);
  assert.match(sql, /if v_inserted_badge_id is null then\s*return false;/i);
  assert.match(sql, /if v_inserted_badge_id is null then[\s\S]*?return false;[\s\S]*?insert into public\.challenge_user_stats/i);
  assert.match(sql, /grant execute on function public\.award_challenge_badge_once\(uuid, uuid, timestamptz\) to service_role/i);
});

test('advanced achievement configuration validates all three target rows and every update', async () => {
  const sql = await sequenceConfigPromise;
  assert.match(sql, /if v_count <> 3 then/i);
  for (const slug of ['master-of-deception', 'scam-survivor', 'deception-destroyer']) {
    assert.ok(sql.includes(slug), `missing expected achievement slug: ${slug}`);
  }
  assert.equal((sql.match(/get diagnostics v_count = row_count;/gi) || []).length, 3);
  assert.equal((sql.match(/if v_count <> 1 then/gi) || []).length, 3);
});

test('database XP level thresholds match the shared game-level thresholds', async () => {
  const awardSql = await awardPromise;
  const levels = await levelsPromise;
  const sqlThresholds = [...awardSql.matchAll(/>=\s*(\d+)\s+then\s+\d+/g)].map((m) => Number(m[1]));
  const tsThresholds = [...levels.matchAll(/\b(\d{1,6})\b/g)].map((m) => Number(m[1]));
  const expected = [160000, 132000, 110000, 92000, 76000, 62000, 50000, 40000, 32000, 25000, 19000, 14000, 10000, 6500, 4500, 3000, 2000, 1200, 500];
  assert.ok(expected.every((threshold) => sqlThresholds.includes(threshold)), 'SQL is missing one or more level thresholds');
  assert.ok(expected.every((threshold) => tsThresholds.includes(threshold)), 'TypeScript is missing one or more shared level thresholds');
});

test('canonical catalogue defines the agreed 30 achievements', async () => {
  const sql = await cataloguePromise;
  const expectedSlugs = [
    'scam-slayer-detection', 'phish-finder', 'impersonator-exposed', 'bait-breaker',
    'link-detective', 'spoof-spotter', 'red-flag-hunter', 'fraud-fighter',
    'payment-protector', 'money-shield', 'wallet-watcher', 'impersonation-exposer',
    'scam-interceptor', 'otp-guardian', 'account-fortress', 'password-pro', 'mfa-master',
    'transaction-tracker', 'session-sentinel', 'privacy-protector', 'access-defender',
    'credential-guardian', 'challenge-regular', 'steady-learner', 'three-day-defender',
    'seven-day-defender', 'season-conqueror', 'master-of-deception', 'scam-survivor',
    'deception-destroyer'
  ];
  for (const slug of expectedSlugs) {
    assert.ok(sql.includes(`'${slug}'`), `catalogue migration is missing slug: ${slug}`);
  }
});


test('read-only reconciliation preflight recognizes sequence-based achievement types', async () => {
  const sql = await preflightPromise;
  assert.match(sql, /'challenge_slugs_completed_all'/);
  assert.match(sql, /'mission_slugs_all'/);
});


test('read-only reconciliation preflight validates mission mappings and malformed sequences', async () => {
  const sql = await preflightPromise;
  assert.match(sql, /left join public\.challenge_missions m on m\.slug = mapped\.mission_slug/i);
  assert.match(sql, /has_active_mission/i);
  assert.match(sql, /Flag empty or malformed explicit sequence requirements/i);
  assert.match(sql, /jsonb_array_length/i);
});


test('read-only reconciliation preflight flags invalid XP and unreachable canonical requirements', async () => {
  const sql = await preflightPromise;
  assert.match(sql, /Flag invalid XP rewards on active badges/i);
  assert.match(sql, /b\.xp_reward is null or b\.xp_reward < 0/i);
  assert.match(sql, /Flag active canonical badges with missing or unsupported requirement types/i);
  assert.match(sql, /'challenge_slugs_completed_all'/);
  assert.match(sql, /'mission_slugs_all'/);
});


test('Transaction Tracker evaluates transaction verification rather than recovery challenges', async () => {
  const sql = await cataloguePromise;
  const line = sql.split('\\n').find((entry) => entry.includes("('transaction-tracker',"));
  assert.ok(line, 'Transaction Tracker must be defined');
  for (const slug of ['m07-address-check', 'm07-explorer', 'm07-network-mismatch', 'm03-payment-wrong-recipient', 'm03-payment-fake-alert', 'm03-payment-screenshot']) {
    assert.ok(line.includes(slug), `Transaction Tracker missing verification challenge: ${slug}`);
  }
  for (const obsolete of ['m02-04-recovery-email', 'm04-verification-recovery-alert', 'm05-lock-backup', 'm08-recovery-channel']) {
    assert.ok(!line.includes(obsolete), `Transaction Tracker still contains recovery challenge: ${obsolete}`);
  }
});


test('canonical challenge-count achievements use non-empty, unique challenge mappings with reachable thresholds', async () => {
  const sql = await cataloguePromise;
  const rows = sql.split('\\n').filter((line) => line.trim().startsWith("('") && line.includes('"type":"challenge_slugs_correct_count"'));
  assert.ok(rows.length >= 15, 'expected the mapped challenge-count achievement rows');
  for (const row of rows) {
    const slug = row.match(/^\\s*\\('([^']+)'/)?.[1];
    const requirementText = row.match(/'(\\{[^']*"type":"challenge_slugs_correct_count"[^']*\\})'\\s*,\\s*(\\d+)\\s*,\\s*(?:true|false)/)?.[1];
    const thresholdText = row.match(/"(?:value)":(\\d+)\\}.*?,\\s*(\\d+)\\s*,\\s*(?:true|false)/);
    assert.ok(slug, 'each mapped achievement row needs a slug');
    assert.ok(requirementText, `${slug}: requirement JSON should be readable`);
    const requirement = JSON.parse(requirementText.replaceAll("''", "'"));
    assert.ok(Array.isArray(requirement.challenge_slugs), `${slug}: challenge_slugs must be an array`);
    assert.ok(requirement.challenge_slugs.length > 0, `${slug}: challenge mapping must not be empty`);
    assert.equal(new Set(requirement.challenge_slugs).size, requirement.challenge_slugs.length, `${slug}: challenge mapping contains duplicates`);
    assert.ok(Number.isInteger(requirement.value) && requirement.value > 0, `${slug}: threshold must be a positive integer`);
    assert.ok(requirement.value <= requirement.challenge_slugs.length, `${slug}: threshold cannot exceed mapped challenge count`);
  }
});
