import { Link } from 'react-router-dom'
import { Radar, ShieldAlert, ArrowUpRight } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Confidence } from '../components/ui'
import { DETECTIONS, DETECTION_CATALOG } from '../data/detections'
import { useApp } from '../store/AppState'
import { statusColor } from '../lib/format'

const STATUS_LABEL: Record<string, string> = {
  open: 'Open', investigating: 'Investigating', contained: 'Contained', resolved: 'Resolved',
}

export default function Detections() {
  const { step } = useApp()
  const visible = DETECTIONS.filter((d) => (step === 0 ? true : d.revealStep <= step))
  const byType = new Map(DETECTIONS.map((d) => [d.type, d]))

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
        description="Runtime detections raised against enterprise AI agents. Ten detection classes are continuously evaluated; active detections carry evidence, confidence, and a recommended response."
        right={<span className="text-xs text-slate-400">{visible.length} active detections</span>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="p-4"><div className="stat-label">Critical</div><div className="mt-1 text-3xl font-bold text-status-critical">{counts.critical}</div></Card>
        <Card className="p-4"><div className="stat-label">High</div><div className="mt-1 text-3xl font-bold text-status-high">{counts.high}</div></Card>
        <Card className="p-4"><div className="stat-label">Open / Investigating</div><div className="mt-1 text-3xl font-bold text-status-warning">{counts.open}</div></Card>
        <Card className="p-4"><div className="stat-label">Detection classes</div><div className="mt-1 text-3xl font-bold text-white">10</div></Card>
      </div>

      {/* Detection class matrix */}
      <Card>
        <CardHeader title="Detection Classes" subtitle="Ten runtime detectors — highlighted classes fired during this incident." icon={<Radar className="h-4 w-4" />} />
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
