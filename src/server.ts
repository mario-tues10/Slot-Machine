import express from "express";
import config from "./configuration";
import { spin } from "./engine";
import type { SpinInput } from "./types";

/**
 * Minimal API:
 *  - GET /meta -> exposes config basics (counts, lines)
 *  - POST /spin { betPerLine, seed? }
 */
const app = express();
app.use(express.json());

app.get("/meta", (_req, res) => {
  res.json({
    reelsCount: config.reelsCount,
    rowsCount: config.rowsCount,
    lines: config.lines,
    symbols: config.symbols
  });
});

app.post("/spin", (req, res) => {
  try {
    const body: SpinInput = req.body ?? {};
    const result = spin({ betPerLine: Number(body.betPerLine) || 1, seed: body.seed });
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e?.message ?? "Spin error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Slot backend listening on http://localhost:${PORT}`);
});
