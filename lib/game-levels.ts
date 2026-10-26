export const GAME_LEVEL_THRESHOLDS = [0, 500, 1200, 2000, 3000, 4500, 6500, 10000, 14000, 19000, 25000, 32000, 40000, 50000, 62000, 76000, 92000, 110000, 132000, 160000] as const;

export const GAME_LEVEL_NAMES: Record<number, string> = {
  1: "Security Beginner",
  2: "Security Learner",
  3: "Security Defender",
  4: "Security Protector",
  5: "Security Guardian",
  6: "Security Champion",
  7: "Trust Guardian",
  8: "Cyber Sentinel",
  9: "Threat Analyst",
  10: "Security Specialist",
  11: "Digital Shield",
  12: "Cyber Strategist",
  13: "Threat Hunter",
  14: "Cyber Vanguard",
  15: "Security Expert",
  16: "Cyber Guardian Elite",
  17: "Digital Security Master",
  18: "Cybersecurity Commander",
  19: "Trust Architect",
  20: "Cybersecurity Legend",
};

export function getGameLevel(totalXp: number): number {
  const xp = Math.max(0, Number.isFinite(totalXp) ? totalXp : 0);
  for (let index = GAME_LEVEL_THRESHOLDS.length - 1; index >= 0; index -= 1) {
    if (xp >= GAME_LEVEL_THRESHOLDS[index]) return index + 1;
  }
  return 1;
}

export function getGameLevelProgress(totalXp: number) {
  const xp = Math.max(0, Number.isFinite(totalXp) ? totalXp : 0);
  const level = getGameLevel(xp);
  const currentThreshold = GAME_LEVEL_THRESHOLDS[level - 1];
  const nextThreshold = GAME_LEVEL_THRESHOLDS[level] ?? null;
  const progress = nextThreshold === null
    ? 100
    : Math.max(0, Math.min(100, Math.round(((xp - currentThreshold) / (nextThreshold - currentThreshold)) * 100)));
  return { level, currentThreshold, nextThreshold, progress };
}
