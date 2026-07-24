# Closed-Loop AI Security Control Architecture

> Hackathon prototype. Synthetic data. Automation modes, thresholds, and latency targets are **illustrative** and require calibration before production use. No certification or third-party methodology is claimed.

## Goal

Prevent autonomous AI agents from breaching their operational boundaries by continuously monitoring agent activity, computing dynamic risk, and executing an **out-of-band** automated response — **Detect → Decide → Revoke → Kill → Contain → Investigate → Recover** — in near-real-time, **without relying on the agent's own runtime environment**.

## Out-of-band control plane

The Sentinel Control Plane observes through independent telemetry and enforces through **external control points**, so a compromised or misbehaving agent cannot disable or evade it:

```
  ┌──────────────────────────────┐        ┌────────────────────────────────────────────┐
  │  IN-BAND · Agent Runtime      │  tel.  │  OUT-OF-BAND · Sentinel Control Plane        │
  │  ┌───────┐ ┌──────┐ ┌──────┐  │ ─────► │  ┌────────────┐ observe → decide → enforce   │
  │  │ Agent │ │Tools │ │Prompt│  │        │  │ Decision    │                              │
  │  └───────┘ └──────┘ └──────┘  │ ◄───── │  │ Engine (risk│  Enforcement points:         │
  │   (cannot stop itself)        │ enforce│  │ + policy)   │  • Identity Provider         │
  └──────────────────────────────┘        │  └────────────┘  • Agent Gateway (kill-switch)│
                                          │                   • Network Policy             │
                                          │                   • Evidence Vault             │
                                          └────────────────────────────────────────────┘
```

Target platform: **cloud-native by default, with an on-premises / private-cloud option** (deployment-agnostic; data-residency friendly).

## The 7-stage lifecycle

| # | Stage | Mode | Out-of-band enforcement point | Near-real-time target |
|---|-------|------|-------------------------------|-----------------------|
| 1 | **Detect** | Automated | Telemetry tap (gateway + identity events) | < 1s |
| 2 | **Decide** | Automated | Decision engine consuming the AI System Risk Profile | < 1s |
| 3 | **Revoke** | Automated | Identity provider — token & scope revocation | < 2s |
| 4 | **Kill** | Human-gated / break-glass | Agent gateway kill-switch — terminate session | on approval; auto ≥ threshold |
| 5 | **Contain** | Automated | Network policy — block egress / quarantine to sandbox VLAN | < 2s |
| 6 | **Investigate** | Auto-capture, human review | Immutable evidence vault | < 3s |
| 7 | **Recover** | Human-gated | Reinstate the agent under egress-deny-by-default, after Compliance sign-off | on sign-off |

The loop is **closed**: after Recover, monitoring continues and the loop **re-arms** if residual risk rises again.

## Human intervention — human-on-the-loop

- **Automated (out-of-band, near-real-time):** Detect, Decide, Revoke, Contain — reversible, low-blast-radius stages.
- **Human-gated:** Kill and Recover — high-impact/irreversible stages require documented human approval.
- **Break-glass:** when **residual risk ≥ 80 and a critical policy violation is open**, Kill auto-fires to stop active harm; a human can **abort** within the loop.
- **Override:** any stage can be aborted by a human; every action and decision is written to the immutable audit trail.

This reconciles autonomous speed with governance: Sentinel contains reversibly on its own, but people decide the irreversible.

## Risk-driven trigger

Break-glass and response tiers consume the **AI System Risk Profile** (`src/lib/riskProfile.ts`) — `residual` risk plus the open-violation state. `BREAK_GLASS_THRESHOLD = 80` (`src/data/controlLoop.ts`). See [`PLATFORM_GUIDE.md`](PLATFORM_GUIDE.md) for the residual-risk formula.

## Implementation

- **Model:** `src/data/controlLoop.ts` — `ControlStage`, `EnforcementPoint`, `BREAK_GLASS_THRESHOLD`, statements, reveal helpers.
- **Stages per scenario:** `src/data/scenarios.ts`.
- **UI:** `src/pages/ControlLoop.tsx` (lifecycle pipeline + Kill-Switch / Enforcement console + human-on-the-loop panel) and `src/pages/NetworkContainment.tsx` (DMZ egress containment map).
- **Human checkpoints** reuse the Action Center decision + audit engine (`src/store/AppState.tsx`: `decide` / `decisions` / `auditLog`).

## Mapping to the demo engine

Each stage carries a `revealStep`; the existing 10-step **Run Demo Scenario** animates the loop (same `revealStep <= step` pattern used across the app). Switch scenarios in the demo bar to run either **Sanctioned Exfiltration** or **Rogue / DMZ Egress**. See [`SCENARIOS.md`](SCENARIOS.md).
