"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/projects";

const WANTS = ["hire you", "build something with you", "ask you something"];

/** One sentence for the visitor to finish. The blocks greet them, and the sentence becomes the email. */
export default function Contact() {
  const [name, setName] = useState("");
  const [shown, setShown] = useState("");
  const [want, setWant] = useState(0);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(name.trim()), 350); // wait for a pause in typing before rebuilding
    return () => clearTimeout(t);
  }, [name]);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const who = name.trim();
  const subject = encodeURIComponent(`${who || "Someone"} wants to ${WANTS[want]}`);
  const body = encodeURIComponent(`Hi Affan,\n\n${who ? `I am ${who}, and I` : "I"} want to ${WANTS[want]}.\n\n`);
  // A mailto link does nothing on a computer without a mail app, so Gmail in the browser is offered as well.
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${subject}&body=${body}`;
  const long = shown.length > 7;
  return (
    <footer id="contact" data-bg="#8f1829" className="flex min-h-[100svh] flex-col justify-center overflow-hidden pb-14 pt-[92px]">
      <div data-form={`text:${shown ? `Hi${long ? "\n" : " "}${shown}` : "Say hi"}`} data-grow={long ? 1.25 : 2.3} className="-my-[8svh] h-[42svh] w-full lg:my-0 lg:h-[36svh]" />
      <div className="wrap mt-8 w-full lg:mt-10">
        <h2 className="sr-only">Contact</h2>
        <div className="font-display text-[29px] font-bold leading-[1.35] tracking-[-0.025em] md:text-[52px] md:leading-[1.3]">
          <label>Hi Affan, I am <input value={name} onChange={(e) => setName(e.target.value.replace(/[^\p{L}\p{M} .'-]/gu, ""))} maxLength={12} autoComplete="given-name" spellCheck={false} aria-label="Your name" placeholder="your name" className="w-[7.2em] rounded-none border-0 border-b-[3px] border-white bg-transparent p-0 leading-[1.15] text-white placeholder:text-white/50" /></label>
          <span> and I want to</span>
          <div role="group" aria-label="What you want to do" className="mt-2 flex flex-wrap gap-2.5 md:mt-3 md:gap-3">
            {WANTS.map((w, i) => (
              <button key={w} onClick={() => setWant(i)} aria-pressed={i === want} className={`rounded-md px-4 py-1.5 text-[20px] leading-[1.3] transition-colors md:px-5 md:py-2 md:text-[32px] ${i === want ? "bg-white text-[#8f1829]" : "bg-white/15 hover:bg-white/25"}`}>{w}</button>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg font-semibold lg:mt-10">
          <a href={gmail} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#1a0508] px-7 py-4 text-white transition-colors hover:bg-black">Open draft in Gmail</a>
          <a href={`mailto:${site.email}?subject=${subject}&body=${body}`} className="rounded-md bg-white/15 px-7 py-4 transition-colors hover:bg-white/25">Use my mail app</a>
          <button onClick={() => navigator.clipboard.writeText(site.email).then(() => setCopied(true), () => {})} className="line" aria-live="polite">{copied ? "Address copied" : site.email}</button>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="line">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="line">GitHub</a>
          <a href="/Mohamed_Affan_H_Resume.pdf" target="_blank" rel="noopener noreferrer" className="line">Resume</a>
        </div>
      </div>
    </footer>
  );
}
