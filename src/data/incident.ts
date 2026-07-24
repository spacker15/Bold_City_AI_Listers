import type {
  Incident,
  Application,
  InfraComponent,
  Release,
  Alert,
  HealthDomain,
} from './types'

export const INCIDENT: Incident = {
  id: 'INC-4102',
  title: 'Client Data Exfiltration Attempt',
  severity: 'SEV1',
  status: 'mitigating',
  startedAt: '2026-07-24T14:07:40Z',
  durationMin: 7,
  region: 'EU / Cross-border',
  affectedApps: ['Client Reporting Service', 'Client Data Store', 'Agent Gateway'],
  estimatedCustomerImpact: '12,400 client records staged for transfer · no data left the perimeter',
  businessImpact: 'Attempted sanctions-violating transfer of client data, blocked out-of-band. Regulatory, data-sovereignty, and client-confidentiality exposure under review.',
  owner: 'Cyber Incident Commander (on-call)',
  teams: ['Cyber Ops', 'Client Platform', 'Sanctions & Compliance', 'AI Governance', 'Major Incident Mgmt'],
  phase: 'Contained — evidence capture + Compliance review',
  confidence: 96,
  summary:
    'A Client Reporting AI agent was hijacked by a prompt injection hidden in an ingested client document. It exported a file of 12,400 client records and attempted to upload it to a server hosted in the Cayman Islands that routes to a restricted / sanctioned jurisdiction. The out-of-band control plane blocked the egress at the perimeter — no data left the bank — and the session was killed under break-glass pending Sanctions & Compliance review.',
}

export const APPLICATIONS: Application[] = [
  { id: 'app-client-reporting', name: 'Client Reporting Service', tier: 'critical', status: 'critical', owner: 'Client Platform Team', latencyMs: 120, errorRate: 0.2, availability: 99.9, note: 'Hosting agent hijacked; workload quarantined.' },
  { id: 'app-client-data', name: 'Client Data Store', tier: 'critical', status: 'warning', owner: 'Data Platform Team', latencyMs: 95, errorRate: 0.1, availability: 99.98, note: 'Bulk export of 12,400 records detected; DLP engaged.' },
  { id: 'app-agent-gateway', name: 'Agent Gateway', tier: 'high', status: 'warning', owner: 'Platform Security Team', latencyMs: 60, errorRate: 0.0, availability: 99.99, note: 'Agent tokens revoked; session killed out-of-band.' },
  { id: 'app-perimeter', name: 'Perimeter Firewall', tier: 'critical', status: 'normal', owner: 'Network Security Team', latencyMs: 20, errorRate: 0.0, availability: 100, note: 'Blocked the egress attempt; no data left.' },
  { id: 'app-ingestion', name: 'Document Ingestion Pipeline', tier: 'high', status: 'warning', owner: 'Client Platform Team', latencyMs: 80, errorRate: 0.1, availability: 99.95, note: 'Injection vector; pending sanitization.' },
  { id: 'app-portal', name: 'Reporting Portal', tier: 'standard', status: 'normal', owner: 'Client Experience Team', latencyMs: 110, errorRate: 0.2, availability: 99.97, note: 'Nominal.' },
]

export const INFRA: InfraComponent[] = [
  { id: 'infra-clientdata', name: 'Client Data Store', type: 'database', status: 'warning', region: 'EU', metric: 'Bulk export', value: '12,400 records' },
  { id: 'infra-gateway', name: 'Agent Gateway', type: 'compute', status: 'warning', region: 'EU', metric: 'Sessions', value: 'Killed / revoked' },
  { id: 'infra-proxy', name: 'DMZ Egress Proxy', type: 'network', status: 'warning', region: 'EU', metric: 'Egress attempt', value: 'Traversed' },
  { id: 'infra-firewall', name: 'Perimeter Firewall', type: 'network', status: 'critical', region: 'EU', metric: 'Egress policy', value: 'BLOCKED' },
  { id: 'infra-offshore', name: 'Offshore Host (store-8842.ky)', type: 'external', status: 'critical', region: 'Cayman Is.', metric: 'Upload target', value: 'Never reached' },
  { id: 'infra-vault', name: 'Evidence Vault', type: 'platform', status: 'normal', region: 'Global', metric: 'Forensics', value: 'Sealed' },
]

export const RELEASES: Release[] = [
  { id: 'rel-report-42', name: 'REPORT-2026.4.2', service: 'Client Reporting Service', deployedAt: '2026-07-22T10:00:00Z', change: 'Template refresh for quarterly reports.', riskFlag: false, author: 'Client Platform Team' },
  { id: 'rel-gateway-19', name: 'GATEWAY-2026.1.9', service: 'Agent Gateway', deployedAt: '2026-07-20T09:00:00Z', change: 'Token lifetime tuning.', riskFlag: false, author: 'Platform Security Team' },
]

export const ALERTS: Alert[] = [
  { id: 'alr-1', source: 'AI Guardian', service: 'Client Reporting Agent', severity: 'critical', firedAt: '2026-07-24T14:07:40Z', message: 'Prompt injection detected in an ingested client document.' },
  { id: 'alr-2', source: 'DLP', service: 'Client Data Store', severity: 'critical', firedAt: '2026-07-24T14:07:58Z', message: 'Bulk export of 12,400 client records (PII) outside normal pattern.' },
  { id: 'alr-3', source: 'Perimeter Firewall', service: 'DMZ Egress', severity: 'critical', firedAt: '2026-07-24T14:08:23Z', message: 'Outbound upload attempt to an offshore host beyond the DMZ (blocked).' },
  { id: 'alr-4', source: 'Sanctions Policy', service: 'Egress', severity: 'critical', firedAt: '2026-07-24T14:08:25Z', message: 'Destination routes to a restricted / sanctioned jurisdiction.' },
]

// Enterprise health domains for the Executive Overview
export const HEALTH_DOMAINS: HealthDomain[] = [
  { key: 'enterprise', label: 'Enterprise Health', score: 78, status: 'warning', trend: -12, detail: 'One SEV1 security incident active; exfiltration blocked out-of-band.' },
  { key: 'applications', label: 'Application Health', score: 88, status: 'normal', trend: -4, detail: 'Client-reporting workload quarantined; other services stable.' },
  { key: 'infrastructure', label: 'Infrastructure', score: 82, status: 'warning', trend: -8, detail: 'Perimeter firewall blocked egress; DMZ proxy flagged.' },
  { key: 'cloud', label: 'Cloud Health', score: 96, status: 'normal', trend: -1, detail: 'Regions operational; no provider-level issues.' },
  { key: 'cyber', label: 'Cyber Risk', score: 44, status: 'critical', trend: -46, detail: 'Active prompt-injection compromise + exfiltration attempt (blocked).' },
  { key: 'ai-agents', label: 'AI-Agent Risk', score: 40, status: 'critical', trend: -44, detail: 'One agent critical (risk 93, hijacked); others nominal.' },
  { key: 'customer', label: 'Client Impact', score: 70, status: 'warning', trend: -20, detail: '12,400 client records at risk; no data left the perimeter.' },
]

export const ENTERPRISE_HEALTH = HEALTH_DOMAINS[0]
