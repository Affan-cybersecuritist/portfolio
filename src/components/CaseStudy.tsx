"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

const TONE: Record<string, string> = { th: "var(--red-dark)", ah: "#0a4a63", ng: "#0d0b0a", ra: "#5a1420", ci: "#0b5a40", zt: "#14213d" };

export default function CaseStudy({ project, next, onOpen, onClose }: { project: Project | null; next: Project | null; onOpen: (p: Project) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // The native dialog brings the focus trap, Escape and the inert page behind it.
  useEffect(() => {
    const d = ref.current!;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
    d.scrollTop = 0;
  }, [project]);

  return (
    <dialog ref={ref} onClose={onClose} aria-label={project ? `${project.title} case study` : undefined} className="sheet">
      {project && (
        <article key={project.id} className="text-[17px] leading-relaxed text-[var(--ink)]">
          <div className="sticky top-0 z-10 text-white" style={{ background: TONE[project.id] }}>
            <div className="wrap flex h-[72px] items-center justify-between font-semibold">
              <span>Case study</span>
              <button onClick={onClose} className="rounded-md bg-white px-4 py-2 text-[var(--ink)] transition-colors hover:bg-[#f1ece5]">Close</button>
            </div>
          </div>
          <header className="text-white" style={{ background: TONE[project.id] }}>
            <div className="wrap pb-14 pt-10 md:pb-20 md:pt-16">
              <h2 className="enter font-display font-bold tracking-[-0.035em]" style={{ fontSize: "clamp(46px,8vw,120px)", lineHeight: 0.92 }}>{project.title}</h2>
              <p className="mt-7 max-w-[40ch] text-xl leading-snug md:text-[27px]">{project.value}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 font-semibold">
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="rounded-md bg-white px-5 py-3 text-[var(--ink)] transition-colors hover:bg-[#f1ece5]">Open the live demo</a>}
                {project.video && <a href={project.video} target="_blank" rel="noopener noreferrer" className="line">Watch the video</a>}
                {project.apk && <a href={project.apk} target="_blank" rel="noopener noreferrer" className="line">Download the APK</a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="line">Read the code</a>}
              </div>
            </div>
          </header>

          <div className="wrap py-14 md:py-20">
            <dl className="grid gap-8 pb-14 sm:grid-cols-2 md:pb-16">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2">{m.label}</dt>
                  <dd className="font-display text-5xl font-bold leading-none tracking-[-0.03em] md:text-7xl">{m.num}</dd>
                </div>
              ))}
            </dl>
            {project.blocks.map((b) => (
              <section key={b.heading} className="grid gap-3 border-t border-[var(--ink)] py-8 md:grid-cols-[280px_1fr] md:gap-12 md:py-10">
                <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{b.heading}</h3>
                <p className="max-w-[68ch] md:text-lg md:leading-relaxed">{b.body}</p>
              </section>
            ))}
            <p className="border-t border-[var(--ink)] pt-8"><b>Built with</b> {project.tags.join(", ")}</p>
          </div>

          {next && (
            <button onClick={() => onOpen(next)} className="block w-full py-14 text-left text-white transition-[padding] duration-300 hover:pl-4 md:py-20" style={{ background: TONE[next.id] }}>
              <span className="wrap block">
                <span className="block font-semibold">Next case study</span>
                <span className="mt-2 block font-display text-5xl font-bold tracking-[-0.03em] md:text-7xl">{next.title}</span>
              </span>
            </button>
          )}
        </article>
      )}
    </dialog>
  );
}
