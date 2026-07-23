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
- The **Highest-Risk AI Agent** card shows the **Payment Operations Agent at risk 88 (Critical)** — 612 actions today vs. a baseline of 180.
- The **Top Recommended Actions** already list *Roll back release* and *Pause agent*.

> "Sentinel gives one console for the health of the technology estate **and** the behavior of the AI agents inside it."

## Press **Run Demo Scenario** (top bar)

The app jumps to the **Unified Timeline** and begins revealing the incident. Use **Step Forward** to control pacing, or let it **Play**. Each step below maps to the on-screen progress (`step / 10`).

| Step | What appears | Talking point |
|------|--------------|---------------|
| **1** | **Release deployed** — PAY-2026.7.3 changes the DB connection-pool (200 → 40) | "A routine release quietly changed a database setting." |
| **2** | **DB saturation** + **payment latency alert** | "Minutes later the connection pool saturates and latency alerts fire." |
| **3** | **AI-agent retry spike** (+328%) + **customer complaints rise** | "A payment AI agent starts retrying failed calls — 428 in five minutes — and customer impact climbs." |
| **4** | **Unauthorized agent tool call** (blocked) | "The agent then reaches for an out-of-scope admin endpoint. Guardian blocks it in under a second." |
| **5** | **Incident declared (SEV1)** | "Impact crosses the SEV1 threshold; the incident is formalized." |
| **6** | Root-cause hypothesis generated | Switch to **Root Cause** (below). |
| **7** | **Rollback recommended** | Recommendation appears with evidence + 87% confidence. |
| **8** | **Agent pause recommended** | Guardian recommends pausing + restricting the agent. |
| **9** | **Human approval received** | Move to **Action Center** and approve. |
| **10** | **Recovery begins** | Rollback applied, agent paused, latency recovering. |

## Deep-dive tabs to open during the demo

**Root Cause & Correlation** (`Root Cause` in the sidebar)
- **Primary cause:** DB connection-pool config from the release — **87% confidence**.
- **Contributing factor:** the agent's 428-call retry storm (amplifier, not origin).
- Show the **evidence list**, the **alternative hypotheses** (agent-as-cause scored down to 9% because drift began *after* latency), and the **applied correlation rules**.

**Dependency Graph** (`Dependency Graph`)
- Click **Payments Database** (root cause, red) → trace the impact path to Payment Service → Payment API → Customer Portal, with the **AI Payment Agent** feeding extra retry load in.

**AI Agent Detail** (`Agent Fleet` → *Payment Operations Agent*)
- Show the **transparent risk breakdown** (drift, permission violation, sensitive-data access, tool misuse, excessive activity…).
- Baseline **< 40 calls / 5 min** vs. current **428**; the **blocked** `admin.config.api` tool call is highlighted in red.

**Top 10 Trust Indicators** (`Top 10 Trust Indicators`)
- The radar profile collapses on **Permission Boundaries (24)**, **Policy Compliance (20)**, and **Behavioral Stability (28)** — with per-indicator recommendations.

**AI Flight Recorder** (`AI Flight Recorder`)
- Press **Replay**. Watch the agent progress **Normal → Degrading → Risky → Blocked**, ending on the denied admin call with a `fail` policy check and `denied` approval. This is the auditable "black box."

**Policy & Detection Center** (`Policy & Detection`)
- Ten detection classes; the ones that fired (excessive-api, repeated-failure, infinite-loop, unauthorized-tool, privilege-escalation, sensitive-data, policy-violation…) are highlighted with evidence and confidence.

**Action Center** (`Action Center`)
- Approve **Roll back release** and **Pause agent**. Watch each decision land in the **secure audit trail** on the right.
- Emphasize: *Sentinel advises; a human decides; the decision is recorded.*

**Executive Briefing** (`Executive Briefing`)
- Click **Generate Executive Update**, then **Technical Summary**, then **Regulatory Evidence** — three audiences, one grounded evidence set.

**Business Impact** (`Business Impact`)
- 45 → 8 min investigation, 82% triage reduction, 100% auditability — all clearly labeled **illustrative prototype estimates**.

## Reset

Press **Reset** (↺) in the demo bar to return to step 0 and clear approvals for the next run.

## One-line close

> "Sentinel AI gives enterprises one place to understand **what happened, why it happened, what the AI did, and what should happen next.**"
