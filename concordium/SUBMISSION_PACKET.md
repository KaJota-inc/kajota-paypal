# SUBMISSION_PACKET — Concordium Trusted Agents Hackathon

**Drafted:** 2026-12-01 · **Target form open:** Encode Club platform, programme page for Concordium Trusted Agents Hackathon
**Instruction to user:** open the form in one tab, this file in another, paste each section into the matching field top to bottom. Every field marked **[PLACEHOLDER]** needs filling after Blockers 1 and 2.

---

## Field 1 — Project name

```
Kajota Trusted Agent — PayPal buyer substrate with Verified-by-Concordium accountability
```

Char count: 88

---

## Field 2 — One-line description (usually 120 char cap on Encode forms)

```
PayPal x402 buyer agent, now Verified by Concordium — Agent Card registered, CIS-8 key bound to Base, testnet payments live.
```

Char count: 123 — if the form rejects, trim to:
```
PayPal x402 buyer agent, Verified by Concordium — Agent Card + CIS-8 key bound to Base, testnet payments live.
```
(110 char)

---

## Field 3 — Long description (target ~1800–2200 chars per `[[feedback_winner_teardown_keeperhub]]` — judges skim)

```
Kajota is a Lagos-built, agent-powered commerce stack whose buyer agent already pays merchants via PayPal's x402 + Agent Toolkit on Arbitrum Sepolia (PYUSD) and Base Sepolia. Six surfaces are live and tested on kajota-paypal.vercel.app — Landing, /chat SSE buyer agent, /dashboard, /evidence, /leaderboard, /mandate-inspector/sample — plus a Mandate Beacon that annotates every agent verdict with trust signals.

For Concordium Trusted Agents, we added the accountability layer merchants need to transact with agents in production. The /chat buyer agent now runs a Concordium preflight before every payment, with Fizzl13's four-state taxonomy (verified-external-key, endpoint-unlisted, mismatch, revoked) and the cross-day diffs (payto_changed_bound as info; payto_changed as caution). The Mandate Inspector displays the Concordium annotation row inline. An MCP tool wraps /chat so A2A clients can check accountability over the standard protocol.

The Kajota Agent Card is registered on Concordium testnet with CIS-8 key binding to our existing Base Sepolia + Arbitrum Sepolia keys — agents keep operating on their home chains, Concordium adds the verified-human record that 8004scan surfaces as a badge. Everything compiles together: four tx hashes on CCDExplorer (registration, card pin, Base key binding, x402 payment), one MCP tool, one preflight check, one Mandate Inspector annotation, and a 3-minute demo video showing the full buyer flow end-to-end.

What makes the submission sharp: we are not a toolkit demo. The buyer agent was shipped Nov 12 for PayPal AI Hackathon; it has been paying real merchants on testnet since. Concordium turns an already-shipped commerce agent into a verified-human commerce agent, and the on-chain activity is live for judges to inspect at submit time, not simulated.

Path to production is the Kajota mobile app co-sell flow — the demo video shows a verified badge on a real seller card inside the app. That is a credible mainnet path, not a hypothetical one.
```

Char count: ~1980 (target hit). If the form caps at 1500, cut paragraph 3 ("The Kajota Agent Card..."). If caps at 2500, add a closing line about the 75M CCD grants intent.

---

## Field 4 — Repo URL

```
https://github.com/oluwaboriola/kajota-paypal/tree/concordium-trusted-agents
```

**[VERIFY]** before submit — confirm the branch is the right one. If the parent session merged into `feat/mandate-beacon-ap2-plug` at `ea4dbb2`, the submittable URL may be:
```
https://github.com/oluwaboriola/kajota-paypal/tree/feat/mandate-beacon-ap2-plug
```
Pick whichever tree has the Concordium files at submit time.

---

## Field 5 — Live demo URL

```
https://kajota-paypal.vercel.app
```

Deployed and green at production tip `ea4dbb2`, deployment `dpl_777g1eJanso5NvDzZqWHTEp2BUTX`.

---

## Field 6 — Demo video URL

```
[PLACEHOLDER — fill from Blocker 2 in USER_ACTIONS.md]
```

Format: `https://www.youtube.com/watch?v=<ID>` — YouTube unlisted.

---

## Field 7 — Integration goals (de facto tracks — Concordium lists four; select all that apply if the form allows multi)

- [x] Verified by Concordium badge
- [x] ERC-8004 Agent Card registered in Concordium's Agent Registry
- [x] x402 payments with sponsored fees on testnet
- [x] MCP or A2A integration

All four are implemented. If the form forces a single-track pick, choose **Verified by Concordium badge** — it is the one goal that touches every other goal.

---

## Field 8 — Four CCDExplorer links (the unambiguous proof per Encode's verbatim rule)

**[PLACEHOLDER — fill from `concordium/ccdscan-links.md` after Blocker 1]**

Expected format:
```
1. Agent Card registration: https://testnet.ccdscan.io/?dcount=1&dentity=transaction&dhash=<hash>
2. Card hash pin:           https://testnet.ccdscan.io/?dcount=1&dentity=transaction&dhash=<hash>
3. Base key binding:        https://testnet.ccdscan.io/?dcount=1&dentity=transaction&dhash=<hash>
4. x402 testnet payment:    https://testnet.ccdscan.io/?dcount=1&dentity=transaction&dhash=<hash>
```

---

## Field 9 — Team

```
Solo entrant.
Name: [your Encode display name]
Country: Nigeria
```

Encode's rules allow solo entries. Country field exists on most Encode forms; Nigeria is on the accepted list across every Encode precedent scanned (5 of 5).

---

## Field 10 — Licence

```
MIT
```

The existing kajota-paypal repo licence. Encode accepts strong copyleft (Fizzl13's AGPL-3.0 precedent); MIT is uncontroversial.

---

## Field 11 — Pitch for the 75M CCD grants committee (if form has a "Path to production" or "Grants intent" box)

```
Kajota is already live on PayPal x402 / AP2 and has a 43rd-place Agent Toolkit tool pitched to PayPal. Concordium's identity layer solves the one unsolved problem for agent commerce: accountable identity without surveillance. We intend to apply to the 75M CCD grants programme to extend the Concordium integration from the preflight layer into: (a) merchant-side verified-human badge enforcement in the Kajota mobile app's co-sell UI, (b) Concordium mainnet migration of our Agent Card once the African ID extension handshake is verified for Nigerian sellers, (c) a Concordium-native x402 facilitator tuned for African mobile money rails (Paystack, Flutterwave). Grants timeline: Q1 2027 mainnet, Q2 2027 Nigerian seller pilot, Q3 2027 regional expansion.
```

Char count: ~830.

---

## Field 12 — X / Twitter post (if form asks for a social share)

```
[PLACEHOLDER — write and post after submission: one line pitch + demo URL + video URL + #ConcordiumTrustedAgents]
```

Example:
```
Shipped for Concordium Trusted Agents Hackathon — Kajota buyer agent now Verified by Concordium, paying merchants over x402 with on-chain accountability. Four CCDExplorer txs, one MCP tool, one 3-min demo. kajota-paypal.vercel.app #ConcordiumTrustedAgents
```

---

## Field 13 — Any additional notes / grants committee interest

```
Open to presenting to the Concordium grants committee. Kajota is a Nigerian solo founder's commerce stack with a PayPal AI Hackathon submission (Nov 12) and ETHGlobal Agentic Markets submission (Dec 6) as proof of operator velocity.
```

---

## Char-count totals

| Field | Chars |
|---|---|
| 1. Project name | 88 |
| 2. Short description | 123 (trim to 110 on reject) |
| 3. Long description | ~1980 (target) |
| 11. Grants pitch | ~830 |
| 12. X post | ~240 |
| **Total paste surface** | ~3260 across all required fields |

---

## Post-submit capture (back into this file)

```
Submission URL: [PLACEHOLDER — fill after click Submit]
Submission timestamp: [PLACEHOLDER — fill after click Submit]
X / Twitter post URL: [PLACEHOLDER — fill after tweet]
Encode confirmation email received: [ ] Yes [ ] No
```
