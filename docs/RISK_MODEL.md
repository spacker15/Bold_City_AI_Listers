# Sentinel AI — Business-Aware AI Risk Model

> **Prototype disclaimer.** All thresholds, weightings, and scores in this
> document are **illustrative prototype estimates** calculated from synthetic
> data. Sentinel AI **aligns with established AI system risk-scoring
> practices** but claims **no certification, no regulatory approval, and no
> implementation of any proprietary third-party methodology**. Calibrate to
> your enterprise risk appetite and governance standards before any production
> use.

## Positioning

> Sentinel AI aligns with established AI system risk-scoring practices by
> evaluating inherent system risk, observed runtime behavior, likelihood,
> business impact, control effectiveness, and residual risk.

> Traditional assessments establish the risk profile of an AI system. Sentinel
> AI continuously recalculates that risk as an AI agent interacts with data,
> tools, APIs, users, and critical business services.

Sentinel AI keeps **Trust Score** and **Risk Score** separate:

- **Trust Score** — higher is better (see `docs/TRUST_INDICATORS.md`).
- **Risk Score** — higher is worse (this document).

## Risk layers

### 1. Inherent Risk

The risk of the system *by design*, before any runtime behavior. Scored from:

- autonomy
- data sensitivity
- tool privileges
- business criticality
- external connectivity
- decision impact
- reversibility

### 2. Runtime Threat Score

Observed runtime behavior versus baseline and policy. Scored from:

- behavior drift
- unauthorized access
- tool misuse
- excessive activity
- sensitive-data access
- failed actions
- policy violations
- prompt-integrity concerns
- purpose deviation

This maps to the transparent per-factor agent risk score in `src/lib/risk.ts`.

### 3. Business Exposure Score

The **primary differentiator** — what the behavior means to the business.
Scored from:

- financial authority
- client exposure
- business criticality
- regulatory exposure
- transaction volume
- geographic reach
- reputational sensitivity
- dependency concentration
- reversibility
- maximum plausible loss

### 4. Likelihood

| # | Level          |
|---|----------------|
| 1 | Rare           |
| 2 | Unlikely       |
| 3 | Possible       |
| 4 | Likely         |
| 5 | Almost Certain |

### 5. Impact

Scored **separately** across dimensions, then the **highest material impact**
is used as the default overall impact:

- financial
- client
- operational
- regulatory
- reputational
- cybersecurity
- privacy
- business-service criticality

### 6. Control Effectiveness

How well runtime controls detect and contain the threat:

- permission scoping
- API gateway controls
- rate limiting
- human approvals
- network controls
- secrets protection
- sandboxing
- monitoring coverage
- emergency suspension
- evidence capture

## Residual Enterprise Risk

An explainable, bounded blend of the risk layers, reduced by control
effectiveness. The prototype uses a transparent composite (implemented in
`src/lib/riskProfile.ts`):

```
Base Composite Risk =
    (Inherent Risk       × 0.20)
  + (Runtime Threat Score × 0.40)
  + (Business Exposure    × 0.40)

Residual = Base Composite × (1 − bounded control-effectiveness adjustment)
```

**Floor rule (non-negotiable):** confirmed **critical** runtime behavior
affecting a **critical** business service must **not** fall below **High**
solely because controls exist. Controls reduce residual risk; they do not erase
a live, confirmed, critical exposure.

### Risk levels

| Score  | Level    |
|--------|----------|
| 0–19   | Low      |
| 20–39  | Guarded  |
| 40–59  | Elevated |
| 60–79  | High     |
| 80–100 | Critical |

## Explainability requirements

Every score in the UI shows:

- component scores
- the calculation
- contributing signals
- evidence
- confidence
- business consequence
- triggered policies
- recommended action

## Worked example — the payment incident

| Layer                 | Value | Notes |
|-----------------------|-------|-------|
| Inherent Risk         | 82    | High autonomy, payment authority, critical service |
| Runtime Threat Score  | 88    | 428 calls / 5 min (+328%), blocked admin probe |
| Business Exposure     | 80    | Critical payment service, ~18,400 customers, regulatory relevance |
| Likelihood            | 4 (Likely) | Active, sustained retry loop |
| Impact (highest)      | Operational / Client | Payment delays, failed transactions |
| Control Effectiveness | 68    | Detection + gateway block effective; change control gap |
| **Residual**          | **63 — High** | Above the critical-service floor; drives the response tier |

The retry spike is never reported as "428 API calls." It is translated into
**potential payment delays, increased failed transactions, client complaints,
operational remediation, and possible regulatory reporting** — see
`docs/REPORTING_MODEL.md` and the Business Impact page.
