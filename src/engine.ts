import config from "./configuration";
import { makeRng } from "./prng";
import type { Grid, LineWin, SpinInput, SpinResult, SymbolId } from "./types";

/**
 * Build a visible grid by choosing one stop index per reel and taking rowsCount
 * consecutive symbols from the reel strip (wrapping around).
 */
function buildGrid(seed?: number) {
  const { reels, reelsCount, rowsCount } = config;
  const rng = makeRng(seed);
  const stops: number[] = [];
  const grid: Grid = Array.from({ length: rowsCount }, () => Array(reelsCount).fill(0));

  for (let r = 0; r < reelsCount; r++) {
    const strip = reels[r];
    const stop = Math.floor(rng.rand() * strip.length);
    stops.push(stop);
    for (let row = 0; row < rowsCount; row++) {
      const idx = (stop + row) % strip.length;
      grid[row][r] = strip[idx];
    }
  }
  return { grid, stops };
}

/**
 * Evaluate all paylines from leftmost reel.
 * A line pays when the same symbol appears consecutively from reel 0 for count >= 3.
 * Payout = paytable[symbol][count-1] * betPerLine (indexes 0..4 represent 1..5 of a kind).
 * (Your paytable has zeros for 1–2, and positive for 3–5). :contentReference[oaicite:3]{index=3}
 */
function evaluateLines(grid: Grid, betPerLine: number): LineWin[] {
  const { lines, symbols } = config;
  const wins: LineWin[] = [];

  lines.forEach((line, lineIndex) => {
    // Collect the symbol on each reel along this payline
    const seq: SymbolId[] = line.map((row, reel) => grid[row][reel]);
    const first = seq[0];

    // Count how many consecutive match from reel 0
    let count = 1;
    for (let i = 1; i < seq.length; i++) {
      if (seq[i] !== first) break;
      count++;
    }

    if (count >= 3) {
      const paytable = symbols[first]; // e.g., [0,0,10,20,50] for symbol 1
      const payout = (paytable[count - 1] ?? 0) * betPerLine;
      if (payout > 0) {
        const positions = Array.from({ length: count }, (_, i) => ({ reel: i, row: line[i] }));
        wins.push({ lineIndex, symbol: first, count, payout, positions });
      }
    }
  });

  return wins;
}

export function spin(input: SpinInput): SpinResult {
  if (input.betPerLine <= 0) throw new Error("betPerLine must be > 0");

  const { grid, stops } = buildGrid(input.seed);
  const lineWins = evaluateLines(grid, input.betPerLine);
  const totalWin = lineWins.reduce((s, w) => s + w.payout, 0);

  return {
    grid,
    totalWin,
    lineWins,
    reelsStops: stops
  };
}
