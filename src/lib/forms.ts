// Every 3D model on the page is made from the same blocks, so one can always turn into another.
// A form gives each block a place (x, y, z, size) and a colour (r, g, b, how much of the photo it shows).
export const COUNT = 2300;
export type Form = { pos: Float32Array; col: Float32Array };
type RGB = [number, number, number];
type Shape = (x: number, y: number, z: number) => RGB | null;

const RED: RGB = [0.86, 0.15, 0.24], DEEP: RGB = [0.55, 0.08, 0.15], WHITE: RGB = [0.96, 0.94, 0.91], INK: RGB = [0.2, 0.17, 0.17];
const AMBER: RGB = [0.96, 0.67, 0.05], NAVY: RGB = [0.13, 0.2, 0.38], GREEN: RGB = [0.1, 0.62, 0.42], STEEL: RGB = [0.62, 0.6, 0.6];

const rand = (i: number, k: number) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };

const phone: Shape = (x, y, z) => {
  if (Math.abs(x) > 0.25 || Math.abs(y) > 0.5 || Math.abs(z) > 0.045) return null;
  if (Math.abs(x) > 0.205 && Math.abs(y) > 0.455) return null;
  if (z < 0.01 || Math.abs(x) > 0.21 || Math.abs(y) > 0.455) return STEEL;
  if (y > 0.06 && y < 0.28 && Math.abs(Math.abs(x) - 0.06) < 0.032) return AMBER;
  if (y < -0.27 && y > -0.38 && Math.abs(x) < 0.17) return AMBER;
  return NAVY;
};
const shield: Shape = (x, y, z) => {
  const w = y > 0 ? 0.39 : 0.39 * Math.sqrt(Math.max(0, 1 - (y / 0.5) ** 2));
  if (Math.abs(x) > w || y > 0.42 + 0.06 * (1 - Math.abs(x) / 0.39) || Math.abs(z) > 0.07 - Math.abs(x) * 0.08) return null;
  const tick = (x < -0.04 && x > -0.2 && Math.abs(y + 0.06 + (x + 0.04)) < 0.05) || (x >= -0.04 && x < 0.22 && Math.abs(y + 0.06 - (x + 0.04)) < 0.05);
  return tick && z > 0 ? WHITE : Math.abs(x) > w - 0.06 || y > 0.38 ? DEEP : RED;
};
const globe: Shape = (x, y, z) => {
  const r = Math.hypot(x, y, z);
  if (r > 0.49 || r < 0.44) return null;
  const lon = Math.atan2(z, x), lat = Math.asin(y / r);
  const hot = [[0.9, 0.5], [2.2, -0.3], [-0.6, 0.1], [-2.4, 0.6], [1.6, 0.15]].some(([a, b]) => Math.hypot(Math.atan2(Math.sin(lon - a), Math.cos(lon - a)) * Math.cos(lat), lat - b) < 0.2);
  if (hot) return RED;
  const grid = Math.abs(Math.sin(lon * 4)) < 0.24 || Math.abs(Math.sin(lat * 5)) < 0.2;
  return grid ? WHITE : null;
};
const scales: Shape = (x, y, z) => {
  const beam = 0.33 + x * 0.16, side = Math.abs(x) - 0.33, pan = (x < 0 ? -0.09 : 0.02);
  if (Math.abs(x) < 0.03 && Math.abs(z) < 0.03 && y > -0.42 && y < 0.42) return WHITE;
  if (y < -0.4 && y > -0.48 && Math.hypot(x, z) < 0.2) return WHITE;
  if (Math.abs(y - beam) < 0.028 && Math.abs(x) < 0.4 && Math.abs(z) < 0.028) return WHITE;
  if (Math.abs(Math.abs(side) - ((beam - y) * 0.15) / Math.max(0.1, beam - pan)) < 0.014 && y < beam && y > pan && Math.abs(z) < 0.014) return STEEL;
  if (Math.hypot(side, z) < 0.16 && y < pan && y > pan - 0.05) return STEEL;
  if (x < 0 && Math.hypot(side, z) < 0.1 && y >= pan && y < pan + 0.12) return RED;
  if (x > 0 && Math.hypot(side, z) < 0.12 && y >= pan && y < pan + 0.06) return GREEN;
  return null;
};
const cross = (x: number, y: number, r: number) => Math.abs(x) < r && Math.abs(y) < r && Math.abs(Math.abs(x) - Math.abs(y)) < r * 0.34;
/** A policy page. It can lift out the line that answers a question. */
const page = (found = false): Shape => (x, y, z) => {
  if (found && Math.abs(y + 0.18) < 0.062 && Math.abs(x) < 0.43 && z > 0.05 && z < 0.12) return Math.abs(y + 0.18) < 0.022 && Math.abs(x) < 0.34 ? INK : AMBER;
  if (Math.abs(x) > 0.36 || Math.abs(y) > 0.48 || Math.abs(z) > 0.035 || x + y > 0.7) return null;
  if (z < 0) return STEEL;
  const line = [0.3, 0.18, 0.06, -0.06, -0.18, -0.3].findIndex((l) => Math.abs(y - l) < 0.026);
  if (line === 0) return x > -0.27 && x < 0.08 ? RED : WHITE;
  if (line === 3 && !found) return Math.abs(x) < 0.28 ? GREEN : WHITE;
  return line > 0 && x > -0.27 && x < (line % 2 ? 0.27 : 0.16) ? (found ? STEEL : INK) : WHITE;
};
const padlock: Shape = (x, y, z) => {
  if (y > 0.06) {
    const d = Math.abs(Math.hypot(x, Math.max(0, y - 0.2)) - 0.2);
    return Math.hypot(d, z) < 0.05 ? STEEL : null;
  }
  if (Math.abs(x) > 0.34 || y < -0.46 || Math.abs(z) > 0.13) return null;
  const hole = Math.hypot(x, y + 0.14) < 0.07 || (Math.abs(x) < 0.032 && y < -0.14 && y > -0.31);
  return hole && z > 0.06 ? INK : z > 0.06 ? RED : DEEP;
};
/** Eight safety checks, in the order of policy_history.json. Failed ones stand out. */
const FAILED = [false, true, true, true, true, false, false, false];
const checks: Shape = (x, y, z) => {
  const c = Math.floor((x + 0.52) / 0.26), r = y > 0 ? 0 : 1, u = x + 0.52 - (c + 0.5) * 0.26, v = y - (r ? -0.14 : 0.14);
  if (c < 0 || c > 3 || Math.abs(u) > 0.1 || Math.abs(v) > 0.105) return null;
  const bad = FAILED[r * 4 + c];
  if (Math.abs(z) > (bad ? 0.08 : 0.04)) return null;
  const tick = (u < -0.02 && u > -0.08 && Math.abs(v + 0.03 + (u + 0.02)) < 0.024) || (u >= -0.02 && u < 0.08 && Math.abs(v + 0.03 - (u + 0.02)) < 0.024);
  return bad ? (z > 0 && cross(u, v, 0.075) ? WHITE : RED) : z > 0 && tick ? GREEN : z > 0 ? WHITE : STEEL;
};

/** Four requests down, four users across, from bench/vampi/RESULTS.md. A red tile is a user reaching data that is not theirs. */
const LEAKS = ["0110", "0110", "0001", "1101"];
const access = (fixed: boolean): Shape => (x, y, z) => {
  const c = Math.floor((x + 0.5) / 0.25), r = Math.floor((0.5 - y) / 0.25), u = x + 0.5 - (c + 0.5) * 0.25, v = 0.5 - y - (r + 0.5) * 0.25;
  if (c < 0 || c > 3 || r < 0 || r > 3 || Math.abs(u) > 0.095 || Math.abs(v) > 0.095) return null;
  const leak = LEAKS[r][c] === "1" && (!fixed || r === 3); // the fixed app still has its debug page open
  return Math.abs(z) > (leak ? 0.11 : 0.035) ? null : leak ? (z > 0 ? RED : DEEP) : z > 0 ? WHITE : STEEL;
};
const key: Shape = (x, y, z) => {
  const ring = Math.hypot(x, y - 0.27);
  if (Math.abs(z) > 0.055) return null;
  if (ring < 0.22) return ring > 0.105 ? (ring > 0.185 ? DEEP : RED) : null;
  if (Math.abs(x) < 0.045 && y < 0.08 && y > -0.5) return WHITE;
  return x > 0 && x < 0.19 && (Math.abs(y + 0.43) < 0.045 || Math.abs(y + 0.28) < 0.045) ? WHITE : null;
};

export const SHAPES: Record<string, Shape> = { key, access: access(false), accessfixed: access(true), phone, shield, globe, scales, document: page(), docfound: page(true), checks, padlock };

/** Fill a shape with blocks, keeping only its surface, at the finest size the block count allows. */
function build(shape: Shape): Form {
  const surface = (step: number) => {
    const cells: number[][] = [];
    const n = Math.ceil(0.5 / step);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
      const x = i * step, y = j * step, z = k * step, c = shape(x, y, z);
      if (!c) continue;
      const inside = shape(x + step, y, z) && shape(x - step, y, z) && shape(x, y + step, z) && shape(x, y - step, z) && shape(x, y, z + step) && shape(x, y, z - step);
      if (!inside) cells.push([x, y, z, ...c]);
    }
    return cells;
  };
  // Surface grows with 1/step squared, so one coarse pass gives a close first guess.
  let step = 0.036 * Math.sqrt(surface(0.036).length / COUNT), cells = surface(step);
  while (cells.length > COUNT) cells = surface((step *= 1.04));
  const pos = new Float32Array(COUNT * 4), col = new Float32Array(COUNT * 4);
  const order = cells.map((_, i) => i).sort((a, b) => rand(a, 3) - rand(b, 3));
  for (let i = 0; i < COUNT; i++) {
    const c = cells[order[i % cells.length]];
    pos.set([c[0], c[1], c[2], i < cells.length ? step : 0], i * 4);
    col.set([c[3], c[4], c[5], 0], i * 4);
  }
  return { pos, col };
}

/** Loose blocks drifting around the edges while there is something to try. */
function cloud(): Form {
  const pos = new Float32Array(COUNT * 4), col = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    const shown = i % 9 === 0, side = rand(i, 1) < 0.5 ? -1 : 1;
    pos.set([side * (0.3 + rand(i, 2) * 0.35), rand(i, 3) - 0.5, -0.1 - rand(i, 4) * 0.5, shown ? 0.006 + rand(i, 5) * 0.012 : 0], i * 4);
    col.set([...(i % 5 ? DEEP : RED), 0], i * 4);
  }
  return { pos, col };
}

/**
 * The cut-out photo as blocks, standing on the bottom of its slot. Only the person gets blocks, so there is no picture frame.
 * solid says how much of the person is at a point of the photo.
 */
export function portrait(w: number, h: number, imgW: number, imgH: number, edge: "left" | "bottom", solid: (u: number, v: number) => number) {
  const k = Math.max(w / imgW, (h * 0.88) / imgH), vw = w / k / imgW, vh = h / k / imgH, u0 = (1 - vw) / 2, v0 = 1 - vh;
  const cut = (cols: number) => {
    const size = w / cols / h, cells: [number, number][] = [];
    for (let r = 0; r < 1 / size; r++) for (let c = 0; c < cols; c++) {
      const u = u0 + ((c + 0.5) / cols) * vw, v = v0 + (r + 0.5) * size * vh, du = vw / cols / 2, dv = (size * vh) / 2;
      if (Math.max(solid(u, v), solid(u - du, v - dv), solid(u + du, v - dv), solid(u - du, v + dv), solid(u + du, v + dv)) > 0.08) cells.push([c, r]);
    }
    return cells;
  };
  // Empty space costs no blocks, so the person can be cut finer until they run out.
  let cols = 24, cells = cut(cols);
  // The count grows with cols squared, so one coarse cut gives a close first guess.
  const guess = Math.floor(cols * Math.sqrt(COUNT / cells.length)) - 2, near = cut(guess);
  if (guess > cols && near.length <= COUNT) { cols = guess; cells = near; }
  for (let next = cut(cols + 1); next.length <= COUNT; next = cut(cols + 1)) { cells = next; cols++; }
  const size = w / cols / h, pos = new Float32Array(COUNT * 4), col = new Float32Array(COUNT * 4), uv = new Float32Array(COUNT * 4), whole = new Float32Array(COUNT * 4);
  cells.forEach(([c, r], i) => {
    const x = (c + 0.5) / cols, y = (r + 0.5) * size;
    const hold = Math.min(edge === "left" ? (x + 0.02) / 0.3 : 1, (1 - y) / 0.2 + 0.1); // the side nearest the text and the bottom are coming apart
    const loose = rand(i, 7) > hold, on = !(loose && rand(i, 8) > 0.45);
    pos.set([(x - 0.5) * (w / h) - (loose && edge === "left" && x < 0.4 ? rand(i, 9) * 0.12 : 0), 0.5 - y - (loose ? rand(i, 6) * 0.03 : 0), loose ? 0.05 + rand(i, 4) * 0.2 : 0, on ? size * (loose ? 0.62 : 1) : 0], i * 4);
    whole.set([(x - 0.5) * (w / h), 0.5 - y, 0, size], i * 4); // the photo before its edges come apart
    col.set([...DEEP, 1], i * 4);
    uv.set([u0 + (c / cols) * vw, v0 + r * size * vh, vw / cols, size * vh], i * 4);
  });
  return { form: { pos, col }, whole: { pos: whole, col }, uv };
}

export const HOT: RGB = [0.96, 0.26, 0.34];
/** Letters made of blocks, one word per line, filling a square slot. */
export function words(text: string, font: string, ink = WHITE): Form {
  const name = `word ${text}`;
  return (cache[name] ??= spell(text, font, ink));
}
function spell(text: string, font: string, ink: RGB): Form {
  const S = 200, c = document.createElement("canvas"), lines = text.split("\n");
  c.width = c.height = S;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  const tall = Math.min(84, (S * 0.9) / lines.length);
  lines.forEach((l, i) => {
    g.font = `800 ${tall}px ${font}`;
    g.font = `800 ${Math.min(tall, (tall * S * 0.98) / g.measureText(l).width)}px ${font}`;
    g.fillText(l, S / 2, S / 2 + (i - (lines.length - 1) / 2) * tall * 0.98);
  });
  const data = g.getImageData(0, 0, S, S).data;
  const solid = (x: number, y: number) => { const X = Math.round((x + 0.5) * S), Y = Math.round((0.5 - y) * S); return X >= 0 && Y >= 0 && X < S && Y < S && data[(Y * S + X) * 4 + 3] > 110; };
  let area = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 110) area++;
  // Start just below the size that uses up the blocks, instead of trying every size.
  let step = Math.max(0.008, Math.sqrt((3 * area) / (S * S) / COUNT) * 0.98), cells: number[][] = [];
  do {
    cells = []; step *= 1.02;
    for (let y = -0.5; y < 0.5; y += step) for (let x = -0.5; x < 0.5; x += step) if (solid(x, y)) for (const k of [-1, 0, 1]) cells.push([x, y, k * step]);
  } while (cells.length > COUNT);
  const pos = new Float32Array(COUNT * 4), col = new Float32Array(COUNT * 4);
  cells.forEach(([x, y, z], i) => { pos.set([x, y, z, step], i * 4); col.set([...(z < 0 ? DEEP : ink), 0], i * 4); });
  return { pos, col };
}

const cache: Record<string, Form> = {};
export const keepForm = (name: string, form: Form) => { cache[name] = form; };
export const hasForm = (name: string) => name in cache || !SHAPES[name];
export const getForm = (name: string): Form => (cache[name] ??= SHAPES[name] ? build(SHAPES[name]) : cloud());
