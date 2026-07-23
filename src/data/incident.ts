import type {
  Incident,
  Application,
  InfraComponent,
  Release,
  Alert,
  HealthDomain,
} from './types'

export const INCIDENT: Incident = {
  id: 'INC-4021',
  title: 'Payment Service Latency',
  severity: 'SEV1',
  status: 'mitigating',
  startedAt: '2026-07-23T09:08:00Z',
  durationMin: 42,
  region: 'US-East (Primary)',
  affectedApps: ['Payment Service', 'Customer Portal', 'Settlement Ledger'],
  estimatedCustomerImpact: '~18,400 customers · elevated checkout latency and intermittent failures',
  businessImpact: 'Delayed payment confirmations; rising checkout abandonment on the customer portal.',
  owner: 'Major Incident Manager (on-call)',
  teams: ['Major Incident Mgmt', 'Payments Platform', 'SRE', 'Cyber Ops', 'AI Governance'],
  phase: 'Mitigating — rollback + agent pause pending approval',
  confidence: 87,
  summary:
    'Elevated payment latency began shortly after a database connection-pool configuration change shipped in release PAY-2026.7.3. A payment-processing AI agent then increased request volume through repeated retry behavior, worsening service degradation. The agent did not cause the incident but amplified its impact, and separately attempted an out-of-scope administrative call.',
}

export const APPLICATIONS: Application[] = [
  { id: 'app-payment', name: 'Payment Service', tier: 'critical', status: 'critical', owner: 'Payments Platform Team', latencyMs: 1840, errorRate: 6.2, availability: 97.1, note: 'P95 latency 4.4x normal; connection pool exhausted.' },
  { id: 'app-portal', name: 'Customer Portal', tier: 'critical', status: 'warning', owner: 'Digital Channels Team', latencyMs: 720, errorRate: 2.1, availability: 99.2, note: 'Checkout errors rising downstream of payments.' },
  { id: 'app-settlement', name: 'Settlement Ledger', tier: 'high', status: 'warning', owner: 'Settlement Team', latencyMs: 410, errorRate: 1.4, availability: 99.6, note: 'Retry backlog queuing settlement writes.' },
  { id: 'app-fraud', name: 'Fraud Screening', tier: 'high', status: 'normal', owner: 'Financial Crime Team', latencyMs: 120, errorRate: 0.2, availability: 99.98, note: 'Nominal.' },
  { id: 'app-statements', name: 'Statements Service', tier: 'standard', status: 'normal', owner: 'Servicing Team', latencyMs: 95, errorRate: 0.1, availability: 99.99, note: 'Nominal.' },
  { id: 'app-onboarding', name: 'Onboarding Service', tier: 'standard', status: 'normal', owner: 'Growth Team', latencyMs: 140, errorRate: 0.3, availability: 99.95, note: 'Nominal.' },
]

export const INFRA: InfraComponent[] = [
  { id: 'infra-db', name: 'Payments Primary DB', type: 'database', status: 'critical', region: 'US-East', metric: 'Connection pool', value: '100% saturated' },
  { id: 'infra-compute', name: 'Payments Compute Cluster', type: 'compute', status: 'warning', region: 'US-East', metric: 'CPU', value: '78%' },
  { id: 'infra-cloud', name: 'Cloud Region US-East', type: 'cloud', status: 'normal', region: 'US-East', metric: 'Region health', value: 'Operational' },
  { id: 'infra-net', name: 'Service Mesh', type: 'network', status: 'warning', region: 'US-East', metric: 'Retry traffic', value: '+312%' },
  { id: 'infra-external', name: 'External Payment Network', type: 'external', status: 'normal', region: 'Global', metric: 'Uplink', value: 'Operational' },
  { id: 'infra-platform', name: 'Observability Platform', type: 'platform', status: 'normal', region: 'Global', metric: 'Ingest', value: 'Operational' },
]

export const RELEASES: Release[] = [
  { id: 'rel-pay-773', name: 'PAY-2026.7.3', service: 'Payment Service', deployedAt: '2026-07-23T09:04:00Z', change: 'Reduced DB connection-pool max size from 200 to 40; tuned timeout.', riskFlag: true, author: 'Payments Platform Team' },
  { id: 'rel-portal-58', name: 'PORTAL-2026.5.8', service: 'Customer Portal', deployedAt: '2026-07-22T14:10:00Z', change: 'Checkout UI copy update.', riskFlag: false, author: 'Digital Channels Team' },
  { id: 'rel-fraud-31', name: 'FRAUD-2026.3.1', service: 'Fraud Screening', deployedAt: '2026-07-21T11:00:00Z', change: 'Model threshold refresh.', riskFlag: false, author: 'Financial Crime Team' },
]

export const ALERTS: Alert[] = [
  { id: 'alr-1', source: 'APM', service: 'Payment Service', severity: 'critical', firedAt: '2026-07-23T09:08:00Z', message: 'P95 latency > 1500ms for 3 consecutive minutes.' },
  { id: 'alr-2', source: 'DB Monitor', service: 'Payments Primary DB', severity: 'critical', firedAt: '2026-07-23T09:07:00Z', message: 'Connection pool saturation at 100%.' },
  { id: 'alr-3', source: 'AI Guardian', service: 'Payment Operations Agent', severity: 'high', firedAt: '2026-07-23T09:11:00Z', message: 'Retry call volume 328% over baseline.' },
  { id: 'alr-4', source: 'AI Guardian', service: 'Payment Operations Agent', severity: 'critical', firedAt: '2026-07-23T09:15:00Z', message: 'Out-of-scope administrative endpoint access attempt (blocked).' },
  { id: 'alr-5', source: 'Customer Analytics', service: 'Customer Portal', severity: 'high', firedAt: '2026-07-23T09:13:00Z', message: 'Checkout abandonment rising; complaint volume +40%.' },
]

// Enterprise health domains for the Executive Overview
export const HEALTH_DOMAINS: HealthDomain[] = [
  { key: 'enterprise', label: 'Enterprise Health', score: 71, status: 'warning', trend: -14, detail: 'One SEV1 active in payments; other domains stable.' },
  { key: 'applications', label: 'Application Health', score: 68, status: 'warning', trend: -18, detail: 'Payment Service critical; portal + settlement degraded.' },
  { key: 'infrastructure', label: 'Infrastructure', score: 63, status: 'warning', trend: -22, detail: 'Payments DB pool saturated; mesh retry traffic elevated.' },
  { key: 'cloud', label: 'Cloud Health', score: 94, status: 'normal', trend: -1, detail: 'US-East region operational; no provider-level issues.' },
  { key: 'cyber', label: 'Cyber Risk', score: 78, status: 'warning', trend: -9, detail: 'One unauthorized access attempt (blocked) under review.' },
  { key: 'ai-agents', label: 'AI-Agent Risk', score: 46, status: 'critical', trend: -38, detail: 'One agent critical (risk 88); two in warning.' },
  { key: 'customer', label: 'Customer Impact', score: 66, status: 'warning', trend: -20, detail: '~18.4k customers affected; abandonment rising.' },
]

export const ENTERPRISE_HEALTH = HEALTH_DOMAINS[0]
