# Sentinel AI — Platform Guide

> Hackathon prototype. All data is synthetic. Business figures and risk thresholds are illustrative estimates.

This guide describes how the platform is organized and how to operate it, with a focus on the **AI System Risk Scoring** model.

## 1. What Sentinel AI is

Sentinel AI combines an **AI Incident Commander** (correlate signals → probable root cause → recommended actions → executive updates) with an **AI Guardian** (runtime monitoring, trust scoring, and audit of every AI agent). It is one console for both the health of the technology environment and the behavior of the AI agents operating within it.

## 2. Navigation map

| Area | Views |
|------|-------|
| **Command** | Executive Overview |
| **Incident Commander** | Active Incident · Unified Timeline · Root Cause · Dependency Graph |
| **AI Guardian** | Agent Fleet · Agent Detail · Top 10 Trust Indicators · AI Flight Recorder · Policy & Detection |
| **Response & Value** | Action Center · Executive Briefing · Business Impact |
| **Presentation Mode** | Full-screen 10-step judging flow |

Use **Run Demo Scenario** (top bar) to play the incident from detection to recovery.

## 3. Alignment with AI System Risk Scoring

**Sentinel AI aligns with established AI system risk-scoring practices by evaluating inherent system risk, observed runtime behavior, likelihood, business impact, control effectiveness, and residual risk.**

**Traditional assessments establish the risk profile of an AI system. Sentinel AI continuously recalculates that risk as the system or AI agent interacts with data, tools, APIs, users, and business services.**

> **Information tooltip (shown in-app):** *Aligned with AI system risk-scoring principles. Prototype thresholds and weightings are illustrative and require calibration to enterprise risk appetite and governance standards before production use.*

**No certification, regulatory approval, industry-standard status, or implementation of any third-party proprietary methodology is claimed.**

### 3.1 The AI System Risk Profile

Every agent carries an **AI System Risk Profile**, surfaced on the Executive Overview (compact) and Agent Detail (full), using these labels:

| Label | Definition | Direction |
|-------|------------|-----------|
| **Inherent Risk** | Risk of the system by design, purpose, and scope of access | higher = riskier |
| **Runtime Threat Score** | Observed runtime behavior versus baseline and policy | higher = riskier |
| **Likelihood** | Probability of an adverse outcome given current behavior | higher = riskier |
| **Business Impact** | Magnitude of impact on customers and business services | higher = riskier |
| **Control Effectiveness** | How well runtime controls detect and contain the threat | higher = stronger |
| **Residual Risk** | Risk remaining after control effectiveness is applied | higher = riskier |
| **Risk Trend** | Direction of change over the current window | rising / falling / stable |
| **Risk-Based Response** | Recommended response tier for the current residual risk | — |

### 3.2 Transparent residual-risk formula

Residual risk is a transparent, weighted blend reduced by control effectiveness (see `src/lib/riskProfile.ts`):

```
gross    = 0.40·RuntimeThreat + 0.30·Inherent + 0.15·Likelihood + 0.15·BusinessImpact
residual = round( gross × (1 − 0.35 × ControlEffectiveness/100) )   // clamped 0–100
```

**Worked example — Client Reporting Agent (demo incident):**

| Input | Value |
|-------|-------|
| Inherent Risk | 88 |
| Runtime Threat Score | 93 |
| Likelihood | 92 |
| Business Impact | 92 |
| Control Effectiveness | 16 |
| **Residual Risk** | **88 (Critical)** |
| Risk Trend | Rising during incident (+40) |
| Risk-Based Response | Break-glass kill session, block egress, reinstate under egress-deny after Compliance sign-off |

### 3.3 Risk-Based Response tiers

| Residual band | Response |
|---------------|----------|
| 0–29 (Normal) | Continue standard monitoring; no intervention required |
| 30–59 (Warning) | Increase monitoring and notify the application owner |
| 60–79 (High) | Restrict permissions; require human approval for sensitive actions |
| 80–100 (Critical) | Pause agent, restrict to approved scope, escalate to AI Governance |

(An open critical policy violation escalates the response regardless of band.)

### 3.4 Relationship to the Top 10 Trust Indicators

The Trust Indicators (higher = better) and the AI System Risk Profile (higher = worse, except Control Effectiveness) are two views of the same evidence. Weak Trust Indicators — Permission Boundaries, Data Access, Behavioral Stability, Policy Compliance — map directly to the risk factors that drive the Runtime Threat Score and, in turn, Residual Risk. See [`TRUST_INDICATORS.md`](TRUST_INDICATORS.md).

## 4. Human-in-the-loop

No high-impact action is automated. Every recommendation shows **why it was generated, its supporting evidence, its confidence, the required approval, and its potential consequences.** Decisions are recorded to a secure audit trail (Action Center).

## 5. Calibration note

All thresholds, weightings, and bands in this prototype are **illustrative**. Before any production use they require calibration to the enterprise's risk appetite, control catalog, and governance standards. See the [production roadmap](ROADMAP.md).
