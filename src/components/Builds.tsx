"use client";

import { useEffect, useRef, useState } from "react";
import { otherProjects } from "@/data/projects";
import { useProgress } from "@/lib/useProgress";

const NAMES: Record<string, string> = { AJENSIKS: "AJENSIKS", DEGENT: "DEGENT", RXSETU: "RxSetu", CIVICVERSE: "CivicVerse", JARVIS: "Jarvis", PHANTASM: "Phantasm", "SAHAYAK SCORE": "Sahayak Score", "SHADOW AUDIT": "Shadow Audit" };
const TONES = ["#d7263d", "#f1ece5", "#14213d", "#9e1b2e", "#e6dccb", "#0b5a40", "#f1ece5", "#d7263d"];
const DARK = new Set(["#f1ece5", "#e6dccb"]);

/** Scrolling down moves this shelf sideways. */
export default function Builds() {
  const { ref, p, goTo } = useProgress<HTMLElement>();
  const track = useRef<HTMLUListElement>(null);
  const [far, setFar] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(() => setFar(Math.max(0, track.current!.scrollWidth - innerWidth)));
    ro.observe(track.current!);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={ref} id="builds" data-bg="#120b0b" style={{ height: `calc(100svh + ${far}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-10 overflow-hidden pt-[72px]">
        <div className="wrap w-full"><h2 className="title">Eight more builds</h2></div>
        <ul ref={track} className="flex w-max gap-5 px-6 md:gap-7 md:px-[max(44px,calc((100vw-1192px)/2))]" style={{ transform: `translateX(${-p * far}px)` }}>
          {otherProjects.map((x, i) => {
            const at = p * (otherProjects.length - 1) - i;
            return (
              <li key={x.title} style={{ perspective: 1200 }}>
                <a href={x.github} target="_blank" rel="noopener noreferrer" onFocus={() => goTo(i / (otherProjects.length - 1))} className="group flex h-[min(58svh,470px)] w-[min(80vw,430px)] flex-col justify-between rounded-md p-7 md:p-9" style={{ background: TONES[i], color: DARK.has(TONES[i]) ? "#141110" : "#fff", transform: `rotateY(${Math.max(-16, Math.min(16, at * 5))}deg)` }}>
                  <span>
                    <span className="block font-display text-[42px] font-extrabold leading-[.95] tracking-[-0.035em] md:text-[54px]">{NAMES[x.title]}</span>
                    <span className="mt-2 block font-semibold">{x.category.replace(" · ", ", ")}</span>
                  </span>
                  <span>
                    <span className="block leading-snug">{x.desc}</span>
                    <span className="mt-4 flex items-baseline justify-between gap-4 font-semibold"><span>{x.tech}</span><span className="line whitespace-nowrap">View code</span></span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
