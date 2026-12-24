"use client";

import Image from "next/image";
import { useRef } from "react";
import { certifications } from "@/data/projects";
import { useProgress } from "@/lib/useProgress";
import Dots from "./Dots";

// Dates and contents are read from the certificates themselves. n points into certifications in projects.ts, h is the image height at 1400 wide.
const LIST = [
  { n: 6, who: "APIsec University", blocks: "APISEC", tone: "#0a4a63", h: 1082, when: "December 2026", what: "How APIs get attacked, and how to test them for it." },
  { n: 0, who: "Cisco", blocks: "CISCO", tone: "#14213d", h: 1082, when: "November 2026", what: "Evaluating security alerts, finding compromised machines from intrusion data, and applying incident response models." },
  { n: 5, who: "Cisco", blocks: "CISCO", tone: "#14213d", h: 949, when: "July 2025", what: "Programming fundamentals in Python." },
  { n: 1, who: "IIT Kharagpur", blocks: "IIT KGP", tone: "#8f1829", h: 991, when: "October 2026", what: "A 12-week course with a proctored exam, taken by 82,864 people. I finished in the Elite band with 71%." },
  { n: 2, who: "AWS", blocks: "AWS", tone: "#1f2733", h: 1082, when: "September 2026", what: "The foundations of AWS: its core services, security and pricing." },
  { n: 3, who: "CappricioSec", blocks: "CAPPRICIOSEC", tone: "#0b4636", h: 990, when: "June 2026", what: "Practical and theory training in ethical hacking and penetration testing." },
  { n: 4, who: "Google", blocks: "GOOGLE", tone: "#5c0e1d", h: 1082, when: "October 2025", what: "Google's introduction to security work, completed through Coursera." },
].map((x) => ({ ...x, ...certifications[x.n], name: certifications[x.n].name.replace(" (Elite · 71%)", "").replace(" Course", ""), link: certifications[x.n].link! }));
const N = LIST.length;
const ISSUERS = [...new Set(LIST.map((c) => c.who))];
const out = { target: "_blank", rel: "noopener noreferrer" };

/** The real certificates, each standing in front of its issuer's name in blocks. */
export default function Certificates() {
  const { ref, p, goTo } = useProgress<HTMLElement>(N - 1);
  const desk = useRef<HTMLDivElement>(null);
  const at = Math.round(p * (N - 1));
  const pick = (i: number) => goTo(i / (N - 1), true);
  const lean = (e: React.PointerEvent) => {
    desk.current!.style.setProperty("--ry", `${(e.clientX / innerWidth - 0.5) * 16}deg`);
    desk.current!.style.setProperty("--rx", `${(0.5 - e.clientY / innerHeight) * 12}deg`);
  };
  return (
    <section ref={ref} id="certificates" data-bg={LIST[at].tone} style={{ height: `calc(100svh + ${N - 1} * max(12svh, 110px))` }}>
      <div onPointerMove={lean} className="far sticky top-0 h-[100svh] overflow-hidden pt-[68px]">
        <div className="wrap relative flex h-full flex-col pb-12 md:pb-24">
          <h2 className="pt-5 text-lg font-semibold md:pt-7">Certificates</h2>
          <div className="relative min-h-0 flex-1 md:static"><div data-form={`text:${LIST[at].blocks}`} data-grow={LIST[at].blocks.length < 4 ? 2.8 : 3.85} className="absolute -inset-x-6 inset-y-0 md:inset-x-0 md:bottom-auto md:top-[58px] md:h-[31svh]" /></div>
          <div className="relative grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1fr_auto]">
            <div className="relative z-10 grid items-end max-lg:order-last max-lg:items-start">
              {LIST.map((c, i) => (
                <div key={c.name} className="step" data-on={i === at} style={{ "--from": i < at ? "-34px" : "34px" } as React.CSSProperties}>
                  <h3 className="font-display text-[28px] font-bold leading-[1.02] tracking-[-0.03em] md:text-[50px]">{c.name}</h3>
                  <p className="mt-2 font-semibold md:mt-3 md:text-lg">{c.issuer.replace(" · ", ", ")}, {c.when}</p>
                  <p className="what mt-2 max-w-[46ch] leading-snug text-white/90 max-md:hidden md:text-lg md:leading-snug">{c.what}</p>
                  <a href={c.link} {...out} aria-label={`Open the ${c.name} certificate`} className="mt-4 inline-block rounded-md bg-white px-6 py-3 font-semibold text-[var(--ink)] transition-colors hover:bg-[#f1ece5] md:mt-6">Open certificate</a>
                </div>
              ))}
            </div>
            <div ref={desk} className="paper-desk relative mx-auto h-[min(36svh,68vw)] w-[min(47svh,88vw)] md:h-[52svh] md:w-[68svh] lg:mx-0">
              {LIST.map((c, i) => (
                <a key={c.name} href={c.link} {...out} tabIndex={-1} aria-hidden="true" data-at={i === at ? "now" : i < at ? "past" : "next"} className="paper">
                  <Image src={c.link.replace("/certs/", "/certs/preview/").replace(".pdf", ".webp")} alt="" width={1400} height={c.h} sizes="(min-width: 768px) 68svh, 88vw" className="block h-auto w-full rounded-[3px]" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden"><Dots names={LIST.map((c) => c.name)} at={at} onPick={pick} /></div>
        <ul className="wrap absolute inset-x-0 bottom-5 flex gap-8 max-md:hidden">
          {ISSUERS.map((who) => <li key={who}><button onClick={() => pick(LIST.findIndex((c) => c.who === who))} aria-current={who === LIST[at].who ? "true" : undefined} className="border-t-[3px] border-white/25 pt-2 font-semibold text-white/75 transition-colors hover:text-white aria-[current=true]:border-white aria-[current=true]:text-white">{who}</button></li>)}
        </ul>
      </div>
    </section>
  );
}
