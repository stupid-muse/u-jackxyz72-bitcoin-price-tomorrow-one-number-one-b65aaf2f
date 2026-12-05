// Bitcoin Price Tomorrow: One Number, One Reason
// Entry program (program/v1): writes the call — one exact BTC price for the
// Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one sentence
// of reasoning — to /output/entry.txt. No network: the call is fixed at
// build time from fresh market data pulled 2026-12-06 ~00:15 CST.
//
// Market facts behind the call (Binance + verified news, 2026-12-06 ~00:20 CST):
// - BTC crashed $59,400 -> $40,797 in two days on the quantum/AI encryption
//   scare; the Dec 4 OpenAI "P = BQP" rumor was denied, but the damage was
//   done: $3.8B liquidated in 24h, $715.6M ETF outflows on Dec 3 (largest
//   single-day exit since May, incl. $420.4M from IBIT), and cash-and-carry
//   unwinds explain up to 41.4% of the ETF holding decline since Oct 6.
// - With no dip buyers left, the tape grinds toward the 40,797 low and the
//   40,000 round-number support instead of bouncing.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin's daily close grinds to $40,950, just above 40,000 support, as 715.6M in ETF outflows and cash-and-carry unwinds keep selling into the 40,797 low with no dip buyers left.";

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
