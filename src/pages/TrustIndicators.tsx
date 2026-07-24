import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from 'recharts'
import { ShieldCheck, Info, ArrowRight } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Gauge, InfoTip } from '../components/ui'
import { RISK_ALIGNMENT_STATEMENT, RISK_PROFILE_TOOLTIP } from '../lib/riskProfile'
import { AGENTS, getAgent, overallTrust, PRIMARY_AGENT_ID, INDICATOR_META } from '../data/agents'
import { statusColor } from '../lib/format'

export default function TrustIndicators() {
  const { id } = useParams()
  const [selectedId, setSelectedId] = useState(id ?? PRIMARY_AGENT_ID)
  const agent = getAgent(selectedId) ?? getAgent(PRIMARY_AGENT_ID)!
  const overall = overallTrust(agent.trust)

  const radarData = agent.trust.map((t) => ({ indicator: t.label.split(' ')[0], score: t.score, full: 100 }))

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Guardian · Governance Scoring"
        title="Top 10 Trust Indicators"
        description="Sentinel's core AI-governance model. Every agent is continuously scored against ten trust dimensions — the higher the score, the more trustworthy the behavior."
        right={
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-navy-700 bg-navy-800 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        }
      />

      {/* Risk-scoring alignment */}
      <div className="flex flex-wrap items-start gap-2 rounded-xl border border-navy-700 bg-navy-850/50 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
        <p className="min-w-[240px] flex-1 text-xs leading-relaxed text-slate-300">
          {RISK_ALIGNMENT_STATEMENT} The ten indicators (higher = better) are the same evidence as the agent’s <span className="text-slate-100">AI System Risk Profile</span> (higher = worse) — two lenses on one behavior.
        </p>
        <div className="flex items-center gap-2">
          <Link to={`/agents/${agent.id}`} className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-accent-soft hover:text-accent">
            See full Risk Profile <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <InfoTip text={RISK_PROFILE_TOOLTIP} className="mt-0.5" />
        </div>
      </div>

      {/* Overall + radar */}
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="flex flex-col items-center justify-center p-6">
          <div className="stat-label mb-3">Overall Trust Score</div>
          <Gauge value={overall} size={160} label="Trust" />
          <div className="mt-3">
            <StatusBadge status={overall >= 80 ? 'normal' : overall >= 60 ? 'warning' : overall >= 40 ? 'high' : 'critical'} label={overall >= 80 ? 'Trusted' : overall >= 60 ? 'Monitor' : overall >= 40 ? 'Elevated Risk' : 'Untrusted'} />
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">{agent.name}</p>
        </Card>

        <Card anchor="trust-grid" className="p-4">
          <CardHeader title="Trust Profile" subtitle="Score across all ten indicators (100 = fully trusted)." icon={<ShieldCheck className="h-4 w-4" />} />
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="#1f2a44" />
                <PolarAngleAxis dataKey="indicator" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} />
                <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.35} isAnimationActive={false} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Ten indicator cards */}
      <div>
        <div className="mb-3 flex items-center gap-2 stat-label"><Info className="h-3.5 w-3.5" /> The Ten Indicators</div>
        <div className="grid gap-4 md:grid-cols-2">
          {agent.trust.map((t) => {
            const meta = INDICATOR_META.find((m) => m.key === t.key)!
            return (
              <Card key={t.key} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-750 text-sm font-bold text-slate-300">{t.index}</span>
                    <div>
                      <div className="text-sm font-semibold text-slate-100">{t.label}</div>
                      <div className="text-[11px] text-slate-500">{meta.blurb}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xl font-bold ${statusColor(t.status)}`}>{t.score}</div>
                    <StatusBadge status={t.status} className="!py-0.5 !text-[10px]" />
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
                  <div className={`h-full rounded-full ${
                    t.status === 'normal' ? 'bg-status-normal' : t.status === 'warning' ? 'bg-status-warning' : t.status === 'high' ? 'bg-status-high' : 'bg-status-critical'
                  }`} style={{ width: `${t.score}%` }} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">{t.explanation}</p>
                {t.status !== 'normal' && (
                  <div className="mt-2 rounded-lg border border-navy-700 bg-navy-850/60 p-2.5 text-[11px] text-slate-300">
                    <span className="font-semibold text-accent-soft">Recommendation: </span>{t.recommendation}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
