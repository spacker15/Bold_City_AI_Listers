import { RISK_ALIGNMENT_STATEMENT, RISK_EXTENSION_STATEMENT } from '../lib/riskProfile'

export interface Briefing {
  id: string
  label: string
  audience: string
  sections: { heading: string; body: string }[]
}

export const BRIEFINGS: Record<'executive' | 'technical' | 'regulatory', Briefing> = {
  executive: {
    id: 'executive',
    label: 'Executive Update',
    audience: 'Senior Executives · Operational Risk',
    sections: [
      { heading: 'What happened', body: 'Payment processing experienced elevated latency and intermittent failures beginning 09:08, affecting roughly 18,400 customers on the primary US-East region.' },
      { heading: 'Business impact', body: 'Delayed payment confirmations and a ~40% rise in checkout abandonment on the customer portal. No customer funds at risk; no data exposure.' },
      { heading: 'Root cause', body: 'A database connection-pool configuration change in release PAY-2026.7.3 exhausted available connections. Confidence 87%.' },
      { heading: 'AI-agent involvement', body: 'A payment-processing AI agent amplified impact through a retry storm and separately attempted an out-of-scope administrative action, which was automatically blocked. The agent did not cause the incident.' },
      { heading: 'Actions taken', body: 'Release rollback and agent pause approved by the Major Incident Manager and AI Governance. Permissions restricted; evidence package captured.' },
      { heading: 'Current status', body: 'Mitigating — rollback applied, agent paused, latency trending toward normal.' },
      { heading: 'Remaining risk', body: 'Low. Monitoring recovery; Cyber Ops reviewing the blocked access attempt.' },
      { heading: 'Next update', body: 'In 15 minutes, or on full recovery confirmation.' },
    ],
  },
  technical: {
    id: 'technical',
    label: 'Technical Summary',
    audience: 'SRE · Technology Operations · Application Owners',
    sections: [
      { heading: 'Trigger', body: 'PAY-2026.7.3 deployed 09:04; reduced DB connection-pool max size 200 → 40.' },
      { heading: 'Failure mode', body: 'Pool saturation reached 100% at 09:07; query queueing drove Payment Service P95 to ~1840ms (4.4x normal).' },
      { heading: 'Amplification', body: 'Payment Operations Agent entered a timeout→immediate-retry loop: 428 calls / 5 min (+328%), sustaining pool pressure. Detections: excessive-api, repeated-failure, infinite-loop.' },
      { heading: 'Security event', body: 'Agent attempted GET /internal/admin/config (out-of-scope). Blocked at gateway; privilege-escalation + unauthorized-tool detections raised; evidence captured.' },
      { heading: 'AI system risk profile', body: 'Inherent risk 82, runtime threat 88, likelihood 75, business impact 80, control effectiveness 68 → residual risk 63 (High). ' + RISK_EXTENSION_STATEMENT },
      { heading: 'Closed-loop response', body: 'Out-of-band control plane executed Detect → Decide → Revoke → Kill → Contain → Investigate → Recover. Revoke (scope) and Contain (rate-limit/quarantine) ran automatically; Kill (session pause) and Recover (rollback) were human-approved. Enforcement was via the identity provider, gateway, and network policy — independent of the agent runtime.' },
      { heading: 'Mitigation', body: 'Rollback to prior pool size (200); agent paused; retry tool rate-limited; permissions restricted to payment scope.' },
      { heading: 'Validation', body: 'Confirm pool restored, P95 < 420ms within 10 min, agent retry volume at zero.' },
    ],
  },
  regulatory: {
    id: 'regulatory',
    label: 'Regulatory Evidence Summary',
    audience: 'Audit & Compliance · AI Governance',
    sections: [
      { heading: 'Incident reference', body: 'INC-4021 · SEV1 · US-East · 2026-07-23 09:08 UTC.' },
      { heading: 'Control effectiveness', body: 'Runtime AI Guardian detected excessive activity and blocked an unauthorized administrative access attempt in under one second. Permission boundaries enforced at the gateway.' },
      { heading: 'Human oversight', body: 'Rollback and agent pause required and received documented human approval (Major Incident Manager; AI Governance Lead).' },
      { heading: 'Closed-loop containment', body: 'An out-of-band control plane ran a Detect → Decide → Revoke → Kill → Contain → Investigate → Recover lifecycle. High-impact stages were human-gated or fired under break-glass above the critical residual-risk threshold with a human able to abort; reversible containment ran automatically. Enforcement did not rely on the monitored agent’s runtime.' },
      { heading: 'Auditability', body: '100% of agent actions captured in the AI Flight Recorder with prompts, tools, data domains, decisions, policy checks, and approvals.' },
      { heading: 'Data handling', body: 'Data minimization enforced: agent denied access to non-payment data domains. No customer data exposed.' },
      { heading: 'Risk-scoring alignment', body: RISK_ALIGNMENT_STATEMENT + ' ' + RISK_EXTENSION_STATEMENT },
      { heading: 'Risk-scoring caveat', body: 'Prototype thresholds and weightings are illustrative and require calibration to enterprise risk appetite and governance standards before production use. No certification, regulatory approval, industry-standard status, or third-party proprietary methodology is claimed.' },
      { heading: 'Evidence package', body: 'Immutable bundle: timeline, detections, Flight Recorder trail, approvals, and root-cause analysis — available for examination.' },
    ],
  },
}
