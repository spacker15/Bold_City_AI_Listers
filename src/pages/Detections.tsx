import { Link } from 'react-router-dom'
import { Radar, ShieldAlert, ArrowUpRight, Crosshair } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Confidence, InfoTip } from '../components/ui'
import { DETECTION_CATALOG } from '../data/detections'
import { getScenario } from '../data/scenarios'
import { useApp } from '../store/AppState'
import { statusColor } from '../lib/format'

const STATUS_LABEL: Record<string, string> = {
  open: 'Open', investigating: 'Investigating', contained: 'Contained', resolved: 'Resolved',
}

export default function Detections() {
  const { step, scenario } = useApp()
  const sc = getScenario(scenario)
  const detections = sc.detections
  const visible = detections.filter((d) => (step === 0 ? true : d.revealStep <= step))
  const byType = new Map(detections.map((d) => [d.type, d]))
  const visibleLabels = new Set(visible.map((d) => d.label))
  const techniques = sc.techniques.filter((t) => step === 0 || visibleLabels.has(t.detectionLabel))

  const counts = {
    critical: visible.filter((d) => d.severity === 'critical').length,
    high: visible.filter((d) => d.severity === 'high').length,
    open: visible.filter((d) => d.status === 'open' || d.status === 'investigating').length,
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Guardian · Runtime Detection"
        title="Policy & Detection Center"
        description="Runtime detections raised against enterprise AI agents. Detection classes are continuously evaluated; active detections carry evidence, confidence, and a recommended response."
        right={<span className="text-xs text-slate-400">{sc.shortName} · {visible.length} active</span>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="p-4"><div className="stat-label">Critical</div><div className="mt-1 text-3xl font-bold text-status-critical">{counts.critical}</div></Card>
        <Card className="p-4"><div className="stat-label">High</div><div className="mt-1 text-3xl font-bold text-status-high">{counts.high}</div></Card>
        <Card className="p-4"><div className="stat-label">Open / Investigating</div><div className="mt-1 text-3xl font-bold text-status-warning">{counts.open}</div></Card>
        <Card className="p-4"><div className="stat-label">Detection classes</div><div className="mt-1 text-3xl font-bold text-white">{DETECTION_CATALOG.length}</div></Card>
      </div>

      {/* Detection class matrix */}
      <Card anchor="detections-list">
        <CardHeader title="Detection Classes" subtitle="Runtime detectors — highlighted classes fired in this scenario." icon={<Radar className="h-4 w-4" />} />
        <div className="grid grid-cols-2 gap-2 p-5 sm:grid-cols-3 lg:grid-cols-5">
          {DETECTION_CATALOG.map((c) => {
            const det = byType.get(c.type)
            const fired = det && (step === 0 || det.revealStep <= step)
            return (
              <div key={c.type} className={`rounded-lg border p-3 ${fired ? 'border-status-critical/40 bg-status-critical/[0.06]' : 'border-navy-700 bg-navy-850/40'}`}>
                <div className="flex items-center justify-between">
                  <span className={`h-2 w-2 rounded-full ${fired ? 'bg-status-critical' : 'bg-slate-600'}`} />
                  {fired && <span className="text-[9px] font-bold uppercase text-status-critical">Firing</span>}
                </div>
                <div className="mt-2 text-xs font-medium text-slate-200">{c.label}</div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Adversary technique mapping */}
      <Card>
        <CardHeader
          title={<span className="inline-flex items-center gap-1.5">Adversary Technique Mapping <InfoTip text="Illustrative, generic technique labels for the Cyber Ops audience. Not a certified mapping to any specific published framework." /></span>}
          subtitle="Each detection related to a generic adversary tactic and technique."
          icon={<Crosshair className="h-4 w-4" />}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-2.5 font-semibold">Detection</th>
                <th className="px-3 py-2.5 font-semibold">Tactic</th>
                <th className="px-3 py-2.5 font-semibold">Technique</th>
                <th className="px-5 py-2.5 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700">
              {techniques.map((t, i) => (
                <tr key={i} className="hover:bg-navy-800">
                  <td className="px-5 py-2.5 font-medium text-slate-100">{t.detectionLabel}</td>
                  <td className="px-3 py-2.5"><span className="pill bg-navy-750 text-slate-200 ring-1 ring-inset ring-navy-600">{t.tactic}</span></td>
                  <td className="px-3 py-2.5 text-slate-300">{t.technique}</td>
                  <td className="px-5 py-2.5 text-xs text-slate-400">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Active detections */}
      <div className="space-y-3">
        {visible.map((d) => (
          <Card key={d.id} className="p-0 animate-fade-in">
            <div className="flex flex-col gap-4 p-5 md:flex-row md:items-start">
              <div className="flex items-start gap-3 md:w-64 md:shrink-0">
                <ShieldAlert className={`mt-0.5 h-5 w-5 ${statusColor(d.severity)}`} />
                <div>
                  <div className="text-sm font-semibold text-slate-100">{d.label}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">{d.detectedAt}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <StatusBadge status={d.severity} />
                    <span className={`text-[11px] font-medium ${d.status === 'open' ? 'text-status-critical' : d.status === 'resolved' ? 'text-status-normal' : 'text-status-warning'}`}>{STATUS_LABEL[d.status]}</span>
                  </div>
                </div>
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <span className="stat-label">Evidence</span>
                  <p className="text-sm text-slate-300">{d.evidence}</p>
                </div>
                <div>
                  <span className="stat-label">Recommended response</span>
                  <p className="text-sm text-slate-300">{d.response}</p>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <Confidence value={d.confidence} />
                  <Link to={`/agents/${d.agentId}`} className="inline-flex items-center gap-1 text-xs text-accent-soft hover:text-accent">
                    {d.agentName} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        ))}
        {visible.length === 0 && (
          <Card className="p-10 text-center text-sm text-slate-400">No detections at this demo step. Advance the scenario.</Card>
        )}
      </div>
    </div>
  )
}
