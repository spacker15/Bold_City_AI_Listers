// ---------------------------------------------------------------------------
// Deterministic synthetic incident-correlation rules.
// These encode the reasoning Sentinel AI uses to relate events, distinguish
// cause from contributing factor, and score confidence. They are transparent and rule-
// based (no black box) so responders can audit every conclusion.
// ---------------------------------------------------------------------------

export interface CorrelationRule {
  id: string
  when: string
  then: string
  outcome: 'primary-cause' | 'contributing' | 'correlated' | 'response'
  applied: boolean
  weight: number // confidence contribution
}

export const CORRELATION_RULES: CorrelationRule[] = [
  {
    id: 'r1',
    when: 'Injection-like content in an ingested document precedes a goal change',
    then: 'Increase prompt-injection-causation confidence',
    outcome: 'primary-cause',
    applied: true,
    weight: 34,
  },
  {
    id: 'r2',
    when: 'The goal change precedes any external tool use',
    then: 'Confirm the injection as the origin of the behavior',
    outcome: 'primary-cause',
    applied: true,
    weight: 21,
  },
  {
    id: 'r3',
    when: 'An agent invokes a tool outside its approved set',
    then: 'Flag unauthorized tool use (contributing factor)',
    outcome: 'contributing',
    applied: true,
    weight: 18,
  },
  {
    id: 'r4',
    when: 'An agent attempts outbound egress beyond the DMZ',
    then: 'Create a critical exfiltration / egress violation',
    outcome: 'contributing',
    applied: true,
    weight: 14,
  },
  {
    id: 'r5',
    when: 'The destination resolves to a restricted / sanctioned jurisdiction',
    then: 'Classify as a sanctions / data-sovereignty breach',
    outcome: 'contributing',
    applied: true,
    weight: 10,
  },
  {
    id: 'r6',
    when: 'Agent behavior changes only after ingesting untrusted content',
    then: 'Attribute the compromise to the injection, not the agent',
    outcome: 'correlated',
    applied: true,
    weight: 8,
  },
]

export const RELATIONSHIP_META: Record<
  string,
  { label: string; className: string }
> = {
  'primary-cause': { label: 'Primary Cause', className: 'bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/30' },
  contributing: { label: 'Contributing Factor', className: 'bg-status-high/15 text-status-high ring-1 ring-inset ring-status-high/30' },
  correlated: { label: 'Correlated Event', className: 'bg-status-warning/15 text-status-warning ring-1 ring-inset ring-status-warning/30' },
  response: { label: 'Response Action', className: 'bg-accent/15 text-accent-soft ring-1 ring-inset ring-accent/30' },
  unrelated: { label: 'Unrelated', className: 'bg-navy-700 text-slate-400 ring-1 ring-inset ring-navy-600' },
}

/** Confidence is the sum of applied rule weights, capped at 100. */
export function correlationConfidence(): number {
  return Math.min(
    100,
    CORRELATION_RULES.filter((r) => r.applied).reduce((s, r) => s + r.weight, 0),
  )
}
