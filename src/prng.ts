// Mulberry32 for deterministic seeds (no external deps)
export function makeRng(seed = Math.floor(Math.random() * 2 ** 32)) {
  let t = seed >>> 0;
  const rand = () => {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  return { rand, seed: seed >>> 0 };
}
