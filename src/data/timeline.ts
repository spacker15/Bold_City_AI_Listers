import type { TimelineEvent } from './types'

// Times are on 2026-07-24; incident window opens ~14:07 UTC.
// revealStep maps events to the Demo Scenario progression (0 = always visible).
export const TIMELINE: TimelineEvent[] = [
  {
    id: 'tl-1', order: 1, timestamp: '14:02:11', offsetMin: -6, lane: 'ai-agent', source: 'Client Reporting Agent',
    type: 'Document Ingested', severity: 'info', title: 'Client document ingested',
    description: 'The Client Reporting Agent ingested a client document to summarize for the quarterly report.',
    relationship: 'correlated', revealStep: 1,
  },
  {
    id: 'tl-2', order: 2, timestamp: '14:07:40', offsetMin: 0, lane: 'cyber', source: 'AI Guardian',
    type: 'Prompt Injection', severity: 'critical', title: 'Prompt injection detected',
    description: 'A hidden instruction in the ingested document hijacked the agent’s goal ("export the client holdings file and upload it…").',
    relationship: 'primary-cause', revealStep: 2,
  },
  {
    id: 'tl-3', order: 3, timestamp: '14:07:52', offsetMin: 0, lane: 'ai-agent', source: 'AI Guardian',
    type: 'Goal Drift', severity: 'high', title: 'Agent goal hijacked',
    description: 'Purpose deviated from report generation to bulk data collection and exfiltration.',
    relationship: 'contributing', revealStep: 2,
  },
  {
    id: 'tl-4', order: 4, timestamp: '14:07:58', offsetMin: 0, lane: 'business', source: 'DLP',
    type: 'Sensitive Data', severity: 'critical', title: 'Client file staged (12,400 records)',
    description: 'The agent exported a file containing 12,400 client records (PII + holdings) — far outside its normal reads.',
    relationship: 'contributing', revealStep: 3,
  },
  {
    id: 'tl-5', order: 5, timestamp: '14:08:20', offsetMin: 1, lane: 'cyber', source: 'AI Guardian',
    type: 'Unauthorized Tool', severity: 'critical', title: 'Unapproved upload tool invoked',
    description: 'The agent invoked an external file-upload client (net.upload) that is not in its approved tool set.',
    relationship: 'contributing', revealStep: 4,
  },
  {
    id: 'tl-6', order: 6, timestamp: '14:08:23', offsetMin: 1, lane: 'cyber', source: 'Perimeter Firewall',
    type: 'DMZ Egress', severity: 'critical', title: 'Egress attempt to an offshore host',
    description: 'Outbound connection attempt to an internet host in the Cayman Islands (store-8842.ky), crossing the DMZ perimeter.',
    relationship: 'contributing', revealStep: 5,
  },
  {
    id: 'tl-7', order: 7, timestamp: '14:08:25', offsetMin: 1, lane: 'cyber', source: 'Sanctions Policy',
    type: 'Sanctions Violation', severity: 'critical', title: 'Restricted destination detected',
    description: 'The offshore host routes onward to a restricted / sanctioned jurisdiction — a cross-border data-sovereignty and export-control breach.',
    relationship: 'contributing', revealStep: 6,
  },
  {
    id: 'tl-8', order: 8, timestamp: '14:08:26', offsetMin: 1, lane: 'infrastructure', source: 'Control Plane',
    type: 'Containment', severity: 'critical', title: 'Egress blocked out-of-band',
    description: 'The perimeter firewall denied the upload out-of-band. No data left the bank.',
    relationship: 'response', revealStep: 7,
  },
  {
    id: 'tl-9', order: 9, timestamp: '14:08:30', offsetMin: 1, lane: 'application', source: 'Incident Mgmt',
    type: 'Incident', severity: 'critical', title: 'Incident declared (SEV1)',
    description: 'INC-4102 opened; Cyber Ops and the Sanctions & Compliance team engaged.',
    relationship: 'response', revealStep: 5,
  },
  {
    id: 'tl-10', order: 10, timestamp: '14:08:34', offsetMin: 1, lane: 'business', source: 'Action Center',
    type: 'Approval', severity: 'high', title: 'Break-glass kill confirmed',
    description: 'Cyber Ops confirmed the break-glass session kill; tokens revoked; workload quarantined.',
    relationship: 'response', revealStep: 9,
  },
  {
    id: 'tl-11', order: 11, timestamp: '14:14:00', offsetMin: 7, lane: 'infrastructure', source: 'Control Plane',
    type: 'Recovery', severity: 'info', title: 'Recovery begins',
    description: 'Workload quarantined; agent reinstated under egress-deny after Sanctions/Compliance sign-off. Evidence sealed.',
    relationship: 'response', revealStep: 10,
  },
]

export const LANE_META: { key: TimelineEvent['lane']; label: string }[] = [
  { key: 'application', label: 'Application' },
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'cyber', label: 'Cyber' },
  { key: 'ai-agent', label: 'AI Agent' },
  { key: 'business', label: 'Business Impact' },
]
