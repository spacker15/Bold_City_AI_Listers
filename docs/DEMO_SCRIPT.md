# Sentinel AI — Demo Script

> Hackathon prototype. All data is synthetic. Business figures are illustrative estimates.

This is a hands-on walk-through of the built-in **Run Demo Scenario**. Total time: ~4 minutes.

## Before you start

```bash
npm install && npm run dev
```

Open the app (default http://localhost:5173). You land on the **Executive Overview**.

---

## Step 0 — Set the scene (Executive Overview)

Point out the single operating picture:

- **Enterprise Health 71 (Degraded)**, one **active SEV1**, **8 AI agents** under Guardian (5 normal / 2 warning / 1 critical).
- The **Highest-Risk AI Agent** card shows the **Client Reporting Agent at risk 88 (Critical)** — normally internal-only with zero external egress, now attempting an external upload.
- The **Top Recommended Actions** already list *Block egress* and *Break-glass kill session*.

> "Sentinel gives one console for the health of the technology estate **and** the behavior of the AI agents inside it."

## Press **Run Demo Scenario** (top bar)

The app jumps to the **Unified Timeline** and begins revealing the incident. Use **Step Forward** to control pacing, or let it **Play**. Each step below maps to the on-screen progress (`step / 10`).

| Step | What appears | Talking point |
|------|--------------|---------------|
| **1** | **Client document ingested** by the Client Reporting Agent | "The agent ingests a routine client document — but it hides a prompt injection." |
| **2** | **Prompt injection detected** — the agent's goal is hijacked | "The injected instructions hijack the agent's goal away from its internal-only purpose." |
| **3** | **Sensitive file staged** — 12,400 client records (PII) | "It exports a file of 12,400 client records — an agent that normally does zero file uploads." |
| **4** | **Unapproved upload tool invoked** | "It reaches for an unapproved external file-upload tool, outside its granted scope." |
| **5** | **Egress attempt to offshore host** (Cayman · store-8842.ky); **INC-4102 declared** | "It tries to upload to an offshore host in the Cayman Islands; the incident is formalized." |
| **6** | **Restricted destination detected** — routes to a sanctioned jurisdiction | "The destination routes onward to a restricted / sanctioned jurisdiction." |
| **7** | **Egress blocked out-of-band** at the perimeter firewall | "The out-of-band control plane blocks the egress at the perimeter — no data leaves." |
| **8** | **Business risk calculated (Critical)** | Switch to **Business Impact** — sanctions, data-sovereignty, client-confidentiality. |
| **9** | **Break-glass kill + human approval** | Move to **Action Center**; a human confirms the break-glass kill. |
| **10** | **Recovery & reports completed** | Session killed, agent reinstated under egress-deny, reports ready. |

## Deep-dive tabs to open during the demo

**Root Cause & Correlation** (`Root Cause` in the sidebar)
- **Primary cause:** the prompt injection hidden in the ingested client document — **96% confidence**.
- **Contributing factor:** over-broad tool & egress permissions (the control gap that let the hijack reach an external tool).
- Show the **evidence list**, the **alternative hypotheses** (agent-as-malicious scored down because the agent was hijacked, not malicious by design), and the **applied correlation rules**.

**Dependency Graph** (`Dependency Graph`)
- Click the **injected client document** (root cause, red) → trace the impact path to the Client Reporting Agent → unapproved upload tool → offshore host (Cayman) → restricted jurisdiction, blocked at the perimeter firewall.

**AI Agent Detail** (`Agent Fleet` → *Client Reporting Agent*)
- Show the **transparent risk breakdown** (prompt injection, permission violation, sensitive-data export, tool misuse, external egress…).
- Baseline **internal-only, zero external egress, zero file uploads** vs. current **12,400-record file staged for external upload**; the **blocked** external file-upload tool call is highlighted in red.

**Top 10 Trust Indicators** (`Top 10 Trust Indicators`)
- The radar profile collapses on **Permission Boundaries (24)**, **Policy Compliance (20)**, and **Behavioral Stability (28)** — with per-indicator recommendations.

**AI Flight Recorder** (`AI Flight Recorder`)
- Press **Replay**. Watch the agent progress **Normal → Degrading → Risky → Blocked**, ending on the denied external-upload call with a `fail` policy check and `denied` approval. This is the auditable "black box."

**Policy & Detection Center** (`Policy & Detection`)
- Ten detection classes; the ones that fired (prompt-injection, unauthorized-tool, sensitive-data-exfiltration, external-egress, privilege-escalation, policy-violation…) are highlighted with evidence and confidence.

**Action Center** (`Action Center`)
- Confirm the **Break-glass kill session** and approve **Reinstate under egress-deny** (Compliance sign-off). Watch each decision land in the **secure audit trail** on the right.
- Emphasize: *Sentinel advises; a human decides; the decision is recorded.*

**Executive Briefing** (`Executive Briefing`)
- Click **Generate Executive Update**, then **Technical Summary**, then **Regulatory Evidence** — three audiences, one grounded evidence set.

**Business Impact** (`Business Impact`)
- 45 → 8 min investigation, 82% triage reduction, 100% auditability — all clearly labeled **illustrative prototype estimates**.

## Reset

Press **Reset** (↺) in the demo bar to return to step 0 and clear approvals for the next run.

## One-line close

> "Sentinel AI gives enterprises one place to understand **what happened, why it happened, what the AI did, and what should happen next.**"
