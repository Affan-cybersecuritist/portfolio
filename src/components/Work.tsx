"use client";

import { useCallback, useState } from "react";
import { projects, type Project } from "@/data/projects";
import CaseStudy from "./CaseStudy";
import RuleBench from "./RuleBench";
import ScamCall from "./ScamCall";
import Skills from "./Skills";
import { audit, bank, network, risk } from "./stories";
import Story, { Go } from "./Story";

const ORDER = ["th", "ng", "ra", "ci", "zt"];
const by = (id: string) => projects.find((p) => p.id === id)!;

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <ScamCall>
        <Head p={by("th")} open={setOpen} facts={[["Built for", "iQOO Builders Cup, India Edition 2026"], ["Tested on", "Two physical phones and an emulator"], ["Made with", "Kotlin, Jetpack Compose, JavaScript, Supabase"]]}>
          An Android app that holds a risky UPI payment while a scam call is still on, and starts the cooling wait only after you hang up.
        </Head>
      </ScamCall>

      <section id="rules" data-bg="#1a0c10" className="py-20 md:py-24">
        <div className="wrap" data-in>
          <Try title="Now try to fool it">These are Thehro&apos;s real rules and message model, running in your browser. Nothing you type is sent anywhere.</Try>
          <div className="text-[var(--ink)]"><RuleBench /></div>
        </div>
      </section>

      <Story id="network-guardian" frame="wide" steps={[{ name: by("ng").title, tone: "rest", form: "globe", say: (next) => (
        <Head p={by("ng")} open={setOpen} go={<Go to={next}>Attack this network</Go>} facts={[["Result", "Caught 71.2% of attack types it had never seen"], ["Tested on", "22,544 connections from NSL-KDD"], ["Made with", "Python, Isolation Forest, SHAP, Scapy, FastAPI"]]}>
          Catches attacks it has never seen before. It learns what normal traffic looks like, then raises an alarm when something does not fit.
        </Head>
      ) }, ...network]} />

      <Story id="risk-autopsy" frame="side" steps={[{ name: by("ra").title, tone: "rest", form: "scales", say: (next) => (
        <Head p={by("ra")} open={setOpen} go={<Go to={next}>Open a shop with 935 customers</Go>} facts={[["Built for", "Razorpay AI Buildathon, AI Risk Manager track"], ["Safety", "8 checks and a human approval before any rule goes live"], ["Made with", "Python, scikit-learn, FastAPI, React, Groq"]]}>
          Tells a risk team whether a new fraud rule is safer and cheaper than the one they already run, before they switch it on.
        </Head>
      ) }, ...risk]} />

      <Story id="compliance" frame="page" steps={[{ name: by("ci").title, tone: "rest", form: "document", say: (next) => (
        <Head p={by("ci")} open={setOpen} go={<Go to={next}>Audit a sample policy</Go>} facts={[["Covers", "93 ISO 27001:2022 controls and 25 DPDP Act controls"], ["Private", "Runs on a local AI model by default"], ["Made with", "FastAPI, RAG, Ollama, SQLite"]]}>
          Reads a company&apos;s security policy, checks it against the standards, and quotes the exact sentence behind every answer.
        </Head>
      ) }, ...audit]} />

      <Story id="zerotrust" frame="centre" steps={[{ name: by("zt").title, tone: "rest", form: "padlock", say: (next) => (
        <Head p={by("zt")} open={setOpen} go={<Go to={next}>Check a bank</Go>} facts={[["Result", "Shortlisted in the top 100, SuRaksha 2.0, Canara Bank"], ["Private", "Runs fully offline, so bank settings never leave"], ["Made with", "LangChain, Ollama, Next.js, TypeScript"]]}>
          Audits a bank&apos;s database settings against security rules, without sending anything online.
        </Head>
      ) }, ...bank]} />

      <Skills />
      <CaseStudy project={open} next={open && by(ORDER[(ORDER.indexOf(open.id) + 1) % ORDER.length])} onOpen={setOpen} onClose={close} />
    </>
  );
}

function Links({ p, open }: { p: Project; open: (p: Project) => void }) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
      <button onClick={() => open(p)} className="line" aria-label={`Case study: ${p.title}`}>Case study</button>
      {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="line" aria-label={`Live demo: ${p.title}`}>{p.demo.includes("onrender") ? "Live demo (takes a minute to wake)" : "Live demo"}</a>}
      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="line" aria-label={`Code: ${p.title}`}>Code</a>}
    </div>
  );
}

function Head({ p, facts, go, open, children }: { p: Project; facts: string[][]; go?: React.ReactNode; open: (p: Project) => void; children: React.ReactNode }) {
  return (
    <div className="pair">
      <div>
        <h2 className="title">{p.title}</h2>
        <p className="mt-6 max-w-[36ch] text-xl leading-snug md:text-[25px] md:leading-snug">{children}</p>
      </div>
      <div className={`body ${go ? "mt-5 lg:mt-8" : "mt-8"}`}>
        <dl className={`facts max-w-[560px] ${go ? "max-lg:hidden" : ""}`}>
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[104px_1fr] gap-3 border-t py-2.5" style={{ borderColor: "color-mix(in srgb, currentColor 30%, transparent)" }}>
              <dt>{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <Links p={p} open={open} />
        {go}
      </div>
    </div>
  );
}

function Try({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 pb-7">
      <h3 className="font-display text-3xl font-bold tracking-[-0.025em] md:text-[42px] md:leading-none">{title}</h3>
      <p className="max-w-[62ch] md:text-lg">{children}</p>
    </div>
  );
}
