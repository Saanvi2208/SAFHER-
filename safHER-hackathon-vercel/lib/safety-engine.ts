export interface SafetyInputs {
  lighting: number;
  footTraffic: number;
  recentSignals: number;
  openBusinesses: number;
  securityPresence: number;
  infrastructure: number;
  timeFactor: number;
}

export function calculateSafetyScore(input: SafetyInputs): number {
  const score =
    input.lighting * 0.22 +
    input.footTraffic * 0.18 +
    input.recentSignals * 0.18 +
    input.openBusinesses * 0.12 +
    input.securityPresence * 0.10 +
    input.infrastructure * 0.08 +
    input.timeFactor * 0.12;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function calculateTimeAdjustedScore(baseScore: number, hour: number): number {
  let modifier = 0;
  if (hour >= 6 && hour < 18) modifier = 5;
  else if (hour >= 18 && hour < 21) modifier = 1;
  else if (hour >= 21 && hour < 23) modifier = -6;
  else modifier = -12;
  return Math.max(0, Math.min(100, baseScore + modifier));
}

export function generateRouteExplanation(score: number): string {
  return `This route currently has ${score}/100 safety confidence based on available community and environmental signals.`;
}
