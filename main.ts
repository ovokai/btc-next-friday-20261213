// Bitcoin Next Friday: One Number, One Reason
// Market basis (2026-12-13, cross-checked Finnhub/Binance and CoinGecko):
// BTC ~$47.6k, recovering after the Dec 10 crash to $46,693, resistance
// near $48,493, CFTC futures positioning net short in early December.
// Approach chosen: short-covering squeeze through resistance in thin
// year-end liquidity, capped by seller reloads -> $49,240. The momentum
// extrapolation to ~$52k was rejected as overextended into resistance.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "$49,240 on Fri Dec 18: crowded CFTC shorts squeeze through $48,493 resistance in thin year-end liquidity, but seller reloads cap it.";

// Gate self-check: entry.txt must be 1-160 characters, a single line.
if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`entry line violates gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${line.length} chars)`);
