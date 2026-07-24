import { useState } from 'react'
import { Network, ArrowRight } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Dot } from '../components/ui'
import { ScenarioNote } from '../components/ScenarioNote'
import { DEP_NODES, DEP_EDGES, NODE_KIND_LABEL } from '../data/dependency'
import { STATUS_HEX } from '../lib/format'

export default function Dependencies() {
  const [selected, setSelected] = useState<string | null>('database')
  const node = DEP_NODES.find((n) => n.id === selected) ?? null

  const connected = new Set<string>()
  if (selected) {
    DEP_EDGES.forEach((e) => {
      if (e.from === selected) connected.add(e.to)
      if (e.to === selected) connected.add(e.from)
    })
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Incident Commander"
        title="Dependency & Impact Map"
        description="How the impact propagates across services, data, infrastructure, and the AI agent. Red nodes are affected; arrows show the direction of impact."
        right={<span className="text-xs text-slate-400">Synthetic topology</span>}
      />

      <ScenarioNote />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        {/* Graph */}
        <Card anchor="dep-graph" className="overflow-hidden">
          <CardHeader title="Impact Topology" icon={<Network className="h-4 w-4" />} action={
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-critical" />Affected</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-warning" />Degraded</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-normal" />Healthy</span>
            </div>
          } />
          <div className="relative h-[520px] w-full bg-navy-900/40">
            {/* edges */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
                </marker>
                <marker id="arrow-hot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                </marker>
              </defs>
              {DEP_EDGES.map((e, i) => {
                const from = DEP_NODES.find((n) => n.id === e.from)!
                const to = DEP_NODES.find((n) => n.id === e.to)!
                const hot = e.impacted
                const dim = selected && !(connected.has(e.from) && e.to === selected) && !(connected.has(e.to) && e.from === selected) && e.from !== selected && e.to !== selected
                return (
                  <line
                    key={i}
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke={hot ? '#ef4444' : '#334155'}
                    strokeWidth={hot ? 1.6 : 1}
                    strokeDasharray={hot ? '0' : '2 2'}
                    markerEnd={hot ? 'url(#arrow-hot)' : 'url(#arrow)'}
                    vectorEffect="non-scaling-stroke"
                    opacity={dim ? 0.2 : hot ? 0.9 : 0.6}
                  />
                )
              })}
            </svg>

            {/* nodes */}
            {DEP_NODES.map((n) => {
              const isSel = selected === n.id
              const isConn = connected.has(n.id)
              const color = STATUS_HEX[n.status]
              return (
                <button
                  key={n.id}
                  onClick={() => setSelected(n.id)}
                  style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: color }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-navy-850 px-3 py-2 text-left shadow-card transition-all ${
                    isSel ? 'ring-2 ring-accent scale-105' : isConn ? 'ring-1 ring-navy-600' : selected ? 'opacity-70' : ''
                  } hover:scale-105`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                    <span className="whitespace-nowrap text-[11px] font-semibold text-slate-100">{n.label}</span>
                  </div>
                  <div className="mt-0.5 text-[9px] uppercase tracking-wide text-slate-500">{NODE_KIND_LABEL[n.kind]}</div>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Inspector */}
        <div className="space-y-4">
          <Card>
            <CardHeader title="Node Detail" icon={<Dot status={node?.status ?? 'normal'} />} />
            {node ? (
              <div className="space-y-3 p-5">
                <div>
                  <div className="text-base font-semibold text-white">{node.label}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{NODE_KIND_LABEL[node.kind]}</div>
                </div>
                <StatusBadge status={node.status} />
                <p className="text-sm leading-relaxed text-slate-300">{node.note}</p>
                <div className="border-t border-navy-700 pt-3">
                  <div className="stat-label mb-2">Connections</div>
                  <div className="space-y-1.5">
                    {DEP_EDGES.filter((e) => e.from === node.id || e.to === node.id).map((e, i) => {
                      const other = e.from === node.id ? e.to : e.from
                      const otherNode = DEP_NODES.find((n) => n.id === other)!
                      return (
                        <button key={i} onClick={() => setSelected(other)} className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left text-xs text-slate-300 hover:bg-navy-800">
                          <ArrowRight className={`h-3 w-3 ${e.impacted ? 'text-status-critical' : 'text-slate-500'}`} />
                          <span className="flex-1 truncate">{otherNode.label}</span>
                          <span className="text-[10px] text-slate-500">{e.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 text-sm text-slate-400">Select a node to inspect.</div>
            )}
          </Card>

          <Card className="p-4">
            <div className="stat-label mb-2">Exfiltration path</div>
            <p className="text-xs leading-relaxed text-slate-300">
              <span className="text-status-critical">Client Data Store</span> → <span className="text-status-critical">Client Reporting Agent</span> → Agent Gateway → DMZ Egress Proxy → <span className="text-status-critical">Perimeter Firewall (BLOCKED)</span> → offshore host → restricted jurisdiction.
              The upload was denied out-of-band at the perimeter — no client data crossed the boundary.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
