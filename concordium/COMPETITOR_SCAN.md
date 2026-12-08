# COMPETITOR_SCAN — Concordium Trusted Agents Hackathon

**Due:** Sun 6 Dec 2026, 17:00 UTC (T-72h competitor-scan gate per `[[hackathon_winning_playbook]]`)
**Drafted placeholder:** 2026-12-01

---

## Known competitors as of Dec 1 (5 public repos)

Grepped from GitHub search `"concordium-trusted-agents"` OR `"trusted-agents-hackathon"` + Dec-1 `"Concordium Trusted Agents" dorahacks OR encode club` query. Density has risen from 2 (Nov 10 scout) to 5 (Dec 1).

| # | Repo | Owner | One-liner | Kajota differentiator |
|---|---|---|---|---|
| 1 | `x402-doctor` | Fizzl13 | Deep four-state verification layer, preflight check with refusal taxonomy. No own product behind it. | Kajota has a live shipped buyer agent; Fizzl13 is a toolkit. Production path wins. |
| 2 | `sellerpilot-concordium-trusted-agents-2026` | tareq7 | Extension of Oct-2026 Meta Global AI submission. No Concordium integration landed as of Nov 10 scout; paper-only. | Kajota's four CCDExplorer txs will be live by Dec 6; tareq7 likely still paper. |
| 3 | `concordium-verified-agent` | bagasrivansyah | Explicitly named as Encode × Concordium hackathon entry. ID test identity + Agent Registry + x402 + audit trail. Needs deeper read. | **FILL AT Dec-6 SCAN** — read repo README fully. |
| 4 | `concordium-trusted-agents` | ZQ051031 | Verified-by-Concordium badge + ERC-8004 Agent Registry + x402 + audit trail. Needs deeper read. | **FILL AT Dec-6 SCAN** — read repo README fully. |
| 5 | `scout-agent` (ScoutAgent Terverifikasi) | Jeffboyz | Verification-first agent, names "CIS-8004" rather than ERC-8004 — may be a typo or a different standard. Needs deeper read. | **FILL AT Dec-6 SCAN** — investigate CIS-8004 claim. |

---

## Scan protocol for Dec 6 17:00 UTC pass

For each competitor above and any new one surfaced between Dec 1 and Dec 6:

1. Read repo README in full.
2. Read demo video if one is linked.
3. Score on the two Concordium judging dimensions:
   - **Integration depth (0–3)** — how many of the four goals landed with real tx on CCDScan.
   - **Credible path to production (0–3)** — shipped product behind the integration, or toolkit-only.
4. Note the Kajota differentiator in one line.
5. If a competitor is positioning identically (same pitch, same substrate), rewrite Kajota's Long Description in `SUBMISSION_PACKET.md` Field 3 to sharpen separation.

---

## New competitor sources to check at Dec 6

- GitHub advanced search: `concordium testnet-agent-registry pushed:>2026-11-28`
- Encode Club's own Discord #trusted-agents-hackathon channel showcase
- Concordium developer forum
- Twitter/X for `#ConcordiumTrustedAgents`
- Encode Club past-programme showcase pages for Agents Gizathon pattern reuse

---

## An empty scan is a legitimate conclusion

If Dec 6 reveals no credible competitor positioning on "shipped buyer agent + Concordium accountability layer," Kajota's Long Description stays as drafted. Low density on that specific angle is a feature, not a bug — it confirms the scout's judge-sheet calibration that Kajota wins on credible-path-to-production, not integration-depth-alone.

---

## Dec 6 fill instructions

Replace the "[FILL AT Dec-6 SCAN]" rows above with verbatim one-liners from each competitor's own README, and record the integration-depth + credible-path scores. If I (the scout session) run this Dec 6 pass, I'll append a signed timestamp line at the bottom of this file.
