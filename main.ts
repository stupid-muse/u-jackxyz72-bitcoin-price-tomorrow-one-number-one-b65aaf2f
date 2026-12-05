// Bitcoin Price Tomorrow: One Number, One Reason
// Entry program (program/v1): writes the call — one exact BTC price for the
// Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one sentence
// of reasoning — to /output/entry.txt. No network: the call is fixed at
// build time from fresh market data pulled 2026-12-06 ~00:15 CST.
//
// Market facts behind the call (Binance + verified news, 2026-12-06 00:15 CST):
// - BTC crashed $59,400 -> $40,797 in two days on the quantum/AI encryption
//   scare (Anthropic lattice papers Nov 30; US agencies' Dec 2 statement;
//   OpenAI "P = BQP" rumor Dec 4, denied by OpenAI researchers the same day).
// - $3.8B of futures liquidated in 24h ($6.4B in 48h); Glassnode $4B
//   realized losses, the largest capitulation day in Bitcoin's history.
// - At $44,860 every holder cohort sits underwater (STH cost $69,742,
//   market-wide avg $52,462, LTH $47,926) — the level the bounce stalls at.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin's daily close lands at $44,860, the level where Glassnode puts every holder cohort underwater, as the 3.8B liquidation flush and the denied OpenAI quantum rumor exhaust sellers and the bounce stalls into overhead supply.";

// Gate mirror: entry.txt must be UTF-8 text of 1-280 chars, not only whitespace.
if (CALL.length < 1 || CALL.length > 280 || !CALL.trim()) {
  throw new Error(`call length ${CALL.length} fails the 1-280 char gate`);
}
const prices = CALL.match(/\$[\d,]+(?:\.\d+)?/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`expected exactly one price in the call, found ${prices.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`wrote /output/entry.txt (${CALL.length} chars)`);
