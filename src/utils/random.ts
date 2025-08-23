/** YYYY-MM-DD key */
export function dateKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

/** Get or create a persistent per-device user seed */
export function getOrCreateUserSeed(): number {
  if (typeof window === "undefined") return 0xdeadbeef;
  const key = "nk-user-seed";
  const existing = localStorage.getItem(key);
  if (existing) return parseInt(existing, 10) >>> 0;
  const seed = Math.floor(Math.random() * 0xffffffff) >>> 0;
  localStorage.setItem(key, String(seed));
  return seed;
}
