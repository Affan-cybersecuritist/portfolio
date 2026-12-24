"use client";

import { useCallback, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import CaseStudy from "./CaseStudy";
import RuleBench from "./RuleBench";
import ScamCall from "./ScamCall";
import Skills from "./Skills";
import { access, GREEN, RED, risk } from "./stories";
import Story, { Go, Key } from "./Story";

const ORDER = ["th", "ah", "ra", "ng", "ci", "zt"];
const by = (id: string) => projects.find((p) => p.id === id)!;

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const bench = useRef<HTMLDialogElement>(null);

  return (
    <>
      <ScamCall onBench={() => bench.current!.showModal()}>
        <Head p={by("th")} open={setOpen} facts={[["Built for", "iQOO Builders Cup, India Edition 2026"], ["Tested on", "Two physical phones and an emulator"], ["Made with", "Kotlin, Jetpack Compose, JavaScript, Supabase"]]}>
          An Android app that holds a risky UPI payment while a scam call is still on, and starts the cooling wait only after you hang up.
        </Head>
      </ScamCall>

      <Story id="authz-hunt" frame="page" steps={[{ name: by("ah").title, tone: "rest", form: "key", say: (next) => (
        <Head p={by("ah")} open={setOpen} go={<Go to={next}>Let Bob try</Go>} facts={[["Result", "Found all 8 leaks in an app someone else built, with no false alarms"], ["Quality", "148 automated tests"], ["Made with", "Python, YAML, GitHub Actions, Docker"]]}>
          Finds out whether one user can reach another user&apos;s data through an API, and proves it. That is the number one API risk on the OWASP list.
        </Head>
      ) }, ...access]} />

      <Story id="risk-autopsy" frame="side" steps={[{ name: by("ra").title, tone: "rest", form: "scales", say: (next) => (
        <Head p={by("ra")} open={setOpen} go={<Go to={next}>Open a shop with 935 customers</Go>} facts={[["Built for", "Razorpay AI Buildathon, AI Risk Manager track"], ["Safety", "8 checks and a human approval before any rule goes live"], ["Made with", "Python, scikit-learn, FastAPI, React, Groq"]]}>
          Tells a risk team whether a new fraud rule is safer and cheaper than the one they already run, before they switch it on.
        </Head>
      ) }, ...risk]} />

      <Story id="more-projects" frame="wide" anchors={["network-guardian", "compliance", "zerotrust"]} steps={[
        { name: by("ng").title, tone: "alarm", form: "net:flood", grow: 1.22, note: <><Key c="#fff">Not checked yet</Key><Key c={GREEN}>Normal</Key><Key c={RED}>Alarm</Key></>, say: () => (
          <Head p={by("ng")} open={setOpen} facts={[["Result", "Caught 71.2% of attack types it had never seen"], ["Missed", "A slow password guess, so I added a login counter"], ["Made with", "Python, Isolation Forest, SHAP, Scapy, FastAPI"]]}>
            Learns what normal traffic looks like, then raises an alarm when something does not fit.
          </Head>) },
        { name: by("ci").title, tone: "safe", form: "docfound", note: "It lifts out the exact line that answers the question", say: () => (
          <Head p={by("ci")} open={setOpen} facts={[["Covers", "93 ISO 27001:2022 controls and 25 DPDP Act controls"], ["Honest", "If the AI makes up a quote, the answer is thrown out"], ["Made with", "FastAPI, RAG, Ollama, SQLite"]]}>
            Checks a company&apos;s security policy against the standards, and quotes the sentence behind every answer.
          </Head>) },
        { name: by("zt").title, tone: "doubt", form: "bad:1024", grow: 1.9, note: "The form claimed 2048-bit keys. The database said 1024.", say: () => (
          <Head p={by("zt")} open={setOpen} facts={[["Result", "Shortlisted in the top 100, SuRaksha 2.0, Canara Bank"], ["Private", "Runs fully offline, so bank settings never leave"], ["Made with", "LangChain, Ollama, Next.js, TypeScript"]]}>
            Audits a bank by reading its real database settings, not by believing the form.
          </Head>) },
      ]} />

      <Skills />
      <dialog ref={bench} aria-label="Try to fool Thehro" className="sheet">
        <div className="wrap py-10 text-[var(--ink)]">
          <div className="flex items-start justify-between gap-6">
            <Try title="Now try to fool it">These are Thehro&apos;s real rules and message model, running in your browser. Nothing you type is sent anywhere.</Try>
            <button onClick={() => bench.current!.close()} className="rounded-md bg-[var(--ink)] px-4 py-2 font-semibold text-white">Close</button>
          </div>
          <RuleBench />
        </div>
      </dialog>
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
