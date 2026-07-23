# Sentinel AI — Platform Standard Operating Procedure (SOP)

> Prototype for the **10th Anniversary Global Hackathon** by **Bold City
> AI-Listers**. All data is synthetic; all metrics are illustrative prototype
> estimates. This SOP is mirrored in-app on the **Platform Guide** page (`/guide`).

## Core product question

> If an AI agent behaves unexpectedly, what does it mean for the business, and
> what should happen next?

**Mission:** Detect · Correlate · Govern · Respond · Report · Recover.

## Intended users

- **Technical executives / operational risk** — Executive Overview, Business
  Impact, Reports (Executive, Board).
- **Incident managers / SRE** — Incident Detail, Timeline, Root Cause,
  Response Center, Ticketing.
- **AI Governance / security** — Agent Fleet, Trust Indicators, Detections,
  Closed-Loop Control, Reports (Regulator, Lessons Learned).

## Page reference

| Page (route) | Intended users | Key data | Actions |
|--------------|----------------|----------|---------|
| **Executive Overview** (`/overview`) | Execs, op risk | Enterprise & domain health, active incident, highest-risk agent, residual risk, top actions, ticket & report readiness | Scan posture; drill into incident/actions |
| **Incident Detail** (`/incident`) | Incident mgmt, SRE | Incident facts, affected services, AI summary, teams, **ticket status** | Review impact; open timeline/root-cause/ticket |
| **Unified Timeline** (`/timeline`) | Responders | Correlated release/infra/cyber/agent/business events with relationship labels | Separate cause vs contributing vs correlated |
| **Root Cause** (`/root-cause`) | SRE, engineering | Probable cause, confidence, alternative hypotheses, evidence | Validate before approving remediation |
| **Dependency Graph** (`/dependencies`) | Responders | Impact topology / blast path | Trace propagation |
| **Agent Fleet** (`/agents`) | Governance, security | Every agent: risk, drift, policy, business mapping | Triage; open agent detail |
| **AI Agent Detail** (`/agents/:id`) | Governance | Identity, purpose, owner, permissions, tools, baseline vs current, trust, risk, actions, violations | Deep-dive one agent |
| **Top 10 Trust Indicators** (`/trust`) | Governance | Ten trust dimensions per agent (score/status/baseline/observed/recommendation) | Assess runtime trust |
| **AI Flight Recorder** (`/flight-recorder`) | Security, audit | Replayable action trail (prompt/tool/API/decision/policy/approval) | Replay; export evidence |
| **Policy & Detection** (`/detections`) | Security ops | Detections with evidence, confidence, response, technique mapping | Investigate/contain |
| **Closed-Loop Control** (`/control-loop`) | Security & ops | Detect→Decide→Revoke→Kill→Contain→Investigate→Recover, approval gates | Approve human-gated stages |
| **Response Center** (`/actions`) | Incident commander | Recommendations, approval level, enforcement point, response/recovery status, evidence | Approve / reject / request info |
| **Business Impact** (`/impact`) | Execs, op risk | Financial, client, operational, regulatory, reputational, cyber risk; blast radius; max plausible loss | Translate behavior into consequence |
| **Ticketing** (`/ticketing`) | Incident mgmt | Vendor-agnostic connector, ticket record, lifecycle timeline, attached evidence & report links | Switch connector; open/update/track ticket |
| **Reports** (`/reports`) | All audiences | Six audience reports from one evidence set; approval & export status | Generate, approve, export (PDF/HTML/MD/JSON) |
| **Roadmap** (`/roadmap`) | Stakeholders | Prototype scope + Phases 2–5 | Understand current vs future |
| **Platform Guide** (`/guide`) | All | This SOP, in-app | Navigate; learn the demo flow |
| **Presentation Mode** (`/present`) | Presenters | Full-screen 10-part demo deck | Present the 5-minute story |

## Global controls

- **Run Demo Scenario** (control bar) — Start / Pause / Next / Reset the guided
  10-step scenario.
- **Scenario selector** — Payment Amplifier (primary) or Rogue / DMZ Egress.
- **Learn toggle** (top bar) — shows per-page learning + presenter notes.

## How the guided demo scenario flows

1. **Release deployed** — PAY-2026.7.3 ships a DB connection-pool change.
2. **Database latency rises** — pool saturates.
3. **Payment-service alert fires** — P95 latency breaches threshold.
4. **AI-agent API activity spikes** — 428 calls / 5 min (baseline < 40); admin probe blocked.
5. **Unauthorized endpoint attempt detected** — separate policy violation; **ticket auto-opens**.
6. **Customer impact increases** — ~18,400 customers; root cause + contributing factor identified.
7. **Root cause & risk** — release is primary cause (87%); business risk calculated.
8. **Business risk calculated** — residual enterprise risk = High; response tier selected.
9. **Response requires human approval** — rollback + agent pause approved.
10. **Recovery & reports completed** — service recovers; audience reports ready; ticket resolved.

## Operating the incident (recommended sequence)

1. **Overview** → confirm posture and the active SEV1.
2. **Incident** → read the AI summary; note ticket status.
3. **Timeline / Root Cause** → confirm cause vs amplifier and confidence.
4. **Agent Detail / Trust** → see the agent's behavior vs baseline.
5. **Business Impact / Risk** → understand the exposure and residual risk.
6. **Response Center / Control Loop** → approve human-gated actions.
7. **Ticketing** → verify the record, evidence, and approvals.
8. **Reports** → generate, approve, and export the audience reports.

## Definition of done (executive answers in < 2 minutes)

What happened · why · which agent · cause or amplifier · which business service ·
financial/client/operational/regulatory/reputational impact · residual risk ·
recommended action · human approval needed · ticket created · supporting
evidence · which reports are ready.
