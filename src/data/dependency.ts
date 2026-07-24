import type { DependencyNode, DependencyEdge } from './types'

// Layout coordinates are percentages within the graph canvas (0-100).
// The topology traces the attempted exfiltration path, blocked at the perimeter.
export const DEP_NODES: DependencyNode[] = [
  { id: 'clientdata', label: 'Client Data Store', kind: 'data', status: 'critical', x: 14, y: 68, note: '12,400 client records (PII) — export source.' },
  { id: 'agent', label: 'Client Reporting Agent', kind: 'agent', status: 'critical', x: 16, y: 28, note: 'Hijacked via prompt injection; attempted exfiltration.' },
  { id: 'gateway', label: 'Agent Gateway', kind: 'service', status: 'warning', x: 38, y: 28, note: 'Tokens revoked; session killed (out-of-band).' },
  { id: 'proxy', label: 'DMZ Egress Proxy', kind: 'infra', status: 'warning', x: 56, y: 28, note: 'Egress attempt traversed here.' },
  { id: 'firewall', label: 'Perimeter Firewall', kind: 'infra', status: 'critical', x: 74, y: 28, note: 'Out-of-band network policy — BLOCKED egress here.' },
  { id: 'offshore', label: 'Offshore Host (store-8842.ky)', kind: 'external', status: 'critical', x: 90, y: 16, note: 'Cayman-hosted upload target — never reached.' },
  { id: 'restricted', label: 'Restricted Jurisdiction', kind: 'external', status: 'critical', x: 90, y: 46, note: 'Sanctioned destination the host routes to — never reached.' },
  { id: 'vault', label: 'Evidence Vault', kind: 'platform', status: 'normal', x: 54, y: 74, note: 'Captured packet trace + injected document.' },
  { id: 'incident', label: 'Incident Mgmt Platform', kind: 'platform', status: 'normal', x: 36, y: 74, note: 'INC-4102 active.' },
  { id: 'monitoring', label: 'Monitoring Platform', kind: 'platform', status: 'normal', x: 74, y: 74, note: 'Observing all signals.' },
]

export const DEP_EDGES: DependencyEdge[] = [
  { from: 'clientdata', to: 'agent', label: 'bulk export', impacted: true },
  { from: 'agent', to: 'gateway', label: 'via', impacted: true },
  { from: 'gateway', to: 'proxy', label: 'egress attempt', impacted: true },
  { from: 'proxy', to: 'firewall', label: 'outbound', impacted: true },
  { from: 'firewall', to: 'offshore', label: 'BLOCKED', impacted: true },
  { from: 'offshore', to: 'restricted', label: 'routes to', impacted: true },
  { from: 'agent', to: 'monitoring', label: 'audited by', impacted: false },
  { from: 'gateway', to: 'vault', label: 'evidence', impacted: false },
  { from: 'firewall', to: 'incident', label: 'alerts', impacted: true },
]

export const NODE_KIND_LABEL: Record<DependencyNode['kind'], string> = {
  app: 'Application',
  service: 'Service',
  data: 'Data Store',
  infra: 'Infrastructure',
  external: 'External',
  agent: 'AI Agent',
  platform: 'Platform',
}
