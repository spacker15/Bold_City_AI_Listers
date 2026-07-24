import { Link } from 'react-router-dom'
import { Bot, ArrowUpRight, Grid3x3 } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, ScoreBar, InfoTip } from '../components/ui'
import { AGENTS, fleetSummary } from '../data/agents'
import { statusColor, riskLevel, statusBg } from '../lib/format'
import { computeRiskProfile, RISK_PROFILE_TOOLTIP } from '../lib/riskProfile'

const HEAT_DIMS = [
  { key: 'inherent', label: 'Inherent' },
  { key: 'runtime', label: 'Runtime' },
  { key: 'likelihood', label: 'Likely' },
  { key: 'impact', label: 'Impact' },
  { key: 'control', label: 'Control' },
  { key: 'residual', label: 'Residual' },
] as const

export default function AgentFleet() {
  const fleet = fleetSummary()
  const sorted = [...AGENTS].sort((a, b) => b.riskScore - a.riskScore)
  const heat = sorted.map((a) => ({ agent: a, profile: computeRiskProfile(a) }))

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Guardian"
        title="AI Agent Fleet"
        description="Runtime monitoring of every enterprise AI agent — purpose, ownership, risk, activity vs. baseline, policy status, and behavior drift."
      />

      {/* Roll-up */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="p-4"><div className="stat-label">Total Agents</div><div className="mt-1 text-3xl font-bold text-white">{fleet.total}</div></Card>
        <Card className="p-4"><div className="stat-label">Normal</div><div className="mt-1 text-3xl font-bold text-status-normal">{fleet.normal}</div></Card>
        <Card className="p-4"><div className="stat-label">Warning</div><div className="mt-1 text-3xl font-bold text-status-warning">{fleet.warning}</div></Card>
        <Card className="p-4"><div className="stat-label">Critical</div><div className="mt-1 text-3xl font-bold text-status-critical">{fleet.critical}</div></Card>
      </div>

      {/* Fleet risk heatmap */}
      <Card>
        <CardHeader
          title={<span className="inline-flex items-center gap-1.5">Fleet Risk Heatmap <InfoTip text={RISK_PROFILE_TOOLTIP} /></span>}
          subtitle="AI System Risk Profile across the fleet — rogue/critical agents stand out at a glance."
          icon={<Grid3x3 className="h-4 w-4" />}
        />
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[640px] border-separate border-spacing-1 text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-slate-500">
                <th className="px-2 py-1 text-left font-semibold">Agent</th>
                {HEAT_DIMS.map((d) => <th key={d.key} className="px-2 py-1 text-center font-semibold">{d.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {heat.map(({ agent, profile }) => (
                <tr key={agent.id}>
                  <td className="max-w-[180px] truncate px-2 py-1">
                    <Link to={`/agents/${agent.id}`} className="text-xs font-medium text-slate-200 hover:text-accent-soft">{agent.name}</Link>
                  </td>
                  {profile.dimensions.map((dim) => (
                    <td key={dim.key} className="px-1 py-1">
                      <div className={`flex h-9 items-center justify-center rounded-md text-xs font-bold ${statusBg(dim.status)}`} title={`${dim.label}: ${dim.value}`}>
                        {dim.value}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span>Scale:</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-status-normal" /> low</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-status-warning" /> warning</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-status-high" /> high</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-status-critical" /> critical</span>
            <span className="text-slate-500">· Control Effectiveness is higher-is-better.</span>
          </div>
        </div>
      </Card>

      <Card anchor="fleet-register">
        <CardHeader title="Fleet Register" subtitle={`${AGENTS.length} agents under Guardian monitoring`} icon={<Bot className="h-4 w-4" />} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-2.5 font-semibold">Agent</th>
                <th className="px-3 py-2.5 font-semibold">Owner</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">Risk</th>
                <th className="px-3 py-2.5 font-semibold">Actions today</th>
                <th className="px-3 py-2.5 font-semibold">Drift</th>
                <th className="px-3 py-2.5 font-semibold">Policy</th>
                <th className="px-3 py-2.5 font-semibold">Last activity</th>
                <th className="px-5 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700">
              {sorted.map((a) => {
                const lvl = riskLevel(a.riskScore)
                const over = a.actionsToday > a.baselineActions
                return (
                  <tr key={a.id} className="group hover:bg-navy-800">
                    <td className="px-5 py-3">
                      <Link to={`/agents/${a.id}`} className="font-medium text-slate-100 hover:text-accent-soft">{a.name}</Link>
                      <div className="max-w-[240px] truncate text-[11px] text-slate-500">{a.purpose}</div>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-400">{a.owner}</td>
                    <td className="px-3 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-7 font-mono font-semibold ${statusColor(lvl.status)}`}>{a.riskScore}</span>
                        <div className="w-16"><ScoreBar value={a.riskScore} status={lvl.status} /></div>
                      </div>
                    </td>
                    <td className="px-3 py-3 font-mono text-xs">
                      <span className={over ? 'text-status-critical' : 'text-slate-300'}>{a.actionsToday}</span>
                      <span className="text-slate-600"> / {a.baselineActions}</span>
                    </td>
                    <td className="px-3 py-3 font-mono text-xs text-slate-300">{a.driftScore}</td>
                    <td className="px-3 py-3">
                      <span className={`text-xs font-medium capitalize ${
                        a.policyStatus === 'violation' ? 'text-status-critical' : a.policyStatus === 'warning' ? 'text-status-warning' : 'text-status-normal'
                      }`}>{a.policyStatus}</span>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-400">{a.lastActivity}</td>
                    <td className="px-5 py-3">
                      <Link to={`/agents/${a.id}`} className="inline-flex items-center gap-1 text-xs text-accent-soft opacity-0 transition-opacity group-hover:opacity-100">
                        Open <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
