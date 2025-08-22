// deterministic PRNG (same pick within the same day)
export function mulberry32(seed: number) {
  let t = seed + 0x6d2b79f5;
  return function () {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function dateSeed(d = new Date()) {
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return y * 10000 + m * 100 + day;
}

export function pickDailyRandom<T>(items: T[]): T {
  const rng = mulberry32(dateSeed());
  const idx = Math.floor(rng() * items.length);
  return items[idx];
}
