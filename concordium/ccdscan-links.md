# Concordium testnet transactions — CCDScan links

Four testnet transactions that bind Kajota's buyer agent to Concordium's
Agent Registry. Each row carries the real CCDScan testnet URL once the
transaction has been fired.

**URL pattern:**
`https://testnet.ccdscan.io/?dcount=1&dentity=transaction&dhash=<hash>`

## Status

Verified on CCDExplorer 2026-12-08 (`Account Transaction Success`, block 51,851,938).

| # | Transaction | Hash | CCDExplorer link | Fired at (UTC) |
|---|---|---|---|---|
| 1 | Register Kajota agent (CIS-8004 `register`, contract `<12802,0>`) — also sets `metadata_hash` | `f21b6b3dfd5e6b15b50929b924028a73db891e871b1496ec4dabb995f606f6ff` | https://ccdexplorer.io/testnet/transaction/f21b6b3dfd5e6b15b50929b924028a73db891e871b1496ec4dabb995f606f6ff | 2026-12-08 20:50:49 |
| 2 | Re-pin Agent Card hash (CIS-8004 `setAgentURI`) after serving Concordium's `build_agent_badge` card | `d0aa2164160eeb74d355bcd9b3be010a3ca210fcdb50bea67cdcb59d5faa1d39` | https://ccdexplorer.io/testnet/transaction/d0aa2164160eeb74d355bcd9b3be010a3ca210fcdb50bea67cdcb59d5faa1d39 | 2026-12-08 21:08:21 |
| 3 | Bind Base key via CIS-8 | — | **Not done.** Registered as a *Native* agent: the cross-chain flow needs an EVM wallet to prove key ownership, and none was available in time. | — |
| 4 | x402 testnet payment with sponsored fees | — | **Not done.** `concordium/x402-pay.mjs` posts an unsigned stub payload; a real signed, fee-sponsored payment is path-to-production work. | — |
| 5 | Bind Arb Sepolia key via CIS-8 | — | Not done (as row 3). | — |

**Registered agent**

- Agent #2046 · Agent ID `ccd:4221332d34e1694168c2a0c0b3fd0f27/cis-2:JyP9YgSFKA3jyBT8ccZ5C`
- Owner account: [`3cv5dVkY8n…SPYGtJW3`](https://ccdexplorer.io/testnet/account/3cv5dVkY8n2hzqU8muyDAabuiz98hrbDsLf7SWZh9kSPYGtJW3)
- CIS-2 token `fe07000000000000` on CIS-8004 registry contract `<12802,0>`
- Metadata URL: https://kajota-paypal.vercel.app/.well-known/agent-card.json
- Metadata hash (current): `0xfd2c079e4f43614dc9fe2ac1f0abe0ededd707442c6635230de4d03ffe930196` = SHA-256 of the served card
  (the registration's original hash `0xbb0c…e92b` came from the registry app and never matched the card)
- Concordium's own check: https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9YgSFKA3jyBT8ccZ5C → `badge_valid: true` (2026-12-08)

## How to fire them

The four transactions are **gated on a Concordium testnet account** —
an identity-verified wallet is required by protocol. That account must
be created by the user (KYC + Concordium ID verification; cannot be
automated by this session's tools). Steps:

1. **Install the Concordium browser wallet** from
   https://wallet.concordium.software (Chrome + Firefox supported).
   Switch to testnet. Request testnet CCD from
   https://wallet-proxy.testnet.concordium.com/v0/testnetGTUDrop/<address>.
2. **Verify identity** through Notabene or another Concordium ID provider.
   This is the one step this session cannot do — it's by design, since
   the identity-verified account is the whole point of Verified by Concordium.
3. **Register the Kajota Agent Card** at
   https://testnet-agent-registry.concordium.com. Upload
   `app/.well-known/agent-card.json/route.ts`'s CARD output. Record tx #1.
4. **Pin the card hash** (same UI). Record tx #2.
5. **Bind the Base Sepolia key** via the registry's CIS-8 flow.
   Public key hex comes from the existing `MESH_ORCHESTRATION_PRIVATE_KEY`
   or `MESH_RELEASE_AUTH_PRIVATE_KEY`. Record tx #3.
6. **Fire one x402 payment** with Concordium sponsored fees. Use the
   `@x402/concordium` client; the facilitator's `extra.feePayer` covers
   gas. Record tx #4.

## What this file unblocks

Every TBD row in this file becomes a verifiable link in the README's
"Verified by Concordium" section and in the Encode Club submission form.
Until these are filled in, the Mandate Inspector panel and `/chat`
preflight render deterministic Phase-A placeholder values — clearly
labelled as such in the UI chips (`verified-external-key` with the demo
badge `4WU5…`).

## Writing hashes back

After firing a transaction, paste the raw `0x…` hash into the Hash
column. The CCDScan link column uses the same URL pattern for every row,
so a sed one-liner finishes the row:

```bash
hash="0xabc…"; sed -i.bak "s|<TBD>|$hash|" concordium/ccdscan-links.md
```
