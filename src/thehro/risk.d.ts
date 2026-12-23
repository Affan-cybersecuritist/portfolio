// Types for risk.js, which is copied unchanged from github.com/Affan-cybersecuritist/thehro (web/js).
export type Call = { kind: "none" | "unknown" | "internet"; startedAt: number | null; savedContact?: boolean };
export type Phone = { call: Call; screenRecorded: boolean; remoteApp: string | null; message: string; messageScore: number };
export type Payment = { vpa: string; name: string; amount: number };
export type Reason = { id: string; points: number; text: string };
export type Verdict = { level: "clear" | "check" | "hold" | "block"; score: number; reasons: Reason[]; holdMinutes: number };
export type Hold = { minutes: number; clockStartedAt: number | null };
export const LEVELS: { CHECK: number; HOLD: number };
export function assess(payment: Payment, phone: Phone, history: { vpa: string; amount: number }[], now?: number): Verdict;
export function tickHold(hold: Hold, phone: Phone, now?: number): Hold;
export function holdStatus(hold: Hold, phone: Phone, now?: number, speed?: number): { phase: "waiting-call" | "countdown" | "ready"; remainingMs: number };
