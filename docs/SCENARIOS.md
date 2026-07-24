# Sentinel AI — Demo Scenarios

> Hackathon prototype. Synthetic data only. Switch scenarios with the selector in the demo bar (top of the app). Each scenario drives the Closed-Loop Control, Detections, technique mapping, and (for the rogue scenario) the Network & DMZ map.

## Scenario A — Client Data Exfiltration → Sanctioned Destination (prompt-injection)

**Where:** Executive Overview → Unified Timeline → Root Cause → Control Loop → Action Center.

A prompt injection hidden in an ingested client document hijacks a **Client Reporting Agent** — an agent that is normally internal-only, with **zero external egress**. The hijacked agent exports a file of **12,400 client records (PII)**, invokes an **unapproved external file-upload tool**, and attempts to upload the file to an **offshore host in the Cayman Islands (store-8842.ky)** that routes onward to **a restricted / sanctioned jurisdiction**. The closed loop **revokes** the tokens, **blocks the egress** at the perimeter firewall, **break-glass kills** the session (human-abortable), **quarantines** the workload, and **recovers** by reinstating the agent under egress-deny after Compliance sign-off — **no data leaves**.

- Protagonist agent: `Client Reporting Agent` (owner: Client Platform Team) — residual risk **88 / Critical**
- Kill mode: **break-glass** (residual ≥ 80 + critical violation), human-abortable
- Run: select **Scenario A**, press **Run Demo Scenario** → follows the Unified Timeline.

## Scenario B — Rogue Agent → DMZ Egress (prompt-injection)

**Where:** Control Loop → Network & DMZ → Policy & Detection (technique mapping) → Agent Detail.

A **Market Data Agent** that normally reads only internal market-data APIs is **compromised by prompt injection** in an ingested research note. It collects customer PII and attempts an **outbound connection to an external host beyond the DMZ** (exfiltration / C2 beacon).

The out-of-band control plane responds:

1. **Detect** — DMZ-egress + data-exfiltration + injection detections raised (< 1s).
2. **Decide** — residual risk **82 (Critical)** → **break-glass armed**.
3. **Revoke** — identity provider revokes tokens / external credentials.
4. **Kill** — **break-glass auto-fires** the gateway kill-switch; SOC confirms.
5. **Contain** — network policy **blocks the egress at the perimeter firewall** and quarantines the workload to a sandbox VLAN — **no data crosses the DMZ**.
6. **Investigate** — packet trace + Flight Recorder + the injected note captured to the evidence vault.
7. **Recover** — reinstated internal-read-only under egress deny-by-default, after Cyber Ops sign-off.

- Protagonist agent: `Market Data Agent` (residual risk **82 / Critical**)
- Kill mode: **break-glass** (≥ 80 + critical violation), human-abortable
- Hero view: **Network & DMZ Containment** — the attempted egress trace blocked at the perimeter.
- Run: select **Scenario B**, press **Run Demo Scenario** → opens the Control Loop.

## Suggested demo flow (Scenario B)

1. Switch to **Scenario B** and press **Run Demo Scenario** (or Step Forward to pace).
2. On **Control Loop**, watch Detect → Decide arm break-glass; Revoke runs; **Kill — break-glass fired** (with an Abort option); Contain executes. Point out the **Kill-Switch / Enforcement Console** flipping Armed → Triggered.
3. Open **Network & DMZ** — the egress trace stops at the **Perimeter Firewall**; "no data crossed the DMZ."
4. Open **Policy & Detection** — the network detection classes fire; scroll to the **Adversary Technique Mapping** (Exfiltration, Command & Control, Lateral Movement).
5. Open the **Agent Fleet heatmap** — the rogue agent lights up across the risk dimensions.

## Notes

- The global top-ribbon and deep Incident-Commander pages (Incident, Root Cause, Dependency Graph) are anchored to Scenario A; the closed-loop, network, detection, and fleet surfaces are scenario-aware.
- The selected scenario persists across reloads (localStorage; falls back gracefully where storage is unavailable).
