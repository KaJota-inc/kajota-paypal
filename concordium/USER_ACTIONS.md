# USER_ACTIONS — Concordium Trusted Agents Hackathon

**Drafted:** 2026-12-01 · **Submission deadline:** Wed 9 Dec 2026, 23:59 UTC → T-8 days
**Recording lock:** Sun 7 Dec 2026, 17:00 UTC (before your Agentic Markets judging call at 17:00 UTC)

---

## Headline correction to the earlier blocker report

The build session called step 1 "testnet KYC". **That framing was wrong.** Concordium's testnet uses **test identity providers** (Concordium testnet IP, Notabene Staging Service, DTS TestNet, Global FinReg Testnet) that issue credentials WITHOUT real-world identity verification. See the Concordium web3-id GitHub issue list of testnet providers for confirmation. There is no document upload, no fee, no wait for approval.

The three real blockers, in order, are below. Total user time estimate: **~2.5–3 hours** spread across the 8 days remaining.

---

## Blocker 1 — Testnet wallet + Agent Registry records (no real ID required)

**What you do:**
1. Install Concordium browser wallet from Chrome Web Store: *Concordium Wallet for Web*.
2. Open it, choose **Create new identity** → **Testnet** → pick **Concordium testnet IP** or **Notabene Identity Issuer (Staging Service)**. Follow the prompts — the staging flow issues a credential with no real documents.
3. Create a testnet account from that identity.
4. Fund it from the testnet faucet (linked inside the wallet; or `https://testnet-ccdscan.mainnet.concordium.software/` points to it).
5. Open `https://testnet-agent-registry.concordium.com/` — connect the wallet. Register Kajota's Agent Card using the ERC-8004 JSON schema at `https://docs.concordium.com/en/mainnet/technical-reference/agent-registry/agent-card.html`. Pin the card hash. Bind the existing Base Sepolia + Arbitrum Sepolia keys via CIS-8 key binding.
6. Paste the 3 tx hashes into `concordium/ccdscan-links.md` rows 1–3.

**Time:** 45–75 min. The wallet install and the three registry txs are the bulk; the test-identity flow is a 5-min click-through.
**Fee:** Zero. Testnet CCD is free from the faucet.
**Earliest start:** Now (Dec 1).
**Latest-safe-start:** Dec 6 23:59 UTC. If you start later, you lose the comfortable buffer for step 2.
**What the parent session can pre-stage while you do this:** nothing further — the parent already landed `concordium/ccdscan-links.md`, `verify.ts`, `demo.mjs`, and the Mandate Inspector annotation. The build session's PR #1–3 are merged. Production is already green.

**Fallback if the wallet refuses to create a testnet identity at all:** switch to the **Concordium mobile wallet** (iOS/Android). Same testnet IP flow. If both fail, this is a sponsor-side outage — tell me, I run one freshness check. No Nigeria-specific block has ever been reported for Concordium's testnet.

**Nigeria on MAINNET (not required for this hackathon, but for your records):** Concordium's African ID extension launched Oct 2024 explicitly supports Nigerian local IDs (NIN, voter card, driver's licence) in addition to international passport. This hackathon is testnet-only — mainnet KYC does not apply.

---

## Blocker 2 — Record the 3-min demo video

**What you do:**
1. Wait until Blocker 1 is done AND `bash scripts/rehearse-demo.sh` returns all green (the script fires the 4th tx, the x402 payment, giving the last CCDScan hash).
2. Open OBS, QuickTime, or your preferred screen recorder. Set 1080p, 30fps minimum. 1.0× playback — no time-stretching (`[[feedback_submission_form_rules_first]]`).
3. Follow `concordium/DEMO_VIDEO_VO_SCRIPT.md` beat by beat. One take. Trim at 2:55 as the storyboard specifies.
4. Open the **Kajota mobile app** running on simulator or your phone — the co-sell UI is the scene that ties Concordium verification to end-user value (per `[[feedback_hack_as_kajota_feature]]`). Film this between Beats 4 and 5.
5. Upload to **YouTube unlisted** (NOT public, NOT private — unlisted so judges can watch without the video being discoverable).
6. Paste the URL into `concordium/encode-submission-form.md`.

**Time:** 45–90 min including retakes. Target one take.
**Length cap:** 3:00 hard (Encode default for this programme family; confirm again at form-open time in case Encode updated the rule).
**Hosting:** YouTube unlisted is the safest default — Encode accepts it on every precedent hackathon. A hackathon-only private link is NOT required, and YouTube unlisted keeps the video retrievable after the window closes for your portfolio.
**Earliest start:** After Blocker 1.
**Latest-safe-start:** Sun 7 Dec 12:00 UTC. The recording-lock gate closes at 17:00 UTC same day (before your Agentic Markets judging call).
**What the parent session already shipped:** `concordium/DEMO_VIDEO_VO_SCRIPT.md` with beat timings, voice-over text, screen regions to focus on.

**Script summary for scanning** (voice-over under 90 sec total, per the parent's note):
- Beat 1 (0:00–0:20): Kajota buyer agent landing. Problem statement: "Agents transact; who stands behind them?"
- Beat 2 (0:20–0:45): `/chat` SSE agent gated by Concordium preflight. Four-state taxonomy on screen.
- Beat 3 (0:45–1:15): Three refusals (`payto_mismatch`, `endpoint_unlisted`, `revoked`) in one cut.
- Beat 4 (1:15–1:45): Kajota mobile app co-sell UI — show the verified badge on a real seller card.
- Beat 5 (1:45–2:15): x402 testnet payment fires. CCDExplorer tx opens.
- Beat 6 (2:15–2:55): README + fade to Kajota/Concordium logo pair.

---

## Blocker 3 — Encode Club submission

**What you do:**
1. Go to `https://www.encodeclub.com/programmes/concordium-trusted-agents-hackathon` → click **Apply / Submit** (the button appears after you sign in).
2. Sign in. **Encode supports both email and GitHub SSO**. If you have an account from a past Encode programme, use it — password recovery is at `https://www.encodeclub.com/forgot-password` (email round-trip; 2–5 min).
3. Open `SUBMISSION_PACKET.md` in a side pane. Paste each field into the matching form input, top to bottom.
4. Confirm the 4 CCDExplorer tx URLs populate correctly from `concordium/ccdscan-links.md`.
5. Paste the YouTube URL from Blocker 2.
6. Confirm the repo URL points to `github.com/oluwaboriola/kajota-paypal` on the `concordium-trusted-agents` branch (or `feat/mandate-beacon-ap2-plug` tip `ea4dbb2` if the parent's merge is still what you want judges to see).
7. Click **Submit**.
8. Capture the submission URL that Encode returns. Paste it into `concordium/encode-submission-form.md` under "Submitted URL:".

**Time:** 15–25 min. The form is on Encode's own platform — no DoraHacks event (`#2349` as named by the parent was not verifiable in Dec-1 freshness check; use Encode's programme page as the authoritative route).
**Earliest start:** After Blockers 1 and 2.
**Latest-safe-start:** Tue 9 Dec 14:00 UTC. The deadline is 23:59 UTC — do NOT leave this to the last hour; Encode platform load spikes near deadline.
**What the parent session already shipped:** `concordium/encode-submission-form.md` with all fields in paste-ready order (see `SUBMISSION_PACKET.md` for the canonical paste text).

**Fallback if Encode's login breaks on the day:** email the submission packet to `hello@encodeclub.com` with subject `Concordium Trusted Agents Hackathon submission — <your name>`, BEFORE 23:59 UTC. Not ideal; keeps you eligible.

---

## Critical-path summary

Longest downstream chain: **Blocker 1 unblocks everything else.** KYC-that-isn't-KYC is a 45–75 min wallet-setup task you can do tonight. Everything downstream (video, submission) depends on having 4 real CCDExplorer tx hashes. Start Blocker 1 within the next 48 hours and the Dec 9 deadline is comfortable.

**If anything on the Encode programme page has changed since Dec 1** (prize announcement, Nigeria clause published, video rule tightened), that's a cheap 1-call recheck I can run at your signal. Say the word.

---

## Memory and reference touchpoints

- Scout verdict and canonical facts: `/Users/oluwaboriola/Documents/kajota-concordium-scout/SCOUT_MEMO.md`
- 14-hour build order with drop triggers: `/Users/oluwaboriola/Documents/kajota-concordium-scout/DRY_RUN_DEMO.md`
- Reusable competitor templates: Fizzl13/x402-doctor PR #508 + #509
- Concordium testnet IP providers list (confirming test identity is non-KYC): `https://github.com/Concordium/concordium-web3id/issues/152`
- Notabene Concordium FAQ (mainnet identity, reference only, not needed for this hackathon): `https://notabene.id/concordium-identity-faq`
- Concordium African ID extension announcement (reference for Nigeria on mainnet): `https://concordium.com/article/concordium-partners-with-digital-trust-solutions-for-seamless-african-id-extension`
