import type { RiskFactor, Agent } from '../data/types'

// ---------------------------------------------------------------------------
// Transparent AI-agent risk scoring.
//
//   Risk Score =
//       Behavior Drift
//     + Permission Violation
//     + Sensitive Data Access
//     + Tool Misuse
//     + Excessive Activity
//     + Prompt Injection Indicator
//     + Repeated Failure Indicator
//
// Each factor contributes bounded points; the total is normalized to 0-100.
// ---------------------------------------------------------------------------

export const RISK_BANDS = [
  { min: 0, max: 29, label: 'Normal', status: 'normal' as const },
  { min: 30, max: 59, label: 'Warning', status: 'warning' as const },
  { min: 60, max: 79, label: 'High', status: 'high' as const },
  { min: 80, max: 100, label: 'Critical', status: 'critical' as const },
]

export function bandFor(score: number) {
  return RISK_BANDS.find((b) => score >= b.min && score <= b.max) ?? RISK_BANDS[0]
}

/** Sum bounded factor points and clamp to 0-100. */
export function computeRisk(factors: RiskFactor[]): number {
  const total = factors.reduce((s, f) => s + Math.min(f.points, f.max), 0)
  return Math.max(0, Math.min(100, Math.round(total)))
}

export function riskMax(factors: RiskFactor[]): number {
  return factors.reduce((s, f) => s + f.max, 0)
}

/** Explain the score as an ordered contribution breakdown for the UI. */
export function riskBreakdown(agent: Agent): { factor: RiskFactor; pct: number }[] {
  const total = agent.riskFactors.reduce((s, f) => s + Math.min(f.points, f.max), 0) || 1
  return [...agent.riskFactors]
    .sort((a, b) => b.points - a.points)
    .map((factor) => ({ factor, pct: Math.round((Math.min(factor.points, factor.max) / total) * 100) }))
}
