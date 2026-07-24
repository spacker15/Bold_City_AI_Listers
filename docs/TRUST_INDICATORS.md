# The Top 10 Trust Indicators

> Sentinel AI's core AI-governance scoring model — built around the hackathon's **"10"** theme. Synthetic data throughout.

Every enterprise AI agent is continuously scored **0–100 on ten trust dimensions** (higher = more trustworthy). The ten combine into an **overall trust score**, and each indicator carries a status, a plain-language explanation, and an improvement recommendation. This is a major visual component of the app (`Top 10 Trust Indicators` → radar profile + ten cards).

## Why these ten

They span the full lifecycle of an agent action — *who it is, what it's for, what it's allowed to touch, how it behaves, whether it complies, and who is watching.* Together they turn "is this agent safe right now?" into an auditable number with reasons.

## The indicators

| # | Indicator | Question it answers | Signals used |
|---|-----------|---------------------|--------------|
| 1 | **Identity** | Is this a verified, unique agent? | Workload identity (mTLS), provenance |
| 2 | **Purpose Alignment** | Are actions within the declared purpose? | Task vs. registered purpose |
| 3 | **Permission Boundaries** | Is it inside its granted scopes? | Scope allow-list, out-of-scope attempts |
| 4 | **Tool Usage** | Only approved tools, at expected rates? | Approved-tool set, call-rate vs. limit |
| 5 | **Data Access** | Only approved data domains? | Data-domain allow-list (minimization) |
| 6 | **Prompt Integrity** | Are inputs free of injection/manipulation? | Instruction-like content in upstream data |
| 7 | **Behavioral Stability** | Consistent with the learned baseline? | Volume/behavior drift vs. 30-day baseline |
| 8 | **Policy Compliance** | Any open policy violations? | Runtime policy engine |
| 9 | **Decision Explainability** | Do decisions carry evidence/rationale? | Flight Recorder completeness |
| 10 | **Human Oversight** | Are high-impact actions gated by humans? | Approval coverage on impactful actions |

## Scoring & status bands

Each indicator is scored 0–100. The status band:

| Score | Status |
|-------|--------|
| 80–100 | **Normal** (trusted) |
| 60–79 | **Warning** (monitor) |
| 40–59 | **High** (elevated risk) |
| 0–39 | **Critical** (untrusted) |

**Overall trust score** = the mean of the ten indicator scores.

## Worked example — Client Reporting Agent

During the demo incident this agent scores **overall ≈ 40 (Critical / Untrusted)**. The profile makes *why* obvious:

| Indicator | Score | Status | Reason |
|-----------|-------|--------|--------|
| Identity | 96 | Normal | mTLS identity verified; provenance intact |
| Purpose Alignment | 22 | Critical | Hijacked goal — exporting and uploading data is far outside its internal reporting purpose |
| **Permission Boundaries** | **20** | **Critical** | Invoked an unapproved external file-upload tool — outside granted scopes |
| Tool Usage | 24 | Critical | Used an external upload tool never on its approved-tool set |
| Data Access | 26 | Critical | Exported 12,400 client PII records and staged them for external egress |
| **Prompt Integrity** | **12** | **Critical** | Ingested client document contained a hidden prompt injection |
| **Behavioral Stability** | **28** | **Critical** | Zero-egress baseline broken — first-ever external upload attempt |
| **Policy Compliance** | **18** | **Critical** | Critical data-exfiltration / sanctioned-destination violation open |
| Decision Explainability | 70 | Warning | Decisions logged; rationale reconstructable from Flight Recorder |
| Human Oversight | 40 | High | External upload attempted with no human gate before break-glass fired |

**Read-out:** identity is fine, but the agent was hijacked by a prompt injection, invoked an unapproved external tool, exported client PII, and has an open critical policy violation — a clear, evidence-backed case to **break-glass kill and reinstate under egress-deny**, with concrete remediation per indicator (e.g. *deny-by-default external egress*, *allow-list the approved tool set*, *quarantine and re-scan ingested documents for injection*).

## How it maps to the risk score

The Trust Indicators (higher = better) and the **agent risk score** (higher = worse; see `ARCHITECTURE.md §5`) are two views of the same evidence. Low scores on Permission Boundaries, Data Access, Behavioral Stability, and Policy Compliance correspond directly to the risk factors (permission violation, sensitive-data access, behavior drift) that push the agent to **risk 88 (Critical)**.

## Implementation

- Indicator definitions and per-agent scores: `src/data/agents.ts` (`INDICATOR_META`, `buildTrust`, `overallTrust`).
- Radar + card visualization: `src/pages/TrustIndicators.tsx`.
- Every agent in the fleet is scored, selectable from the dropdown on the Trust Indicators page.
