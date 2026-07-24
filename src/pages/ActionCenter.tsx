import { Link } from 'react-router-dom'
import { CheckSquare, Check, X, HelpCircle, ScrollText, Sparkles, ShieldCheck, Workflow, ArrowRight } from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge, Confidence } from '../components/ui'
import { RECOMMENDATIONS } from '../data/recommendations'
import { useApp } from '../store/AppState'
import type { Decision } from '../store/AppState'

const CATEGORY_LABEL: Record<string, string> = {
  incident: 'Incident', agent: 'AI Agent', security: 'Cyber', governance: 'Governance', comms: 'Comms',
}

export default function ActionCenter() {
  const { decisions, decide, auditLog, step } = useApp()

  const recs = RECOMMENDATIONS.map((r) => ({
    ...r,
    decision: decisions[r.id] ?? (r.status === 'approved' ? 'approved' : 'pending'),
    unlocked: step === 0 || r.revealStep <= step,
  }))
  const pending = recs.filter((r) => r.unlocked && r.decision === 'pending')

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Human-in-the-Loop · Approval Ledger"
        title="Action Center"
        description="The approval ledger for the closed loop: every recommendation shows why it was generated, its evidence, confidence, required approval, and potential consequences — then waits for a human decision. The live response executes on the Control Loop."
        right={<StatusBadge status={pending.length ? 'warning' : 'normal'} label={`${pending.length} awaiting approval`} />}
      />

      {/* Cross-link: Action Center (ledger) ↔ Control Loop (live response) */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-navy-700 bg-navy-850/50 px-4 py-2.5 text-xs text-slate-300">
        <Workflow className="h-4 w-4 shrink-0 text-accent-soft" />
        <span>This is the <span className="font-semibold text-slate-100">approval ledger</span>. The out-of-band <span className="font-semibold text-slate-100">Control Loop</span> is where Revoke / Kill / Contain / Recover actually execute — approvals here and there share one audit trail.</span>
        <Link to="/control-loop" className="ml-auto inline-flex items-center gap-1 font-semibold text-accent-soft hover:text-accent">
          Open Control Loop <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div data-present="actions-ledger" className="grid gap-4 lg:grid-cols-[1fr_320px]">
        {/* Recommendations */}
        <div className="space-y-3">
          {recs.map((r) => {
            const decided = r.decision !== 'pending'
            return (
              <Card key={r.id} className={`p-0 ${!r.unlocked ? 'opacity-50' : ''} animate-fade-in`}>
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${r.severity === 'critical' ? 'bg-status-critical/15 text-status-critical' : r.severity === 'high' ? 'bg-status-high/15 text-status-high' : 'bg-navy-750 text-slate-300'}`}>
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-100">{r.title}</div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                          <span className="rounded bg-navy-750 px-1.5 py-0.5">{CATEGORY_LABEL[r.category]}</span>
                          <StatusBadge status={r.severity} className="!py-0.5 !text-[10px]" />
                          {r.requiresApproval ? <span className="text-status-warning">Requires approval</span> : <span className="text-slate-500">Auto-eligible</span>}
                        </div>
                      </div>
                    </div>
                    <Confidence value={r.confidence} />
                  </div>

                  <p className="mt-3 text-sm text-slate-300"><span className="stat-label">Why: </span>{r.rationale}</p>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <div className="stat-label mb-1">Supporting evidence</div>
                      <ul className="space-y-1">
                        {r.evidence.map((e, i) => <li key={i} className="flex gap-2 text-xs text-slate-400"><span className="text-status-normal">›</span>{e}</li>)}
                      </ul>
                    </div>
                    <div>
                      <div className="stat-label mb-1">Potential consequences</div>
                      <p className="text-xs text-slate-400">{r.consequences}</p>
                    </div>
                  </div>
                </div>

                {/* Decision bar */}
                <div className="flex items-center justify-between gap-3 border-t border-navy-700 bg-navy-850/50 px-5 py-3">
                  {decided ? (
                    <DecisionBadge decision={r.decision as Decision} />
                  ) : (
                    <span className="text-xs text-slate-500">{r.unlocked ? 'Awaiting human decision' : 'Locked — reveals during demo'}</span>
                  )}
                  <div className="flex items-center gap-1.5">
                    <button disabled={!r.unlocked} onClick={() => decide(r.id, 'info-requested')} className="btn-ghost !py-1.5 text-xs" title="Request more information">
                      <HelpCircle className="h-3.5 w-3.5" /> Info
                    </button>
                    <button disabled={!r.unlocked} onClick={() => decide(r.id, 'rejected')} className="btn-ghost !py-1.5 text-xs text-status-critical" title="Reject">
                      <X className="h-3.5 w-3.5" /> Reject
                    </button>
                    <button disabled={!r.unlocked} onClick={() => decide(r.id, 'approved')} className="btn-success !py-1.5 text-xs" title="Approve">
                      <Check className="h-3.5 w-3.5" /> Approve
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Audit log */}
        <div className="space-y-4">
          <Card className="lg:sticky lg:top-2">
            <CardHeader title="Secure Audit Trail" subtitle="Every decision is logged immutably." icon={<ScrollText className="h-4 w-4" />} />
            <div className="max-h-[520px] space-y-2 overflow-y-auto p-4">
              {auditLog.map((l, i) => (
                <div key={i} className="flex gap-2.5 text-xs animate-fade-in">
                  <span className="shrink-0 font-mono text-[10px] text-slate-500">{l.time}</span>
                  <span className="text-slate-300">{l.entry}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="border-accent/30 bg-accent/[0.06] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-accent-soft"><Sparkles className="h-4 w-4" /> Human-on-the-loop</div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              The closed loop runs reversible, low-blast-radius containment (revoke scope, block egress) automatically out-of-band. High-impact actions — rollback, kill, recover — stay human-gated, or auto-fire under break-glass above the critical residual-risk threshold with a human able to abort. Every decision is recorded for Audit &amp; Compliance.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}

function DecisionBadge({ decision }: { decision: Decision }) {
  const map: Record<Decision, { label: string; status: 'normal' | 'critical' | 'warning' }> = {
    approved: { label: 'Approved', status: 'normal' },
    rejected: { label: 'Rejected', status: 'critical' },
    'info-requested': { label: 'Information requested', status: 'warning' },
    pending: { label: 'Pending', status: 'warning' },
  }
  const m = map[decision]
  return <StatusBadge status={m.status} label={m.label} />
}
