"use client";

import { useState } from "react";
import { arsenal } from "@/data/projects";
import { WHY } from "@/data/skills";

// The model in the inspector is the one belonging to the project the skill was used in.
const MODEL: [string, string][] = [["authz-hunt", "key"], ["Thehro", "phone"], ["Network Guardian", "globe"], ["Risk Autopsy", "scales"], ["Compliance Intelligence", "document"], ["ZeroTrustUs", "padlock"]];
const modelFor = (used: string) => MODEL.find(([p]) => used.startsWith(p))?.[1] ?? MODEL.find(([p]) => used.includes(p))?.[1] ?? "shield";

export default function Skills() {
  const [at, setAt] = useState(arsenal[0].items[0]);
  return (
    <section id="skills" data-bg="#120b0b" className="py-20 md:py-24">
      <div className="wrap">
        <h2 className="title" data-in>Every skill, and the reason I needed it</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div className="max-lg:order-last">
            {arsenal.map((g) => (
              <div key={g.group} data-in className="border-t border-white/20 py-4">
                <h3 className="text-lg font-semibold text-white/75">{g.group}</h3>
                <ul className="mt-1.5 flex flex-wrap gap-x-6">
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <button onPointerEnter={() => setAt(s)} onFocus={() => setAt(s)} onClick={() => setAt(s)} aria-pressed={s === at} className={`skill text-left font-display text-xl font-bold leading-tight tracking-[-0.02em] md:text-[21px] ${s === at ? "on" : ""}`}>{s.name}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="z-10 max-lg:sticky max-lg:top-[68px]">
            <div className="top-[84px] max-lg:-mx-6 max-lg:bg-[#120b0b] max-lg:px-6 max-lg:py-4 lg:sticky">
              <div data-form={modelFor(at.used)} className="mx-auto hidden aspect-square w-full max-w-[300px] lg:block" />
              <div aria-live="polite" key={at.name} className="enter border-l-4 border-[var(--red)] pl-6 lg:mt-6 lg:min-h-[210px]">
                <p className="font-display text-2xl font-bold leading-tight md:text-3xl">{at.name}</p>
                <p className="mt-1.5 font-semibold text-[#ff7d8c]">{at.used}</p>
                <p className="mt-3 max-w-[44ch] text-lg leading-snug">{WHY[at.name]}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
