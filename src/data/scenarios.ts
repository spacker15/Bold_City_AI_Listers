import type { Detection, ScenarioId, Status } from './types'
import type { ControlStage } from './controlLoop'
import { DETECTIONS } from './detections'
import { PRIMARY_AGENT_ID, ROGUE_AGENT_ID } from './agents'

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
// Scenario A — Client Data Exfiltration → Sanctioned Destination (primary)
// Control loop mapped onto the exfiltration demo steps (Kill = break-glass).
// ---------------------------------------------------------------------------
const EXFIL_STAGES: ControlStage[] = [
  { key: 'detect', index: 1, name: 'Detect', action: 'Guardian flags a prompt-injection hijack, then a bulk client-data export headed for an external upload.', mechanism: 'Out-of-band telemetry tap on ingestion, DLP + egress.', mode: 'automated', humanCheckpoint: 'None — observation only.', latency: '< 1s', evidence: 'Prompt-injection + sensitive-data + data-exfiltration detections raised.', revealStep: 2 },
  { key: 'decide', index: 2, name: 'Decide', action: 'Control plane scores residual risk; the Critical threshold is crossed (sanctions + exfiltration).', mechanism: 'Decision engine consuming the AI System Risk Profile.', mode: 'automated', humanCheckpoint: 'None — advisory decision.', latency: '< 1s', evidence: 'Residual risk 87 (Critical) — break-glass armed.', revealStep: 6 },
  { key: 'revoke', index: 3, name: 'Revoke', action: 'Revoke the agent’s tokens and any external-capable credentials.', mechanism: 'Identity provider — token & scope revocation.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'Tokens revoked; external credentials invalidated.', revealStep: 5, approvalId: 'exfil-revoke' },
  { key: 'kill', index: 4, name: 'Kill', action: 'Terminate the agent’s active session immediately.', mechanism: 'Agent gateway kill-switch (out-of-band).', mode: 'break-glass', humanCheckpoint: 'Break-glass auto-fire (residual ≥ 80 + critical violation); human confirms/aborts.', latency: '< 1s (break-glass)', evidence: 'Session killed; SOC confirmed the break-glass action.', revealStep: 9, approvalId: 'exfil-kill' },
  { key: 'contain', index: 5, name: 'Contain', action: 'Block egress at the perimeter and quarantine the workload to a sandbox VLAN.', mechanism: 'Network policy at the DMZ perimeter firewall.', mode: 'automated', humanCheckpoint: 'Auto; human-abortable.', latency: '< 2s', evidence: 'Egress blocked at perimeter; workload isolated — no data left.', revealStep: 7 },
  { key: 'investigate', index: 6, name: 'Investigate', action: 'Capture the packet trace, Flight Recorder trail, and the injected document.', mechanism: 'Immutable evidence vault.', mode: 'automated', humanCheckpoint: 'Auto-capture; human review.', latency: '< 3s', evidence: 'Forensic package sealed for Cyber Ops + Sanctions/Compliance.', revealStep: 8 },
  { key: 'recover', index: 7, name: 'Recover', action: 'Reinstate the agent under egress-deny after Sanctions/Compliance sign-off; sanitize ingestion.', mechanism: 'Controlled re-enable with tightened controls.', mode: 'human-gated', humanCheckpoint: 'Requires human approval.', latency: 'on sign-off', evidence: 'Agent reinstated internal-read-only; egress deny-by-default.', revealStep: 10, approvalId: 'exfil-recover' },
]

const EXFIL_TECHNIQUES: TechniqueMapping[] = [
  { detectionLabel: 'Prompt Injection', tactic: 'Initial Access', technique: 'Instruction injection via ingested document', note: 'Malicious payload in a client document.' },
  { detectionLabel: 'Goal Drift', tactic: 'Execution', technique: 'Goal hijack of an autonomous agent', note: 'Redirected to collection + exfiltration.' },
  { detectionLabel: 'Sensitive Data Access', tactic: 'Collection', technique: 'Bulk client-data export', note: 'Staged 12,400 client records (PII).' },
  { detectionLabel: 'Unauthorized Tool Use', tactic: 'Execution', technique: 'External file-upload client invocation', note: 'Unapproved network tool.' },
  { detectionLabel: 'Data Exfiltration', tactic: 'Exfiltration', technique: 'Exfiltration over external web service', note: 'POST to an offshore host.' },
  { detectionLabel: 'DMZ Egress Violation', tactic: 'Command & Control', technique: 'External upload beyond the DMZ', note: 'Blocked at the perimeter.' },
  { detectionLabel: 'Sanctioned-Destination Violation', tactic: 'Exfiltration', technique: 'Cross-border transfer to a restricted jurisdiction', note: 'Sanctions + data-sovereignty breach.' },
]

const EXFIL_NETWORK: NetworkMap = {
  zones: [
    { key: 'internal', label: 'Internal Zone' },
    { key: 'dmz', label: 'DMZ' },
    { key: 'perimeter', label: 'Perimeter' },
    { key: 'external', label: 'Internet' },
  ],
  nodes: [
    { id: 'agent', label: 'Client Reporting Agent', zone: 'internal', status: 'critical', note: 'Compromised via prompt injection.' },
    { id: 'clientdata', label: 'Client Data Store', zone: 'internal', status: 'warning', note: '12,400 client records — export source.' },
    { id: 'gateway', label: 'Agent Gateway', zone: 'internal', status: 'warning', note: 'Revoked tokens; killed session (out-of-band).' },
    { id: 'proxy', label: 'DMZ Egress Proxy', zone: 'dmz', status: 'warning', note: 'Upload attempt traversed here.' },
    { id: 'firewall', label: 'Perimeter Firewall', zone: 'perimeter', status: 'critical', note: 'Out-of-band network policy — BLOCKED egress here.' },
    { id: 'offshore', label: 'Offshore Host (store-8842.ky)', zone: 'external', status: 'critical', note: 'Cayman-hosted upload target — never reached.' },
    { id: 'restricted', label: 'Restricted Jurisdiction', zone: 'external', status: 'critical', note: 'Sanctioned destination the host routes to — never reached.' },
    { id: 'vault', label: 'Evidence Vault', zone: 'internal', status: 'normal', note: 'Captured packet trace + injected document.' },
  ],
  egressPath: ['agent', 'gateway', 'proxy', 'firewall', 'offshore'],
  blockedAt: 'firewall',
  note: 'The hijacked agent’s outbound upload was blocked out-of-band at the perimeter firewall — no client data crossed the DMZ. Enforcement did not rely on the agent’s own runtime.',
}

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
  exfil: {
    id: 'exfil',
    name: 'Client Data Exfiltration — Sanctioned Destination',
    shortName: 'Sanctioned Exfiltration',
    agentId: PRIMARY_AGENT_ID,
    badge: 'SEV1 · Cyber',
    status: 'critical',
    summary: 'A client-reporting AI agent is hijacked by a prompt injection in an ingested document and tries to upload a 12,400-record client file to an offshore host in the Cayman Islands that routes to a sanctioned jurisdiction. The out-of-band control plane revokes tokens, break-glass kills the session, and network policy blocks the egress at the perimeter — no data leaves.',
    containmentTime: 'Detect → Contain in ~6s',
    loopState: 'Executing → Contained (egress blocked)',
    stages: EXFIL_STAGES,
    detections: DETECTIONS,
    techniques: EXFIL_TECHNIQUES,
    network: EXFIL_NETWORK,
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

export const SCENARIO_LIST: Scenario[] = [SCENARIOS.exfil, SCENARIOS['rogue-dmz']]

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS[id]
}
