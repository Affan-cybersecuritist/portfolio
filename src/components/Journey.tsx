"use client";

import { useProgress } from "@/lib/useProgress";
import Dots from "./Dots";

// From the resume, plus the two shortlists. Each stop has its own model in scenes.ts, in the same order.
const STOPS: { when: string; title: string; text: string; won?: boolean }[] = [
  { when: "2025", title: "Finished school", text: "San Academy, CBSE Grade 12, with 80%." },
  { when: "2025", title: "Chose cybersecurity", text: "B.E. Cybersecurity at Chennai Institute of Technology, with a minor in Innovation and Entrepreneurship. CGPA 7.85." },
  { when: "SuRaksha Cyber Hackathon 2.0, Canara Bank", title: "Top 100", text: "Shortlisted with my team for ZeroTrustUs.", won: true },
  { when: "iQOO Builders Cup, India Edition 2026", title: "Top 100, again", text: "Shortlisted for Thehro, the app that stops scam payments.", won: true },
  { when: "And I kept going", title: "15+ hackathons", text: "Risk Autopsy for the Razorpay AI Buildathon, AJENSIKS in 24 hours at InnoGenesis, and DEGENT at OpenSwarm in Bengaluru." },
  { when: "November 2026 to now", title: "Prophaze Technologies", text: "Academic intern in security research and testing. I test web attack payloads from public CVEs, craft the requests in Burp Suite, and write up what I find." },
];
const N = STOPS.length;

/** One staircase built from the blocks. Scrolling climbs it. */
export default function Journey() {
  const { ref, p, goTo, still } = useProgress<HTMLElement>();
  const raw = p * (N - 1), step = Math.floor(raw), f = Math.min(1, Math.max(0, (raw - step - 0.2) / 0.6));
  const at = still ? Math.round(raw) : step + f * f * (3 - 2 * f), here = Math.round(at); // pauses on every stop long enough to read it
  return (
    <section ref={ref} id="experience" data-bg="#120b0b" style={{ height: `calc(100svh + ${N - 1} * max(16svh, 120px))` }}>
      <div className="far sticky top-0 h-[100svh] overflow-hidden pt-[68px]">
        <div className="wrap relative h-full">
          <h2 className="pt-6 text-lg font-semibold md:pt-8">The journey</h2>
          <ol className="grid">
            {STOPS.map((s, i) => (
              <li key={s.title} className="step" data-on={i === here} aria-current={i === here ? "step" : undefined} style={{ "--from": i < here ? "-34px" : "34px" } as React.CSSProperties}>
                <h3 className="title mt-3">{s.title}</h3>
                <p className={`mt-4 text-lg font-semibold md:text-xl ${s.won ? "text-[#fab31a]" : "text-[#ff7d8c]"}`}>{s.when}</p>
                <p className="mt-2 max-w-[46ch] text-lg leading-snug md:text-[22px] md:leading-snug">{s.text}</p>
              </li>
            ))}
          </ol>
          <div data-form="path" data-at={at} className="absolute bottom-[9svh] left-1/2 aspect-square h-[42svh] -translate-x-1/2 md:h-[54svh] lg:left-[56%]" />
        </div>
        <Dots names={STOPS.map((s) => s.title)} at={here} onPick={(i) => goTo(i / (N - 1), true)} />
      </div>
    </section>
  );
}
