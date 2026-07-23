import { Link } from 'react-router-dom'
import { Waypoints, ShieldX, ArrowRight, Ban, Lock } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Dot, InfoTip } from '../components/ui'
import { useApp } from '../store/AppState'
import { getScenario } from '../data/scenarios'
import type { NetNode } from '../data/scenarios'
import { CONTROL_TOOLTIP } from '../data/controlLoop'

const ZONE_ACCENT: Record<NetNode['zone'], string> = {
  internal: 'border-navy-600',
  dmz: 'border-status-warning/40',
  perimeter: 'border-status-critical/50',
  external: 'border-slate-600',
}

export default function NetworkContainment() {
  const { scenario, step } = useApp()
  const sc = getScenario(scenario)
  const net = sc.network

  if (!net) {
    return (
      <div className="space-y-6">
        <SectionHeading
          eyebrow="Closed-Loop Control"
          title="Network & DMZ Containment"
          description="Perimeter and egress containment for the active scenario."
        />
        <Card className="p-8 text-center">
          <Waypoints className="mx-auto h-8 w-8 text-slate-500" />
          <p className="mt-3 text-sm text-slate-300">The <span className="font-semibold">{sc.shortName}</span> scenario has no external-egress path — perimeter controls are nominal.</p>
          <p className="mt-1 text-xs text-slate-500">Switch to <span className="text-slate-300">Scenario B · Rogue / DMZ Egress</span> in the demo bar to see out-of-band network containment.</p>
          <Link to="/control-loop" className="btn-ghost mt-4 inline-flex text-xs">Back to Control Loop <ArrowRight className="h-3.5 w-3.5" /></Link>
        </Card>
      </div>
    )
  }

  // egress path is "attempted" once the demo has revealed the detect stage (step>=3) or when idle
  const egressAttempted = step === 0 || step >= 3
  const blockedIndex = net.egressPath.indexOf(net.blockedAt)

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Closed-Loop Control · Contain"
        title="Network & DMZ Containment"
        description="The rogue agent’s outbound path is blocked out-of-band at the perimeter — enforcement does not depend on the agent’s runtime."
        right={<div className="flex items-center gap-2"><StatusBadge status="critical" label="Egress blocked" /><InfoTip text={CONTROL_TOOLTIP} /></div>}
      />

      {/* Zone map */}
      <Card>
        <CardHeader
          title="Egress Path — Internal → DMZ → Perimeter → Internet"
          subtitle={net.note}
          icon={<Waypoints className="h-4 w-4" />}
        />
        <div className="overflow-x-auto p-5">
          <div className="grid min-w-[720px] grid-cols-4 gap-3">
            {net.zones.map((z) => (
              <div key={z.key} className={`rounded-xl border ${ZONE_ACCENT[z.key]} bg-navy-850/40 p-3`}>
                <div className="stat-label mb-2 text-center">{z.label}</div>
                <div className="space-y-2">
                  {net.nodes.filter((n) => n.zone === z.key).map((n) => (
                    <div key={n.id} className={`rounded-lg border bg-navy-850 p-2.5 ${n.id === net.blockedAt ? 'border-status-critical/60' : 'border-navy-700'}`}>
                      <div className="flex items-center gap-1.5">
                        <Dot status={n.status} pulse={n.id === net.blockedAt} />
                        <span className="text-xs font-semibold text-slate-100">{n.label}</span>
                      </div>
                      <p className="mt-1 text-[10px] leading-relaxed text-slate-400">{n.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Egress path trace */}
          <div className="mt-5 rounded-xl border border-navy-700 bg-navy-900/40 p-4">
            <div className="stat-label mb-3">Attempted egress trace</div>
            <div className="flex flex-wrap items-center gap-2">
              {net.egressPath.map((id, i) => {
                const node = net.nodes.find((n) => n.id === id)!
                const isBlock = id === net.blockedAt
                const pastBlock = blockedIndex >= 0 && i > blockedIndex
                const reached = egressAttempted && !pastBlock
                return (
                  <div key={id} className="flex items-center gap-2">
                    <span className={`pill ${
                      isBlock ? 'bg-status-critical/15 text-status-critical ring-1 ring-inset ring-status-critical/40'
                      : reached ? 'bg-navy-750 text-slate-200 ring-1 ring-inset ring-navy-600'
                      : 'bg-navy-850 text-slate-500 ring-1 ring-inset ring-navy-700'
                    }`}>
                      {isBlock && <ShieldX className="h-3 w-3" />}
                      {pastBlock && <Lock className="h-3 w-3" />}
                      {node.label}
                    </span>
                    {i < net.egressPath.length - 1 && (
                      <ArrowRight className={`h-4 w-4 ${i >= blockedIndex ? 'text-status-critical' : 'text-slate-500'}`} />
                    )}
                  </div>
                )
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-status-critical">
              <Ban className="h-4 w-4" /> Blocked out-of-band at the <span className="font-semibold">Perimeter Firewall</span> — no data crossed the DMZ.
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-status-normal/30 bg-status-normal/[0.05] p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-status-normal"><ShieldX className="h-4 w-4" /> Contain — out-of-band</div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Network policy at the perimeter blocked the outbound connection and quarantined the workload to a sandbox VLAN. The agent could not disable this control — it runs in the control plane, not the agent runtime.
          </p>
        </Card>
        <Card className="p-5">
          <div className="stat-label mb-2">Next in the loop</div>
          <div className="flex flex-wrap gap-2">
            <Link to="/control-loop" className="btn-ghost text-xs">Control Loop <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link to="/detections" className="btn-ghost text-xs">Detections & techniques</Link>
            <Link to={`/agents/${sc.agentId}`} className="btn-ghost text-xs">Rogue agent detail</Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
