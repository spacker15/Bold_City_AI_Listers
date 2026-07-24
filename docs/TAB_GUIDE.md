# Sentinel AI — Tab Guide (Learn & Present)

> A learning + presenting cheat-sheet for every tab. The same notes appear **in the app**: tap **Learn** in the top bar to show a per-tab callout ("What this tab is" + a "Say this" presenter cue). Synthetic data throughout.

**How to present:** turn **Learn** on to rehearse, then off for a clean judging view. For the smoothest run, press **Run Demo Scenario** and walk the tabs in order; switch the demo-bar selector to **Scenario B** to show the rogue-agent DMZ containment.

---

## Command

### Executive Overview — `/`
- **What it is:** The command dashboard — enterprise and domain health, live agent counts, the active incident, the closed-loop status, and the highest-risk agent. One at-a-glance picture that summarizes every other tab.
- **Say this:** *"We open on one screen: the health of the whole environment AND the behavior of every AI agent inside it."*

## Incident Commander — *what happened & why*

### Active Incident — `/incident`
- **What it is:** The full record of the active major incident — severity, timing, affected services, an AI-written summary, and the teams engaged.
- **Say this:** *"Here's the SEV1: a hijacked Client Reporting Agent attempting to exfiltrate 12,400 client records offshore, with an AI summary of what happened."*

### Unified Timeline — `/timeline`
- **What it is:** Every signal — releases, infrastructure, cyber, AI-agent, business impact — correlated on one timeline, color-coded by relationship to the incident (cause / contributing / correlated / response).
- **Say this:** *"One timeline unifies it all — the ingested document, the prompt injection, then the staged file and blocked upload. Root cause vs. control gap, clearly separated."*

### Root Cause & Correlation — `/root-cause`
- **What it is:** Probable primary cause with confidence, contributing factors, evidence, alternative hypotheses, and the transparent correlation rules used.
- **Say this:** *"Primary cause: the prompt injection in the ingested client document — 96% confidence. The agent was hijacked, not malicious by design; over-broad egress permissions were the control gap."*

### Dependency Graph — `/dependencies`
- **What it is:** An interactive impact topology showing how the failure propagates across services, data, infrastructure, and the AI agent.
- **Say this:** *"Here's the blast path — from the injected document through the hijacked agent and unapproved upload tool out to the offshore host, blocked at the perimeter."*

## AI Guardian — *what the AI did*

### AI Agent Fleet — `/agents`
- **What it is:** The register of every enterprise AI agent (risk, activity vs. baseline, policy, drift) plus a risk heatmap. Click any agent to drill in.
- **Say this:** *"We monitor the whole fleet. The heatmap makes the hijacked Client Reporting Agent and the rogue agent jump out instantly."*

### AI Agent Detail — `/agents/:id`
- **What it is:** A deep profile of one agent — identity, approved tools/data, baseline vs. current behavior, a transparent risk breakdown, its AI System Risk Profile, tool calls, prompts, outputs, and violations.
- **Say this:** *"This agent is normally internal-only with zero external egress — it staged a 12,400-record file and reached for an unapproved external upload tool."*

### Top 10 Trust Indicators — `/trust`
- **What it is:** The core AI-governance model — every agent scored 0–100 on ten trust dimensions (identity, purpose, permissions, tools, data, prompt integrity, behavior, policy, explainability, human oversight).
- **Say this:** *"Ten trust indicators per agent. This one collapses on permission boundaries and policy compliance — the evidence for pausing it."*

### AI Flight Recorder — `/flight-recorder`
- **What it is:** A replayable, tamper-evident audit trail of an agent's actions — prompt, tool, data, decision, output, policy check, approval — with no hidden reasoning.
- **Say this:** *"The black box. Press replay and watch the agent go from a normal task to a blocked, unauthorized action — fully auditable."*

### Policy & Detection — `/detections`
- **What it is:** Runtime detections against agents (evidence, confidence, recommended response) plus a generic adversary-technique mapping for the SOC.
- **Say this:** *"Guardian's detectors fired: prompt injection, unauthorized tool, sensitive-data exfiltration, external egress — mapped to adversary techniques for Cyber Ops."*

## Closed-Loop Control — *what we did about it*

### Closed-Loop Control — `/control-loop`
- **What it is:** The out-of-band control plane — Detect → Decide → Revoke → Kill → Contain → Investigate → Recover — enforced independently of the agent's runtime, human-on-the-loop with break-glass. Includes the kill-switch console and (rogue scenario) the DMZ containment map.
- **Say this:** *"The response runs out-of-band — Revoke and Contain automatically, Kill and Recover with a human. The agent can't stop it because it doesn't run there."*

### Network & DMZ Containment — `/network` *(also embedded in Control Loop)*
- **What it is:** The DMZ egress-containment map — a rogue agent's outbound path blocked out-of-band at the perimeter firewall.
- **Say this:** *"The rogue agent's exfiltration attempt is blocked at the perimeter — no data crosses the DMZ."*

## Response & Value

### Action Center — `/actions`
- **What it is:** The human approval ledger — every recommendation shows why, evidence, confidence, required approval, and consequences (Approve / Reject / Request info), all written to the audit trail.
- **Say this:** *"Nothing irreversible is automated. A human confirms the break-glass kill and approves reinstating the agent under egress-deny, and it's all logged for audit."*

### Executive Briefing — `/briefing`
- **What it is:** One-click, audience-ready summaries — executive, technical, and regulatory — all grounded in the same evidence set.
- **Say this:** *"One click turns the whole incident into an exec update, a technical summary, or a regulator-ready evidence pack."*

### Business Impact — `/impact`
- **What it is:** Illustrative business value (investigation time, MTTR, reporting effort, auditability) plus the ten Responsible-AI controls — all labeled prototype estimates.
- **Say this:** *"Illustrative impact: 45 minutes to 8, 82% less triage time, 100% agent auditability — with responsible-AI controls throughout."*

---

## Suggested 5-minute run order
1. **Executive Overview** → the operating picture.
2. **Run Demo Scenario** → **Unified Timeline** builds; call out root cause vs. control gap.
3. **Root Cause** → 96% confidence.
4. **Agent Detail** + **Trust Indicators** → why the agent is risky.
5. **Control Loop** → the out-of-band response (switch to **Scenario B** for the DMZ block).
6. **Action Center** → human approves; audit trail.
7. **Executive Briefing** + **Business Impact** → outcome and value.
8. **Presentation Mode** → closing showcase.

See also: [`PRESENTATION_SCRIPT.md`](PRESENTATION_SCRIPT.md), [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md), [`SCENARIOS.md`](SCENARIOS.md).
