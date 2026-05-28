export function createRng(seed) {
  let state = seed >>> 0;
  return function () {
    state += 0x6d2b79f5;
    let hash = Math.imul(state ^ (state >>> 15), 1 | state);
    hash ^= hash + Math.imul(hash ^ (hash >>> 7), 61 | hash);
    return ((hash ^ (hash >>> 14)) >>> 0) / 0xffffffff;
  };
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function pickN(rng, arr, n) {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, n);
}

export function weightedPick(rng, weighted) {
  const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  let remaining = rng() * total;
  for (const entry of weighted) {
    remaining -= entry.weight;
    if (remaining <= 0) return entry.value;
  }
  return weighted[weighted.length - 1].value;
}

export function zeroPad(n, width) {
  return String(n).padStart(width, "0");
}

export function randomIsoDate(rng, from, to) {
  const ms = from + Math.floor(rng() * (to - from));
  return new Date(ms).toISOString().slice(0, 10);
}
