# Sentinel AI

### Enterprise AI Runtime Security & Operational Resilience Platform

> **Detect. Correlate. Govern. Respond. Report. Recover.**

Sentinel AI continuously monitors enterprise AI agents, **correlates their behavior with business services and technology incidents, calculates business-aware AI risk, orchestrates governed response actions, integrates with enterprise ticketing, and generates audience-specific reports.**

**Core product question:**

> If an AI agent behaves unexpectedly, what does it mean for the business, and what should happen next?

Sentinel AI does not stop at "an agent tried to upload a file." It translates technical AI-agent behavior into **financial exposure, client impact, operational disruption, regulatory exposure, reputational risk, and a recommended response.**

> ⚠️ **Prototype notice.** This is a hackathon prototype optimized for a short technical-executive demonstration. **All data is synthetic.** No real companies, people, internal systems, or confidential information are represented. All business-value figures are **illustrative prototype estimates**, not measured production results.

### Hackathon submission

| Field | Value |
|-------|-------|
| **Project title** | Sentinel AI |
| **Team** | Bold City AI-Listers |
| **Occasion** | 🎉 10th Anniversary Global Hackathon |
| **Label** | 10th Anniversary Prototype |
| **Target platform** | Cloud or on-premises (deployment-agnostic; cloud-native by default, on-prem option) |
| **Headline capability** | Business-aware AI runtime security — closed-loop, out-of-band, human-on-the-loop |

> _Team name + logo are wired in `src/data/branding.ts` (logo embedded as a data URI in `src/data/teamLogo.ts`), shown throughout the app and presentation._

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
11. [Business Impact Engine](#business-impact-engine)
12. [Closed-Loop AI Security Control (Response Model)](#closed-loop-ai-security-control-response-model)
13. [Ticketing Integration](#ticketing-integration)
14. [Automated Reporting](#automated-reporting)
15. [Responsible AI Controls](#responsible-ai-controls)
16. [Business Value](#business-value)
17. [Limitations](#limitations)
18. [Roadmap](#roadmap)
19. [Additional Docs](#additional-docs)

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

Today those answers live across a dozen disconnected tools. Correlating them by hand takes **~45 minutes just to triage**, and AI-agent behavior is often a blind spot — invisible until it has already caused the damage.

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
| 11 | **Response Center** | Human-in-the-loop approvals (Approve / Reject / Request info) with a secure audit trail |
| 12 | **Business Impact** | Financial, client, operational, regulatory, reputational & cyber risk; blast radius; max plausible loss |
| 13 | **Ticketing** | Vendor-agnostic connector (ServiceNow / Jira / PagerDuty); auto-open, lifecycle sync, evidence + report links |
| 14 | **Reports** | Six audience reports from one evidence set, approval-gated, export to PDF / HTML / Markdown / JSON |
| 15 | **Roadmap** | Prototype scope + Phases 2–5, clearly labeled as roadmap items |
| 16 | **Platform Guide** | In-app SOP: what each page does, who it's for, key data, actions, and demo flow |
| — | **Closed-Loop Control** | Out-of-band 7-stage response lifecycle with Kill-Switch console and human-on-the-loop approvals |
| — | **Presentation Mode** | Full-screen, 10-part guided flow for hackathon judging |

Plus a **Run Demo Scenario** engine (Play / Pause / Step / Reset) that progressively reveals the incident from detection to recovery — including automatic ticket creation and report generation.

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

**The story:** A **Client Reporting Agent** — normally internal-only, with zero external egress — ingests a client document that hides a **prompt injection**. The injection hijacks the agent's goal: it stages a file of **12,400 client records (PII)**, invokes an **unapproved external file-upload tool**, and attempts to upload the file to an **offshore host in the Cayman Islands (store-8842.ky)** that routes onward to **a restricted / sanctioned jurisdiction**. The out-of-band control plane **blocks the egress at the perimeter firewall — no data leaves** — and break-glass kills the session.

Sentinel AI correlates it all and concludes:

- **Primary cause:** the prompt injection hidden in the ingested client document (**96% confidence**)
- The AI agent **was hijacked** — a compromised vector, not malicious by design; **over-broad tool & egress permissions** were the contributing control gap
- **Recommended:** **block egress + break-glass kill the session**, then **reinstate the agent under egress-deny** after Compliance sign-off — high-impact stages gated by **human approval**

As the scenario advances, Sentinel AI **auto-opens a ticket** (INC-4102) in the active ITSM connector, attaches evidence and approvals, and **generates the audience reports** — then closes the ticket on recovery. The ten guided steps are: client document ingested → prompt injection detected → sensitive file staged (12,400 records) → unapproved upload tool invoked → egress attempt to offshore host → restricted destination detected → egress blocked out-of-band → business risk calculated (Critical) → break-glass kill + human approval → recovery & reports completed.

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

**No certification, regulatory approval, industry-standard status, or implementation of any third-party proprietary methodology is claimed.** See [`docs/RISK_MODEL.md`](docs/RISK_MODEL.md) for the full model and the transparent residual-risk formula.

## Business Impact Engine

The **primary differentiator**. For each incident, Sentinel AI calculates and displays **financial, client, operational, regulatory, reputational, and cybersecurity risk**, plus business-service criticality, estimated blast radius, maximum plausible loss category, and residual enterprise risk.

Every AI agent is mapped to its **business context** — business service, business owner, technical owner, client-facing status, transaction volume, data sensitivity, geographic reach, legal entities, regulatory relevance, dependency graph, financial authority, and action reversibility — so a technical signal becomes a business consequence.

> It does not stop at **a blocked file upload**. It translates that into **sanctions and regulatory exposure, a data-sovereignty and privacy breach of client PII, client-confidentiality impact, operational remediation, and mandatory regulatory reporting.**

Full model: [`docs/RISK_MODEL.md`](docs/RISK_MODEL.md).

## Closed-Loop AI Security Control (Response Model)

Sentinel AI runs an **out-of-band control plane** that prevents autonomous agents from breaching their boundaries — continuously monitoring, computing dynamic risk, and executing a near-real-time response lifecycle **without relying on the agent's own runtime**:

**Detect → Decide → Revoke → Kill → Contain → Investigate → Recover**

Enforcement happens through external control points (**identity provider, agent gateway kill-switch, network policy, evidence vault**), so a compromised agent cannot disable or evade it. It is **human-on-the-loop**: reversible, low-blast-radius stages (Revoke, Contain) run automatically; high-impact stages (Kill, Recover) are human-gated — or auto-fire under **break-glass** above the critical residual-risk threshold, with a human able to abort.

Two built-in demo scenarios (switch in the demo bar):

- **Scenario A — Sanctioned Exfiltration:** a **prompt-injected** Client Reporting Agent is hijacked into exporting 12,400 client records and attempting to upload them to an offshore host that routes to a restricted / sanctioned jurisdiction; the loop revokes tokens, blocks egress, break-glass kills the session (human-abortable), contains, and recovers under egress-deny — **no data leaves**.
- **Scenario B — Rogue Agent → DMZ Egress:** a **prompt-injected** market-data agent tries to exfiltrate PII to an external host beyond the DMZ; break-glass kills the session and **network policy blocks the egress at the perimeter — no data leaves**. See the **Network & DMZ Containment** map.

The UI uses the shorter operational sequence **Detect → Correlate → Assess → Decide → Contain → Recover**. Enforcement points are mocked/abstracted for IAM, API gateway, network controls, secrets manager, container platform, orchestration, service mesh, SIEM/SOAR, and ticketing. Low-risk actions (increase logging/monitoring, rate-limit, block one endpoint, disable one tool, collect evidence, alert) run automatically; high-impact actions (pause agent, revoke privileged access, roll back a change, isolate a workflow) require human approval; emergency actions fire only under break-glass (Critical risk + high confidence + predefined policy + business thresholds exceeded) with immediate human notification and post-action review.

Full detail: [`docs/CONTROL_LOOP.md`](docs/CONTROL_LOOP.md) and [`docs/SCENARIOS.md`](docs/SCENARIOS.md).

## Ticketing Integration

Sentinel AI writes every major incident into your system of record through a **single vendor-agnostic connector interface** (`TicketConnector` in `src/data/ticketing.ts`) — the platform is **not hard-coded to one vendor**. The prototype ships **mocked connectors for ServiceNow, Jira, and PagerDuty** and demonstrates a full simulated flow: **create ticket → update status → attach timeline & evidence → attach recommendations → record approvals → add report links → close on recovery.** Ticket status is shown prominently on the **Incident** view and the **Executive Overview**, and opens automatically when the incident is declared in the demo. Switch connectors live on the **Ticketing** page.

## Automated Reporting

Reporting is integrated into the incident lifecycle: **one evidence set generates six audience-specific reports** — **Technical Operations, Executive Summary, Board Brief, Regulator Package (regulator-ready draft for review), Client Communication, and Lessons Learned.** Reports use consistent incident facts, adapt language to the audience, **require approval before release** (for sensitive audiences), show generation status, and support **mocked export to PDF, HTML, Markdown, and JSON** — each timestamped, linked to the originating ticket, and grounded in the shared evidence. Generation is driven by lifecycle triggers (incident declared, material-impact threshold crossed, risk reaches Critical, recovery confirmed, final review completed). Full model: [`docs/REPORTING_MODEL.md`](docs/REPORTING_MODEL.md).

## Responsible AI Controls

Human oversight · Explainability · Auditability · Data minimization · Permission boundaries · Confidence scoring · Policy enforcement · Role-based access · Secure logging · Transparent recommendations.

Every AI recommendation surfaces **why it was generated, its supporting evidence, its confidence level, the required approval, and its potential consequences** — and no high-impact action executes without a recorded human decision.

## Business Value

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

## Roadmap

Shown in-app on the **Roadmap** page (`/roadmap`) and in [`docs/ROADMAP.md`](docs/ROADMAP.md). Everything beyond the prototype is clearly labeled as a roadmap item, not current functionality.

- **Prototype (this build):** incident intelligence · runtime security · business impact · risk scoring · response · reports · ticketing.
- **Phase 2 — Enterprise Integration:** live ServiceNow & Jira connectors · SIEM/SOAR · CMDB sync · SSO · RBAC · multi-region.
- **Phase 3 — AI Governance:** agent inventory · ownership registry · asset discovery · lifecycle governance · model registry · policy management.
- **Phase 4 — Predictive Runtime Intelligence:** advanced baselining · attack-path analysis · blast-radius prediction · cross-agent correlation · predictive incident risk.
- **Phase 5 — Enterprise Resilience:** continuous control validation · board scorecards · operational-resilience reporting · simulation & testing · cross-business benchmarking.

**Deliberately out of scope** for this prototype: enterprise-wide AI discovery, shadow-AI detection, digital-twin simulation, predictive behavior modeling, advanced compliance mapping, AI memory analysis, cost analytics, an AI marketplace, full production authentication, enterprise-scale data retention, a large integration catalog, and production-ready regulatory submissions.

## Additional Docs

- [`docs/PLATFORM_SOP.md`](docs/PLATFORM_SOP.md) — **platform SOP**: what each page does, users, key data, actions, demo flow (mirrors the in-app Platform Guide)
- [`docs/RISK_MODEL.md`](docs/RISK_MODEL.md) — **business-aware AI risk model**: layers, likelihood, impact, control effectiveness, residual-risk formula
- [`docs/REPORTING_MODEL.md`](docs/REPORTING_MODEL.md) — **reporting model**: one evidence set, six audience reports, approval & export
- [`docs/PLATFORM_GUIDE.md`](docs/PLATFORM_GUIDE.md) — platform guide, incl. the AI System Risk Scoring model
- [`docs/CONTROL_LOOP.md`](docs/CONTROL_LOOP.md) — Closed-Loop AI Security Control Architecture (out-of-band, human-on-the-loop)
- [`docs/SCENARIOS.md`](docs/SCENARIOS.md) — the two demo scenarios (Sanctioned Exfiltration · Rogue / DMZ Egress)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — architecture diagram, data model, risk & correlation logic
- [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md) — step-by-step demo walk-through
- [`docs/PRESENTATION_SCRIPT.md`](docs/PRESENTATION_SCRIPT.md) — five-minute judging script
- [`docs/TAB_GUIDE.md`](docs/TAB_GUIDE.md) — learn + present note for every tab (mirrors the in-app **Learn** mode)
- [`docs/TRUST_INDICATORS.md`](docs/TRUST_INDICATORS.md) — the Top 10 Trust Indicators explained
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — prototype-to-production roadmap
- [`docs/screenshots/`](docs/screenshots) — captured screens of every view

---

*Sentinel AI — a hackathon prototype. Synthetic data throughout. Built to demonstrate how a global financial institution can monitor both the health of its technology environment and the behavior of the AI agents operating within it.*
