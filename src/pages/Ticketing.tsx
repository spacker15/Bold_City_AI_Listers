import { Link } from 'react-router-dom'
import {
  Ticket, Plus, CheckCircle2, Paperclip, ShieldCheck, FileText, Clock, Plug, ArrowRight,
} from 'lucide-react'
import { Card, CardHeader, SectionHeading, StatusBadge } from '../components/ui'
import { useApp } from '../store/AppState'
import {
  CONNECTOR_LIST, TICKET_CONNECTORS, ticketId, ticketStateForStep, stateStatus,
  TICKET_TIMELINE, TICKET_ATTACHMENTS,
} from '../data/ticketing'
import type { TicketVendor, TicketAttachment } from '../data/ticketing'

const ATTACH_ICON: Record<TicketAttachment['kind'], typeof Paperclip> = {
  evidence: ShieldCheck,
  report: FileText,
  timeline: Clock,
  approval: CheckCircle2,
}

export default function Ticketing() {
  const { ticketVendor, setTicketVendor, ticketCreated, createTicket, step } = useApp()
  const connector = TICKET_CONNECTORS[ticketVendor]
  const state = ticketStateForStep(step, ticketCreated)
  const created = state !== 'not-created'
  const id = ticketId(ticketVendor)

  const visibleTimeline = TICKET_TIMELINE.filter((t) => created && step >= t.revealStep)
  const visibleAttachments = TICKET_ATTACHMENTS.filter((a) => created && step >= a.revealStep)

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Ticketing Integration"
        title="Enterprise Ticketing"
        description="Sentinel AI writes every major incident into your system of record through one vendor-agnostic connector interface — create, update, attach evidence, record approvals, link reports, and close on recovery."
        right={<StatusBadge status={stateStatus(state)} label={created ? `${connector.name} · ${connector.fields.stateLabels[state]}` : 'No ticket yet'} />}
      />

      {/* Connector selector */}
      <Card>
        <CardHeader
          title="Connectors"
          subtitle="Reusable connector interface — the platform is not hard-coded to one vendor"
          icon={<Plug className="h-4 w-4" />}
          action={<span className="pill bg-gold/15 text-gold-soft ring-1 ring-inset ring-gold/30">Illustrative Prototype Estimate</span>}
        />
        <div className="grid gap-3 p-5 sm:grid-cols-3">
          {CONNECTOR_LIST.map((c) => {
            const active = c.vendor === ticketVendor
            return (
              <button
                key={c.vendor}
                onClick={() => setTicketVendor(c.vendor as TicketVendor)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  active ? 'border-accent/50 bg-accent/10 ring-1 ring-inset ring-accent/30' : 'border-navy-700 bg-navy-850/60 hover:bg-navy-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">{c.name}</span>
                  <StatusBadge
                    status={active ? 'normal' : 'warning'}
                    label={active ? 'Active' : c.status === 'connected' ? 'Connected' : 'Available'}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{c.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] text-slate-500">
                  <span className="rounded bg-navy-800 px-1.5 py-0.5 ring-1 ring-inset ring-navy-700">{c.fields.recordType}</span>
                  <span className="rounded bg-navy-800 px-1.5 py-0.5 ring-1 ring-inset ring-navy-700">{c.fields.priorityLabel}</span>
                </div>
              </button>
            )
          })}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        {/* Ticket record */}
        <Card anchor="ticket-record">
          <CardHeader
            title={created ? `${connector.fields.recordType} ${id}` : 'No active ticket'}
            subtitle={created ? 'Client Data Exfiltration Attempt — SEV1' : 'Awaiting incident declaration'}
            icon={<Ticket className="h-4 w-4" />}
            action={created && <StatusBadge status={stateStatus(state)} label={connector.fields.stateLabels[state]} />}
          />
          {!created ? (
            <div className="flex flex-col items-start gap-3 p-6">
              <p className="text-sm text-slate-400">
                Sentinel AI opens a ticket automatically when the incident is declared (demo step 5). You can also open it now.
              </p>
              <button onClick={createTicket} className="btn-primary text-sm">
                <Plus className="h-4 w-4" /> Open ticket in {connector.name}
              </button>
            </div>
          ) : (
            <div className="p-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                <Field k="Ticket" v={<span className="font-mono text-white">{id}</span>} />
                <Field k="Priority" v={connector.fields.priorityLabel} />
                <Field k="State" v={connector.fields.stateLabels[state]} />
                <Field k="Assignment" v="Major Incident Manager" />
                <Field k="Service" v="Client Reporting Service (critical)" />
                <Field k="Source" v="Sentinel AI (automated)" />
              </dl>

              {/* Lifecycle timeline */}
              <div className="mt-5 border-t border-navy-700 pt-4">
                <div className="stat-label mb-3">Ticket Timeline</div>
                <ol className="space-y-2.5">
                  {visibleTimeline.map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm animate-fade-in">
                      <span className="mt-0.5 font-mono text-[11px] text-slate-500">{t.time}</span>
                      <TimelineIcon kind={t.kind} />
                      <span className="flex-1 text-slate-300">{t.entry}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </Card>

        {/* Attachments + report links */}
        <div className="space-y-4">
          <Card>
            <CardHeader title="Attached Evidence & Links" icon={<Paperclip className="h-4 w-4" />} />
            <div className="p-4">
              {visibleAttachments.length === 0 ? (
                <p className="text-xs text-slate-500">Attachments appear as the incident is investigated.</p>
              ) : (
                <ul className="space-y-2">
                  {visibleAttachments.map((a, i) => {
                    const Icon = ATTACH_ICON[a.kind]
                    return (
                      <li key={i} className="flex items-start gap-2.5 rounded-lg bg-navy-850/60 p-2.5 animate-fade-in">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-100">{a.label}</div>
                          <div className="text-[11px] text-slate-400">{a.detail}</div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </Card>

          <Card className="border-accent/25 bg-accent/[0.06] p-5">
            <div className="text-sm font-semibold text-accent-soft">One connector, any vendor</div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Every integration implements the same <code className="rounded bg-navy-800 px-1 text-[11px]">TicketConnector</code> interface
              (create · update · attach · approve · close). Swapping ServiceNow for Jira or PagerDuty changes one line — no UI or workflow rewrite.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/reports" className="btn-ghost text-xs">Linked reports <ArrowRight className="h-3.5 w-3.5" /></Link>
              <Link to="/incident" className="btn-ghost text-xs">Incident <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Field({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt className="stat-label">{k}</dt>
      <dd className="mt-0.5 text-sm text-slate-200">{v}</dd>
    </div>
  )
}

function TimelineIcon({ kind }: { kind: string }) {
  const map: Record<string, typeof CheckCircle2> = {
    status: CheckCircle2, evidence: ShieldCheck, approval: CheckCircle2, report: FileText, note: Clock,
  }
  const Icon = map[kind] ?? Clock
  const color = kind === 'approval' ? 'text-status-normal' : kind === 'report' ? 'text-gold-soft' : 'text-accent-soft'
  return <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} />
}
