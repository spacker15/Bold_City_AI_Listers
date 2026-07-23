# Sentinel AI

### Enterprise AI Operations and Governance Platform

> **Observing every decision. Protecting every action.**

Sentinel AI gives a global financial institution **one place to understand what happened, why it happened, what the AI did, and what should happen next** — combining an **AI Incident Commander** with an **AI Guardian** for the fleet of autonomous AI agents operating inside the enterprise.

> ⚠️ **Prototype notice.** This is a hackathon prototype. **All data is synthetic.** No real companies, people, internal systems, or confidential information are represented. All business-value figures are **illustrative prototype estimates**, not measured production results.

### Hackathon submission

| Field | Value |
|-------|-------|
| **Project title** | Sentinel AI |
| **Team** | Bold City AI-Listers |
| **Occasion** | 🎉 10th Anniversary Hackathon |
| **Target platform** | Cloud or on-premises (deployment-agnostic; cloud-native by default, on-prem option) |
| **Headline capability** | Closed-Loop AI Security Control Architecture — out-of-band, human-on-the-loop |

> _Team name + logo are wired in `src/data/branding.ts` (logo embedded as a data URI in `src/data/teamLogo.ts`), shown in the sidebar and presentation._

---

## Table of Contents

1. [Product Overview](#product-overview)
2. [Problem Statement](#problem-statement)
3. [Solution](#solution)
4. [Key Features](#key-features)
5. [Architecture](#architecture)
6. [Technology Stack](#technology-stack)
7. [How to Run](#how-to-run)
8. [Demo Scenario](#demo-scenario)
9. [The Top 10 Trust Indicators](#the-top-10-trust-indicators)
10. [Alignment with AI System Risk Scoring](#alignment-with-ai-system-risk-scoring)
11. [Closed-Loop AI Security Control](#closed-loop-ai-security-control)
12. [Responsible AI Controls](#responsible-ai-controls)
13. [Business Impact](#business-impact)
14. [Limitations](#limitations)
15. [Production Roadmap](#production-roadmap)
16. [Additional Docs](#additional-docs)

---

## Product Overview

Sentinel AI is a responsive, enterprise-grade web application that fuses four operating pictures into one console:

- **Security Operations Center** — cyber signals and unauthorized-action detection
- **Technology Operations Center** — application, infrastructure, and cloud health
- **Major Incident Management** — unified timeline, root cause, coordination, executive comms
- **AI Governance Dashboard** — runtime monitoring, trust scoring, and audit of every AI agent

It is built for **Major Incident Managers, Technology Operations, SRE, Cyber Ops, AI Governance, Operational Risk, Application Owners, Senior Executives, and Audit & Compliance.**

## Problem Statement

Enterprises now run **two things that can break at once**: their technology estate *and* a growing fleet of autonomous AI agents acting within it. When a major incident hits, teams must answer four questions simultaneously —

1. **What happened?**
2. **Why did it happen?**
3. **What did the AI do?**
4. **What should happen next?**

Today those answers live across a dozen disconnected tools. Correlating them by hand takes **~45 minutes just to triage**, and AI-agent behavior is often a blind spot — invisible until it has already amplified the damage.

## Solution

Sentinel AI correlates alerts, logs, releases, dependencies, tickets, and prior incidents **alongside** the runtime behavior of every AI agent — on a single timeline, with transparent rule-based reasoning. It produces a probable root cause, an impact analysis, prioritized next actions, and audience-ready executive updates, while continuously scoring each agent against **ten trust indicators** and enforcing **ten runtime detection classes**.

Crucially, **nothing high-impact is automated**: every recommendation shows its rationale, evidence, confidence, and consequences, then waits for a human decision that is written to an immutable audit trail.

## Key Features

| # | Screen | What it does |
|---|--------|--------------|
| 1 | **Executive Overview** | Enterprise health score, domain health (apps, infra, cloud, cyber, AI-agent, customer), active incident, highest-risk agent, top actions |
| 2 | **Active Incident** | Full SEV1 detail, affected services, AI-generated summary, participating teams |
| 3 | **Unified Timeline** | Every signal correlated on one timeline, color-coded by relationship (primary cause / contributing / correlated / response), filterable by lane |
| 4 | **Root Cause & Correlation** | Primary cause, contributing factor, confidence, evidence, alternative hypotheses, applied correlation rules, validation steps |
| 5 | **Dependency Graph** | Interactive impact topology with affected nodes and direction of impact |
| 6 | **AI Agent Fleet** | Register of all agents: purpose, owner, risk, activity vs. baseline, policy, drift |
| 7 | **AI Agent Detail** | Identity, permissions, tools, data domains, baseline vs. current behavior, transparent risk breakdown, tool calls, prompts, outputs, approvals |
| 8 | **Top 10 Trust Indicators** | Core AI-governance scoring model — radar profile + per-indicator scores, explanations, and recommendations |
| 9 | **AI Flight Recorder** | Replayable, tamper-evident audit trail showing an agent going from a normal task to risky behavior |
| 10 | **Policy & Detection Center** | Ten runtime detection classes with severity, evidence, confidence, and recommended response |
| — | **Closed-Loop Control** | Out-of-band 7-stage response lifecycle (Detect→…→Recover) with a Kill-Switch / Enforcement console and human-on-the-loop approvals |
| — | **Network & DMZ Containment** | Egress-path map showing the rogue agent blocked out-of-band at the perimeter firewall |
| 11 | **Action Center** | Human-in-the-loop approvals (Approve / Reject / Request info) with a secure audit trail |
| 12 | **Executive Briefing** | One-click Executive / Technical / Regulatory summaries, grounded in the evidence set |
| — | **Business Impact** | Illustrative value metrics and the ten Responsible-AI controls |
| — | **Presentation Mode** | Full-screen, 10-step guided flow for hackathon judging |

Plus a **Run Demo Scenario** engine (Play / Pause / Step / Reset) that progressively reveals the incident from detection to recovery.

## Architecture

Sentinel AI is a **frontend-only single-page application** for maximum demo reliability — it runs with one command, needs no backend, and requires no API keys. A clean **AI abstraction layer** provides deterministic, evidence-grounded mock responses by default, with an optional hook for a real LLM.

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser (SPA)                            │
│                                                                 │
│   React + TypeScript + Vite + Tailwind + Recharts               │
│                                                                 │
│  ┌───────────────┐   ┌────────────────┐   ┌──────────────────┐  │
│  │  Pages (13)   │   │  Components /  │   │  App State Store  │  │
│  │  Incident +   │◄─►│  UI primitives │◄─►│  (demo engine,    │  │
│  │  Governance   │   │  charts, nav   │   │  approvals, audit)│  │
│  └───────┬───────┘   └────────────────┘   └──────────────────┘  │
│          │                                                      │
│  ┌───────▼────────────────────────────────────────────────┐    │
│  │  Logic layer                                            │    │
│  │  • risk.ts        transparent 0–100 risk scoring        │    │
│  │  • correlation.ts deterministic incident-correlation    │    │
│  │  • ai.ts          mock ⇆ optional-LLM abstraction       │    │
│  └───────┬────────────────────────────────────────────────┘    │
│          │                                                      │
│  ┌───────▼────────────────────────────────────────────────┐    │
│  │  Synthetic data model (src/data/*.ts)                   │    │
│  │  incidents · applications · infrastructure · releases · │    │
│  │  alerts · agents · agent actions · policies · violations│    │
│  │  · detections · evidence · recommendations · approvals ·│    │
│  │  executive updates · trust indicators · flight records  │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full diagram, data model, and logic details.

## Technology Stack

- **React 18 + TypeScript** — component model and type safety
- **Vite 5** — fast dev server and build
- **Tailwind CSS 3** — enterprise dark-theme design system
- **Recharts** — radar and bar charts
- **lucide-react** — icon set
- **react-router-dom** — client-side routing
- **State** — a lightweight React context store (demo engine + approvals + audit log)

No backend, no database server, no API keys — synthetic data is compiled into typed modules.

## How to Run

**Prerequisites:** Node.js 18+ (built and tested on Node 22) and npm.

```bash
# 1. install dependencies
npm install

# 2. start the app (one command)
npm run dev
```

Then open the URL Vite prints (default **http://localhost:5173**).

Other commands:

```bash
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

**Optional LLM mode:** copy `.env.example` to `.env` and set `VITE_LLM_API_KEY`. The app runs identically without it — the AI layer simply reports `AI mode: mock`.

## Demo Scenario

Click **Run Demo Scenario** (top bar) — the app jumps to the Unified Timeline and progressively reveals the incident. Use **Play / Pause / Step Forward / Reset**.

**The story:** A payment service begins experiencing elevated latency. At almost the same time, a recent release changed a database connection-pool setting, and a payment-processing AI agent starts retrying failed calls — **428 calls in five minutes (328% over baseline)** — then attempts an **out-of-scope administrative endpoint**, which is blocked. Customer impact rises.

Sentinel AI correlates it all and concludes:

- **Primary cause:** the database connection-pool configuration from the latest release (**87% confidence**)
- The AI agent **did not create** the incident — it **amplified** the impact via a retry storm and separately attempted an **unauthorized action**
- **Recommended:** roll back the release **and** pause the agent pending review — both gated by **human approval**

Full walk-through: [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md).

## The Top 10 Trust Indicators

Sentinel's core AI-governance model scores every agent 0–100 on ten dimensions (higher = more trustworthy):

1. **Identity** — verified, unique agent identity and provenance
2. **Purpose Alignment** — actions stay within the declared business purpose
3. **Permission Boundaries** — operates strictly within granted scopes
4. **Tool Usage** — only approved tools, at expected rates
5. **Data Access** — only approved data domains (minimization)
6. **Prompt Integrity** — inputs free of injection or manipulation
7. **Behavioral Stability** — behavior consistent with the learned baseline
8. **Policy Compliance** — no open policy violations
9. **Decision Explainability** — decisions carry evidence and rationale
10. **Human Oversight** — high-impact actions gated by humans

Each indicator shows a score, status, plain-language explanation, and an improvement recommendation. Detailed writeup: [`docs/TRUST_INDICATORS.md`](docs/TRUST_INDICATORS.md).

## Alignment with AI System Risk Scoring

> **Sentinel AI aligns with established AI system risk-scoring practices by evaluating inherent system risk, observed runtime behavior, likelihood, business impact, control effectiveness, and residual risk.**

Sentinel AI also **extends conventional AI system risk scoring into continuous runtime security:**

> **Traditional assessments establish the risk profile of an AI system. Sentinel AI continuously recalculates that risk as the system or AI agent interacts with data, tools, APIs, users, and business services.**

Each agent carries an **AI System Risk Profile** (Executive Overview and Agent Detail) using these labels:

| Label | Meaning |
|-------|---------|
| **AI System Risk Profile** | The agent's overall, continuously-recalculated risk view |
| **Inherent Risk** | Risk of the system by design, purpose, and scope of access |
| **Runtime Threat Score** | Observed runtime behavior versus baseline and policy |
| **Likelihood** | Probability of an adverse outcome given current behavior |
| **Business Impact** | Magnitude of impact on customers and business services |
| **Control Effectiveness** | How well runtime controls detect and contain the threat |
| **Residual Risk** | Risk remaining after control effectiveness is applied |
| **Risk Trend** | Direction of change (rising / falling / stable) |
| **Risk-Based Response** | The recommended response tier for the current residual risk |

An in-app information tooltip states:

> *Aligned with AI system risk-scoring principles. Prototype thresholds and weightings are illustrative and require calibration to enterprise risk appetite and governance standards before production use.*

**No certification, regulatory approval, industry-standard status, or implementation of any third-party proprietary methodology is claimed.** See [`docs/PLATFORM_GUIDE.md`](docs/PLATFORM_GUIDE.md) for the full model and the transparent residual-risk formula.

## Closed-Loop AI Security Control

Sentinel AI runs an **out-of-band control plane** that prevents autonomous agents from breaching their boundaries — continuously monitoring, computing dynamic risk, and executing a near-real-time response lifecycle **without relying on the agent's own runtime**:

**Detect → Decide → Revoke → Kill → Contain → Investigate → Recover**

Enforcement happens through external control points (**identity provider, agent gateway kill-switch, network policy, evidence vault**), so a compromised agent cannot disable or evade it. It is **human-on-the-loop**: reversible, low-blast-radius stages (Revoke, Contain) run automatically; high-impact stages (Kill, Recover) are human-gated — or auto-fire under **break-glass** above the critical residual-risk threshold, with a human able to abort.

Two built-in demo scenarios (switch in the demo bar):

- **Scenario A — Payment Amplifier:** an agent amplifies an outage via a retry storm; the loop revokes scope, pauses (human-approved), contains, and recovers.
- **Scenario B — Rogue Agent → DMZ Egress:** a **prompt-injected** market-data agent tries to exfiltrate PII to an external host beyond the DMZ; break-glass kills the session and **network policy blocks the egress at the perimeter — no data leaves**. See the **Network & DMZ Containment** map.

Full detail: [`docs/CONTROL_LOOP.md`](docs/CONTROL_LOOP.md) and [`docs/SCENARIOS.md`](docs/SCENARIOS.md).

## Responsible AI Controls

Human oversight · Explainability · Auditability · Data minimization · Permission boundaries · Confidence scoring · Policy enforcement · Role-based access · Secure logging · Transparent recommendations.

Every AI recommendation surfaces **why it was generated, its supporting evidence, its confidence level, the required approval, and its potential consequences** — and no high-impact action executes without a recorded human decision.

## Business Impact

*Illustrative prototype estimates — not measured production results.*

- **45 min → 8 min** investigation time
- **82%** reduction in initial triage time
- **25%** projected MTTR improvement
- **60%** reduction in manual status-reporting effort
- **100%** AI-agent action auditability
- **< 1s** to detect and block an unauthorized action

## Limitations

- **Synthetic data only** — a single scripted incident and a fixed agent fleet; no live integrations.
- **No real backend or auth** — state is in-memory and resets on reload; RBAC is represented, not enforced.
- **Deterministic mock AI** — correlation and scoring are transparent rules, not a trained model (this is intentional for auditability and demo stability).
- **Business metrics are illustrative**, clearly labeled throughout.
- Not hardened for production security, scale, or compliance certification.

## Production Roadmap

A prototype-to-production path is in [`docs/ROADMAP.md`](docs/ROADMAP.md). In brief:

- **Phase 1 — Connect:** ingest real telemetry (APM, logs, releases, CMDB, ticketing) and an AI-agent gateway/proxy for runtime signals.
- **Phase 2 — Ground:** retrieval over real evidence, model-assisted correlation with human-verifiable citations, persistent audit store.
- **Phase 3 — Enforce:** inline policy enforcement at the agent gateway (rate limits, scope allow-lists), RBAC/SSO, immutable evidence vault.
- **Phase 4 — Scale & Certify:** multi-tenant, multi-region; SOC 2 / model-risk-management alignment; regulator-ready evidence exports.

## Additional Docs

- [`docs/PLATFORM_GUIDE.md`](docs/PLATFORM_GUIDE.md) — platform guide, incl. the AI System Risk Scoring model
- [`docs/CONTROL_LOOP.md`](docs/CONTROL_LOOP.md) — Closed-Loop AI Security Control Architecture (out-of-band, human-on-the-loop)
- [`docs/SCENARIOS.md`](docs/SCENARIOS.md) — the two demo scenarios (Payment Amplifier · Rogue / DMZ Egress)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — architecture diagram, data model, risk & correlation logic
- [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md) — step-by-step demo walk-through
- [`docs/PRESENTATION_SCRIPT.md`](docs/PRESENTATION_SCRIPT.md) — five-minute judging script
- [`docs/TAB_GUIDE.md`](docs/TAB_GUIDE.md) — learn + present note for every tab (mirrors the in-app **Learn** mode)
- [`docs/TRUST_INDICATORS.md`](docs/TRUST_INDICATORS.md) — the Top 10 Trust Indicators explained
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — prototype-to-production roadmap
- [`docs/screenshots/`](docs/screenshots) — captured screens of every view

---

*Sentinel AI — a hackathon prototype. Synthetic data throughout. Built to demonstrate how a global financial institution can monitor both the health of its technology environment and the behavior of the AI agents operating within it.*
