import { spin } from "../engine";

// quick developer sanity checks (run `npm test`)
const run = () => {
  const result = spin({ betPerLine: 1, seed: 12345 });
  console.log("Grid:", result.grid);
  console.log("Stops:", result.reelsStops);
  console.log("Line wins:", result.lineWins);
  console.log("Total win:", result.totalWin);
};

run();
