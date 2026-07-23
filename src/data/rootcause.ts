export interface Hypothesis {
  id: string
  label: string
  confidence: number
  primary: boolean
  reasoning: string
}

export const ROOT_CAUSE = {
  primary: {
    title: 'Database connection-pool configuration introduced by the latest release',
    detail:
      'Release PAY-2026.7.3 reduced the Payments Primary DB connection-pool max size from 200 to 40. Under normal traffic this exhausted the pool, causing query queueing and elevated payment latency.',
    confidence: 87,
  },
  contributing: {
    title: 'Payment agent generated 428 retry calls in five minutes',
    detail:
      'As timeouts rose, the Payment Operations Agent entered a tight retry loop, multiplying request volume against an already-saturated pool and amplifying the degradation. The agent did not create the incident but worsened its impact.',
  },
  evidence: [
    'Latency began four minutes after deployment (09:04 → 09:08).',
    'A previous incident (INC-3719) showed a similar connection-pool configuration issue.',
    'Retry volume increased after timeout errors, not before them.',
    'An unauthorized administrative API access was attempted after repeated failures.',
    'Connection-pool saturation hit 100% at 09:07, one minute before the latency alert.',
  ],
  hypotheses: [
    { id: 'h1', label: 'DB connection-pool config change (release PAY-2026.7.3)', confidence: 87, primary: true, reasoning: 'Timing, saturation signature, and prior-incident match all align.' },
    { id: 'h2', label: 'AI agent retry storm as the initiating cause', confidence: 9, primary: false, reasoning: 'Ruled out as primary: drift began after latency, not before. Contributing amplifier, not origin.' },
    { id: 'h3', label: 'External payment network degradation', confidence: 3, primary: false, reasoning: 'External uplink metrics nominal throughout the window.' },
    { id: 'h4', label: 'Cloud region incident (US-East)', confidence: 1, primary: false, reasoning: 'Provider region health operational; no correlated provider events.' },
  ] as Hypothesis[],
  validation: [
    'Confirm pool size reverted to 200 after rollback and saturation clears.',
    'Verify P95 latency returns below 420ms within 10 minutes of rollback.',
    'Confirm the paused agent’s retry volume drops to zero.',
    'Review blocked admin.config.api attempt with Cyber Ops; confirm no data exposure.',
  ],
  aiExplanation:
    'Sentinel correlated the release event, database saturation, latency alert, and agent behavior on a single timeline. The four-minute gap between deploy and latency, the matching prior-incident signature, and the fact that agent drift trailed (rather than led) the latency together point to the configuration change as the primary cause and the agent as a contributing amplifier.',
}
