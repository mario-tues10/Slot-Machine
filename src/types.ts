export type SymbolId = number; // 1..9 per config
export type Grid = SymbolId[][]; // rows x reels (rowsCount x reelsCount)

export interface SpinInput {
  betPerLine: number;         // e.g., 1
  seed?: number;              // optional deterministic PRNG
}

export interface LineWin {
  lineIndex: number;
  symbol: SymbolId;
  count: number;              // 3..5
  payout: number;             // paytable[count] * betPerLine
  positions: Array<{ reel: number; row: number }>;
}

export interface SpinResult {
  grid: Grid;                 // what lands on screen
  totalWin: number;
  lineWins: LineWin[];
  reelsStops: number[];       // starting index per reel on the strip
}
