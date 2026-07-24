import { CheckCircle2, Circle, Map } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge } from '../components/ui'

interface Phase {
  key: string
  title: string
  tag: string
  status: 'current' | 'planned'
  blurb: string
  items: string[]
}

const PHASES: Phase[] = [
  {
    key: 'prototype',
    title: 'Prototype',
    tag: 'This build',
    status: 'current',
    blurb: 'The demonstrated capability set — business-aware AI runtime security around one clear incident.',
    items: [
      'Incident intelligence & correlation',
      'AI runtime security & detections',
      'Business impact engine',
      'Business-aware risk scoring',
      'Closed-loop response',
      'Automated audience reports',
      'Ticketing integration',
    ],
  },
  {
    key: 'phase2',
    title: 'Phase 2 — Enterprise Integration',
    tag: 'Next',
    status: 'planned',
    blurb: 'Connect Sentinel AI to the live enterprise control and identity fabric.',
    items: [
      'Live ServiceNow and Jira connectors',
      'SIEM/SOAR integration',
      'CMDB synchronization',
      'SSO',
      'RBAC',
      'Multi-region support',
    ],
  },
  {
    key: 'phase3',
    title: 'Phase 3 — AI Governance',
    tag: 'Planned',
    status: 'planned',
    blurb: 'Govern the full lifecycle of enterprise AI agents and models.',
    items: [
      'Agent inventory',
      'Ownership registry',
      'Asset discovery',
      'Lifecycle governance',
      'Model registry integration',
      'Policy management',
    ],
  },
  {
    key: 'phase4',
    title: 'Phase 4 — Predictive Runtime Intelligence',
    tag: 'Planned',
    status: 'planned',
    blurb: 'Move from detection to prediction across the agent fleet.',
    items: [
      'Advanced baselining',
      'Attack-path analysis',
      'Blast-radius prediction',
      'Cross-agent correlation',
      'Predictive incident risk',
    ],
  },
  {
    key: 'phase5',
    title: 'Phase 5 — Enterprise Resilience',
    tag: 'Planned',
    status: 'planned',
    blurb: 'Prove and report operational resilience continuously.',
    items: [
      'Continuous control validation',
      'Board scorecards',
      'Operational-resilience reporting',
      'Simulation and testing',
      'Cross-business benchmarking',
    ],
  },
]

export default function Roadmap() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Roadmap"
        title="Product Roadmap"
        description="What the prototype delivers today, and how Sentinel AI would grow into an enterprise platform. Everything beyond Phase 1 is a roadmap item, not current functionality."
        right={<StatusBadge status="warning" label="Prototype scope: Phase 1" />}
      />

      <div data-present="roadmap-phases" className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {PHASES.map((p) => {
          const current = p.status === 'current'
          return (
            <Card key={p.key} className={current ? 'border-accent/40' : ''}>
              <CardHeader
                title={p.title}
                subtitle={p.blurb}
                icon={<Map className="h-4 w-4" />}
                action={
                  <span className={`pill ${current ? 'bg-status-normal/15 text-status-normal ring-1 ring-inset ring-status-normal/30' : 'bg-gold/15 text-gold-soft ring-1 ring-inset ring-gold/30'}`}>
                    {p.tag}
                  </span>
                }
              />
              <ul className="space-y-2 p-5">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    {current ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-normal" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          )
        })}
      </div>

      <p className="text-xs text-slate-500">
        Roadmap items are illustrative and not commitments. Deliberately out of scope for this prototype: enterprise-wide AI discovery,
        shadow-AI detection, digital-twin simulation, predictive behavior modeling, advanced compliance mapping, AI memory analysis, cost
        analytics, an AI marketplace, full production authentication, enterprise-scale data retention, a large integration catalog, and
        production-ready regulatory submissions.
      </p>
    </div>
  )
}
