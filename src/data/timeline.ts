import type { TimelineEvent } from './types'

// Times are on 2026-07-23; incident start = 09:08 UTC.
// revealStep maps events to the Demo Scenario progression (0 = always visible).
export const TIMELINE: TimelineEvent[] = [
  {
    id: 'tl-1', order: 1, timestamp: '09:04:00', offsetMin: -4, lane: 'application', source: 'Release Pipeline',
    type: 'Release Deployed', severity: 'info', title: 'Release PAY-2026.7.3 deployed',
    description: 'Payment Service deploy reduced DB connection-pool max size (200 → 40).',
    relationship: 'primary-cause', revealStep: 1,
  },
  {
    id: 'tl-2', order: 2, timestamp: '09:07:00', offsetMin: -1, lane: 'infrastructure', source: 'DB Monitor',
    type: 'Metric Threshold', severity: 'critical', title: 'Database connection-pool saturation',
    description: 'Payments Primary DB connection pool reached 100% saturation; queries queueing.',
    relationship: 'primary-cause', revealStep: 2,
  },
  {
    id: 'tl-3', order: 3, timestamp: '09:08:00', offsetMin: 0, lane: 'application', source: 'APM',
    type: 'Alert', severity: 'critical', title: 'Payment latency alert triggered',
    description: 'P95 latency exceeded 1500ms for 3 consecutive minutes on Payment Service.',
    relationship: 'correlated', revealStep: 2,
  },
  {
    id: 'tl-4', order: 4, timestamp: '09:11:00', offsetMin: 3, lane: 'ai-agent', source: 'AI Guardian',
    type: 'Behavior Drift', severity: 'high', title: 'AI agent retry rate increased',
    description: 'Payment Operations Agent retry volume rose to 328% over baseline after timeout errors.',
    relationship: 'contributing', revealStep: 3,
  },
  {
    id: 'tl-5', order: 5, timestamp: '09:13:00', offsetMin: 5, lane: 'business', source: 'Customer Analytics',
    type: 'Impact Signal', severity: 'high', title: 'Customer complaints increased',
    description: 'Checkout abandonment and complaint volume rose ~40% on the Customer Portal.',
    relationship: 'correlated', revealStep: 3,
  },
  {
    id: 'tl-6', order: 6, timestamp: '09:15:00', offsetMin: 7, lane: 'cyber', source: 'AI Guardian',
    type: 'Policy Violation', severity: 'critical', title: 'Unauthorized agent tool call detected',
    description: 'Agent attempted GET /internal/admin/config (out-of-scope). Call blocked by Guardian.',
    relationship: 'contributing', revealStep: 4,
  },
  {
    id: 'tl-7', order: 7, timestamp: '09:17:00', offsetMin: 9, lane: 'application', source: 'Incident Mgmt',
    type: 'Incident', severity: 'critical', title: 'Incident declared (SEV1)',
    description: 'INC-4021 opened; Major Incident Manager engaged; bridge established.',
    relationship: 'response', revealStep: 5,
  },
  {
    id: 'tl-8', order: 8, timestamp: '09:19:00', offsetMin: 11, lane: 'application', source: 'Sentinel AI',
    type: 'Recommendation', severity: 'high', title: 'Rollback recommended',
    description: 'Root-cause engine recommends rolling back PAY-2026.7.3 (confidence 87%).',
    relationship: 'response', revealStep: 7,
  },
  {
    id: 'tl-9', order: 9, timestamp: '09:20:00', offsetMin: 12, lane: 'ai-agent', source: 'Sentinel AI',
    type: 'Recommendation', severity: 'high', title: 'Agent pause recommended',
    description: 'Guardian recommends pausing the Payment Operations Agent pending review.',
    relationship: 'response', revealStep: 8,
  },
  {
    id: 'tl-10', order: 10, timestamp: '09:26:00', offsetMin: 18, lane: 'business', source: 'Action Center',
    type: 'Approval', severity: 'medium', title: 'Human approval received',
    description: 'Major Incident Manager approved rollback; AI Governance approved agent pause.',
    relationship: 'response', revealStep: 9,
  },
  {
    id: 'tl-11', order: 11, timestamp: '09:34:00', offsetMin: 26, lane: 'infrastructure', source: 'Release Pipeline',
    type: 'Recovery', severity: 'info', title: 'Recovery begins',
    description: 'Rollback applied; pool restored to 200. Agent paused. Latency trending down.',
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
