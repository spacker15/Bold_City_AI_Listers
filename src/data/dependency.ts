import type { DependencyNode, DependencyEdge } from './types'

// Layout coordinates are percentages within the graph canvas (0-100).
export const DEP_NODES: DependencyNode[] = [
  { id: 'portal', label: 'Customer Portal', kind: 'app', status: 'warning', x: 12, y: 22, note: 'Checkout errors downstream of payments.' },
  { id: 'ext-net', label: 'External Payment Network', kind: 'external', status: 'normal', x: 12, y: 74, note: 'Upstream network nominal.' },
  { id: 'payment-api', label: 'Payment API', kind: 'service', status: 'critical', x: 38, y: 22, note: 'Latency 4.4x normal.' },
  { id: 'agent', label: 'AI Payment Agent', kind: 'agent', status: 'critical', x: 38, y: 74, note: 'Retry storm amplifying load; blocked admin probe.' },
  { id: 'payment-svc', label: 'Payment Service', kind: 'service', status: 'critical', x: 60, y: 48, note: 'Degraded; pool exhausted.' },
  { id: 'database', label: 'Payments Database', kind: 'data', status: 'critical', x: 82, y: 30, note: 'Connection pool 100% saturated (root cause).' },
  { id: 'cloud', label: 'Cloud Infrastructure', kind: 'infra', status: 'normal', x: 82, y: 62, note: 'US-East region operational.' },
  { id: 'monitoring', label: 'Monitoring Platform', kind: 'platform', status: 'normal', x: 60, y: 84, note: 'Observing all signals.' },
  { id: 'incident', label: 'Incident Mgmt Platform', kind: 'platform', status: 'normal', x: 60, y: 12, note: 'INC-4021 active.' },
]

export const DEP_EDGES: DependencyEdge[] = [
  { from: 'portal', to: 'payment-api', label: 'checkout', impacted: true },
  { from: 'ext-net', to: 'payment-api', label: 'settlement', impacted: false },
  { from: 'agent', to: 'payment-api', label: 'retry calls', impacted: true },
  { from: 'payment-api', to: 'payment-svc', label: 'requests', impacted: true },
  { from: 'payment-svc', to: 'database', label: 'queries', impacted: true },
  { from: 'payment-svc', to: 'cloud', label: 'runs on', impacted: false },
  { from: 'database', to: 'cloud', label: 'hosted on', impacted: false },
  { from: 'payment-svc', to: 'monitoring', label: 'telemetry', impacted: false },
  { from: 'agent', to: 'monitoring', label: 'audited by', impacted: false },
  { from: 'payment-api', to: 'incident', label: 'alerts', impacted: true },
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
