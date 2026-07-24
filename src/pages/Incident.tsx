import { Link } from 'react-router-dom'
import { Clock, MapPin, Users, Sparkles, Crosshair, GitBranch, AppWindow } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, KeyVal, Confidence } from '../components/ui'
import { ScenarioNote } from '../components/ScenarioNote'
import { TicketStatusCard } from '../components/TicketStatus'
import { INCIDENT, APPLICATIONS } from '../data/incident'
import { statusColor } from '../lib/format'

export default function Incident() {
  const affected = APPLICATIONS.filter((a) => a.status !== 'normal')

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Incident Commander"
        title={INCIDENT.title}
        description="Single active major incident. Correlated across applications, infrastructure, cyber, AI agents, and business impact."
        right={
          <div className="flex items-center gap-2">
            <StatusBadge status="critical" label={INCIDENT.severity} />
            <StatusBadge status="warning" label={INCIDENT.status} />
          </div>
        }
      />

      <ScenarioNote />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Facts */}
        <Card anchor="incident-detail" className="lg:col-span-2">
          <CardHeader title="Incident Detail" subtitle={INCIDENT.id} icon={<Crosshair className="h-4 w-4" />} action={<Confidence value={INCIDENT.confidence} />} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 p-5 sm:grid-cols-3">
            <KeyVal k="Severity" v={<span className={statusColor('critical')}>{INCIDENT.severity}</span>} />
            <KeyVal k="Start time" v="09:08 UTC · 2026-07-23" />
            <KeyVal k="Duration" v={<span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-slate-500" />{INCIDENT.durationMin} min</span>} />
            <KeyVal k="Affected region" v={<span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-slate-500" />{INCIDENT.region}</span>} />
            <KeyVal k="Incident owner" v={INCIDENT.owner} />
            <KeyVal k="Current phase" v={INCIDENT.phase} />
            <KeyVal k="Estimated customer impact" v={INCIDENT.estimatedCustomerImpact} />
            <KeyVal k="Current business impact" v={INCIDENT.businessImpact} />
            <KeyVal k="Confidence score" v={`${INCIDENT.confidence}%`} />
          </dl>
          <div className="border-t border-navy-700 px-5 py-4">
            <div className="stat-label mb-2">Affected applications</div>
            <div className="flex flex-wrap gap-2">
              {INCIDENT.affectedApps.map((a) => (
                <span key={a} className="pill bg-navy-750 text-slate-200 ring-1 ring-inset ring-navy-600">
                  <AppWindow className="h-3 w-3" /> {a}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* AI summary + teams */}
        <div className="space-y-4">
          <Card className="border-accent/30 bg-accent/[0.06]">
            <CardHeader title="AI-Generated Summary" icon={<Sparkles className="h-4 w-4" />} action={<span className="text-[10px] font-semibold uppercase tracking-wide text-accent-soft">Sentinel AI</span>} />
            <div className="p-5">
              <p className="text-sm leading-relaxed text-slate-200">{INCIDENT.summary}</p>
              <div className="mt-3 flex items-center gap-2 border-t border-accent/20 pt-3 text-[11px] text-slate-400">
                Grounded in: release log · DB metrics · Guardian detections · customer signals
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Participating Teams" icon={<Users className="h-4 w-4" />} />
            <div className="flex flex-wrap gap-2 p-5">
              {INCIDENT.teams.map((t) => (
                <span key={t} className="pill bg-navy-750 text-slate-200 ring-1 ring-inset ring-navy-600">{t}</span>
              ))}
            </div>
          </Card>

          <TicketStatusCard />
        </div>
      </div>

      {/* Affected apps table */}
      <Card>
        <CardHeader title="Affected & Degraded Services" subtitle={`${affected.length} services impacted`} icon={<AppWindow className="h-4 w-4" />} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-2.5 font-semibold">Service</th>
                <th className="px-3 py-2.5 font-semibold">Tier</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">P95 latency</th>
                <th className="px-3 py-2.5 font-semibold">Error rate</th>
                <th className="px-3 py-2.5 font-semibold">Availability</th>
                <th className="px-5 py-2.5 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700">
              {APPLICATIONS.map((a) => (
                <tr key={a.id} className="hover:bg-navy-800">
                  <td className="px-5 py-2.5 font-medium text-slate-100">{a.name}</td>
                  <td className="px-3 py-2.5 capitalize text-slate-400">{a.tier}</td>
                  <td className="px-3 py-2.5"><StatusBadge status={a.status} /></td>
                  <td className={`px-3 py-2.5 font-mono ${a.latencyMs > 1000 ? 'text-status-critical' : a.latencyMs > 400 ? 'text-status-warning' : 'text-slate-300'}`}>{a.latencyMs}ms</td>
                  <td className={`px-3 py-2.5 font-mono ${a.errorRate > 3 ? 'text-status-critical' : a.errorRate > 1 ? 'text-status-warning' : 'text-slate-300'}`}>{a.errorRate}%</td>
                  <td className="px-3 py-2.5 font-mono text-slate-300">{a.availability}%</td>
                  <td className="px-5 py-2.5 text-xs text-slate-400">{a.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link to="/timeline" className="btn-ghost"><GitBranch className="h-4 w-4" /> View Unified Timeline</Link>
        <Link to="/root-cause" className="btn-ghost"><Crosshair className="h-4 w-4" /> Root Cause Analysis</Link>
        <Link to="/actions" className="btn-primary">Go to Action Center</Link>
      </div>
    </div>
  )
}
