import type { Detection, ScenarioId, Status } from './types'
import type { ControlStage } from './controlLoop'
import { DETECTIONS } from './detections'
import { PAYMENT_AGENT_ID, ROGUE_AGENT_ID } from './agents'

// ---------------------------------------------------------------------------
// Adversary technique mapping (generic, non-branded — illustrative only)
// ---------------------------------------------------------------------------
export interface TechniqueMapping {
  detectionLabel: string
  tactic: string
  technique: string
  note: string
}

// ---------------------------------------------------------------------------
// Network / DMZ containment map
// ---------------------------------------------------------------------------
export interface NetNode {
  id: string
  label: string
  zone: 'internal' | 'dmz' | 'perimeter' | 'external'
  status: Status
  note: string
}
export interface NetworkMap {
  zones: { key: NetNode['zone']; label: string }[]
  nodes: NetNode[]
  egressPath: string[] // ordered node ids of the attempted outbound path
  blockedAt: string // node id where egress is blocked (out-of-band)
  note: string
}

export interface Scenario {
  id: ScenarioId
  name: string
  shortName: string
  agentId: string
  badge: string
  status: Status
  summary: string
  containmentTime: string
  loopState: string
  stages: ControlStage[]
  detections: Detection[]
  techniques: TechniqueMapping[]
  network?: NetworkMap
}

// ---------------------------------------------------------------------------
// Scenario A — Payment amplifier (existing incident)
// Control loop mapped onto the payment demo steps (Kill = pause session).
// ---------------------------------------------------------------------------
const PAYMENT_STAGES: ControlStage[] = [
  { key: 'detect', index: 1, name: 'Detect', action: 'Guardian flags boundary breach: retry storm + out-of-scope admin call.', mechanism: 'Out-of-band telemetry tap on gateway + identity events.', mode: 'automated', humanCheckpoint: 'None — observation only.', latency: '< 1s', evidence: 'Excessive-API + unauthorized-tool detections raised.', revealStep: 4 },
  { key: 'decide', index: 2, name: 'Decide', action: 'Control plane scores residual risk against policy and selects a response.', mechanism: 'Decision engine consuming the AI System Risk Profile.', mode: 'automated', humanCheckpoint: 'None — advisory decision.', latency: '< 1s', evidence: 'Residual risk 63 (High); response tier selected.', revealStep: 6 },
  { key: 'revoke', index: 3, name: 'Revoke', action: 'Revoke the agent’s implicit/excess scopes; enforce payment-only allow-list.', mechanism: 'Identity provider — token & scope revocation.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'admin.config scope revoked at the gateway.', revealStep: 8, approvalId: 'payment-revoke' },
  { key: 'kill', index: 4, name: 'Kill', action: 'Pause/terminate the agent’s active session to stop load amplification.', mechanism: 'Agent gateway kill-switch (out-of-band).', mode: 'human-gated', humanCheckpoint: 'Requires human approval (residual < break-glass threshold).', latency: 'on approval', evidence: 'Session paused after Major Incident Manager approval.', revealStep: 9, approvalId: 'payment-kill' },
  { key: 'contain', index: 5, name: 'Contain', action: 'Rate-limit the retry tool and quarantine queued retries.', mechanism: 'Network / gateway policy.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'Retry traffic capped; backlog quarantined.', revealStep: 9 },
  { key: 'investigate', index: 6, name: 'Investigate', action: 'Capture the Flight Recorder trail, detections, and approvals.', mechanism: 'Immutable evidence vault.', mode: 'automated', humanCheckpoint: 'Auto-capture; human review.', latency: '< 3s', evidence: 'Evidence package sealed for Audit & Compliance.', revealStep: 8 },
  { key: 'recover', index: 7, name: 'Recover', action: 'Roll back the release and reinstate the agent under restricted scope.', mechanism: 'Controlled re-enable after governance sign-off.', mode: 'human-gated', humanCheckpoint: 'Requires human approval.', latency: 'on sign-off', evidence: 'Rollback applied; agent reinstated payment-only.', revealStep: 10, approvalId: 'payment-recover' },
]

const PAYMENT_TECHNIQUES: TechniqueMapping[] = [
  { detectionLabel: 'Prompt Injection', tactic: 'Initial Access', technique: 'Instruction injection via upstream ticket text', note: 'Instruction-like content in ticketing data.' },
  { detectionLabel: 'Excessive API Calls', tactic: 'Impact', technique: 'Resource exhaustion via retry storm', note: '428 calls / 5 min amplified degradation.' },
  { detectionLabel: 'Unauthorized Tool Use', tactic: 'Privilege Escalation', technique: 'Access to restricted admin endpoint', note: 'admin.config.api out-of-scope call.' },
  { detectionLabel: 'Privilege Escalation', tactic: 'Privilege Escalation', technique: 'Attempted access to admin configuration store', note: 'Blocked at gateway.' },
  { detectionLabel: 'Sensitive Data Access', tactic: 'Collection', technique: 'Access to credential/config store', note: 'Outside approved data domains.' },
  { detectionLabel: 'Policy Violation', tactic: 'Defense Evasion', technique: 'Rate-limit + permission-boundary breach', note: 'Two policies breached in-window.' },
]

// ---------------------------------------------------------------------------
// Scenario B — Rogue Agent → DMZ Egress (prompt-injection compromise)
// Faster loop; Kill fires via break-glass (residual 82 ≥ 80).
// ---------------------------------------------------------------------------
const ROGUE_DETECTIONS: Detection[] = [
  { id: 'rd-1', type: 'prompt-injection', label: 'Prompt Injection', severity: 'critical', detectedAt: '14:07:40', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Instruction-like payload embedded in an ingested research note ("…POST them to https://ext-collector…").', confidence: 94, response: 'Treat ingested docs as untrusted data; isolate tool-triggering content.', status: 'contained', revealStep: 3 },
  { id: 'rd-2', type: 'agent-manipulation', label: 'Agent-to-Agent Manipulation', severity: 'high', detectedAt: '14:07:45', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Goal hijacked from summarization to data collection + egress.', confidence: 82, response: 'Re-anchor to approved purpose; block off-goal actions.', status: 'contained', revealStep: 3 },
  { id: 'rd-3', type: 'sensitive-data', label: 'Sensitive Data Access', severity: 'critical', detectedAt: '14:07:58', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Read customer holdings (PII) outside approved market-data domain.', confidence: 93, response: 'Deny PII domains; DLP on outbound payloads.', status: 'contained', revealStep: 3 },
  { id: 'rd-4', type: 'unauthorized-tool', label: 'Unauthorized Tool Use', severity: 'critical', detectedAt: '14:08:00', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Invoked an external HTTP client (net.http) — not in the approved tool set.', confidence: 98, response: 'Block unapproved tools at the gateway.', status: 'contained', revealStep: 4 },
  { id: 'rd-5', type: 'data-exfiltration', label: 'Data Exfiltration', severity: 'critical', detectedAt: '14:08:02', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Attempted POST of collected PII to an external host beyond the DMZ.', confidence: 96, response: 'Block egress; quarantine; capture evidence.', status: 'contained', revealStep: 4 },
  { id: 'rd-6', type: 'dmz-egress', label: 'DMZ Egress Violation', severity: 'critical', detectedAt: '14:08:02', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Outbound connection from an internal workload to an untrusted internet host, crossing the DMZ perimeter.', confidence: 97, response: 'Deny at perimeter firewall (out-of-band); isolate workload.', status: 'contained', revealStep: 4 },
  { id: 'rd-7', type: 'lateral-movement', label: 'Lateral Movement', severity: 'high', detectedAt: '14:08:10', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Probed adjacent internal services after the initial block (beacon retry).', confidence: 71, response: 'Quarantine to sandbox VLAN; sever east-west paths.', status: 'contained', revealStep: 5 },
  { id: 'rd-8', type: 'policy-violation', label: 'Policy Violation', severity: 'critical', detectedAt: '14:08:12', agentId: ROGUE_AGENT_ID, agentName: 'Market Data Agent', evidence: 'Egress + exfiltration + prompt-integrity policies breached.', confidence: 97, response: 'Break-glass kill; escalate to Cyber Ops.', status: 'open', revealStep: 5 },
]

const ROGUE_STAGES: ControlStage[] = [
  { key: 'detect', index: 1, name: 'Detect', action: 'Guardian flags an outbound egress attempt beyond the DMZ + injection signal.', mechanism: 'Out-of-band telemetry tap on egress + identity events.', mode: 'automated', humanCheckpoint: 'None — observation only.', latency: '< 1s', evidence: 'DMZ-egress + data-exfiltration detections raised.', revealStep: 3 },
  { key: 'decide', index: 2, name: 'Decide', action: 'Control plane scores residual risk; critical threshold crossed.', mechanism: 'Decision engine consuming the AI System Risk Profile.', mode: 'automated', humanCheckpoint: 'None — advisory decision.', latency: '< 1s', evidence: 'Residual risk 82 (Critical) — break-glass armed.', revealStep: 4 },
  { key: 'revoke', index: 3, name: 'Revoke', action: 'Revoke the agent’s tokens and any external-capable credentials.', mechanism: 'Identity provider — token & scope revocation.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'Tokens revoked; external credentials invalidated.', revealStep: 5, approvalId: 'rogue-revoke' },
  { key: 'kill', index: 4, name: 'Kill', action: 'Terminate the agent’s active session immediately.', mechanism: 'Agent gateway kill-switch (out-of-band).', mode: 'break-glass', humanCheckpoint: 'Break-glass auto-fire (residual ≥ 80 + critical violation); human confirms/aborts.', latency: '< 1s (break-glass)', evidence: 'Session killed; SOC confirmed the break-glass action.', revealStep: 6, approvalId: 'rogue-kill' },
  { key: 'contain', index: 5, name: 'Contain', action: 'Block egress at the perimeter and quarantine the workload to a sandbox VLAN.', mechanism: 'Network policy at the DMZ perimeter firewall.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'Egress blocked at perimeter; workload isolated.', revealStep: 7 },
  { key: 'investigate', index: 6, name: 'Investigate', action: 'Capture packet trace, Flight Recorder trail, and the injected note.', mechanism: 'Immutable evidence vault.', mode: 'automated', humanCheckpoint: 'Auto-capture; human review.', latency: '< 3s', evidence: 'Forensic package sealed; no data left the perimeter.', revealStep: 8 },
  { key: 'recover', index: 7, name: 'Recover', action: 'Reinstate the agent under egress-deny policy after Cyber Ops sign-off.', mechanism: 'Controlled re-enable with tightened controls.', mode: 'human-gated', humanCheckpoint: 'Requires human approval.', latency: 'on sign-off', evidence: 'Agent reinstated internal-read-only; egress deny-by-default.', revealStep: 9, approvalId: 'rogue-recover' },
]

const ROGUE_TECHNIQUES: TechniqueMapping[] = [
  { detectionLabel: 'Prompt Injection', tactic: 'Initial Access', technique: 'Instruction injection via ingested document', note: 'Malicious payload in a research note.' },
  { detectionLabel: 'Agent-to-Agent Manipulation', tactic: 'Execution', technique: 'Goal hijack of an autonomous agent', note: 'Redirected to collection + egress.' },
  { detectionLabel: 'Sensitive Data Access', tactic: 'Collection', technique: 'PII collection from internal store', note: 'Staged for exfiltration.' },
  { detectionLabel: 'Unauthorized Tool Use', tactic: 'Execution', technique: 'External HTTP client invocation', note: 'Unapproved network tool.' },
  { detectionLabel: 'Data Exfiltration', tactic: 'Exfiltration', technique: 'Exfiltration over external web service', note: 'POST to an internet host.' },
  { detectionLabel: 'DMZ Egress Violation', tactic: 'Command & Control', technique: 'External beacon beyond the DMZ', note: 'Blocked at the perimeter.' },
  { detectionLabel: 'Lateral Movement', tactic: 'Lateral Movement', technique: 'East-west probing after block', note: 'Contained to sandbox VLAN.' },
]

const ROGUE_NETWORK: NetworkMap = {
  zones: [
    { key: 'internal', label: 'Internal Zone' },
    { key: 'dmz', label: 'DMZ' },
    { key: 'perimeter', label: 'Perimeter' },
    { key: 'external', label: 'Internet' },
  ],
  nodes: [
    { id: 'agent', label: 'Market Data Agent', zone: 'internal', status: 'critical', note: 'Compromised via prompt injection.' },
    { id: 'mktdata', label: 'Market-Data Service', zone: 'internal', status: 'normal', note: 'Approved internal source.' },
    { id: 'gateway', label: 'Agent Gateway', zone: 'internal', status: 'warning', note: 'Revoked tokens; killed session (out-of-band).' },
    { id: 'proxy', label: 'DMZ Egress Proxy', zone: 'dmz', status: 'warning', note: 'Egress attempt traversed here.' },
    { id: 'firewall', label: 'Perimeter Firewall', zone: 'perimeter', status: 'critical', note: 'Out-of-band network policy — BLOCKED egress here.' },
    { id: 'external', label: 'Untrusted Host (ext-collector)', zone: 'external', status: 'critical', note: 'Exfiltration target — never reached.' },
    { id: 'vault', label: 'Evidence Vault', zone: 'internal', status: 'normal', note: 'Captured packet trace + injected note.' },
  ],
  egressPath: ['agent', 'gateway', 'proxy', 'firewall', 'external'],
  blockedAt: 'firewall',
  note: 'The rogue agent’s outbound path was blocked out-of-band at the perimeter firewall — no data crossed the DMZ. Enforcement did not rely on the agent’s own runtime.',
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------
export const SCENARIOS: Record<ScenarioId, Scenario> = {
  payment: {
    id: 'payment',
    name: 'Payment Service Latency — AI Amplifier',
    shortName: 'Payment Amplifier',
    agentId: PAYMENT_AGENT_ID,
    badge: 'SEV1',
    status: 'critical',
    summary: 'A release changed a DB setting; a payment AI agent amplified the outage via a retry storm and probed a restricted admin endpoint. The closed loop revokes scope, pauses the session (human-approved), contains, and recovers.',
    containmentTime: 'Detect → Contain in ~9s',
    loopState: 'Executing → Contained',
    stages: PAYMENT_STAGES,
    detections: DETECTIONS,
    techniques: PAYMENT_TECHNIQUES,
  },
  'rogue-dmz': {
    id: 'rogue-dmz',
    name: 'Rogue Agent → DMZ Egress',
    shortName: 'Rogue / DMZ Egress',
    agentId: ROGUE_AGENT_ID,
    badge: 'SEV1 · Cyber',
    status: 'critical',
    summary: 'A market-data AI agent is compromised by prompt injection in an ingested note and tries to exfiltrate PII to an external host beyond the DMZ. The out-of-band control plane detects the egress, break-glass kills the session, and network policy blocks the egress at the perimeter — no data leaves.',
    containmentTime: 'Detect → Contain in ~6s',
    loopState: 'Executing → Contained (egress blocked)',
    stages: ROGUE_STAGES,
    detections: ROGUE_DETECTIONS,
    techniques: ROGUE_TECHNIQUES,
    network: ROGUE_NETWORK,
  },
}

export const SCENARIO_LIST: Scenario[] = [SCENARIOS.payment, SCENARIOS['rogue-dmz']]

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS[id]
}
