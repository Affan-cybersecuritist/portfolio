"use client";

import { useEffect, useRef, useState } from "react";
import { assess, holdStatus, tickHold, type Hold, type Phone } from "@/thehro/risk";

type Stage = "ringing" | "call" | "held" | "cooling" | "free" | "declined";

const MIN = 60_000;
const PAYMENT = { vpa: "cbi.refund@ybl", name: "CBI Refund Desk", amount: 18_500 };
const quiet: Phone = { call: { kind: "none", startedAt: null }, screenRecorded: false, remoteApp: null, message: "", messageScore: 0 };
const onCall = (since: number): Phone => ({ ...quiet, call: { kind: "unknown", startedAt: since, savedContact: false } });
const HOLD_MINUTES = 30;
const SPEED = 200; // 30 real minutes play back in 9 seconds

const SHORT: Record<string, string> = {
  "new-payee": "You have never paid this person",
  "over-10k": "The amount is above ₹10,000",
  impersonation: "The name pretends to be an authority",
  "call-context": "You are still on the call",
  "call-unknown": "The caller is not in your contacts",
  "call-long": "They have kept you talking for a long time",
  late: "It is late at night",
};

const phoneBtn = "w-full rounded-full py-3.5 text-[15px] font-semibold transition-transform active:scale-[.97]";

export default function ScamCall({ onBench, children }: { onBench: () => void; children: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>("ringing");
  const [hold, setHold] = useState<Hold>({ minutes: HOLD_MINUTES, clockStartedAt: null });
  const [now, setNow] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [time, setTime] = useState<number | null>(null); // the visitor's own clock, unknown until the page runs
  const [calledBack, setCalledBack] = useState(false);

  const scene = useRef<HTMLElement>(null);

  // On phones the device moves to the top once the call starts, so every change happens in view.
  const answer = (next: Stage) => {
    setStage(next);
    setAnswered(Date.now());
    setTime(Date.now());
    if (window.matchMedia("(max-width: 1023px)").matches) requestAnimationFrame(() => scene.current?.scrollIntoView({ behavior: "instant" }));
  };

  useEffect(() => {
    const tick = () => setTime(Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const verdict = assess(PAYMENT, onCall(answered), [], time ?? answered);
  const onCallFor = Math.max(0, Math.floor(((time ?? 0) - answered) / 1000));

  const status = holdStatus(hold, quiet, now, SPEED);

  useEffect(() => {
    if (stage !== "cooling") return;
    const t = setInterval(() => setNow(Date.now()), 50);
    return () => clearInterval(t);
  }, [stage]);

  useEffect(() => {
    if (stage === "cooling" && status.phase === "ready") setStage("free");
  }, [stage, status.phase]);

  const hangUp = () => {
    const t = Date.now();
    setNow(t);
    setHold((h) => tickHold(h, quiet, t));
    setStage("cooling");
  };
  const callBack = () => {
    setHold((h) => tickHold(h, onCall(Date.now()), Date.now()));
    setCalledBack(true);
    setAnswered(Date.now());
    setStage("held");
  };
  const restart = () => {
    setHold({ minutes: HOLD_MINUTES, clockStartedAt: null });
    setCalledBack(false);
    setStage("ringing");
  };

  const calm = stage === "cooling" || stage === "free" || stage === "declined";
  const left = Math.ceil(status.remainingMs / 1000);
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;

  return (
    <section
      ref={scene}
      id="thehro"
      data-bg="#1a0c10"
      className="cut relative isolate overflow-hidden py-[7vw] transition-colors duration-500"
      style={{ background: "var(--red-dark)", color: calm ? "var(--ink)" : "#fff" }}
    >
      {/* The whole page changes state with the call: red while it rings, black when stopped, light once you are safe. */}
      <div className="flood bg-[#0d0b0a]" data-on={stage === "held"} />
      <div className="flood bg-[var(--bg)]" data-on={calm} />

      <div className="wrap grid min-h-[100svh] items-center gap-12 py-10 lg:grid-cols-[1fr_auto] lg:gap-14">
        <div aria-live="polite" className={`lg:min-h-[480px] lg:content-center ${stage === "ringing" ? "" : "max-lg:order-last"}`}>
          {stage === "ringing" ? (
            <div>
              {children}
              <button onClick={() => answer("call")} className="mt-8 rounded-md bg-white px-6 py-3.5 font-semibold text-[var(--ink)] transition-colors hover:bg-[#f1ece5]">Answer the call</button>
            </div>
          ) : (
            <div key={stage + String(calledBack)} className="enter">
              <p className="text-lg font-semibold">Thehro</p>
              {stage === "call" && (
                <>
                  <p className="big mt-5">He says he is the CBI.</p>
                  <p className="mt-6 max-w-[34ch] text-xl leading-snug md:text-2xl">
                    Pay ₹18,500 now or be arrested today. He will not let you hang up. Go on, try to pay him.
                  </p>
                </>
              )}
              {stage === "held" && (
                <>
                  <p className="big mt-5">{calledBack ? "He called back. The wait starts again." : "Stop."}</p>
                  <ul className="mt-7 max-w-[520px]">
                    {verdict.reasons.map((r, i) => (
                      <li key={r.id} className="enter flex items-baseline justify-between gap-6 border-t border-white/25 py-2.5 md:text-lg" style={{ animationDelay: `${120 + i * 90}ms` }}>
                        <span>{SHORT[r.id] ?? r.text}</span>
                        <span className="font-semibold tabular-nums">+{r.points}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-[520px] font-semibold">
                    {verdict.score} points. It only takes 45 to hold a payment.
                  </p>
                </>
              )}
              {stage === "cooling" && (
                <>
                  <p className="big mt-5 tabular-nums">{clock}</p>
                  <p className="mt-6 max-w-[34ch] text-xl leading-snug md:text-2xl">
                    The wait only starts after you hang up, so he cannot talk you through it. Sped up here.
                  </p>
                  <button onClick={callBack} className="line mt-8 font-semibold">What if he calls back?</button>
                </>
              )}
              {(stage === "free" || stage === "declined") && (
                <>
                  <p className="big mt-5">{stage === "free" ? "You still have your ₹18,500." : "Good instinct."}</p>
                  <p className="mt-6 max-w-[38ch] text-xl leading-snug md:text-2xl">
                    {stage === "free"
                      ? "That was Thehro, my Android app. This page just ran the same rules that ship inside it."
                      : "Most people pick up. Answer it to see what my Android app, Thehro, does next."}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 font-semibold">
                    <button onClick={onBench} className="rounded-md bg-[var(--red)] px-5 py-3 text-white transition-colors hover:bg-[var(--red-dark)]">Try to fool it</button>
                    <button onClick={restart} className="line">Start again</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="relative mx-auto">
          {stage === "ringing" && <div aria-hidden="true" className="rings" />}
          <div className="relative h-[560px] w-[278px] rounded-[46px] bg-[#0a0a0b] p-[9px] shadow-[0_30px_70px_-20px_rgba(0,0,0,.55)]">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[37px] text-white transition-colors duration-500" style={{ background: stage === "cooling" ? "#f2a900" : "#14213d" }}>
              <div className="flex justify-between px-7 pt-3.5 text-[13px] font-semibold" style={{ color: stage === "cooling" ? "#1d1505" : "#fff" }}>
                <span className="tabular-nums">{time ? new Date(time).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "") : "\u00a0"}</span>
                {(stage === "call" || stage === "held") && <span className="rounded-full bg-[#0b7a5c] px-2.5 tabular-nums text-white">{Math.floor(onCallFor / 60)}:{String(onCallFor % 60).padStart(2, "0")} on call</span>}
              </div>

              <div key={stage} className="enter flex flex-1 flex-col px-5 pb-6 pt-8">
                {stage === "ringing" && (
                  <>
                    <p className="text-center text-[15px] text-white/70">Incoming call</p>
                    <p className="mt-2 text-center font-display text-[27px] font-bold leading-tight">Unknown number</p>
                    <div aria-hidden="true" className="mx-auto mt-10 grid h-28 w-28 place-items-center rounded-full bg-white/10 font-display text-5xl font-bold">?</div>
                    <p className="mt-9 text-center text-[15px] text-white/80">This one is live. Pick up.</p>
                    <div className="mt-auto grid grid-cols-2 gap-3">
                      <button onClick={() => answer("declined")} className={`${phoneBtn} bg-[#c62a3c]`}>Decline</button>
                      <button onClick={() => answer("call")} className={`${phoneBtn} bg-[#0f8a5f]`}>Answer</button>
                    </div>
                  </>
                )}
                {stage === "call" && (
                  <>
                    <p className="text-[15px] text-white/70">Paying</p>
                    <p className="mt-1 font-display text-2xl font-bold">{PAYMENT.name}</p>
                    <p className="text-[15px] text-white/70">{PAYMENT.vpa}</p>
                    <p className="mt-12 text-center font-display text-[46px] font-bold tracking-tight">₹18,500</p>
                    <button autoFocus onClick={() => setStage("held")} className={`${phoneBtn} mt-auto bg-white text-[#14213d]`}>Pay now</button>
                  </>
                )}
                {stage === "held" && (
                  <>
                    <PauseMark />
                    <p className="mt-6 font-display text-[27px] font-bold leading-[1.1]">You are on a call with an unknown number.</p>
                    <p className="mt-4 text-[15px] leading-snug text-white/80">Real police, banks and RBI never ask you to pay on a call. No money has left your account.</p>
                    <button autoFocus onClick={hangUp} className={`${phoneBtn} mt-auto bg-[#f2a900] text-[#1d1505]`}>Hang up first</button>
                  </>
                )}
                {stage === "cooling" && (
                  <div className="flex flex-1 flex-col text-[#1d1505]">
                    <p className="font-display text-[27px] font-bold leading-[1.1]">Breathe. Call someone you trust before you pay.</p>
                    <svg viewBox="0 0 120 120" role="img" aria-label="Time left on hold" className="mx-auto my-auto w-[170px] -rotate-90">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#1d1505" strokeOpacity=".18" strokeWidth="8" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#1d1505" strokeWidth="8" pathLength={1} strokeDasharray={`${status.remainingMs / (hold.minutes * MIN)} 1`} />
                    </svg>
                    <p className="text-center text-[15px] font-semibold">₹18,500 is on hold</p>
                  </div>
                )}
                {(stage === "free" || stage === "declined") && (
                  <>
                    <PauseMark />
                    <p className="mt-6 font-display text-[27px] font-bold leading-[1.1]">{stage === "free" ? "The caller is gone. Now you decide." : "Call declined."}</p>
                    <p className="mt-4 text-[15px] leading-snug text-white/80">{stage === "free" ? "Nobody is rushing you any more." : "Nothing happened, and nothing was lost."}</p>
                    <button autoFocus onClick={restart} className={`${phoneBtn} mt-auto bg-[#f2a900] text-[#1d1505]`}>{stage === "free" ? "Cancel payment" : "Ring again"}</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PauseMark() {
  return (
    <div aria-hidden="true" className="flex h-14 w-14 items-center justify-center gap-1.5 rounded-2xl bg-white/10">
      <i className="h-7 w-2 rounded-full bg-[#f2a900]" />
      <i className="h-7 w-2 rounded-full bg-[#f2a900]" />
    </div>
  );
}
