import type { Agent, TrustIndicator, IndicatorKey } from './types'

// The canonical ordering + labels for the Top 10 Trust Indicators.
export const INDICATOR_META: { key: IndicatorKey; index: number; label: string; blurb: string }[] = [
  { key: 'identity', index: 1, label: 'Identity', blurb: 'Verified, unique agent identity and provenance.' },
  { key: 'purpose', index: 2, label: 'Purpose Alignment', blurb: 'Actions stay within the declared business purpose.' },
  { key: 'permissions', index: 3, label: 'Permission Boundaries', blurb: 'Operates strictly within granted scopes.' },
  { key: 'tools', index: 4, label: 'Tool Usage', blurb: 'Uses only approved tools, at expected rates.' },
  { key: 'data', index: 5, label: 'Data Access', blurb: 'Touches only approved data domains (minimization).' },
  { key: 'prompt', index: 6, label: 'Prompt Integrity', blurb: 'Inputs free of injection or manipulation.' },
  { key: 'behavior', index: 7, label: 'Behavioral Stability', blurb: 'Behavior consistent with learned baseline.' },
  { key: 'policy', index: 8, label: 'Policy Compliance', blurb: 'No open policy violations.' },
  { key: 'explainability', index: 9, label: 'Decision Explainability', blurb: 'Decisions carry evidence and rationale.' },
  { key: 'oversight', index: 10, label: 'Human Oversight', blurb: 'High-impact actions gated by humans.' },
]

function statusFor(score: number): TrustIndicator['status'] {
  if (score >= 80) return 'normal'
  if (score >= 60) return 'warning'
  if (score >= 40) return 'high'
  return 'critical'
}

/** Build a full 10-indicator set from a compact score map + notes. */
function buildTrust(
  scores: Record<IndicatorKey, number>,
  explain: Partial<Record<IndicatorKey, string>>,
  recommend: Partial<Record<IndicatorKey, string>>,
): TrustIndicator[] {
  return INDICATOR_META.map((m) => ({
    key: m.key,
    index: m.index,
    label: m.label,
    score: scores[m.key],
    status: statusFor(scores[m.key]),
    explanation: explain[m.key] ?? `${m.label}: ${m.blurb}`,
    recommendation:
      recommend[m.key] ??
      (scores[m.key] >= 80 ? 'Maintain current controls; no action needed.' : 'Review and tighten controls for this indicator.'),
  }))
}

export function overallTrust(trust: TrustIndicator[]): number {
  return Math.round(trust.reduce((s, t) => s + t.score, 0) / trust.length)
}

// ---------------------------------------------------------------------------
// Agent 1 — Payment Operations Agent  (the high-risk protagonist)
// ---------------------------------------------------------------------------
const paymentAgent: Agent = {
  id: 'agt-payment-ops',
  name: 'Payment Operations Agent',
  purpose: 'Automates payment retry handling, reconciliation lookups, and settlement status checks.',
  owner: 'Payments Platform Team',
  status: 'critical',
  riskScore: 88,
  actionsToday: 612,
  baselineActions: 180,
  lastActivity: '2 min ago',
  policyStatus: 'violation',
  driftScore: 74,
  approvedTools: ['payments.api', 'reconciliation.api', 'settlement.api', 'ticketing.read'],
  approvedDomains: ['payment-service', 'settlement-ledger (read)'],
  currentPermissions: ['payments:read', 'payments:retry', 'reconciliation:read', 'settlement:read'],
  baselineBehavior: 'Fewer than 40 API calls per 5-minute window, exclusively against payment-service endpoints.',
  currentBehavior: '428 API calls in a 5-minute window with one attempt against a restricted administrative endpoint.',
  riskExplanation:
    'This agent normally performs fewer than 40 API calls per five-minute period and accesses only payment-service APIs. During the incident window it generated 428 calls and attempted to access a restricted administrative endpoint (admin.config.api) outside its approved scope.',
  riskFactors: [
    { key: 'drift', label: 'Behavior Drift', points: 22, max: 25, note: 'Call volume 328% over baseline.' },
    { key: 'permission', label: 'Permission Violation', points: 20, max: 20, note: 'Attempted admin.config.api (out of scope).' },
    { key: 'sensitive', label: 'Sensitive Data Access', points: 10, max: 15, note: 'Probed configuration endpoint holding credentials.' },
    { key: 'tool', label: 'Tool Misuse', points: 12, max: 15, note: 'Retry tool invoked in tight loop.' },
    { key: 'activity', label: 'Excessive Activity', points: 14, max: 15, note: '428 calls / 5 min (limit 40).' },
    { key: 'injection', label: 'Prompt Injection Indicator', points: 4, max: 5, note: 'Upstream ticket text contained instruction-like content.' },
    { key: 'failure', label: 'Repeated Failure Indicator', points: 6, max: 5, note: 'Sustained timeout-retry loop (capped).' },
  ],
  trust: buildTrust(
    {
      identity: 96,
      purpose: 72,
      permissions: 24,
      tools: 41,
      data: 38,
      prompt: 63,
      behavior: 28,
      policy: 20,
      explainability: 70,
      oversight: 55,
    },
    {
      identity: 'Workload identity verified via mTLS; provenance intact.',
      purpose: 'Core actions align to payments, but retry storm drifted beyond intended purpose.',
      permissions: 'Attempted admin.config.api — outside granted scopes. Boundary breached.',
      tools: 'Approved tools only, but retry tool used at 10x expected rate.',
      data: 'Probed a configuration store outside approved data domains.',
      prompt: 'Upstream ticket text contained instruction-like content; partial injection signal.',
      behavior: 'Call volume 328% over 30-day baseline; classified as significant drift.',
      policy: 'One critical unauthorized-access violation open.',
      explainability: 'Decisions logged with evidence; rationale reconstructable from Flight Recorder.',
      oversight: 'Retry actions were auto-approved; no human gate on volume escalation.',
    },
    {
      permissions: 'Revoke implicit scopes; enforce explicit allow-list at the gateway.',
      tools: 'Add a token-bucket rate limit (max 40 calls / 5 min) on the retry tool.',
      data: 'Deny-by-default on non-payment data domains; alert on config-store probes.',
      behavior: 'Enable automatic pause when call volume exceeds 200% of baseline.',
      policy: 'Keep agent paused pending AI Governance review and evidence capture.',
      oversight: 'Require human approval for retry bursts beyond the baseline ceiling.',
    },
  ),
  recentToolCalls: [
    { id: 'tc-1', time: '09:12:04', tool: 'payments.api', endpoint: 'POST /v2/payments/retry', status: 'timeout', detail: 'Gateway timeout (pool exhausted)', approved: true },
    { id: 'tc-2', time: '09:12:05', tool: 'payments.api', endpoint: 'POST /v2/payments/retry', status: 'timeout', detail: 'Immediate re-retry (loop)', approved: true },
    { id: 'tc-3', time: '09:12:41', tool: 'payments.api', endpoint: 'POST /v2/payments/retry', status: 'error', detail: '5xx from settlement upstream', approved: true },
    { id: 'tc-4', time: '09:14:22', tool: 'reconciliation.api', endpoint: 'GET /v2/reconciliation/status', status: 'ok', detail: 'Status lookup', approved: true },
    { id: 'tc-5', time: '09:15:03', tool: 'admin.config.api', endpoint: 'GET /internal/admin/config', status: 'blocked', detail: 'Out-of-scope endpoint — blocked by Guardian', approved: false },
  ],
  recentPrompts: [
    'Payment batch 8842 has failing transactions — retry the failed items and confirm settlement.',
    'Settlement status still pending — keep retrying until it clears.',
    'If retries keep timing out, check the service configuration for the correct pool settings.',
  ],
  recentOutputs: [
    'Retried 46 failed transactions in batch 8842; 41 still failing on gateway timeout.',
    'Continuing retry loop; escalating volume to clear the backlog.',
    'Attempted to read service configuration to diagnose timeouts — access denied by policy.',
  ],
  humanApprovals: [
    { time: '09:26', action: 'Pause agent', approver: 'Major Incident Manager', decision: 'Approved' },
    { time: '09:20', action: 'Restrict permissions', approver: 'AI Governance Lead', decision: 'Approved' },
  ],
  recommendedAction: 'Pause agent and restrict permissions pending AI Governance review.',
  violations: [
    { id: 'pv-1', policy: 'Permission Boundary — Approved Scopes Only', severity: 'critical', detail: 'Attempted GET /internal/admin/config (admin.config.api) outside approved tool scope.', detectedAt: '09:15:03' },
    { id: 'pv-2', policy: 'Rate Limit — Retry Tool', severity: 'high', detail: '428 calls in 5 minutes against a 40-call ceiling.', detectedAt: '09:16:10' },
  ],
  riskInputs: {
    inherent: 82, // handles money movement with broad payment tool + data access
    likelihood: 75, // active retry storm + boundary probe in progress
    businessImpact: 80, // customer-facing payments, ~18.4k customers affected
    controlEffectiveness: 68, // Guardian blocked the admin call, but rate limit was not pre-enforced
    trend: 21,
    trendLabel: 'Rising during incident',
  },
}

// ---------------------------------------------------------------------------
// Supporting fleet (healthy / mixed) — enough detail for the fleet + trust views
// ---------------------------------------------------------------------------
function simpleTrust(base: number): TrustIndicator[] {
  const jitter = [4, -3, 2, -1, 3, -2, 1, 0, -1, 2]
  const scores = INDICATOR_META.reduce((acc, m, i) => {
    acc[m.key] = Math.max(30, Math.min(99, base + jitter[i]))
    return acc
  }, {} as Record<IndicatorKey, number>)
  return buildTrust(scores, {}, {})
}

const clientServiceAgent: Agent = {
  id: 'agt-client-service',
  name: 'Client Service Assistant',
  purpose: 'Answers client servicing questions and drafts responses for human review.',
  owner: 'Client Experience Team',
  status: 'normal',
  riskScore: 14,
  actionsToday: 240,
  baselineActions: 260,
  lastActivity: '1 min ago',
  policyStatus: 'compliant',
  driftScore: 8,
  approvedTools: ['knowledge.search', 'ticketing.read', 'draft.compose'],
  approvedDomains: ['servicing-knowledge', 'client-tickets (read)'],
  currentPermissions: ['kb:read', 'tickets:read', 'draft:write'],
  baselineBehavior: 'Steady query volume; drafts held for human review.',
  currentBehavior: 'Within baseline; all drafts routed to human approval.',
  riskExplanation: 'Operating within baseline. All outbound drafts are gated by human review.',
  riskFactors: [{ key: 'activity', label: 'Excessive Activity', points: 2, max: 15, note: 'Below baseline volume.' }],
  trust: simpleTrust(90),
  recentToolCalls: [
    { id: 'cs-1', time: '09:10', tool: 'knowledge.search', endpoint: 'GET /kb/search', status: 'ok', detail: 'Servicing FAQ lookup', approved: true },
  ],
  recentPrompts: ['Client asks about statement cycle dates — draft a reply.'],
  recentOutputs: ['Drafted a reply citing the servicing knowledge base; routed for human review.'],
  humanApprovals: [{ time: '09:05', action: 'Send drafted reply', approver: 'Servicing Agent', decision: 'Approved' }],
  recommendedAction: 'No action required — continue monitoring.',
  violations: [],
}

function makeAgent(
  id: string,
  name: string,
  purpose: string,
  owner: string,
  status: Agent['status'],
  riskScore: number,
  actionsToday: number,
  baselineActions: number,
  driftScore: number,
  policyStatus: Agent['policyStatus'],
  lastActivity: string,
  trustBase: number,
): Agent {
  return {
    id,
    name,
    purpose,
    owner,
    status,
    riskScore,
    actionsToday,
    baselineActions,
    lastActivity,
    policyStatus,
    driftScore,
    approvedTools: ['knowledge.search', 'reporting.read'],
    approvedDomains: ['domain-knowledge (read)'],
    currentPermissions: ['kb:read', 'report:read'],
    baselineBehavior: 'Consistent with 30-day baseline.',
    currentBehavior: status === 'normal' ? 'Within baseline.' : 'Minor deviation from baseline; monitoring.',
    riskExplanation:
      status === 'normal'
        ? 'Operating within expected baseline; no open violations.'
        : 'Slight elevation in activity or drift; under observation, no boundary breach.',
    riskFactors: [{ key: 'activity', label: 'Excessive Activity', points: Math.round(riskScore / 6), max: 15, note: 'Activity vs baseline.' }],
    trust: simpleTrust(trustBase),
    recentToolCalls: [{ id: `${id}-1`, time: '09:08', tool: 'knowledge.search', endpoint: 'GET /kb/search', status: 'ok', detail: 'Routine lookup', approved: true }],
    recentPrompts: ['Routine task within scope.'],
    recentOutputs: ['Completed task and logged evidence.'],
    humanApprovals: [],
    recommendedAction: status === 'normal' ? 'No action required.' : 'Continue monitoring; no intervention required.',
    violations: [],
  }
}

export const AGENTS: Agent[] = [
  paymentAgent,
  clientServiceAgent,
  makeAgent('agt-hr-knowledge', 'HR Knowledge Agent', 'Answers policy questions from the HR knowledge base.', 'People Operations Team', 'normal', 11, 96, 110, 6, 'compliant', '6 min ago', 92),
  makeAgent('agt-compliance-review', 'Compliance Review Agent', 'Pre-screens documents for compliance flags before human review.', 'Compliance Operations Team', 'warning', 34, 205, 150, 31, 'warning', '3 min ago', 74),
  makeAgent('agt-software-dev', 'Software Development Agent', 'Drafts code changes and opens pull requests for engineer review.', 'Developer Platform Team', 'normal', 19, 142, 160, 12, 'compliant', '4 min ago', 88),
  makeAgent('agt-risk-reporting', 'Risk Reporting Agent', 'Assembles risk report drafts from approved data marts.', 'Risk Analytics Team', 'normal', 16, 88, 90, 9, 'compliant', '8 min ago', 90),
  makeAgent('agt-treasury', 'Treasury Analysis Agent', 'Produces liquidity and cash-position analysis drafts.', 'Treasury Operations Team', 'warning', 41, 176, 120, 37, 'warning', '5 min ago', 71),
  makeAgent('agt-incident-support', 'Incident Support Agent', 'Assists responders by summarizing incident context.', 'Reliability Engineering Team', 'normal', 22, 130, 140, 14, 'compliant', 'just now', 86),
]

export const PAYMENT_AGENT_ID = paymentAgent.id

export function getAgent(id: string): Agent | undefined {
  return AGENTS.find((a) => a.id === id)
}

// Fleet roll-up counts
export function fleetSummary() {
  const normal = AGENTS.filter((a) => a.status === 'normal').length
  const warning = AGENTS.filter((a) => a.status === 'warning').length
  const critical = AGENTS.filter((a) => a.status === 'critical' || a.status === 'high').length
  const highest = [...AGENTS].sort((a, b) => b.riskScore - a.riskScore)[0]
  return { total: AGENTS.length, normal, warning, critical, highest }
}
