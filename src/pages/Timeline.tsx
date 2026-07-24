import { useState } from 'react'
import { GitBranch, Filter } from 'lucide-react'
import { Card, SectionHeading, StatusBadge } from '../components/ui'
import { TIMELINE, LANE_META } from '../data/timeline'
import type { TimelineLane } from '../data/types'
import { RELATIONSHIP_META } from '../lib/correlation'
import { statusDot } from '../lib/format'
import { useApp } from '../store/AppState'

export default function Timeline() {
  const { step } = useApp()
  const [lane, setLane] = useState<TimelineLane | 'all'>('all')

  const visible = TIMELINE.filter((e) => (step === 0 ? true : e.revealStep <= step)).filter(
    (e) => lane === 'all' || e.lane === lane,
  )

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Incident Commander"
        title="Unified Incident Timeline"
        description="Every signal — releases, infrastructure, cyber, AI agents, and business impact — correlated on one timeline. Colors mark each event’s relationship to the incident."
        right={
          <span className="text-xs text-slate-400">
            {step === 0 ? 'Full timeline' : `Demo step ${step}/10`} · {visible.length} events
          </span>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-xs text-slate-400"><Filter className="h-3.5 w-3.5" /> Filter:</span>
        <FilterChip active={lane === 'all'} onClick={() => setLane('all')}>All</FilterChip>
        {LANE_META.map((l) => (
          <FilterChip key={l.key} active={lane === l.key} onClick={() => setLane(l.key)}>
            {l.label}
          </FilterChip>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-slate-400">
        {Object.entries(RELATIONSHIP_META).filter(([k]) => k !== 'unrelated').map(([k, m]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${
              k === 'primary-cause' ? 'bg-status-critical' : k === 'contributing' ? 'bg-status-high' : k === 'correlated' ? 'bg-status-warning' : 'bg-accent'
            }`} />
            {m.label}
          </span>
        ))}
      </div>

      {/* Timeline rail */}
      <Card anchor="timeline-rail" className="p-0">
        <div className="relative px-5 py-6 sm:px-8">
          <div className="absolute bottom-6 left-8 top-6 w-px bg-navy-700 sm:left-[3.25rem]" />
          <ol className="space-y-1">
            {visible.map((e) => {
              const rel = RELATIONSHIP_META[e.relationship]
              return (
                <li key={e.id} className="relative flex gap-4 py-3 animate-fade-in sm:gap-5">
                  {/* time */}
                  <div className="hidden w-10 shrink-0 pt-0.5 text-right font-mono text-[11px] text-slate-500 sm:block">
                    {e.timestamp.slice(0, 5)}
                  </div>
                  {/* node */}
                  <div className="relative z-10 mt-1 shrink-0">
                    <span className={`block h-3.5 w-3.5 rounded-full ring-4 ring-navy-800 ${statusDot(e.severity)}`} />
                  </div>
                  {/* body */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-100">{e.title}</span>
                      <span className={`pill ${rel.className}`}>{rel.label}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{e.description}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span className="sm:hidden">{e.timestamp.slice(0, 5)}</span>
                      <span>{e.source}</span>
                      <span>·</span>
                      <span>{e.type}</span>
                      <span>·</span>
                      <span className="capitalize">{e.lane.replace('-', ' ')}</span>
                      <span>·</span>
                      <span>T{e.offsetMin >= 0 ? '+' : ''}{e.offsetMin}m</span>
                      <StatusBadge status={e.severity} className="ml-1 !py-0.5 !text-[10px]" />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          {visible.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-400">
              No events yet for this step/filter. Advance the demo or clear the filter.
            </div>
          )}
        </div>
      </Card>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <GitBranch className="h-3.5 w-3.5" />
        Correlation distinguishes primary cause (the prompt injection), contributing factors (goal hijack, egress permissions), and correlated signals.
      </div>
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
        active ? 'bg-accent text-white' : 'bg-navy-800 text-slate-300 ring-1 ring-inset ring-navy-700 hover:bg-navy-750'
      }`}
    >
      {children}
    </button>
  )
}
