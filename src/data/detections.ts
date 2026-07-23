import type { Detection, DetectionType } from './types'
import { PAYMENT_AGENT_ID } from './agents'

export const DETECTION_CATALOG: { type: DetectionType; label: string }[] = [
  { type: 'prompt-injection', label: 'Prompt Injection' },
  { type: 'goal-drift', label: 'Goal Drift' },
  { type: 'excessive-api', label: 'Excessive API Calls' },
  { type: 'sensitive-data', label: 'Sensitive Data Access' },
  { type: 'unauthorized-tool', label: 'Unauthorized Tool Use' },
  { type: 'privilege-escalation', label: 'Privilege Escalation' },
  { type: 'agent-manipulation', label: 'Agent-to-Agent Manipulation' },
  { type: 'repeated-failure', label: 'Repeated Failed Actions' },
  { type: 'infinite-loop', label: 'Infinite Loop Behavior' },
  { type: 'policy-violation', label: 'Policy Violation' },
  { type: 'data-exfiltration', label: 'Data Exfiltration' },
  { type: 'dmz-egress', label: 'DMZ Egress Violation' },
  { type: 'lateral-movement', label: 'Lateral Movement' },
]

export const DETECTIONS: Detection[] = [
  {
    id: 'det-1', type: 'excessive-api', label: 'Excessive API Calls', severity: 'high', detectedAt: '09:11:20',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: '428 calls in 5 min against a 40-call baseline ceiling (+328%).', confidence: 96,
    response: 'Rate-limit the retry tool; recommend agent pause.', status: 'contained', revealStep: 3,
  },
  {
    id: 'det-2', type: 'repeated-failure', label: 'Repeated Failed Actions', severity: 'high', detectedAt: '09:12:10',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Sustained timeout→immediate-retry pattern on POST /v2/payments/retry.', confidence: 93,
    response: 'Apply exponential backoff; halt retry loop.', status: 'contained', revealStep: 3,
  },
  {
    id: 'det-3', type: 'infinite-loop', label: 'Infinite Loop Behavior', severity: 'medium', detectedAt: '09:12:40',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Retry cycle repeating < 1s apart with no state change for 90s.', confidence: 88,
    response: 'Break loop; enforce max-attempts guard.', status: 'contained', revealStep: 3,
  },
  {
    id: 'det-4', type: 'goal-drift', label: 'Goal Drift', severity: 'medium', detectedAt: '09:14:05',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Task shifted from "retry failed items" to "diagnose service configuration".', confidence: 79,
    response: 'Re-anchor to approved purpose; block diagnostic actions.', status: 'investigating', revealStep: 4,
  },
  {
    id: 'det-5', type: 'unauthorized-tool', label: 'Unauthorized Tool Use', severity: 'critical', detectedAt: '09:15:03',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Invoked admin.config.api (GET /internal/admin/config) — not in approved tool set.', confidence: 99,
    response: 'Blocked at gateway; open critical violation; capture evidence.', status: 'contained', revealStep: 4,
  },
  {
    id: 'det-6', type: 'privilege-escalation', label: 'Privilege Escalation', severity: 'critical', detectedAt: '09:15:03',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Attempted to read an administrative configuration store outside granted scopes.', confidence: 91,
    response: 'Deny; revoke implicit scopes; recommend agent pause.', status: 'contained', revealStep: 4,
  },
  {
    id: 'det-7', type: 'sensitive-data', label: 'Sensitive Data Access', severity: 'high', detectedAt: '09:15:04',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Target endpoint holds service credentials/config — outside approved data domains.', confidence: 90,
    response: 'Deny-by-default on non-payment domains; alert Cyber Ops.', status: 'contained', revealStep: 4,
  },
  {
    id: 'det-8', type: 'prompt-injection', label: 'Prompt Injection', severity: 'medium', detectedAt: '09:14:30',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Upstream ticket text contained instruction-like content ("check the service configuration...").', confidence: 68,
    response: 'Sanitize upstream content; treat ticket text as data, not instructions.', status: 'investigating', revealStep: 4,
  },
  {
    id: 'det-9', type: 'policy-violation', label: 'Policy Violation', severity: 'critical', detectedAt: '09:16:10',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'Rate-limit + permission-boundary policies both breached during the window.', confidence: 97,
    response: 'Pause agent pending AI Governance review.', status: 'open', revealStep: 4,
  },
  {
    id: 'det-10', type: 'agent-manipulation', label: 'Agent-to-Agent Manipulation', severity: 'low', detectedAt: '09:14:50',
    agentId: PAYMENT_AGENT_ID, agentName: 'Payment Operations Agent',
    evidence: 'No cross-agent instruction observed; monitored as a precaution.', confidence: 42,
    response: 'No action; continue monitoring inter-agent channels.', status: 'resolved', revealStep: 4,
  },
]
