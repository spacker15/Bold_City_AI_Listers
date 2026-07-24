import { Link } from 'react-router-dom'
import {
  Workflow, ShieldAlert, Cpu, Power, Check, Ban, Lock, Activity, Zap, ArrowRight, UserCheck,
} from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Dot, Metric, InfoTip } from '../components/ui'
import NetworkContainment from './NetworkContainment'
import { useApp } from '../store/AppState'
import { getScenario } from '../data/scenarios'
import { getAgent } from '../data/agents'
import { computeRiskProfile } from '../lib/riskProfile'
import {
  ENFORCEMENT_POINTS, BREAK_GLASS_THRESHOLD, MODE_LABEL, LIFECYCLE,
  OUT_OF_BAND_STATEMENT, HUMAN_ON_LOOP_STATEMENT, CONTROL_TOOLTIP,
  stageRevealed, stageActive, type ControlStage,
} from '../data/controlLoop'

const MODE_CLASS: Record<string, string> = {
  automated: 'bg-status-normal/15 text-status-normal ring-1 ring-inset ring-status-normal/30',
  'human-gated': 'bg-accent/15 text-accent-soft ring-1 ring-inset ring-accent/30',
  'break-glass': 'bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/30',
}

export default function ControlLoop() {
  const { step, scenario, decisions, decide } = useApp()
  const sc = getScenario(scenario)
  const agent = getAgent(sc.agentId)!
  const profile = computeRiskProfile(agent)
  const breakGlass = profile.residual >= BREAK_GLASS_THRESHOLD && agent.policyStatus === 'violation'

  const revealedCount = sc.stages.filter((s) => stageRevealed(s, step)).length

  // Derive a stage's operational status
  function stageStatus(stage: ControlStage): 'locked' | 'awaiting' | 'executed' | 'aborted' {
    if (!stageRevealed(stage, step)) return 'locked'
    const d = stage.approvalId ? decisions[stage.approvalId] : undefined
    if (d === 'rejected') return 'aborted'
    if (stage.mode === 'automated') return 'executed'
    if (stage.mode === 'break-glass') return 'executed' // auto-fires; 'aborted' handled above
    // human-gated
    return d === 'approved' ? 'executed' : 'awaiting'
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Out-of-band control plane"
        title="Closed-Loop AI Security Control"
        description="Detect → Decide → Revoke → Kill → Contain → Investigate → Recover — executed out-of-band, independent of the agent’s own runtime, with humans on the loop."
        right={
          <div className="flex items-center gap-2">
            <StatusBadge status={sc.status} label={sc.badge} />
            <InfoTip text={CONTROL_TOOLTIP} />
          </div>
        }
      />

      {/* Scenario + out-of-band statement */}
      <Card className="border-accent/30 bg-accent/[0.06]">
        <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center">
          <Workflow className="h-6 w-6 shrink-0 text-accent-soft" />
          <div className="flex-1">
            <div className="text-sm font-semibold text-white">{sc.name}</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{sc.summary}</p>
          </div>
          <Link to={`/agents/${agent.id}`} className="btn-ghost shrink-0 text-xs">Investigate agent <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
        <div className="border-t border-accent/20 px-5 py-3">
          <p className="text-[11px] leading-relaxed text-slate-400">{OUT_OF_BAND_STATEMENT}</p>
        </div>
      </Card>

      {/* Near-real-time metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-4"><Metric label="Loop state" value={<span className="text-base">{sc.loopState}</span>} sub={`${revealedCount}/7 stages`} status={sc.status} icon={<Activity className="h-4 w-4" />} /></Card>
        <Card className="p-4"><Metric label="Containment time" value={<span className="text-base">{sc.containmentTime}</span>} sub="near-real-time, out-of-band" /></Card>
        <Card className="p-4"><Metric label="Residual risk" value={profile.residual} sub={`trend ${profile.trend > 0 ? '+' : ''}${profile.trend}`} status={sc.status} /></Card>
        <Card className={`p-4 ${breakGlass ? 'border-status-critical/40' : ''}`}>
          <Metric
            label="Break-glass"
            value={<span className={breakGlass ? 'text-status-critical' : 'text-slate-300'}>{breakGlass ? 'ARMED' : 'Standby'}</span>}
            sub={`threshold ≥ ${BREAK_GLASS_THRESHOLD} + critical violation`}
            icon={<Zap className="h-4 w-4" />}
          />
        </Card>
      </div>

      {/* Out-of-band architecture strip */}
      <Card>
        <CardHeader title="Out-of-band architecture" subtitle="Enforcement never depends on the agent’s own runtime." icon={<Cpu className="h-4 w-4" />} />
        <div className="grid gap-3 p-5 lg:grid-cols-[1fr_auto_1.4fr]">
          <div className="rounded-xl border border-navy-700 bg-navy-850/50 p-4">
            <div className="stat-label mb-2">In-band · Agent Runtime</div>
            <div className="flex flex-wrap gap-2">
              <span className="pill bg-navy-750 text-slate-200 ring-1 ring-inset ring-navy-600">{agent.name}</span>
              <span className="pill bg-navy-750 text-slate-300 ring-1 ring-inset ring-navy-600">Tools</span>
              <span className="pill bg-navy-750 text-slate-300 ring-1 ring-inset ring-navy-600">Prompts</span>
            </div>
            <p className="mt-3 text-[11px] text-slate-500">The agent cannot disable or evade the control plane — it does not run there.</p>
          </div>
          <div className="hidden items-center justify-center lg:flex">
            <div className="flex flex-col items-center text-[10px] uppercase tracking-wide text-slate-500">
              <span>telemetry ↑</span>
              <div className="my-1 h-16 border-l border-dashed border-navy-600" />
              <span>enforce ↓</span>
            </div>
          </div>
          <div className="rounded-xl border border-accent/30 bg-accent/[0.05] p-4">
            <div className="stat-label mb-2 text-accent-soft">Out-of-band · Sentinel Control Plane</div>
            <div className="grid grid-cols-2 gap-2">
              {ENFORCEMENT_POINTS.map((p) => (
                <span key={p.key} className="inline-flex items-center gap-1.5 rounded-lg bg-navy-850 px-2 py-1.5 text-[11px] text-slate-200 ring-1 ring-inset ring-navy-700">
                  <p.icon className="h-3.5 w-3.5 text-accent-soft" /> {p.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* 7-stage lifecycle */}
      <Card anchor="control-lifecycle">
        <CardHeader
          title="Response Lifecycle"
          subtitle={LIFECYCLE.join(' → ')}
          icon={<Workflow className="h-4 w-4" />}
          action={<span className="text-xs text-slate-400">{step === 0 ? 'Full loop' : `Demo step ${step}/10`}</span>}
        />
        <div className="grid gap-3 p-5 md:grid-cols-2 xl:grid-cols-3">
          {sc.stages.map((stage) => {
            const status = stageStatus(stage)
            const active = stageActive(stage, step)
            const locked = status === 'locked'
            return (
              <div
                key={stage.key}
                className={`rounded-xl border p-4 transition-colors ${
                  locked ? 'border-navy-700 bg-navy-850/30 opacity-60'
                  : status === 'aborted' ? 'border-slate-600 bg-navy-850/40'
                  : active ? 'border-accent/50 bg-accent/[0.06]'
                  : 'border-navy-700 bg-navy-850/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-navy-750 text-xs font-bold text-slate-300">{stage.index}</span>
                    <span className="text-sm font-semibold text-slate-100">{stage.name}</span>
                    {active && <Dot status="info" pulse />}
                  </div>
                  <span className={`pill ${MODE_CLASS[stage.mode]}`}>{MODE_LABEL[stage.mode]}</span>
                </div>

                {locked ? (
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500"><Lock className="h-3.5 w-3.5" /> Reveals during the demo</div>
                ) : (
                  <>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{stage.action}</p>
                    <div className="mt-2 space-y-1 text-[11px] text-slate-500">
                      <div><span className="text-slate-400">Enforcement:</span> {stage.mechanism}</div>
                      <div><span className="text-slate-400">Latency:</span> {stage.latency}</div>
                      <div><span className="text-slate-400">Human:</span> {stage.humanCheckpoint}</div>
                    </div>

                    {/* status / evidence / controls */}
                    <div className="mt-3 border-t border-navy-700 pt-2.5">
                      {status === 'executed' && (
                        <div className="flex items-start gap-1.5 text-[11px] text-status-normal"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {stage.evidence}</div>
                      )}
                      {status === 'aborted' && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400"><Ban className="h-3.5 w-3.5" /> Stage aborted by a human.</div>
                      )}
                      {status === 'awaiting' && stage.approvalId && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-accent-soft"><ShieldAlert className="h-3.5 w-3.5" /> Awaiting human approval</span>
                          <span className="flex items-center gap-1">
                            <button onClick={() => decide(stage.approvalId!, 'approved')} className="btn-success !px-2 !py-1 text-[11px]"><Check className="h-3 w-3" /> Approve</button>
                            <button onClick={() => decide(stage.approvalId!, 'rejected')} className="btn-ghost !px-2 !py-1 text-[11px] text-status-critical"><Ban className="h-3 w-3" /> Abort</button>
                          </span>
                        </div>
                      )}
                      {stage.mode === 'break-glass' && status === 'executed' && (
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-status-critical"><Zap className="h-3 w-3" /> Break-glass fired</span>
                          {stage.approvalId && decisions[stage.approvalId] !== 'rejected' && (
                            <button onClick={() => decide(stage.approvalId!, 'rejected')} className="btn-ghost !px-2 !py-1 text-[11px]">Abort</button>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Network / DMZ containment (Contain stage) — folded in from the former Network tab */}
      {sc.network && <NetworkContainment embedded />}

      {/* Kill-switch / enforcement console + human-on-the-loop */}
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader title="Kill-Switch / Enforcement Console" subtitle="Out-of-band control points — armed until their stage fires." icon={<Power className="h-4 w-4" />} />
          <div className="divide-y divide-navy-700">
            {ENFORCEMENT_POINTS.map((p) => {
              const stage = sc.stages.find((s) => s.key === p.linkedStage)
              const triggered = stage ? stageRevealed(stage, step) : false
              const aborted = stage?.approvalId ? decisions[stage.approvalId] === 'rejected' : false
              const state = !triggered ? 'Armed' : aborted ? 'Aborted' : 'Triggered'
              const stateStatus = !triggered ? 'warning' : aborted ? 'normal' : 'critical'
              return (
                <div key={p.key} className="flex items-center gap-3 px-5 py-3">
                  <p.icon className={`h-4 w-4 ${triggered && !aborted ? 'text-status-critical' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-100">{p.label}</div>
                    <div className="text-[11px] text-slate-500">{p.action} · {p.latency} · {p.mode === 'automated' ? 'automated' : 'human-gated'}</div>
                  </div>
                  <StatusBadge status={stateStatus as 'warning' | 'critical' | 'normal'} label={state} />
                </div>
              )
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="Human-on-the-Loop" subtitle="Speed with governance." icon={<UserCheck className="h-4 w-4" />} />
          <div className="space-y-3 p-5">
            <p className="text-xs leading-relaxed text-slate-300">{HUMAN_ON_LOOP_STATEMENT}</p>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg bg-navy-850 p-2.5 ring-1 ring-inset ring-status-normal/30">
                <div className="font-semibold text-status-normal">Automated</div>
                <div className="text-slate-400">Detect · Decide · Revoke · Contain</div>
              </div>
              <div className="rounded-lg bg-navy-850 p-2.5 ring-1 ring-inset ring-accent/30">
                <div className="font-semibold text-accent-soft">Human-gated</div>
                <div className="text-slate-400">Kill · Recover (or break-glass)</div>
              </div>
            </div>
            <Link to="/actions" className="btn-ghost w-full text-xs">Action Center — approval ledger &amp; audit trail <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
