"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import Hero from "./Hero";

const INDEX = [
  ["th", "#thehro", "Stops people paying a scammer while the scammer is still on the phone.", "phone"],
  ["ah", "#authz-hunt", "Proves when one user can reach another user's data through an API.", "key"],
  ["ra", "#risk-autopsy", "Proves a new fraud rule is safer before a company switches it on.", "scales"],
  ["ng", "#network-guardian", "Spots network attacks by learning what normal traffic looks like.", "globe"],
  ["ci", "#compliance", "Audits policies against ISO 27001 and India's DPDP Act, with quoted proof.", "document"],
  ["zt", "#zerotrust", "Audits a bank's database settings without going online.", "padlock"],
];

export default function Intro() {
  const [at, setAt] = useState(0);
  return (
    <>
      <Hero />

      <section id="projects" data-bg="#1a0c10" className="flex min-h-[100svh] items-center pb-10 pt-[88px]">
        <div className="wrap grid w-full items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="max-lg:order-last">
            <h2 className="title" data-in>Projects</h2>
            <p data-in className="mt-4 max-w-[60ch] text-lg leading-snug text-white/85">Six security systems I built in my second year of cybersecurity, three of them at hackathons. I have entered more than fifteen. Off the keyboard, I hold a black belt in karate.</p>
            <ul className="mt-6">
              {INDEX.map(([id, href, line], i) => (
                <li key={id} data-in style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className="border-t border-white/20 last:border-b">
                  <a href={href} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} className="relative block overflow-hidden py-3 md:py-[1.15svh]">
                    <span aria-hidden="true" className="absolute inset-0 origin-left bg-[var(--red)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `scaleX(${i === at ? 1 : 0})` }} />
                    <span className="relative block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateX(${i === at ? 22 : 0}px)` }}>
                      <span className="block font-display text-3xl font-bold leading-none tracking-[-0.025em] md:text-[clamp(26px,3.8svh,38px)]">{projects.find((p) => p.id === id)!.title}</span>
                      <span className="mt-1.5 block pr-6 leading-snug text-white/90">{line}</span>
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
