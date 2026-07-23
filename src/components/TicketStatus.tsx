import { Link } from 'react-router-dom'
import { Ticket, ArrowRight, Plus } from 'lucide-react'
import { Card, CardHeader, StatusBadge } from './ui'
import { useApp } from '../store/AppState'
import {
  TICKET_CONNECTORS, ticketId, ticketStateForStep, stateStatus,
} from '../data/ticketing'

/** Compact ticket-status panel shown on the Incident view and Overview. */
export function TicketStatusCard() {
  const { ticketVendor, ticketCreated, createTicket, step } = useApp()
  const connector = TICKET_CONNECTORS[ticketVendor]
  const state = ticketStateForStep(step, ticketCreated)
  const created = state !== 'not-created'
  const id = ticketId(ticketVendor)

  return (
    <Card>
      <CardHeader
        title="Ticket Status"
        subtitle={`${connector.name} · ${connector.fields.recordType}`}
        icon={<Ticket className="h-4 w-4" />}
        action={<StatusBadge status={stateStatus(state)} label={connector.fields.stateLabels[state]} />}
      />
      <div className="p-5">
        {created ? (
          <>
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-white">{id}</span>
              <span className="pill bg-navy-750 text-slate-300 ring-1 ring-inset ring-navy-600">{connector.fields.priorityLabel}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Opened automatically by Sentinel AI and kept in sync as the incident is correlated, contained, and recovered.
            </p>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs leading-relaxed text-slate-400">
              No ticket yet. Sentinel AI opens one automatically when the incident is declared, or you can open it now.
            </p>
            <button onClick={createTicket} className="btn-primary self-start text-xs">
              <Plus className="h-3.5 w-3.5" /> Open ticket in {connector.name}
            </button>
          </div>
        )}
        <div className="mt-4 border-t border-navy-700 pt-3">
          <Link to="/ticketing" className="inline-flex items-center gap-1 text-xs font-semibold text-accent-soft hover:text-accent">
            Open Ticketing <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  )
}
