/**
 * Phase A verdict helper. Same deterministic output as the /chat SSE
 * stream, so the Mandate Inspector annotation row matches the toast a
 * judge sees on /chat. Phase B swaps this for a cached call to
 * `verifyConcordium` against the real merchant origin.
 */

import { ccdScanAccountUrl, type Verdict } from "@/lib/concordium/verify";

// Concordium testnet Agent #2046 — Kajota buyer agent (registered 2026-12-08).
export const KAJOTA_AGENT_TOKEN = "JyP9YgSFKA3jyBT8ccZ5C";
const DEMO_TOKEN = KAJOTA_AGENT_TOKEN;
export const KAJOTA_AGENT_OWNER =
  "3cv5dVkY8n2hzqU8muyDAabuiz98hrbDsLf7SWZh9kSPYGtJW3";
export const KAJOTA_AGENT_MESSAGE =
  "Kajota buyer agent #2046 is Active in Concordium's CIS-8004 Agent Registry (testnet) and owned by an identity-verified account. Its Base Sepolia payout key is not yet bound via CIS-8, so this payTo is checked against the agent's identity, not a bound key.";
const DEMO_OWNER = KAJOTA_AGENT_OWNER;

export type DemoVerdict = Verdict & {
  ownerExplorerUrl: string | null;
  agentExplorerUrl: string | null;
  boundKeys: { chain: string; address: string }[];
};

export function demoVerdictForMerchant(merchant: string): DemoVerdict {
  // The three fan-out recipients Kajota demos — all three resolve to the
  // same Verified-by-Concordium record because the agent is Kajota's buyer
  // agent, not the merchant storefront.
  void merchant;
  return {
    code: "not-bound",
    level: "info",
    tokenAddress: DEMO_TOKEN,
    owner: DEMO_OWNER,
    agentUri:
      "https://kajota-paypal.vercel.app/.well-known/agent-card.json",
    network: "testnet",
    reasons: [
      {
        level: "info",
        code: "concordium_verified",
        message: KAJOTA_AGENT_MESSAGE,
      },
    ],
    ownerExplorerUrl: ccdScanAccountUrl(DEMO_OWNER, "testnet"),
    agentExplorerUrl: ccdScanAccountUrl(DEMO_TOKEN, "testnet"),
    // No CIS-8 key bound yet — the Mandate Inspector hides the row when empty.
    boundKeys: [],
  };
}
