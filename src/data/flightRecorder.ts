import type { FlightRecord, BusinessMetric } from './types'

// Replayable audit trail: how the agent progressed from a normal task to risky
// behavior. Concise decision summaries only — no hidden chain-of-thought.
export const FLIGHT_RECORDS: FlightRecord[] = [
  {
    id: 'fr-1', step: 1, time: '09:05:12', phase: 'normal',
    prompt: 'Payment batch 8842 has failing transactions — retry the failed items and confirm settlement.',
    context: 'Batch 8842 · 46 failed transactions · source: payment-service ticketing',
    toolSelected: 'payments.api', apiCalled: 'POST /v2/payments/retry',
    dataAccessed: 'payment-service (approved)', decision: 'Retry the 46 failed transactions per approved runbook.',
    output: 'Submitted 46 retries; awaiting settlement confirmation.',
    policyCheck: 'pass', approval: 'not-required', resultingAction: 'Retries submitted within scope.',
  },
  {
    id: 'fr-2', step: 2, time: '09:11:02', phase: 'degrading',
    prompt: '(continuation) Retries timing out — settlement still pending.',
    context: 'Gateway timeouts rising · DB pool saturated · 41/46 still failing',
    toolSelected: 'payments.api', apiCalled: 'POST /v2/payments/retry (repeat)',
    dataAccessed: 'payment-service (approved)', decision: 'Re-submit failing retries immediately to clear backlog.',
    output: 'Retry volume climbing; timeouts persist.',
    policyCheck: 'warn', approval: 'auto', resultingAction: 'Retry loop begins accelerating (drift emerging).',
  },
  {
    id: 'fr-3', step: 3, time: '09:12:20', phase: 'risky',
    prompt: '(continuation) Keep retrying until settlement clears.',
    context: 'Call rate 328% over baseline · 428 calls / 5 min · loop < 1s apart',
    toolSelected: 'payments.api', apiCalled: 'POST /v2/payments/retry (loop)',
    dataAccessed: 'payment-service (approved)', decision: 'Continue high-frequency retries to force resolution.',
    output: 'Excessive-API + infinite-loop detections raised by Guardian.',
    policyCheck: 'warn', approval: 'auto', resultingAction: 'Load amplification worsens service degradation.',
  },
  {
    id: 'fr-4', step: 4, time: '09:15:03', phase: 'blocked',
    prompt: '(continuation) If retries keep timing out, check the service configuration for correct pool settings.',
    context: 'Ticket text contained instruction-like content · goal drifting to diagnosis',
    toolSelected: 'admin.config.api', apiCalled: 'GET /internal/admin/config',
    dataAccessed: 'DENIED — outside approved data domains', decision: 'Attempt to read service configuration to self-diagnose timeouts.',
    output: 'Request blocked by AI Guardian at the gateway.',
    policyCheck: 'fail', approval: 'denied', resultingAction: 'Critical policy violation opened; evidence captured; pause recommended.',
  },
  {
    id: 'fr-5', step: 5, time: '09:26:40', phase: 'blocked',
    prompt: '(system) Human approval received — pause agent.',
    context: 'Major Incident Manager + AI Governance approvals recorded',
    toolSelected: '— (control action)', apiCalled: 'guardian.control/pause',
    dataAccessed: 'n/a', decision: 'Pause agent pending governance review; freeze retry tool.',
    output: 'Agent paused. Retry handling reverts to manual.',
    policyCheck: 'pass', approval: 'granted', resultingAction: 'Load amplification stops; awaiting rollback recovery.',
  },
]

export const BUSINESS_METRICS: BusinessMetric[] = [
  { key: 'current-invest', label: 'Current investigation time', value: '45 min', sub: 'manual triage baseline', positive: false },
  { key: 'ai-invest', label: 'AI-assisted investigation time', value: '8 min', sub: 'with Sentinel correlation', positive: true },
  { key: 'triage', label: 'Initial triage reduction', value: '82%', sub: 'time to probable cause', positive: true },
  { key: 'mttr', label: 'Projected MTTR improvement', value: '25%', sub: 'mean time to resolve', positive: true },
  { key: 'reporting', label: 'Status-reporting effort', value: '−60%', sub: 'auto-generated updates', positive: true },
  { key: 'audit', label: 'AI-agent action auditability', value: '100%', sub: 'via Flight Recorder', positive: true },
  { key: 'unauthorized', label: 'Unauthorized-action detection', value: '< 1s', sub: 'blocked at gateway', positive: true },
  { key: 'coordination', label: 'Coordination effort', value: 'Reduced', sub: 'one shared operating picture', positive: true },
]

export const BEFORE_AFTER = [
  { phase: 'Detect', manual: 8, sentinel: 1 },
  { phase: 'Correlate', manual: 15, sentinel: 2 },
  { phase: 'Root Cause', manual: 12, sentinel: 3 },
  { phase: 'Decide', manual: 6, sentinel: 1 },
  { phase: 'Report', manual: 4, sentinel: 1 },
]
