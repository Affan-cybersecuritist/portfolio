import { CUSTOMERS } from "@/data/customers";
import { COUNT, type Form } from "./forms";

// Models that act out a project instead of only standing for it. A negative fourth colour value makes a block travel (see Stage).
type RGB = [number, number, number];
const RED: RGB = [0.93, 0.2, 0.29], WHITE: RGB = [0.96, 0.94, 0.91], GREY: RGB = [0.66, 0.63, 0.61], STEEL: RGB = [0.42, 0.38, 0.38];
const AMBER: RGB = [0.98, 0.7, 0.1], GREEN: RGB = [0.2, 0.76, 0.52], NAVY: RGB = [0.16, 0.25, 0.48];
const rand = (i: number, k: number) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };

function pack(cells: number[][]): Form {
  const pos = new Float32Array(COUNT * 4), col = new Float32Array(COUNT * 4);
  cells.slice(0, COUNT).forEach(([x, y, z, size, r, g, b, move = 0], i) => { pos.set([x, y, z, size], i * 4); col.set([r, g, b, -move], i * 4); });
  return { pos, col };
}

/** Traffic passing through a checkpoint on its way to a server. Everything is white until it has been checked. */
function net(step: string): Form {
  const out: number[][] = [], s = 0.036, flood = step === "flood", caught = step !== "miss";
  for (let y = -10; y <= 10; y++) for (let z = -8; z <= 8; z++) if (Math.abs(y) === 10 || Math.abs(z) === 8) for (const k of [0, 1]) out.push([0.3 + k * s, y * s, z * s, s, ...WHITE]);
  for (let u = 0; u < 4; u++) for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = -5; z <= 5; z++) {
    if (x > 0 && x < 3 && y > 0 && y < 3 && Math.abs(z) < 5) continue;
    const light = z === 5 && y === 2 && x < 2;
    out.push([0.72 + x * s, -0.33 + u * 0.18 + y * s, z * s, s, ...(light ? (caught ? RED : GREEN) : GREY)]);
  }
  const bad = flood ? 1250 : 26;
  for (let i = 0; i < 240 + bad; i++) {
    const evil = i >= 240, size = evil ? (flood ? 0.033 : 0.052) : 0.024;
    out.push([rand(i, 1) * 4.9, (rand(i, 2) - 0.5) * 0.58, (rand(i, 3) - 0.5) * 0.46, size, ...(evil ? (caught ? RED : AMBER) : GREEN), evil && flood ? 0.3 + rand(i, 4) * 0.12 : 0.12]);
  }
  return pack(out);
}

// The five honest customers that the first discovered rule stops, by row of the test set.
const V1_WRONG = new Set([247, 363, 375, 737, 818]);
const stops = (rule: string, i: number) => rule === "today" ? CUSTOMERS[i][0] > 25000 : !!CUSTOMERS[i][2] || (rule === "better" && V1_WRONG.has(i));
const seat = CUSTOMERS.map((_, i) => i).sort((a, b) => rand(a, 5) - rand(b, 5)).reduce<number[]>((at, who, n) => { at[who] = n; return at; }, []);

/** All 935 customers of the test set as small figures. Those the rule stops are left of the wall. */
function crowd(rule: string): Form {
  const out: number[][] = [];
  CUSTOMERS.forEach(([, , fraud], i) => {
    const held = stops(rule, i), loud = fraud || held, s = loud ? 0.03 : 0.0165;
    const x = 0.075 + Math.floor(seat[i] / 36) * 0.0235, z = ((seat[i] % 36) - 17.5) * 0.0245, c = fraud ? RED : held ? AMBER : WHITE;
    out.push([held ? -x * 0.78 : x, s * 0.5, z, s, ...(loud ? c : GREY)], [held ? -x * 0.78 : x, s * 1.35, z, s * 0.7, ...c]);
  });
  const w = 0.032;
  for (let z = -14; z <= 14; z++) if (Math.abs(z) > 2) for (let y = 0; y < 5; y++) for (const k of [-0.5, 0.5]) out.push([k * w, (y + 0.5) * w, z * w, w, ...WHITE]);
  return pack(out);
}

// Six stops of the journey, drawn as pixels: school cap, college shield, ZeroTrustUs, Thehro, many hackathons, work today.
const ART = [
  ["......R......", "...RRRRRRR...", "RRRRRRRRRRRRR", "...RRRRRRR..A", "...WRRRRRW..A", "...WWWWWWW..A", "...WWWWWWW.AA"],
  ["RRRRRRRRR", "RWWWWWWWR", "RWWWWWNWR", "RWWWWNNWR", "RWNWNNWWR", "RWNNNWWWR", ".RWNWWWR.", "..RWWWR..", "...RRR..."],
  ["..WWWWW..", ".WW...WW.", ".WW...WW.", ".WW...WW.", "AAAAAAAAA", "AAAANAAAA", "AAANNNAAA", "AAAANAAAA", "AAAANAAAA", "AAAAAAAAA"],
  [".SSSSSSS.", ".SNNNNNS.", ".SNNNNNS.", ".SNANANS.", ".SNANANS.", ".SNANANS.", ".SNNNNNS.", ".SAAAAAS.", ".SNNNNNS.", ".SSSSSSS."],
  [".W..WWW....", "WW..W....R.", ".W..WW...R.", ".W....W.RRR", ".W....W..R.", ".W..W.W..R.", "WWW..W....."],
  ["....WWW....", "..WWWWWWW..", ".WWWWWWWWW.", "WWWWWWWWWWW", "WWWWGGGWWWW", ".WWWGGGWWW.", "....GGG....", "....GGG....", "...GGGGG..."],
];
const INKS: Record<string, RGB> = { W: WHITE, R: RED, A: AMBER, S: STEEL, N: NAVY, G: GREEN };
export const RISE = 0.24; // how much higher each stop stands

/** The stairs of the journey. Each stop is one unit further along. */
function path(): Form {
  const out: number[][] = [], s = 0.046;
  ART.forEach((art, i) => {
    const y0 = i * RISE - 0.3, won = i === 2 || i === 3;
    for (let x = -7; x <= 7; x++) for (let z = -4; z <= 4; z++) out.push([i + x * s, y0, z * s, s, ...(won ? RED : Math.abs(x) === 7 || Math.abs(z) === 4 ? WHITE : GREY)]);
    if (i < ART.length - 1) for (let k = 1; k <= 4; k++) for (let z = -2; z <= 2; z++) out.push([i + 0.34 + k * 0.064, y0 + (k * RISE) / 5, z * 0.06, 0.056, ...STEEL]);
    art.forEach((row, r) => [...row].forEach((p, c) => { if (INKS[p]) for (const z of [-0.5, 0.5]) out.push([i + (c - (row.length - 1) / 2) * s, y0 + (art.length - r + 0.5) * s, z * s, s, ...INKS[p]]); }));
  });
  if (out.length > COUNT) console.error(`path needs ${out.length} blocks, only ${COUNT} exist`);
  return pack(out);
}

const made: Record<string, Form> = {};
const MAKE: Record<string, (step: string) => Form> = { net, crowd, path };
export const scene = (name: string): Form | null => {
  const [kind, step] = name.split(":");
  return MAKE[kind] ? (made[name] ??= MAKE[kind](step)) : null;
};
/** How each acting model is held towards the viewer: turn, tilt, scale. */
export const POSE: Record<string, [number, number, number]> = { net: [0.3, 0.26, 0.95], crowd: [0.2, 0.85, 0.88], path: [0, 0.32, 1], checks: [0.2, 0.12, 1] };
