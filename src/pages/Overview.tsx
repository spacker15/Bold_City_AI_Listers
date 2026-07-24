import { Link } from 'react-router-dom'
import {
  Activity, AppWindow, Server, Shield, Bot, Users, ArrowRight, TrendingDown, TrendingUp, ChevronRight,
} from 'lucide-react'
import { Workflow } from 'lucide-react'
import { Card, CardHeader, Gauge, SectionHeading, StatusBadge, ScoreBar, Confidence, Dot } from '../components/ui'
import { RiskProfileCompact } from '../components/RiskProfile'
import { TicketStatusCard } from '../components/TicketStatus'
import { REPORTS, REPORT_TRIGGERS } from '../data/reports'
import { FileText } from 'lucide-react'
import { getScenario } from '../data/scenarios'
import { HEALTH_DOMAINS, INCIDENT, APPLICATIONS } from '../data/incident'
import { fleetSummary, getAgent, PRIMARY_AGENT_ID } from '../data/agents'
import { RECOMMENDATIONS } from '../data/recommendations'
import { statusColor } from '../lib/format'
import { useApp } from '../store/AppState'

const ICONS: Record<string, typeof Activity> = {
  enterprise: Activity, applications: AppWindow, infrastructure: Server,
  cloud: Server, cyber: Shield, 'ai-agents': Bot, customer: Users,
}

export default function Overview() {
  const fleet = fleetSummary()
  const topAgent = getAgent(PRIMARY_AGENT_ID)!
  const enterprise = HEALTH_DOMAINS[0]
  const domains = HEALTH_DOMAINS.slice(1)
  const { step, scenario } = useApp()
  const sc = getScenario(scenario)
  const topRecs = RECOMMENDATIONS.filter((r) => r.requiresApproval).slice(0, 3)

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Executive Overview"
        title="Enterprise Operating Picture"
        description="One place to understand what happened, why it happened, what the AI did, and what should happen next."
        right={<StatusBadge status="warning" label="1 active SEV1" />}
      />

      {/* Top band: enterprise health + key numbers */}
      <div data-present="overview-health" className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="flex items-center gap-5 p-5">
          <Gauge value={enterprise.score} label="Health" />
          <div>
            <div className="stat-label">Enterprise Health</div>
            <div className={`text-lg font-bold ${statusColor(enterprise.status)}`}>
              {enterprise.status === 'normal' ? 'Stable' : 'Degraded'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-status-critical">
              <TrendingDown className="h-3.5 w-3.5" /> {enterprise.trend} pts vs prior hour
            </div>
            <p className="mt-2 text-xs text-slate-400">{enterprise.detail}</p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <QuickStat label="Active Incidents" value="1" sub="SEV1 · data exfiltration" tone="critical" />
          <QuickStat label="Critical Applications" value={String(APPLICATIONS.filter((a) => a.status === 'critical').length)} sub="Client Reporting Service" tone="critical" />
          <QuickStat label="Active AI Agents" value={String(fleet.total)} sub="under Guardian" tone="normal" />
          <QuickStat label="Agents Normal" value={String(fleet.normal)} tone="normal" />
          <QuickStat label="Agents Warning" value={String(fleet.warning)} tone="warning" />
          <QuickStat label="Agents Critical" value={String(fleet.critical)} tone="critical" />
        </div>
      </div>

      {/* Health domain cards */}
      <div>
        <div className="mb-3 stat-label">Domain Health</div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {domains.map((d) => {
            const Icon = ICONS[d.key] ?? Activity
            return (
              <Card key={d.key} hover className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <Icon className="h-4 w-4 text-slate-400" />
                  <Dot status={d.status} pulse={d.status === 'critical'} />
                </div>
                <div className="stat-label">{d.label}</div>
                <div className={`mt-0.5 text-2xl font-bold ${statusColor(d.status)}`}>{d.score}</div>
                <ScoreBar value={d.score} status={d.status} className="mt-2" />
                <div className={`mt-2 flex items-center gap-1 text-[11px] ${d.trend < 0 ? 'text-status-critical' : 'text-status-normal'}`}>
                  {d.trend < 0 ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                  {d.trend > 0 ? '+' : ''}{d.trend}
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Closed-loop control status */}
      <Card className="border-accent/25">
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 ring-1 ring-inset ring-accent/40">
              <Workflow className="h-5 w-5 text-accent-soft" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Closed-Loop Control — {sc.shortName}</div>
              <div className="text-xs text-slate-400">Out-of-band · Detect → Decide → Revoke → Kill → Contain → Investigate → Recover</div>
            </div>
          </div>
          <div className="flex flex-1 flex-wrap items-center gap-2 sm:justify-end">
            <StatusBadge status={sc.status} label={sc.loopState} />
            <span className="pill bg-navy-750 text-slate-300 ring-1 ring-inset ring-navy-600">{sc.containmentTime}</span>
            <Link to="/control-loop" className="btn-ghost text-xs">Open Control Loop <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </Card>

      {/* AI System Risk Profile — highest-risk agent */}
      <RiskProfileCompact agent={topAgent} />

      {/* Current incident + recommendations (highest-risk agent is covered by the Risk Profile card above) */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Current incident */}
        <Card>
          <CardHeader title="Current Incident" icon={<Activity className="h-4 w-4" />} action={<StatusBadge status="critical" label={INCIDENT.severity} />} />
          <div className="space-y-3 p-5">
            <div>
              <Link to="/incident" className="text-base font-semibold text-white hover:text-accent-soft">
                {INCIDENT.title}
              </Link>
              <div className="mt-0.5 text-xs text-slate-400">{INCIDENT.region} · {INCIDENT.durationMin} min</div>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{INCIDENT.summary}</p>
            <div className="flex items-center justify-between border-t border-navy-700 pt-3">
              <Confidence value={INCIDENT.confidence} />
              <Link to="/incident" className="inline-flex items-center gap-1 text-xs font-semibold text-accent-soft hover:text-accent">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Card>

        {/* Top recommended actions */}
        <Card>
          <CardHeader title="Top Recommended Actions" icon={<Shield className="h-4 w-4" />} action={<span className="text-xs text-slate-400">requires approval</span>} />
          <div className="divide-y divide-navy-700">
            {topRecs.map((r) => (
              <Link key={r.id} to="/actions" className="flex items-start gap-3 px-5 py-3 transition-colors hover:bg-navy-800">
                <Dot status={r.severity === 'critical' ? 'critical' : 'high'} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-slate-100">{r.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{r.confidence}% confidence · {r.category}</div>
                </div>
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              </Link>
            ))}
          </div>
          <div className="border-t border-navy-700 p-3">
            <Link to="/actions" className="btn-ghost w-full text-xs">Open Action Center</Link>
          </div>
        </Card>
      </div>

      {/* Ticket status + report readiness */}
      <div className="grid gap-4 lg:grid-cols-2">
        <TicketStatusCard />

        <Card>
          <CardHeader
            title="Report Readiness"
            icon={<FileText className="h-4 w-4" />}
            action={<Link to="/reports" className="text-xs font-semibold text-accent-soft hover:text-accent">Open Reports</Link>}
          />
          <div className="p-5">
            <div className="grid grid-cols-2 gap-2">
              {REPORTS.map((r) => {
                const ready = REPORT_TRIGGERS.some((t) => t.reports.includes(r.id) && step >= t.revealStep)
                return (
                  <Link
                    key={r.id}
                    to="/reports"
                    className="flex items-center justify-between gap-2 rounded-lg bg-navy-850/60 px-3 py-2 text-xs transition-colors hover:bg-navy-800"
                  >
                    <span className="truncate text-slate-200">{r.label}</span>
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ready ? 'bg-status-normal' : 'bg-slate-600'}`} />
                  </Link>
                )
              })}
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Six audience reports from one evidence set. Green = auto-triggered by the current incident stage.
            </p>
          </div>
        </Card>
      </div>

      {step > 0 && (
        <div className="rounded-xl border border-accent/30 bg-accent/10 px-5 py-3 text-sm text-accent-soft animate-fade-in">
          Demo scenario in progress — step {step} of 10. Follow the Unified Timeline to watch detection → correlation → resolution.
        </div>
      )}
    </div>
  )
}

function QuickStat({
  label, value, sub, tone,
}: {
  label: string; value: string; sub?: string; tone: 'normal' | 'warning' | 'critical'
}) {
  const color = tone === 'critical' ? 'text-status-critical' : tone === 'warning' ? 'text-status-warning' : 'text-white'
  return (
    <Card className="p-4">
      <div className="stat-label">{label}</div>
      <div className={`mt-1 text-3xl font-bold ${color}`}>{value}</div>
      {sub && <div className="mt-0.5 text-[11px] text-slate-400">{sub}</div>}
    </Card>
  )
}
