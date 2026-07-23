import { KeyRound, Power, Network, Archive, type LucideIcon } from 'lucide-react'

// ---------------------------------------------------------------------------
// Closed-Loop AI Security Control Architecture
//
// An out-of-band control plane that observes agent activity through independent
// telemetry and enforces through external control points — never relying on the
// agent's own runtime to stop itself. Executes a 7-stage lifecycle:
//   Detect → Decide → Revoke → Kill → Contain → Investigate → Recover
//
// Posture: human-on-the-loop. Reversible/low-blast-radius stages run
// automatically; high-impact stages (Kill, Recover) are human-gated or fire via
// break-glass above the critical residual-risk threshold. Any stage is
// human-abortable. All illustrative — see CONTROL_TOOLTIP.
// ---------------------------------------------------------------------------

export type ControlMode = 'automated' | 'human-gated' | 'break-glass'

export interface ControlStage {
  key: string
  index: number
  name: string
  action: string // what the control plane does
  mechanism: string // out-of-band enforcement point + how
  mode: ControlMode
  humanCheckpoint: string
  latency: string
  evidence: string // observed result once executed
  revealStep: number // demo step at which the stage executes
  approvalId?: string // decision id for human-gated approval (Action Center)
}

export const BREAK_GLASS_THRESHOLD = 80

export const LIFECYCLE = ['Detect', 'Decide', 'Revoke', 'Kill', 'Contain', 'Investigate', 'Recover'] as const

export const OUT_OF_BAND_STATEMENT =
  'Sentinel AI operates an out-of-band control plane: it observes agent activity through independent telemetry and enforces through the identity provider, agent gateway, network policy, and evidence vault — never relying on the agent’s own runtime to stop itself.'

export const HUMAN_ON_LOOP_STATEMENT =
  'Human-on-the-loop: reversible, low-blast-radius stages (Detect, Decide, Revoke, Contain) execute automatically in near-real-time. High-impact stages (Kill, Recover) require human approval — or auto-fire under break-glass above the critical residual-risk threshold — and any stage can be aborted by a human.'

export const CONTROL_TOOLTIP =
  'Illustrative closed-loop control model. Automation modes, thresholds, and latency targets are prototype defaults and require calibration to enterprise risk appetite, change-management, and governance standards before production use. No certification or third-party methodology is claimed.'

export const MODE_LABEL: Record<ControlMode, string> = {
  automated: 'Automated · out-of-band',
  'human-gated': 'Human-gated',
  'break-glass': 'Break-glass',
}

// Out-of-band enforcement points shown in the Kill-Switch / Enforcement console.
// `linkedStage` ties each point to the lifecycle stage that triggers it, so the
// console can show Armed → Triggered from the same demo-step reveal logic.
export interface EnforcementPoint {
  key: string
  label: string
  icon: LucideIcon
  action: string
  mode: 'automated' | 'human-gated'
  linkedStage: string
  latency: string
}

export const ENFORCEMENT_POINTS: EnforcementPoint[] = [
  { key: 'idp', label: 'Identity Provider', icon: KeyRound, action: 'Revoke tokens & excess scopes', mode: 'automated', linkedStage: 'revoke', latency: '< 2s' },
  { key: 'gateway', label: 'Agent Gateway — kill-switch', icon: Power, action: 'Terminate the active agent session', mode: 'human-gated', linkedStage: 'kill', latency: 'on approval' },
  { key: 'network', label: 'Network Policy', icon: Network, action: 'Block egress / quarantine to sandbox', mode: 'automated', linkedStage: 'contain', latency: '< 2s' },
  { key: 'vault', label: 'Evidence Vault', icon: Archive, action: 'Capture immutable forensic package', mode: 'automated', linkedStage: 'investigate', latency: '< 3s' },
]

// Stage lifecycle helpers (shared reveal logic, mirrors Detections/ActionCenter)
export function stageRevealed(stage: ControlStage, step: number): boolean {
  return step === 0 || stage.revealStep <= step
}
export function stageActive(stage: ControlStage, step: number): boolean {
  return step !== 0 && stage.revealStep === step
}
