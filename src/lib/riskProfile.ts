import type { Agent, Status } from '../data/types'

// ---------------------------------------------------------------------------
// AI System Risk Profile
//
// Sentinel AI aligns with established AI system risk-scoring practices by
// evaluating inherent system risk, observed runtime behavior, likelihood,
// business impact, control effectiveness, and residual risk — then extends
// them into continuous runtime security.
//
// NOTE: no certification, regulatory approval, industry-standard status, or
// implementation of any third-party proprietary methodology is claimed.
// Thresholds and weightings are illustrative (see RISK_PROFILE_TOOLTIP).
// ---------------------------------------------------------------------------

export const RISK_ALIGNMENT_STATEMENT =
  'Sentinel AI aligns with established AI system risk-scoring practices by evaluating inherent system risk, observed runtime behavior, likelihood, business impact, control effectiveness, and residual risk.'

export const RISK_EXTENSION_STATEMENT =
  'Traditional assessments establish the risk profile of an AI system. Sentinel AI continuously recalculates that risk as the system or AI agent interacts with data, tools, APIs, users, and business services.'

export const RISK_PROFILE_TOOLTIP =
  'Aligned with AI system risk-scoring principles. Prototype thresholds and weightings are illustrative and require calibration to enterprise risk appetite and governance standards before production use.'

export interface RiskDimension {
  key: string
  label: string
  value: number // 0-100
  status: Status
  higherIsBetter: boolean
  note: string
}

export interface RiskProfile {
  inherent: number
  runtimeThreat: number
  likelihood: number
  businessImpact: number
  controlEffectiveness: number
  residual: number
  trend: number // positive = rising risk
  trendLabel: string
  response: string
  dimensions: RiskDimension[]
}

// Higher value = worse (risk-style bands, consistent with lib/risk.ts).
function riskStatus(v: number): Status {
  if (v >= 80) return 'critical'
  if (v >= 60) return 'high'
  if (v >= 30) return 'warning'
  return 'normal'
}

// Higher value = better (e.g. control effectiveness).
function inverseStatus(v: number): Status {
  if (v >= 80) return 'normal'
  if (v >= 60) return 'warning'
  if (v >= 40) return 'high'
  return 'critical'
}

function responseFor(residual: number, agent: Agent): string {
  if (agent.policyStatus === 'violation' || residual >= 80)
    return 'Pause agent, restrict to approved scope, and escalate to AI Governance.'
  if (residual >= 60) return 'Restrict permissions; require human approval for sensitive actions.'
  if (residual >= 30) return 'Increase monitoring and notify the application owner.'
  return 'Continue standard monitoring; no intervention required.'
}

/**
 * Compute the AI System Risk Profile for an agent. Uses explicit per-agent
 * inputs where provided, deriving sensible defaults from observed signals
 * otherwise. Residual risk is a transparent, weighted blend reduced by
 * control effectiveness.
 */
export function computeRiskProfile(agent: Agent): RiskProfile {
  const runtimeThreat = agent.riskScore
  const inherent = agent.riskInputs?.inherent ?? Math.min(90, 44 + Math.round(agent.riskScore * 0.12))
  const likelihood = agent.riskInputs?.likelihood ?? agent.driftScore
  const businessImpact = agent.riskInputs?.businessImpact ?? 45
  const controlEffectiveness =
    agent.riskInputs?.controlEffectiveness ??
    (agent.policyStatus === 'compliant' ? 85 : agent.policyStatus === 'warning' ? 70 : 60)

  const gross = 0.4 * runtimeThreat + 0.3 * inherent + 0.15 * likelihood + 0.15 * businessImpact
  const residual = Math.max(0, Math.min(100, Math.round(gross * (1 - 0.35 * (controlEffectiveness / 100)))))

  const trend = agent.riskInputs?.trend ?? (agent.status === 'critical' ? 12 : agent.status === 'warning' ? 4 : -2)
  const trendLabel =
    agent.riskInputs?.trendLabel ?? (trend > 0 ? 'Rising' : trend < 0 ? 'Falling' : 'Stable')

  const dimensions: RiskDimension[] = [
    { key: 'inherent', label: 'Inherent Risk', value: inherent, status: riskStatus(inherent), higherIsBetter: false, note: 'Risk of the system by design, purpose, and scope of access.' },
    { key: 'runtime', label: 'Runtime Threat Score', value: runtimeThreat, status: riskStatus(runtimeThreat), higherIsBetter: false, note: 'Observed runtime behavior versus baseline and policy.' },
    { key: 'likelihood', label: 'Likelihood', value: likelihood, status: riskStatus(likelihood), higherIsBetter: false, note: 'Probability of an adverse outcome given current behavior.' },
    { key: 'impact', label: 'Business Impact', value: businessImpact, status: riskStatus(businessImpact), higherIsBetter: false, note: 'Magnitude of impact on customers and business services.' },
    { key: 'control', label: 'Control Effectiveness', value: controlEffectiveness, status: inverseStatus(controlEffectiveness), higherIsBetter: true, note: 'How well runtime controls detect and contain the threat.' },
    { key: 'residual', label: 'Residual Risk', value: residual, status: riskStatus(residual), higherIsBetter: false, note: 'Risk remaining after control effectiveness is applied.' },
  ]

  return {
    inherent, runtimeThreat, likelihood, businessImpact, controlEffectiveness, residual,
    trend, trendLabel, response: responseFor(residual, agent), dimensions,
  }
}
