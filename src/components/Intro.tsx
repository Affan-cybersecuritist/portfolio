"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import Hero from "./Hero";

const INDEX = [
  ["th", "#thehro", "Stops people paying a scammer while the scammer is still on the phone.", "phone"],
  ["ng", "#network-guardian", "Spots network attacks by learning what normal traffic looks like.", "globe"],
  ["ra", "#risk-autopsy", "Proves a new fraud rule is safer before a company switches it on.", "scales"],
  ["ci", "#compliance", "Audits policies against ISO 27001 and India's DPDP Act, with quoted proof.", "document"],
  ["zt", "#zerotrust", "Audits a bank's database settings without going online.", "padlock"],
];

export default function Intro() {
  const [at, setAt] = useState(0);
  return (
    <>
      <Hero />

      <section id="about" data-bg="#120b0b" className="flex min-h-[100svh] items-center py-24">
        <div className="wrap grid w-full items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div data-form="shield" className="mx-auto aspect-square w-[min(74vw,340px)] lg:w-full lg:max-w-[480px]" />
          <div data-in>
            <h2 className="title">I take security ideas and make them run.</h2>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-white/85 md:text-xl md:leading-relaxed">
              I am in my second year of cybersecurity in Chennai. I have entered more than fifteen hackathons and built five complete security systems, across network defence, fraud, mobile safety and compliance. Outside work, I hold a black belt in karate.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" data-bg="#1a0c10" className="flex min-h-[100svh] items-center py-24">
        <div className="wrap grid w-full items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="max-lg:order-last">
            <h2 className="title" data-in>Projects</h2>
            <ul className="mt-8">
              {INDEX.map(([id, href, line], i) => (
                <li key={id} data-in style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className="border-t border-white/20 last:border-b">
                  <a href={href} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="relative block overflow-hidden py-4 md:py-5">
                    <span aria-hidden="true" className="absolute inset-0 origin-left bg-[var(--red)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `scaleX(${i === at ? 1 : 0})` }} />
                    <span className="relative block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateX(${i === at ? 22 : 0}px)` }}>
                      <span className="block font-display text-3xl font-bold leading-none tracking-[-0.025em] md:text-[44px]">{projects.find((p) => p.id === id)!.title}</span>
                      <span className="mt-2 block pr-6 leading-snug text-white/90">{line}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-form={INDEX[at][3]} className="mx-auto aspect-square w-[min(70vw,320px)] lg:w-full lg:max-w-[520px]" />
        </div>
      </section>
    </>
  );
}
