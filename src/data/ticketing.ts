import type { Severity } from './types'

// ---------------------------------------------------------------------------
// Ticketing abstraction layer.
//
// Sentinel AI is deliberately NOT bound to a single ITSM/incident vendor.
// Every integration implements the same `TicketConnector` interface, so the
// platform can create, update, annotate, and close a ticket without knowing
// which system is behind it. For the prototype the connectors are mocked
// (no network calls, no credentials) but they share the exact shape a live
// connector would.
// ---------------------------------------------------------------------------

export type TicketVendor = 'servicenow' | 'jira' | 'pagerduty'

export type TicketState =
  | 'not-created'
  | 'created'
  | 'in-progress'
  | 'mitigating'
  | 'recovering'
  | 'resolved'

export interface TicketFieldMap {
  /** Vendor-native record type (Incident, Issue, Incident/Alert). */
  recordType: string
  /** Vendor-native id prefix used when a ticket is opened. */
  idPrefix: string
  /** How the vendor labels priority for a SEV1. */
  priorityLabel: string
  /** State values the vendor exposes, mapped to our canonical lifecycle. */
  stateLabels: Record<TicketState, string>
}

export interface TicketTimelineEntry {
  time: string
  entry: string
  revealStep: number
  kind: 'status' | 'evidence' | 'approval' | 'report' | 'note'
}

export interface TicketAttachment {
  label: string
  kind: 'evidence' | 'report' | 'timeline' | 'approval'
  detail: string
  revealStep: number
}

/**
 * The reusable connector contract. A real ServiceNow/Jira/PagerDuty connector
 * implements these methods against the vendor API; the mock returns the same
 * structured envelope so the UI and lifecycle logic never change.
 */
export interface TicketConnector {
  vendor: TicketVendor
  name: string
  description: string
  fields: TicketFieldMap
  /** Whether this connector is the active integration for the demo. */
  status: 'connected' | 'available'
  createTicket(input: TicketDraft): TicketResult
  updateStatus(id: string, state: TicketState): TicketResult
  attach(id: string, attachment: TicketAttachment): TicketResult
  recordApproval(id: string, approval: string): TicketResult
  close(id: string): TicketResult
}

export interface TicketDraft {
  title: string
  severity: Severity
  service: string
  summary: string
}

export interface TicketResult {
  ok: boolean
  id: string
  vendor: TicketVendor
  state: TicketState
  message: string
}

// ---------------------------------------------------------------------------
// Vendor field maps (illustrative — how each system would label the same ticket)
// ---------------------------------------------------------------------------
const VENDOR_FIELDS: Record<TicketVendor, TicketFieldMap> = {
  servicenow: {
    recordType: 'Incident',
    idPrefix: 'INC',
    priorityLabel: 'P1 — Critical',
    stateLabels: {
      'not-created': 'Draft',
      created: 'New',
      'in-progress': 'In Progress',
      mitigating: 'In Progress',
      recovering: 'Awaiting Confirmation',
      resolved: 'Resolved',
    },
  },
  jira: {
    recordType: 'Incident Issue',
    idPrefix: 'OPS',
    priorityLabel: 'Highest',
    stateLabels: {
      'not-created': 'Backlog',
      created: 'Open',
      'in-progress': 'In Progress',
      mitigating: 'Mitigating',
      recovering: 'In Review',
      resolved: 'Done',
    },
  },
  pagerduty: {
    recordType: 'Incident',
    idPrefix: 'PD',
    priorityLabel: 'P1',
    stateLabels: {
      'not-created': 'Pending',
      created: 'Triggered',
      'in-progress': 'Acknowledged',
      mitigating: 'Acknowledged',
      recovering: 'Stabilizing',
      resolved: 'Resolved',
    },
  },
}

// Canonical ticket number used across the demo, per vendor.
const VENDOR_TICKET_NUMBER: Record<TicketVendor, string> = {
  servicenow: 'INC-4102',
  jira: 'OPS-2041',
  pagerduty: 'PD-9F42',
}

export function ticketId(vendor: TicketVendor): string {
  return VENDOR_TICKET_NUMBER[vendor]
}

// ---------------------------------------------------------------------------
// Mock connector factory. Deterministic, offline, no credentials.
// ---------------------------------------------------------------------------
function makeConnector(
  vendor: TicketVendor,
  name: string,
  description: string,
  status: 'connected' | 'available',
): TicketConnector {
  const fields = VENDOR_FIELDS[vendor]
  const id = VENDOR_TICKET_NUMBER[vendor]
  const ok = (state: TicketState, message: string): TicketResult => ({ ok: true, id, vendor, state, message })
  return {
    vendor,
    name,
    description,
    fields,
    status,
    createTicket: (input) =>
      ok('created', `${fields.recordType} ${id} opened · ${fields.priorityLabel} · "${input.title}"`),
    updateStatus: (_id, state) => ok(state, `${id} → ${fields.stateLabels[state]}`),
    attach: (_id, attachment) => ok('in-progress', `Attached ${attachment.kind}: ${attachment.label}`),
    recordApproval: (_id, approval) => ok('in-progress', `Approval recorded on ${id}: ${approval}`),
    close: () => ok('resolved', `${id} resolved and closed`),
  }
}

export const TICKET_CONNECTORS: Record<TicketVendor, TicketConnector> = {
  servicenow: makeConnector(
    'servicenow',
    'ServiceNow ITSM',
    'Enterprise incident + change management. Primary system of record for major incidents.',
    'connected',
  ),
  jira: makeConnector(
    'jira',
    'Jira Service Management',
    'Engineering incident issues and remediation tracking.',
    'available',
  ),
  pagerduty: makeConnector(
    'pagerduty',
    'PagerDuty',
    'On-call alerting and incident acknowledgement.',
    'available',
  ),
}

export const CONNECTOR_LIST: TicketConnector[] = [
  TICKET_CONNECTORS.servicenow,
  TICKET_CONNECTORS.jira,
  TICKET_CONNECTORS.pagerduty,
]

export const DEFAULT_VENDOR: TicketVendor = 'servicenow'

// ---------------------------------------------------------------------------
// Demo ticket content — the single INC-4102 exfiltration incident, mapped onto the
// 10-step demo. Timeline/attachments/approvals reveal as the scenario advances.
// ---------------------------------------------------------------------------

/** The ticket is opened when the incident is formally declared (demo step 5). */
export const TICKET_CREATE_STEP = 5

export const TICKET_TIMELINE: TicketTimelineEntry[] = [
  { time: '14:08', entry: 'Security incident opened automatically by Sentinel AI — SEV1 client-data exfiltration attempt.', revealStep: 5, kind: 'status' },
  { time: '14:08', entry: 'Assigned to the Cyber Incident Commander; Cyber Ops + Client Platform + Sanctions & Compliance + AI Governance engaged.', revealStep: 5, kind: 'note' },
  { time: '14:08', entry: 'Root-cause hypothesis attached: prompt-injection hijack via ingested document (96% confidence).', revealStep: 6, kind: 'evidence' },
  { time: '14:08', entry: 'Packet trace + injected document + AI Flight Recorder trail attached as evidence.', revealStep: 6, kind: 'evidence' },
  { time: '14:08', entry: 'Recommended actions attached: block egress, revoke tokens, break-glass kill, quarantine.', revealStep: 7, kind: 'note' },
  { time: '14:08', entry: 'Break-glass kill confirmed by Cyber Ops; tokens revoked; workload quarantined.', revealStep: 9, kind: 'approval' },
  { time: '14:09', entry: 'Status → Mitigating: egress blocked at perimeter, session killed, no data left.', revealStep: 9, kind: 'status' },
  { time: '14:13', entry: 'Report links attached: Executive, Technical, Board, Regulator/sanctions drafts.', revealStep: 10, kind: 'report' },
  { time: '14:14', entry: 'Recovery confirmed — workload quarantined, agent reinstated egress-deny. Ticket resolved.', revealStep: 10, kind: 'status' },
]

export const TICKET_ATTACHMENTS: TicketAttachment[] = [
  { label: 'Unified incident timeline', kind: 'timeline', detail: 'Correlated ingestion, agent, cyber, egress, and business events.', revealStep: 5 },
  { label: 'Root-cause analysis', kind: 'evidence', detail: 'Primary cause: prompt-injection hijack via ingested document (96%).', revealStep: 6 },
  { label: 'AI Flight Recorder trail', kind: 'evidence', detail: 'Full prompt/tool/API/decision trail for the client-reporting agent.', revealStep: 6 },
  { label: 'Injected document + packet trace', kind: 'evidence', detail: 'Forensic capture of the injection vector and the blocked egress.', revealStep: 6 },
  { label: 'Guardian detections', kind: 'evidence', detail: 'Prompt-injection, data-exfiltration, DMZ-egress, sanctioned-destination.', revealStep: 6 },
  { label: 'Recommended actions', kind: 'evidence', detail: 'Block egress, revoke tokens, break-glass kill, quarantine, preserve evidence.', revealStep: 7 },
  { label: 'Break-glass approval record', kind: 'approval', detail: 'Session kill confirmed by Cyber Ops; reinstate pending Compliance.', revealStep: 9 },
  { label: 'Audience reports (4)', kind: 'report', detail: 'Executive, Technical, Board, Regulator/sanctions drafts.', revealStep: 10 },
]

/** Canonical lifecycle state for the demo ticket at a given demo step. */
export function ticketStateForStep(step: number, created: boolean): TicketState {
  if (!created && step < TICKET_CREATE_STEP) return 'not-created'
  if (step >= 10) return 'resolved'
  if (step >= 9) return 'mitigating'
  if (step >= TICKET_CREATE_STEP) return 'in-progress'
  return created ? 'created' : 'not-created'
}

export function stateStatus(state: TicketState): 'normal' | 'warning' | 'high' | 'critical' {
  switch (state) {
    case 'resolved':
      return 'normal'
    case 'recovering':
    case 'mitigating':
      return 'warning'
    case 'in-progress':
    case 'created':
      return 'high'
    default:
      return 'critical'
  }
}
