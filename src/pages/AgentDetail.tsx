import { Link, useParams } from 'react-router-dom'
import {
  Bot, ShieldAlert, Wrench, Database, KeyRound, Activity, MessageSquare, FileOutput,
  UserCheck, AlertOctagon, Sparkles, Video, ShieldCheck, ArrowLeft,
} from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Gauge, KeyVal, ScoreBar } from '../components/ui'
import { RiskProfile } from '../components/RiskProfile'
import { getAgent } from '../data/agents'
import { overallTrust } from '../data/agents'
import { riskBreakdown } from '../lib/risk'
import { statusColor, riskLevel } from '../lib/format'

export default function AgentDetail() {
  const { id } = useParams()
  const agent = getAgent(id ?? '')

  if (!agent) {
    return (
      <div className="space-y-4">
        <SectionHeading title="Agent not found" />
        <Link to="/agents" className="btn-ghost"><ArrowLeft className="h-4 w-4" /> Back to Fleet</Link>
      </div>
    )
  }

  const lvl = riskLevel(agent.riskScore)
  const breakdown = riskBreakdown(agent)
  const trust = overallTrust(agent.trust)
  const over = Math.round((agent.actionsToday / agent.baselineActions) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/agents" className="inline-flex items-center gap-1 hover:text-slate-200"><ArrowLeft className="h-3.5 w-3.5" /> Agent Fleet</Link>
        <span>/</span><span className="text-slate-300">{agent.name}</span>
      </div>

      <SectionHeading
        eyebrow="AI Guardian · Agent Detail"
        title={agent.name}
        description={agent.purpose}
        right={<div className="flex items-center gap-2"><StatusBadge status={agent.status} /><StatusBadge status={lvl.status} label={`Risk ${lvl.label}`} /></div>}
      />

      {/* Risk explanation banner */}
      <Card anchor="agent-identity" className="border-status-critical/30 bg-status-critical/[0.06]">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <ShieldAlert className="h-6 w-6 shrink-0 text-status-critical" />
          <p className="flex-1 text-sm leading-relaxed text-slate-200">{agent.riskExplanation}</p>
          <Link to="/actions" className="btn-danger shrink-0">Review Recommended Action</Link>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Identity */}
        <Card>
          <CardHeader title="Identity & Ownership" icon={<Bot className="h-4 w-4" />} />
          <dl className="p-5">
            <KeyVal k="Agent ID" v={<span className="font-mono text-xs">{agent.id}</span>} />
            <KeyVal k="Owner" v={agent.owner} />
            <KeyVal k="Purpose" v={agent.purpose} />
            <KeyVal k="Policy status" v={<span className={`capitalize ${agent.policyStatus === 'violation' ? 'text-status-critical' : agent.policyStatus === 'warning' ? 'text-status-warning' : 'text-status-normal'}`}>{agent.policyStatus}</span>} />
            <KeyVal k="Recommended action" v={<span className="text-status-critical">{agent.recommendedAction}</span>} />
          </dl>
        </Card>

        {/* Risk gauge + breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader title="Risk Score" subtitle="Transparent, rule-based scoring — contributing factors shown below." icon={<Activity className="h-4 w-4" />} action={<StatusBadge status={lvl.status} label={lvl.label} />} />
          <div className="flex flex-col gap-6 p-5 sm:flex-row">
            <div className="flex flex-col items-center">
              <Gauge value={agent.riskScore} label="Risk" invert />
              <div className="mt-2 text-center text-xs text-slate-400">Normalized 0–100</div>
            </div>
            <div className="flex-1 space-y-2.5">
              {breakdown.map(({ factor }) => (
                <div key={factor.key}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">{factor.label}</span>
                    <span className="font-mono text-slate-400">{Math.min(factor.points, factor.max)}<span className="text-slate-600">/{factor.max}</span></span>
                  </div>
                  <ScoreBar value={Math.min(factor.points, factor.max)} max={factor.max} status={factor.points >= factor.max * 0.7 ? 'critical' : factor.points >= factor.max * 0.4 ? 'warning' : 'normal'} className="mt-1" />
                  <div className="mt-0.5 text-[10px] text-slate-500">{factor.note}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* AI System Risk Profile */}
      <RiskProfile agent={agent} />

      {/* Behavior baseline vs current */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Baseline Behavior" icon={<Activity className="h-4 w-4 text-status-normal" />} />
          <div className="p-5 text-sm leading-relaxed text-slate-300">{agent.baselineBehavior}</div>
        </Card>
        <Card className="border-status-high/30">
          <CardHeader title="Current Behavior" icon={<Activity className="h-4 w-4 text-status-high" />} action={<span className={`font-mono text-xs ${over > 200 ? 'text-status-critical' : 'text-status-warning'}`}>{over}% of baseline</span>} />
          <div className="p-5 text-sm leading-relaxed text-slate-300">{agent.currentBehavior}</div>
        </Card>
      </div>

      {/* Permissions / tools / data */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Approved Tools" icon={<Wrench className="h-4 w-4" />} />
          <div className="flex flex-wrap gap-2 p-5">
            {agent.approvedTools.map((t) => <span key={t} className="pill bg-navy-750 font-mono text-[11px] text-slate-200 ring-1 ring-inset ring-navy-600">{t}</span>)}
          </div>
        </Card>
        <Card>
          <CardHeader title="Approved Data Domains" icon={<Database className="h-4 w-4" />} />
          <div className="flex flex-wrap gap-2 p-5">
            {agent.approvedDomains.map((d) => <span key={d} className="pill bg-navy-750 text-[11px] text-slate-200 ring-1 ring-inset ring-navy-600">{d}</span>)}
          </div>
        </Card>
        <Card>
          <CardHeader title="Current Permissions" icon={<KeyRound className="h-4 w-4" />} />
          <div className="flex flex-wrap gap-2 p-5">
            {agent.currentPermissions.map((p) => <span key={p} className="pill bg-navy-750 font-mono text-[11px] text-slate-200 ring-1 ring-inset ring-navy-600">{p}</span>)}
          </div>
        </Card>
      </div>

      {/* Violations */}
      {agent.violations.length > 0 && (
        <Card className="border-status-critical/30">
          <CardHeader title="Policy Violations" subtitle={`${agent.violations.length} open`} icon={<AlertOctagon className="h-4 w-4 text-status-critical" />} />
          <div className="divide-y divide-navy-700">
            {agent.violations.map((v) => (
              <div key={v.id} className="flex items-start gap-3 px-5 py-3">
                <StatusBadge status={v.severity} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-slate-100">{v.policy}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{v.detail}</div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-slate-500">{v.detectedAt}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tool calls */}
      <Card>
        <CardHeader title="Recent Tool Calls" icon={<Wrench className="h-4 w-4" />} action={<Link to="/flight-recorder" className="inline-flex items-center gap-1 text-xs text-accent-soft hover:text-accent"><Video className="h-3.5 w-3.5" /> Flight Recorder</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-2.5 font-semibold">Time</th>
                <th className="px-3 py-2.5 font-semibold">Tool</th>
                <th className="px-3 py-2.5 font-semibold">Endpoint</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">Approved</th>
                <th className="px-5 py-2.5 font-semibold">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700">
              {agent.recentToolCalls.map((c) => (
                <tr key={c.id} className={c.status === 'blocked' ? 'bg-status-critical/[0.06]' : ''}>
                  <td className="px-5 py-2.5 font-mono text-xs text-slate-400">{c.time}</td>
                  <td className="px-3 py-2.5 font-mono text-xs text-slate-200">{c.tool}</td>
                  <td className="px-3 py-2.5 font-mono text-xs text-slate-300">{c.endpoint}</td>
                  <td className="px-3 py-2.5">
                    <span className={`text-xs font-medium ${
                      c.status === 'ok' ? 'text-status-normal' : c.status === 'blocked' ? 'text-status-critical' : 'text-status-warning'
                    }`}>{c.status}</span>
                  </td>
                  <td className="px-3 py-2.5">{c.approved ? <span className="text-xs text-status-normal">yes</span> : <span className="text-xs text-status-critical">blocked</span>}</td>
                  <td className="px-5 py-2.5 text-xs text-slate-400">{c.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Prompts / outputs / approvals */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Recent Prompts" icon={<MessageSquare className="h-4 w-4" />} />
          <ul className="space-y-2 p-5">
            {agent.recentPrompts.map((p, i) => <li key={i} className="rounded-lg bg-navy-850 p-2.5 text-xs leading-relaxed text-slate-300">{p}</li>)}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Recent Outputs" icon={<FileOutput className="h-4 w-4" />} />
          <ul className="space-y-2 p-5">
            {agent.recentOutputs.map((o, i) => <li key={i} className="rounded-lg bg-navy-850 p-2.5 text-xs leading-relaxed text-slate-300">{o}</li>)}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Human Approvals" icon={<UserCheck className="h-4 w-4" />} />
          {agent.humanApprovals.length > 0 ? (
            <ul className="divide-y divide-navy-700">
              {agent.humanApprovals.map((h, i) => (
                <li key={i} className="px-5 py-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-100">{h.action}</span>
                    <span className="text-status-normal">{h.decision}</span>
                  </div>
                  <div className="mt-0.5 text-slate-500">{h.approver} · {h.time}</div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-5 text-xs text-slate-400">No human approvals required in this window.</div>
          )}
        </Card>
      </div>

      {/* Footer actions */}
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/trust" className="btn-ghost"><ShieldCheck className="h-4 w-4" /> Trust Indicators ({trust}/100)</Link>
        <Link to="/flight-recorder" className="btn-ghost"><Video className="h-4 w-4" /> Replay in Flight Recorder</Link>
        <Link to="/actions" className="btn-primary"><Sparkles className="h-4 w-4" /> Recommended Actions</Link>
      </div>
    </div>
  )
}
