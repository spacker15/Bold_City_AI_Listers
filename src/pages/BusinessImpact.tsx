import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell,
} from 'recharts'
import { TrendingUp, Clock, ShieldCheck, Info } from 'lucide-react'
import { Card, CardHeader, SectionHeading } from '../components/ui'
import { BUSINESS_METRICS, BEFORE_AFTER } from '../data/flightRecorder'

const RESPONSIBLE_AI = [
  { title: 'Human oversight', body: 'High-impact actions require documented human approval.' },
  { title: 'Explainability', body: 'Every recommendation carries rationale, evidence, and confidence.' },
  { title: 'Auditability', body: '100% of agent actions captured in the Flight Recorder.' },
  { title: 'Data minimization', body: 'Agents are denied access outside approved data domains.' },
  { title: 'Permission boundaries', body: 'Out-of-scope tool calls blocked at the gateway.' },
  { title: 'Confidence scoring', body: 'Conclusions are scored, never asserted as certain.' },
  { title: 'Policy enforcement', body: 'Runtime detectors enforce ten policy classes continuously.' },
  { title: 'Role-based access', body: 'Views tailored to responders, governance, and executives.' },
  { title: 'Secure logging', body: 'Immutable, timestamped audit trail for every decision.' },
  { title: 'Transparent recommendations', body: 'Potential consequences shown before any action.' },
]

export default function BusinessImpact() {
  const totalManual = BEFORE_AFTER.reduce((s, d) => s + d.manual, 0)
  const totalSentinel = BEFORE_AFTER.reduce((s, d) => s + d.sentinel, 0)

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Measurable Business Impact"
        title="Business Value"
        description="What Sentinel AI changes for a major incident — faster triage, faster resolution, less manual reporting, and complete AI-agent auditability."
        right={
          <span className="pill bg-status-warning/15 text-status-warning ring-1 ring-inset ring-status-warning/30">
            <Info className="h-3.5 w-3.5" /> Illustrative prototype estimates
          </span>
        }
      />

      {/* Metric tiles */}
      <div data-present="impact-metrics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BUSINESS_METRICS.map((m) => (
          <Card key={m.key} className="p-4">
            <div className="stat-label">{m.label}</div>
            <div className={`mt-1 text-2xl font-bold ${m.positive ? 'text-status-normal' : 'text-status-critical'}`}>{m.value}</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{m.sub}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Time comparison chart */}
        <Card>
          <CardHeader
            title="Investigation Time — Manual vs. Sentinel AI"
            subtitle={`Total: ${totalManual} min → ${totalSentinel} min (~${Math.round((1 - totalSentinel / totalManual) * 100)}% faster)`}
            icon={<Clock className="h-4 w-4" />}
          />
          <div className="h-[300px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BEFORE_AFTER} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2a44" />
                <XAxis dataKey="phase" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#1f2a44' }} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="m" />
                <Tooltip
                  contentStyle={{ background: '#0e1424', border: '1px solid #1f2a44', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#e2e8f0' }} cursor={{ fill: 'rgba(59,130,246,0.08)' }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="manual" name="Manual" fill="#64748b" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="sentinel" name="Sentinel AI" fill="#3b82f6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Headline numbers */}
        <Card>
          <CardHeader title="Headline Outcomes" icon={<TrendingUp className="h-4 w-4" />} />
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-b-xl bg-navy-700">
            <Headline value="45 → 8 min" label="Investigation time" />
            <Headline value="82%" label="Triage-time reduction" />
            <Headline value="25%" label="Projected MTTR improvement" />
            <Headline value="60%" label="Less status-reporting effort" />
            <Headline value="100%" label="AI-action auditability" />
            <Headline value="< 1s" label="Unauthorized-action detection" />
          </div>
        </Card>
      </div>

      {/* Responsible AI grid */}
      <Card>
        <CardHeader title="Responsible AI Controls" subtitle="Ten controls embedded across the platform." icon={<ShieldCheck className="h-4 w-4" />} />
        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {RESPONSIBLE_AI.map((c) => (
            <div key={c.title} className="rounded-lg border border-navy-700 bg-navy-850/40 p-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-status-normal" />
                <span className="text-xs font-semibold text-slate-100">{c.title}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{c.body}</p>
            </div>
          ))}
        </div>
      </Card>

      <p className="text-center text-xs text-slate-500">
        All figures on this page are <span className="text-slate-400">illustrative prototype estimates</span> using synthetic data — not measured production results.
      </p>
    </div>
  )
}

function Headline({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-navy-800 p-4">
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">{label}</div>
    </div>
  )
}
