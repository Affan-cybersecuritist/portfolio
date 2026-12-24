"use client";

import { useEffect, useRef } from "react";
import { useProgress } from "@/lib/useProgress";
import Dots from "./Dots";

// One rule for colour in every story: dark at rest, red for alarm, amber for doubt, green once it is safe.
export const TONE = { rest: "#120b0b", alarm: "#5c0e1d", doubt: "#4d3407", safe: "#0b4636" };
export type Step = { name: string; tone: keyof typeof TONE; form: string; grow?: number; note?: React.ReactNode; say: (next: () => void) => React.ReactNode };

// Each project is staged around what it does: traffic crosses the screen, a page is read first, a number stands alone.
const FRAME = {
  side: { grid: "lg:grid-cols-[1fr_1.08fr] lg:content-center", text: "", slot: "lg:aspect-square lg:h-auto lg:w-full lg:max-w-[min(600px,68svh)]" },
  page: { grid: "lg:grid-cols-[1fr_1.15fr] lg:content-center lg:gap-x-20", text: "lg:order-last", slot: "lg:aspect-square lg:h-auto lg:w-full lg:max-w-[min(540px,66svh)]" },
  wide: { grid: "lg:content-evenly", text: "lg:order-last", slot: "lg:relative lg:left-[17%] lg:h-[41svh] lg:w-full" },
};

const STEP = 36; // how much scrolling one step takes, in hundredths of the screen

/** One project, one place. Scrolling (or the button) moves the story on, and the blocks act it out. */
export default function Story({ id, frame, steps, anchors }: { id: string; anchors?: string[]; frame: keyof typeof FRAME; steps: Step[] }) {
  const last = steps.length - 1, { ref, p, goTo } = useProgress<HTMLElement>(last);
  const at = Math.round(p * last), now = steps[at];
  const text = useRef<HTMLDivElement>(null);
  // The button that was pressed belongs to the step that just left, so hand keyboard focus to the new one.
  useEffect(() => {
    if (text.current!.contains(document.activeElement)) (text.current!.children[at] as HTMLElement).focus({ preventScroll: true });
  }, [at]);

  return (
    <section ref={ref} id={id} data-bg={TONE[now.tone]} className="relative" style={{ height: `${last * STEP + 100}svh` }}>
      {anchors?.map((a, i) => <span key={a} id={a} aria-hidden="true" className="absolute left-0" style={{ top: `${i * STEP}svh` }} />)}
      <div className="far sticky top-0 h-[100svh] overflow-hidden pt-[68px]">
        <div className={`wrap frame-${frame} grid h-full content-center items-center gap-x-10 gap-y-3 pb-12 ${FRAME[frame].grid}`}>
          <div ref={text} className={`grid items-start max-lg:order-last ${frame === "side" || frame === "page" ? "lg:items-center" : ""} ${FRAME[frame].text}`}>
            {steps.map((s, i) => (
              <div key={s.name} tabIndex={-1} className="step" data-on={i === at} style={{ "--from": i < at ? "-34px" : "34px" } as React.CSSProperties}>{s.say(() => goTo((i + 1) / last, true))}</div>
            ))}
          </div>
          <div>
            <div data-form={now.form} data-grow={now.grow} className={`slot mx-auto aspect-square w-[min(66vw,29svh)] ${frame === "wide" ? "lg:aspect-auto" : ""} ${FRAME[frame].slot}`} />
            <p className="flex min-h-[28px] flex-wrap justify-center gap-x-7 text-[15px] font-semibold md:text-[17px]">{now.note}</p>
          </div>
        </div>
        <Dots names={steps.map((s) => s.name)} at={at} onPick={(i) => goTo(i / last, true)} />
      </div>
    </section>
  );
}

export const Say = ({ of, big, children }: { of: string; big: string; children: React.ReactNode }) => (
  <div className="pair">
    <div>
      <p className="text-lg font-semibold">{of}</p>
      <p className="big mt-3 lg:mt-5">{big}</p>
    </div>
    <div className="body mt-5 max-w-[36ch] space-y-3 text-lg leading-snug lg:mt-6 lg:text-[22px] lg:leading-snug">{children}</div>
  </div>
);
export const List = ({ rows }: { rows: [string, string][] }) => (
  <dl className="mt-5 max-w-[470px]">
    {rows.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-4 border-t border-white/25 py-1.5 text-[15px] md:py-2 md:text-lg"><dt>{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
  </dl>
);
const act = "mt-5 lg:mt-6 inline-block rounded-md bg-white px-6 py-3.5 font-semibold text-[var(--ink)] transition-colors hover:bg-[#f1ece5]";
export const Go = ({ to, children }: { to: () => void; children: React.ReactNode }) => <button onClick={to} className={act}>{children}</button>;
export const Next = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} className={act}>{children}</a>;
export const Key = ({ c, children }: { c: string; children: React.ReactNode }) => <span><i className="mr-2 inline-block h-3 w-3" style={{ background: c }} />{children}</span>;
