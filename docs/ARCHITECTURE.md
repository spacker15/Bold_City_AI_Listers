# Sentinel AI — Architecture

> Hackathon prototype. All data is synthetic.

## 1. Design goals

| Goal | Decision |
|------|----------|
| Runs with **one command**, no keys | Frontend-only SPA; synthetic data compiled in; mock AI by default |
| **Stable & impressive** for judging | Deterministic scenario engine; no flaky network calls |
| **Auditable & explainable** | Transparent rule-based risk + correlation, not a black box |
| **Extensible** to real systems | Clean data model + AI abstraction seam for a future backend/LLM |

## 2. High-level architecture

```
                          ┌───────────────────────────────┐
                          │            Browser             │
                          │        Single-Page App         │
                          └───────────────┬───────────────┘
                                          │
        ┌─────────────────────────────────┼─────────────────────────────────┐
        │                                 │                                 │
┌───────▼────────┐              ┌─────────▼──────────┐            ┌─────────▼─────────┐
│  Presentation  │              │   App State Store   │            │   Logic Layer     │
│  React pages + │◄────────────►│  (React Context)    │◄──────────►│  risk /           │
│  UI components │  read/render │  • demo step engine │  compute   │  correlation /    │
│  + Recharts    │              │  • approvals        │            │  ai (mock⇆llm)    │
└───────┬────────┘              │  • audit log        │            └─────────┬─────────┘
        │                       └─────────────────────┘                      │
        │                                                                    │
        │                    ┌───────────────────────────────┐              │
        └───────────────────►│   Synthetic Data Model         │◄─────────────┘
                             │   src/data/*.ts (typed)        │
                             └───────────────────────────────┘
```

The app is split into four layers with strict one-directional dependencies (pages → logic → data):

- **Presentation** — routed pages and reusable UI primitives (`src/pages`, `src/components`)
- **App State** — a single React Context store (`src/store/AppState.tsx`) owning the demo scenario step (0–10), the human approval decisions, and the immutable audit log
- **Logic** — pure functions for risk scoring, correlation, and the AI abstraction (`src/lib`)
- **Data** — typed synthetic datasets (`src/data`)

## 3. Repository layout

```
src/
  main.tsx                 app entry + router
  App.tsx                  route table (13 views + presentation)
  index.css                Tailwind + design-system component classes
  store/
    AppState.tsx           demo engine, approvals, audit log (React Context)
  lib/
    risk.ts                transparent 0–100 agent risk scoring
    correlation.ts         deterministic incident-correlation rules
    ai.ts                  mock ⇆ optional-LLM abstraction (grounded, structured)
    format.ts              status → color/label helpers
  components/
    Layout.tsx             app shell (sidebar + status ribbon + demo bar)
    Sidebar.tsx, DemoBar.tsx, nav.ts
    ui.tsx                 Card, Gauge, StatusBadge, ScoreBar, Metric, etc.
  data/
    types.ts               all domain types
    incident.ts            incident, applications, infrastructure, releases, alerts, health
    agents.ts              agent fleet + trust-indicator builder + risk factors
    timeline.ts            unified timeline events
    dependency.ts          dependency graph nodes + edges
    detections.ts          runtime detections (10 classes)
    recommendations.ts     human-in-the-loop recommendations
    rootcause.ts           root cause, hypotheses, evidence, validation
    flightRecorder.ts      replayable agent audit trail + business metrics
    briefing.ts            executive / technical / regulatory briefings
docs/                      README supporting docs + screenshots
```

## 4. Data model

Models (see `src/data/types.ts`) cover every entity the brief calls for:

`Incident` · `Application` · `InfraComponent` · `Release` · `Alert` · `Agent` · `ToolCall` (agent actions) · `TrustIndicator` · `RiskFactor` · `Policy`/`PolicyViolation` · `Detection` · `FlightRecord` (evidence) · `Recommendation` · approvals (`Agent.humanApprovals` + store `decisions`) · executive updates (`Briefing`) · `TimelineEvent` · `DependencyNode`/`DependencyEdge` · `BusinessMetric`.

## 5. Risk-scoring logic (`src/lib/risk.ts`)

Transparent, additive, and shown in the UI:

```
Risk Score =
    Behavior Drift
  + Permission Violation
  + Sensitive Data Access
  + Tool Misuse
  + Excessive Activity
  + Prompt Injection Indicator
  + Repeated Failure Indicator      → normalized to 0–100
```

Each factor contributes **bounded points** (`min(points, max)`); the sum is clamped to 0–100. Bands:

| Score | Level |
|-------|-------|
| 0–29 | Normal |
| 30–59 | Warning |
| 60–79 | High |
| 80–100 | Critical |

The Client Reporting Agent scores **88 (Critical)**; the Agent Detail page renders the full contribution breakdown.

## 6. Incident-correlation logic (`src/lib/correlation.ts`)

Deterministic rules assign each event a **relationship** and contribute weight to the confidence score:

| Rule | Outcome |
|------|---------|
| Injection-like content in an ingested document precedes the goal change | Increase prompt-injection-causation confidence (**primary cause**) |
| A similar prior injection incident exists | Increase root-cause confidence (**primary cause**) |
| Agent invokes a tool outside its approved set | Create a critical policy violation (**contributing control gap**) |
| Agent attempts external egress from a zero-egress baseline | Flag data-exfiltration behavior (**contributing**) |
| Destination routes to a restricted / sanctioned jurisdiction | Escalate business exposure (**contributing**) |
| Agent behavior changes only *after* the injected document is ingested | Classify the agent as a **hijacked vector**, not the origin |

Events are classified as **primary cause / contributing factor / correlated event / response** (and unrelated). Confidence = sum of applied rule weights, capped at 100 → **96%** for this incident.

## 7. AI abstraction layer (`src/lib/ai.ts`)

- **Default: `mock`** — deterministic, evidence-grounded generators. No key, no network.
- **Optional: `llm`** — enabled when `VITE_LLM_API_KEY` is present (seam for a real model).
- Every result is a structured object carrying `mode`, `confidence`, and `grounding` (the evidence used) — supporting explainability and auditability.

## 8. Demo scenario engine (`src/store/AppState.tsx`)

A 10-step state machine drives progressive reveal across the whole app. Data rows carry a `revealStep`; views show a row when `step === 0` (full static view) or `revealStep <= step` (building during the demo). Controls: **Run / Play / Pause / Step Forward / Reset**. Every step and every human decision is written to the audit log.

## 9. Why frontend-only

For a 24-hour prototype, a backend adds failure modes (ports, DB, keys) without adding demo value. The AI seam and typed data model mean a real backend/LLM can be introduced behind the same interfaces without touching the presentation layer — see [`ROADMAP.md`](ROADMAP.md).
