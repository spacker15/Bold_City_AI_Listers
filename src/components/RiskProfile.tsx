import { Link } from 'react-router-dom'
import { Gauge as GaugeIcon, TrendingUp, TrendingDown, Minus, ShieldCheck, ArrowRight } from 'lucide-react'
import type { Agent } from '../data/types'
import { Card, CardHeader, StatusBadge, ScoreBar, InfoTip } from './ui'
import { statusColor } from '../lib/format'
import {
  computeRiskProfile,
  RISK_ALIGNMENT_STATEMENT,
  RISK_EXTENSION_STATEMENT,
  RISK_PROFILE_TOOLTIP,
} from '../lib/riskProfile'

function TrendIcon({ trend }: { trend: number }) {
  if (trend > 0) return <TrendingUp className="h-4 w-4 text-status-critical" />
  if (trend < 0) return <TrendingDown className="h-4 w-4 text-status-normal" />
  return <Minus className="h-4 w-4 text-slate-400" />
}

/** Full AI System Risk Profile panel for an agent. */
export function RiskProfile({ agent }: { agent: Agent }) {
  const p = computeRiskProfile(agent)

  return (
    <Card>
      <CardHeader
        title={
          <span className="inline-flex items-center gap-1.5">
            AI System Risk Profile
            <InfoTip text={RISK_PROFILE_TOOLTIP} />
          </span>
        }
        subtitle="Inherent risk, runtime behavior, likelihood, business impact, control effectiveness, and residual risk."
        icon={<GaugeIcon className="h-4 w-4" />}
        action={<StatusBadge status={p.dimensions[5].status} label={`Residual ${p.residual}`} />}
      />

      <div className="p-5">
        <p className="text-xs leading-relaxed text-slate-400">{RISK_ALIGNMENT_STATEMENT}</p>

        {/* Six labeled dimensions */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {p.dimensions.map((d) => (
            <div
              key={d.key}
              className={`rounded-lg border p-3 ${d.key === 'residual' ? 'border-navy-600 bg-navy-850' : 'border-navy-700 bg-navy-850/40'}`}
            >
              <div className="flex items-center justify-between">
                <span className="stat-label">{d.label}</span>
                <span className={`text-lg font-bold ${statusColor(d.status)}`}>{d.value}</span>
              </div>
              <ScoreBar value={d.value} status={d.status} className="mt-2" />
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-500">{d.higherIsBetter ? 'higher = stronger' : 'higher = riskier'}</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{d.note}</p>
            </div>
          ))}
        </div>

        {/* Risk Trend + Risk-Based Response */}
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg border border-navy-700 bg-navy-850/40 p-3">
            <TrendIcon trend={p.trend} />
            <div>
              <div className="stat-label">Risk Trend</div>
              <div className="text-sm font-semibold text-slate-100">
                {p.trendLabel} <span className={`font-mono ${p.trend > 0 ? 'text-status-critical' : p.trend < 0 ? 'text-status-normal' : 'text-slate-400'}`}>{p.trend > 0 ? '+' : ''}{p.trend}</span>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-navy-700 bg-navy-850/40 p-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
            <div>
              <div className="stat-label">Risk-Based Response</div>
              <div className="text-sm text-slate-200">{p.response}</div>
            </div>
          </div>
        </div>

        {/* Extension into continuous runtime security */}
        <div className="mt-4 rounded-lg border border-accent/30 bg-accent/[0.06] p-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="stat-label text-accent-soft">Extends into continuous runtime security</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{RISK_EXTENSION_STATEMENT}</p>
            </div>
            <Link to="/trust" className="mt-0.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-accent-soft hover:text-accent">
              Trust Indicators <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  )
}

/** Compact profile card for dashboards. */
export function RiskProfileCompact({ agent }: { agent: Agent }) {
  const p = computeRiskProfile(agent)
  return (
    <Card>
      <CardHeader
        title={
          <span className="inline-flex items-center gap-1.5">
            AI System Risk Profile
            <InfoTip text={RISK_PROFILE_TOOLTIP} />
          </span>
        }
        icon={<GaugeIcon className="h-4 w-4" />}
        action={<StatusBadge status={p.dimensions[5].status} label={`Residual ${p.residual}`} />}
      />
      <div className="p-5">
        <p className="text-xs leading-relaxed text-slate-400">{RISK_ALIGNMENT_STATEMENT}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Mini label="Inherent" value={p.inherent} status={p.dimensions[0].status} />
          <Mini label="Runtime Threat" value={p.runtimeThreat} status={p.dimensions[1].status} />
          <Mini label="Likelihood" value={p.likelihood} status={p.dimensions[2].status} />
          <Mini label="Business Impact" value={p.businessImpact} status={p.dimensions[3].status} />
          <Mini label="Control Eff." value={p.controlEffectiveness} status={p.dimensions[4].status} />
          <Mini label="Residual" value={p.residual} status={p.dimensions[5].status} />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-navy-700 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
            <TrendIcon trend={p.trend} /> Risk Trend: {p.trendLabel}
          </span>
          <Link to={`/agents/${agent.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-accent-soft hover:text-accent">
            Full profile <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  )
}

function Mini({ label, value, status }: { label: string; value: number; status: import('../data/types').Status }) {
  return (
    <div className="rounded-lg border border-navy-700 bg-navy-850/40 p-2.5 text-center">
      <div className={`text-lg font-bold ${statusColor(status)}`}>{value}</div>
      <div className="mt-0.5 text-[10px] leading-tight text-slate-400">{label}</div>
    </div>
  )
}
