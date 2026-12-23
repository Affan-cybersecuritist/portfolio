"use client";

import { useEffect, useRef, useState } from "react";
import { assess, LEVELS, type Phone } from "@/thehro/risk";

const T = new Date(2026, 11, 15, 15).getTime();
const SCAM = "Your SBI KYC is expired. Account will be blocked today. Pay Rs 10 to verify now: http://sbi-kyc-update.in";
const NORMAL = "Reached home, will call you after dinner. Buy milk on the way back please";

const RESULT = {
  clear: ["Goes through", "Nothing here looks wrong, so it stays out of the way."],
  check: ["Shows you why first", "You read the reasons, then you decide."],
  hold: ["Held", ""],
  block: ["Blocked", ""],
} as const;

/** Change the situation and Thehro's own engine re-decides, using the same file the web app ships. */
export default function RuleBench() {
  const [amount, setAmount] = useState(1200);
  const [name, setName] = useState("Murugan Stores");
  const [stranger, setStranger] = useState(false);
  const [paidBefore, setPaidBefore] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [words, setWords] = useState<string[]>([]);
  const model = useRef<Promise<typeof import("@/thehro/classifier")>>();

  // The message model is 57 KB of weights, so it only loads once someone uses it.
  useEffect(() => {
    if (!message.trim()) { setScore(0); return; }
    let live = true;
    model.current ??= import("@/thehro/classifier");
    model.current.then((m) => {
      if (!live) return;
      const { probability, top } = m.predict(m.model, message);
      setScore(probability);
      setWords(top);
    });
    return () => { live = false; };
  }, [message]);

  const vpa = `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "") || "someone"}@ybl`;
  const phone: Phone = {
    call: stranger ? { kind: "unknown", startedAt: T - 4 * 60_000, savedContact: false } : { kind: "none", startedAt: null },
    screenRecorded: sharing, remoteApp: null, message, messageScore: score,
  };
  const v = assess({ vpa, name, amount }, phone, paidBefore ? [{ vpa, amount }] : [], T);
  const [title, sub] = RESULT[v.level];
  const color = v.level === "clear" ? "#0f7a55" : v.level === "check" ? "#9a6400" : "var(--red)";
  const field = "mt-2 w-full rounded-md border border-[#b9ae9f] bg-white px-4 py-3 text-[17px] focus:border-[var(--ink)]";

  return (
    <div className="grid overflow-hidden rounded-xl bg-white lg:grid-cols-[1fr_1fr]">
      <div className="space-y-6 p-6 md:p-10">
        <label className="block font-semibold">
          <span className="flex justify-between">Amount <span className="tabular-nums">₹{amount.toLocaleString("en-IN")}</span></span>
          <input type="range" min={100} max={80000} step={100} value={amount} onChange={(e) => setAmount(+e.target.value)} className="mt-3 block w-full accent-[var(--red)]" />
        </label>
        <label className="block font-semibold">
          Paying
          <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} className={`${field} font-normal`} />
        </label>
        <div className="space-y-3">
          <Toggle on={stranger} set={setStranger} label="On a call with a stranger" />
          <Toggle on={paidBefore} set={setPaidBefore} label="Paid this person before" />
          <Toggle on={sharing} set={setSharing} label="Screen is being shared" />
        </div>
        <div>
          <label className="block font-semibold">
            A message you just got
            <textarea rows={3} maxLength={400} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type one, or try a sample" className={`${field} resize-none font-normal`} />
          </label>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[15px]">
            <span className="flex gap-5 font-semibold">
              <button onClick={() => setMessage(SCAM)} className="line">Scam sample</button>
              <button onClick={() => setMessage(NORMAL)} className="line">Normal sample</button>
            </span>
          </div>
          {message.trim() && (
            <p aria-live="polite" className="mt-3">
              {score >= 0.65 ? <>Sounds like a scam. What gave it away: <b>{words.slice(0, 3).join(", ") || "the overall wording"}</b></> : "Sounds like an ordinary message."}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col p-6 text-white transition-colors duration-300 md:p-10" style={{ background: color }}>
        <div aria-live="polite">
          <p className="font-display text-5xl font-bold leading-none tracking-[-0.03em] md:text-6xl">
            {v.level === "hold" ? `Held for ${v.holdMinutes} minutes` : title}
          </p>
          {sub && <p className="mt-4 text-lg">{sub}</p>}
        </div>
        <div className="mt-8" role="img" aria-label={`${v.score} risk points`}>
          <div className="relative h-2.5 rounded-full bg-white/25">
            <div className="h-full origin-left rounded-full bg-white transition-transform duration-300" style={{ transform: `scaleX(${v.score / 100})` }} />
            {[LEVELS.CHECK, LEVELS.HOLD].map((l) => <i key={l} className="absolute -inset-y-1.5 w-0.5 bg-white" style={{ left: `${l}%` }} />)}
          </div>
          <div className="relative mt-3 h-6 text-[15px]">
            <span className="absolute" style={{ left: `${LEVELS.CHECK}%` }}>Explain</span>
            <span className="absolute" style={{ left: `${LEVELS.HOLD}%` }}>Hold</span>
            <span className="absolute right-0 font-semibold tabular-nums">{v.score} points</span>
          </div>
        </div>
        <ul className="mt-6 min-h-[230px] text-[15px] leading-snug md:text-base md:leading-snug">
          {v.reasons.slice(0, 5).map((r) => (
            <li key={r.id} className="enter flex justify-between gap-6 border-t border-white/30 py-2.5">
              <span>{r.text.split(". ")[0].replace(/\.$/, "")}</span>
              <span className="font-semibold tabular-nums">+{r.points}</span>
            </li>
          ))}
          {v.reasons.length > 5 && <li className="border-t border-white/30 py-2.5">and {v.reasons.length - 5} more</li>}
        </ul>
      </div>
    </div>
  );
}

function Toggle({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
      {label}
      <input type="checkbox" role="switch" checked={on} onChange={(e) => set(e.target.checked)} className="switch" />
    </label>
  );
}
