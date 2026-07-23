# Sentinel AI — Prototype-to-Production Roadmap

> The prototype is intentionally frontend-only with synthetic data. This is the path to a production platform. The clean data model (`src/data/types.ts`) and AI abstraction seam (`src/lib/ai.ts`) are designed so each phase slots in behind the existing interfaces without rewriting the UI.

## Phase 0 — Prototype (this repo) ✅

- 13 views across Incident Commander + AI Guardian
- Deterministic demo scenario, transparent risk + correlation rules, mock AI
- Top 10 Trust Indicators, Flight Recorder, human-in-the-loop Action Center
- **Synthetic data; illustrative metrics; no backend/auth**

## Phase 1 — Connect (real signals)

**Goal:** replace synthetic feeds with live telemetry.

- **Ingestion service** (Node/FastAPI) with connectors: APM/metrics, log platform, release/CI pipeline, CMDB/dependency graph, ticketing, cloud provider health.
- **AI-agent gateway/proxy** as the source of runtime agent signals: tool calls, data-domain access, prompts/outputs (as metadata), rate, and scope checks.
- **Event bus** (e.g. Kafka) normalizing everything into the existing `TimelineEvent` / `Alert` / `ToolCall` shapes.
- Persist to a store (Postgres + object storage for evidence).

## Phase 2 — Ground (trustworthy AI)

**Goal:** model-assisted analysis that stays auditable.

- Flip `ai.ts` to the `llm` path behind a server proxy (keys never in the browser).
- **Retrieval-grounded** correlation and summaries: every AI claim cites the underlying evidence (runbooks, prior incidents, telemetry) — human-verifiable, structured JSON outputs.
- Keep the **deterministic rules as guardrails** and as the explainability backbone; the model proposes, the rules and evidence justify.
- **Persistent audit store** for the Flight Recorder and all approvals.

## Phase 3 — Enforce (from advisory to control)

**Goal:** close the loop safely. *(The prototype now models this as the [Closed-Loop AI Security Control Architecture](CONTROL_LOOP.md): an out-of-band control plane running Detect → Decide → Revoke → Kill → Contain → Investigate → Recover, human-on-the-loop with break-glass. Production work below hardens it into real enforcement.)*

- **Inline policy enforcement** at the agent gateway: token-bucket rate limits, scope allow-lists, deny-by-default data domains, auto-pause on drift thresholds — all with human-approval gates for high-impact actions.
- **RBAC + SSO/OIDC**, mapping the represented roles (Incident Manager, SRE, Cyber, AI Governance, Exec, Audit) to real least-privilege permissions.
- **Immutable evidence vault** (WORM storage) for regulator-grade audit trails.
- Two-person approval and break-glass workflows for pause/restrict/rollback.

## Phase 4 — Scale & Certify

**Goal:** enterprise-ready.

- Multi-tenant, multi-region; high-availability ingestion and query.
- Alerting/on-call integrations (paging, chat-ops), status-page automation.
- **Compliance alignment:** SOC 2, model-risk-management (e.g. SR 11-7-style) documentation, data-residency controls, PII handling and redaction.
- **Regulator-ready exports:** one-click evidence packages (timeline + detections + Flight Recorder + approvals + root cause).
- Continuous evaluation of the Trust Indicator model against labeled incidents.

## Guardrails carried through every phase

- Human-in-the-loop on high-impact actions — never removed, only streamlined.
- Explainability and confidence on every recommendation.
- Data minimization and permission boundaries enforced, not just observed.
- Complete, immutable auditability of AI-agent behavior.

## Non-goals (deliberately out of scope for the prototype)

- Production authentication, secrets management, and hardening
- Real integrations or live data
- Trained/tuned models (the prototype's logic is transparent rules by design)
- Claims of measured business results (all figures are illustrative estimates)
