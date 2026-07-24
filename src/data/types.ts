// ---------------------------------------------------------------------------
// Sentinel AI — Core domain types
// All data referenced by these types is SYNTHETIC. No real companies,
// people, or systems are represented.
// ---------------------------------------------------------------------------

export type Status = 'normal' | 'warning' | 'high' | 'critical'

export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical'

export type TimelineLane =
  | 'application'
  | 'infrastructure'
  | 'cyber'
  | 'ai-agent'
  | 'business'

export interface HealthDomain {
  key: string
  label: string
  score: number // 0-100 (higher = healthier)
  status: Status
  trend: number // delta vs prior window
  detail: string
}

export interface Application {
  id: string
  name: string
  tier: 'critical' | 'high' | 'standard'
  status: Status
  owner: string
  latencyMs: number
  errorRate: number // percentage
  availability: number // percentage
  note: string
}

export interface InfraComponent {
  id: string
  name: string
  type: 'database' | 'compute' | 'network' | 'cloud' | 'external' | 'platform'
  status: Status
  region: string
  metric: string
  value: string
}

export interface Release {
  id: string
  name: string
  service: string
  deployedAt: string
  change: string
  riskFlag: boolean
  author: string
}

export interface Alert {
  id: string
  source: string
  service: string
  severity: Severity
  firedAt: string
  message: string
}

export interface Incident {
  id: string
  title: string
  severity: 'SEV1' | 'SEV2' | 'SEV3'
  status: 'investigating' | 'identified' | 'mitigating' | 'recovering' | 'resolved'
  startedAt: string
  durationMin: number
  region: string
  affectedApps: string[]
  estimatedCustomerImpact: string
  businessImpact: string
  owner: string
  teams: string[]
  phase: string
  confidence: number
  summary: string
}

export interface TimelineEvent {
  id: string
  order: number
  timestamp: string
  offsetMin: number // minutes from incident start
  lane: TimelineLane
  source: string
  type: string
  severity: Severity
  title: string
  description: string
  relationship: 'primary-cause' | 'contributing' | 'correlated' | 'response' | 'unrelated'
  revealStep: number // demo step at which this becomes visible
}

export interface DependencyNode {
  id: string
  label: string
  kind: 'app' | 'service' | 'data' | 'infra' | 'external' | 'agent' | 'platform'
  status: Status
  x: number // 0-100 layout percentage
  y: number
  note: string
}

export interface DependencyEdge {
  from: string
  to: string
  label: string
  impacted: boolean
}

export type IndicatorKey =
  | 'identity'
  | 'purpose'
  | 'permissions'
  | 'tools'
  | 'data'
  | 'prompt'
  | 'behavior'
  | 'policy'
  | 'explainability'
  | 'oversight'

export interface TrustIndicator {
  key: IndicatorKey
  index: number // 1..10
  label: string
  score: number // 0-100 (higher = more trustworthy)
  status: Status
  explanation: string
  recommendation: string
}

export interface RiskFactor {
  key: string
  label: string
  points: number
  max: number
  note: string
}

export interface ToolCall {
  id: string
  time: string
  tool: string
  endpoint: string
  status: 'ok' | 'timeout' | 'error' | 'blocked'
  detail: string
  approved: boolean
}

export interface Agent {
  id: string
  name: string
  purpose: string
  owner: string
  status: Status
  riskScore: number
  actionsToday: number
  baselineActions: number
  lastActivity: string
  policyStatus: 'compliant' | 'warning' | 'violation'
  driftScore: number // 0-100 (higher = more drift)
  approvedTools: string[]
  approvedDomains: string[]
  currentPermissions: string[]
  baselineBehavior: string
  currentBehavior: string
  riskExplanation: string
  riskFactors: RiskFactor[]
  trust: TrustIndicator[]
  recentToolCalls: ToolCall[]
  recentPrompts: string[]
  recentOutputs: string[]
  humanApprovals: { time: string; action: string; approver: string; decision: string }[]
  recommendedAction: string
  violations: PolicyViolation[]
  // Optional explicit inputs for the AI System Risk Profile (derived otherwise).
  riskInputs?: {
    inherent: number
    likelihood: number
    businessImpact: number
    controlEffectiveness: number
    trend: number
    trendLabel: string
  }
}

export type DetectionType =
  | 'prompt-injection'
  | 'goal-drift'
  | 'excessive-api'
  | 'sensitive-data'
  | 'unauthorized-tool'
  | 'privilege-escalation'
  | 'agent-manipulation'
  | 'repeated-failure'
  | 'infinite-loop'
  | 'policy-violation'
  // Network / egress detection classes (rogue-agent DMZ scenario)
  | 'data-exfiltration'
  | 'dmz-egress'
  | 'sanctions-violation'
  | 'lateral-movement'

export type ScenarioId = 'exfil' | 'rogue-dmz'

export interface Detection {
  id: string
  type: DetectionType
  label: string
  severity: Severity
  detectedAt: string
  agentId: string
  agentName: string
  evidence: string
  confidence: number
  response: string
  status: 'open' | 'investigating' | 'contained' | 'resolved'
  revealStep: number
}

export interface PolicyViolation {
  id: string
  policy: string
  severity: Severity
  detail: string
  detectedAt: string
}

export interface FlightRecord {
  id: string
  step: number
  time: string
  phase: 'normal' | 'degrading' | 'risky' | 'blocked'
  prompt: string
  context: string
  toolSelected: string
  apiCalled: string
  dataAccessed: string
  decision: string
  output: string
  policyCheck: 'pass' | 'warn' | 'fail'
  approval: 'not-required' | 'auto' | 'pending' | 'granted' | 'denied'
  resultingAction: string
}

export interface Recommendation {
  id: string
  title: string
  category: 'incident' | 'agent' | 'security' | 'governance' | 'comms'
  severity: Severity
  rationale: string
  evidence: string[]
  confidence: number
  requiresApproval: boolean
  consequences: string
  status: 'pending' | 'approved' | 'rejected' | 'info-requested'
  revealStep: number
}

export interface BusinessMetric {
  key: string
  label: string
  value: string
  sub: string
  positive: boolean
}
