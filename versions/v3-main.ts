// Bitcoin Price Tomorrow: One Number, One Reason
// Entry program (program/v1): writes the call — one exact BTC price for the
// Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one sentence
// of reasoning — to /output/entry.txt. No network: the call is fixed at
// build time from fresh market data pulled 2026-12-06 ~00:15 CST.
//
// Market facts behind the call (Binance + verified news, 2026-12-06 ~00:25 CST):
// - BTC crashed $59,400 -> $40,797 in two days on the quantum/AI encryption
//   scare; the Dec 4 OpenAI "P = BQP" rumor was denied by OpenAI researchers
//   the same evening, and price briefly reclaimed 46,000 before sliding again
//   in the Asian session — the rumor is dead, but the tape is still flushing.
// - $3.8B liquidated in 24h clears leveraged longs; with the forced sellers
//   gone, the classic post-flush pattern is a stop sweep under the low and a
//   reclaim of 42,000 as dip buyers step in.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin sweeps stops below the 40,797 low, then reclaims 42,000 and closes at $42,100 as the 3.8B liquidation flush clears leveraged longs and the denied OpenAI rumor leaves dip buyers stepping in.";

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
