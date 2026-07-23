import { Link } from 'react-router-dom'
import { Bot, ArrowUpRight } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, ScoreBar } from '../components/ui'
import { AGENTS, fleetSummary } from '../data/agents'
import { statusColor, riskLevel } from '../lib/format'

export default function AgentFleet() {
  const fleet = fleetSummary()
  const sorted = [...AGENTS].sort((a, b) => b.riskScore - a.riskScore)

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

      <Card>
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
