/**
 * Kajota buyer agent's A2A Agent Card — Concordium Agent #2046 (testnet).
 *
 * These bytes are the output of Concordium's own `build_agent_badge` MCP
 * tool for token 2046, served VERBATIM: the registry pins the card's
 * SHA-256 on chain (`metadata_hash`), and Concordium's `check_badge` /
 * `verify_agent_card` recompute it from the bytes served here. Any edit,
 * reformat or re-serialisation breaks the badge until a new
 * `setAgentURI` pins the new hash.
 *
 * sha256: fd2c079e4f43614dc9fe2ac1f0abe0ededd707442c6635230de4d03ffe930196
 */

export const runtime = "nodejs";
export const dynamic = "force-static";

export const CARD_SHA256 =
  "fd2c079e4f43614dc9fe2ac1f0abe0ededd707442c6635230de4d03ffe930196";

const CARD_BYTES = "{\n  \"schemaVersion\": \"0.4\",\n  \"name\": \"Kajota Buyer Agent\",\n  \"description\": \"Kajota's PayPal + AP2 + Mesh buyer agent. Discovers products via Channel3, assembles AP2 Cart + Payment Mandates, pays through PayPal, and settles atomically to merchant + agent + affiliate via the on-chain Mesh escrow. Verified-by-Concordium accountability layer is wired through /api/mcp (verifyConcordium) and surfaces on /chat and /mandate-inspector/*.\",\n  \"url\": \"https://kajota-paypal.vercel.app\",\n  \"provider\": {\n    \"organization\": \"Kajota\",\n    \"url\": \"https://kajota-paypal.vercel.app\"\n  },\n  \"supportedInterfaces\": [\n    {\n      \"url\": \"https://kajota-paypal.vercel.app\"\n    },\n    {\n      \"url\": \"https://kajota-paypal.vercel.app/chat\"\n    },\n    {\n      \"url\": \"https://kajota-paypal.vercel.app/mandate-inspector\"\n    },\n    {\n      \"url\": \"https://kajota-paypal.vercel.app/evidence\"\n    }\n  ],\n  \"services\": [\n    {\n      \"endpoint\": \"https://kajota-paypal.vercel.app/api/chat\",\n      \"type\": \"a2a.conversational\"\n    },\n    {\n      \"endpoint\": \"https://kajota-paypal.vercel.app/api/mandate/receipt\",\n      \"type\": \"a2a.receipt-lookup\"\n    },\n    {\n      \"endpoint\": \"https://kajota-paypal.vercel.app/api/mcp\",\n      \"type\": \"a2a.mcp\"\n    }\n  ],\n  \"capabilities\": {\n    \"extensions\": [\n      {\n        \"uri\": \"https://x402.foundation/extensions/x402Support/v1\",\n        \"description\": \"This agent accepts x402 payment on Base Sepolia (USDC) and routes settlement through the on-chain Mesh escrow, with Concordium sponsored-fees on testnet when the facilitator.extra.feePayer is set.\",\n        \"params\": {\n          \"schemes\": [\n            \"exact\",\n            \"sponsored\"\n          ],\n          \"networks\": [\n            \"eip155:84532\",\n            \"ccd:4221332d34e1694168c2a0c0b3fd0f27\"\n          ]\n        }\n      },\n      {\n        \"uri\": \"https://docs.concordium.com/a2a-extensions/concordium-badge/v1\",\n        \"description\": \"Verified by Concordium badge \u2014 on-chain agent identity in a CIS-8004 registry\",\n        \"required\": false,\n        \"params\": {\n          \"tokenAddress\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27/cis-2:JyP9YgSFKA3jyBT8ccZ5C\",\n          \"owner\": {\n            \"account\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27:3cv5dVkY8n2hzqU8muyDAabuiz98hrbDsLf7SWZh9kSPYGtJW3\"\n          },\n          \"agentWallet\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27:3cv5dVkY8n2hzqU8muyDAabuiz98hrbDsLf7SWZh9kSPYGtJW3\",\n          \"contracts\": {\n            \"cis8004\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27:12802.0\",\n            \"cis8\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27:12801.0\"\n          },\n          \"verify\": \"Resolve tokenAddress via CIS-8004 agent_of; confirm owner + status=Active + card SHA-256 == metadata_hash.\",\n          \"verification\": {\n            \"service\": \"Concordium Agent Registry\",\n            \"verifyUrl\": \"https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9YgSFKA3jyBT8ccZ5C\",\n            \"mcp\": \"https://agent-registry-mcp.concordium.com/mcp\",\n            \"docs\": \"https://docs.concordium.com/en/mainnet/technical-reference/agent-registry/concordium-badge.html\"\n          }\n        }\n      }\n    ]\n  },\n  \"registrations\": [\n    {\n      \"agentId\": 2046,\n      \"agentRegistry\": \"ccd:4221332d34e1694168c2a0c0b3fd0f27:12802.0\"\n    }\n  ]\n}";

export async function GET() {
  return new Response(CARD_BYTES, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=60, s-maxage=60",
    },
  });
}
