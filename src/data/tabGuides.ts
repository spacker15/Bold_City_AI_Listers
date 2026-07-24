// ---------------------------------------------------------------------------
// Per-tab learning + presenter notes.
//   learn   — what the tab is and why it matters (for understanding the app)
//   present — a punchy "say this" line for the demo / judging
// Rendered by src/components/TabGuide.tsx when Learn mode is on. Keys are route
// paths; '/agents/:id' is matched by prefix in the component.
// ---------------------------------------------------------------------------

export interface TabGuide {
  title: string
  learn: string
  present: string
}

export const TAB_GUIDES: Record<string, TabGuide> = {
  '/overview': {
    title: 'Executive Overview',
    learn: 'The command dashboard. Enterprise and domain health, live agent counts, the active incident, the closed-loop status, and the highest-risk agent — one at-a-glance operating picture that summarizes every other tab.',
    present: 'We open on one screen: the health of the whole environment AND the behavior of every AI agent inside it.',
  },
  '/incident': {
    title: 'Active Incident',
    learn: 'The full record of the active major incident — severity, timing, affected services, an AI-written summary, and the teams engaged.',
    present: 'Here’s the SEV1: a client-data exfiltration attempt, 12,400 records staged, blocked at the perimeter — with an AI summary of what happened.',
  },
  '/timeline': {
    title: 'Unified Timeline',
    learn: 'Every signal — ingestion, AI-agent, cyber, egress, and business impact — correlated on one timeline and color-coded by its relationship to the incident (cause / contributing / correlated / response).',
    present: 'One timeline unifies it all — the injected document, the goal hijack, then the blocked upload. Cause vs. contributing factor, clearly separated.',
  },
  '/root-cause': {
    title: 'Root Cause & Correlation',
    learn: 'The probable primary cause with a confidence score, contributing factors, supporting evidence, alternative hypotheses, and the transparent rules used to reach the conclusion.',
    present: 'Primary cause: a prompt injection in the ingested document — 96% confidence. The agent was hijacked; over-broad egress permissions let it try.',
  },
  '/dependencies': {
    title: 'Dependency Graph',
    learn: 'An interactive impact topology showing how the failure propagates across services, data, infrastructure, and the AI agent.',
    present: 'Here’s the blast path — from the saturated database out to the customer portal, with the AI agent feeding extra load in.',
  },
  '/agents': {
    title: 'AI Agent Fleet',
    learn: 'The register of every enterprise AI agent — risk, activity vs. baseline, policy, and drift — plus a risk heatmap so the riskiest agents stand out. Click any agent to drill in.',
    present: 'We monitor the whole fleet. The heatmap makes the hijacked client-reporting agent jump out instantly.',
  },
  '/agents/:id': {
    title: 'AI Agent Detail',
    learn: 'A deep profile of one agent — identity, approved tools and data, baseline vs. current behavior, a transparent risk breakdown, its AI System Risk Profile, tool calls, prompts, outputs, and violations.',
    present: 'This agent normally stays internal with zero external egress — it exported 12,400 client records and tried to upload them to an offshore host.',
  },
  '/trust': {
    title: 'Top 10 Trust Indicators',
    learn: 'Our core AI-governance model: every agent scored 0–100 across ten trust dimensions — identity, purpose, permissions, tools, data, prompt integrity, behavior, policy, explainability, and human oversight.',
    present: 'Ten trust indicators per agent. This one collapses on permission boundaries and policy compliance — the evidence for pausing it.',
  },
  '/flight-recorder': {
    title: 'AI Flight Recorder',
    learn: 'A replayable, tamper-evident audit trail of an agent’s actions — prompt, tool, data, decision, output, policy check, and approval at every step. No hidden reasoning, only observable actions.',
    present: 'The black box. Press replay and watch the agent go from a normal task to a blocked, unauthorized action — fully auditable.',
  },
  '/detections': {
    title: 'Policy & Detection',
    learn: 'Runtime detections raised against agents — each with evidence, confidence, and a recommended response — plus a generic adversary-technique mapping for the SOC.',
    present: 'Guardian’s runtime detectors fired: excessive API, unauthorized tool, privilege escalation — mapped to adversary techniques for Cyber Ops.',
  },
  '/control-loop': {
    title: 'Closed-Loop Control',
    learn: 'The out-of-band control plane: Detect → Decide → Revoke → Kill → Contain → Investigate → Recover, enforced independently of the agent’s runtime, human-on-the-loop with break-glass. Includes the kill-switch console and, for the rogue scenario, the DMZ containment map.',
    present: 'The response runs out-of-band — Revoke and Contain automatically, Kill and Recover with a human. The agent can’t stop it because it doesn’t run there.',
  },
  '/network': {
    title: 'Network & DMZ Containment',
    learn: 'The DMZ egress-containment map — how a rogue agent’s outbound path is blocked out-of-band at the perimeter firewall. Also shown inline on the Control Loop.',
    present: 'The rogue agent’s exfiltration attempt is blocked at the perimeter — no data crosses the DMZ.',
  },
  '/actions': {
    title: 'Action Center',
    learn: 'The human approval ledger. Every recommendation shows why, its evidence, confidence, required approval, and consequences — Approve / Reject / Request info — and every decision is written to the audit trail.',
    present: 'Nothing irreversible is automated. A human approves the rollback and the agent pause, and it’s all logged for audit.',
  },
  '/briefing': {
    title: 'Executive Briefing',
    learn: 'One-click, audience-ready summaries — executive, technical, and regulatory — all grounded in the same evidence set.',
    present: 'One click turns the whole incident into an exec update, a technical summary, or a regulator-ready evidence pack.',
  },
  '/impact': {
    title: 'Business Impact',
    learn: 'Illustrative business value — investigation time, MTTR, reporting effort, auditability — plus the ten Responsible-AI controls. All clearly labeled prototype estimates.',
    present: 'Illustrative impact: 45 minutes to 8, 82% less triage time, 100% agent auditability — with responsible-AI controls throughout.',
  },
  '/ticketing': {
    title: 'Ticketing Integration',
    learn: 'A vendor-agnostic ticketing layer. One TicketConnector interface backs ServiceNow, Jira, or PagerDuty — the platform opens a ticket automatically, syncs its lifecycle, and attaches evidence, approvals, and report links.',
    present: 'The incident writes itself into the system of record — ServiceNow, Jira, or PagerDuty — with evidence and reports attached, and closes on recovery.',
  },
  '/reports': {
    title: 'Automated Reporting',
    learn: 'One evidence set generates six audience-specific reports — Technical, Executive, Board, Regulator-ready draft, Client, and Lessons Learned. Sensitive reports require approval before release; export to PDF, HTML, Markdown, or JSON.',
    present: 'One click, one evidence set, six audiences — from an exec summary to a regulator-ready draft — each approved before it goes out.',
  },
  '/roadmap': {
    title: 'Roadmap',
    learn: 'What the prototype delivers today versus the enterprise vision — Phases 2–5 covering live integrations, AI governance, predictive intelligence, and enterprise resilience. Everything beyond Phase 1 is clearly a roadmap item.',
    present: 'This is the Phase-1 prototype. Here’s how it grows into a full enterprise AI resilience platform.',
  },
  '/guide': {
    title: 'Platform Guide',
    learn: 'The in-app standard operating guide — what each page does, who it is for, the key data, the available actions, and how the guided demo scenario flows end to end.',
    present: 'A built-in guide so anyone can navigate the platform and run the demo without a manual.',
  },
}

/** Resolve the guide for a route path (handles the /agents/:id detail route). */
export function guideForPath(pathname: string): TabGuide | undefined {
  if (TAB_GUIDES[pathname]) return TAB_GUIDES[pathname]
  if (/^\/agents\/[^/]+$/.test(pathname)) return TAB_GUIDES['/agents/:id']
  return undefined
}
