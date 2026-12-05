// The Headline From Crypto's Last Day
// make.fun bounty: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// One line only: a newspaper obituary for crypto, grounded in the real
// December 2026 crash (BTC $59,642 high on Dec 3 -> $41,541 low on Dec 5,
// 329,025 traders liquidated in 24h per CoinGlass).

import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO, 2009\u20132026, DIES AT $41,541, DOWN 30% FROM $59,642 IN 45 HOURS; " +
  "SURVIVED BY 329,025 LIQUIDATED TRADERS AND ONE LAMBORGHINI, KEYS STILL IN IT";

// Obituary form: death notice (dates + price), cause (the 45-hour plunge),
// survivors (the liquidated), and the sting (the Lambo nobody can move).
// 147 characters, one line, no explanation — the headline is the whole joke.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");
