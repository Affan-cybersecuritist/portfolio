import Image from "next/image";
import { site } from "@/data/projects";

const NAME = "font-display font-extrabold uppercase leading-[.88] tracking-[-0.03em]";

export default function Hero() {
  return (
    <section id="top" data-bg="#8f1829" className="relative flex min-h-[100svh] items-end overflow-hidden lg:items-center">
      <div data-form="portrait" className="absolute inset-x-0 top-0 h-[58svh] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[52%]">
        {/* Shown until the 3D version takes over, and kept if 3D is not available. */}
        <div className="photo absolute inset-0 isolate transition-opacity duration-300">
          <Image src="/affan.webp" alt="Mohamed Affan H" fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="object-contain object-bottom" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-[30svh] h-[32svh] bg-gradient-to-b from-transparent via-[#8f1829] via-55% to-[#8f1829] lg:hidden" />
      <div className="wrap relative w-full pb-10 pt-[46svh] lg:py-24">
        <h1 className={NAME} style={{ fontSize: "clamp(56px,10.4vw,168px)" }}>
          <span className="rise"><span>Mohamed</span></span>
          <span className="rise" style={{ "--d": "90ms" } as React.CSSProperties}><span>Affan <span className="text-[#1a0508]">H</span></span></span>
        </h1>
        <p className="rise mt-6 font-display text-2xl font-semibold leading-tight md:text-[34px]" style={{ "--d": "220ms" } as React.CSSProperties}>
          <span>I build systems that find <b className="text-[#1a0508]">what breaks</b><br />before attackers do.</span>
        </p>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/90">
          Cybersecurity student and security research intern at Prophaze. Open to application security, analyst and VAPT internships for 2027.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-[17px] font-semibold">
          <a href="#projects" className="rounded-sm bg-white px-7 py-4 text-[var(--red-dark)] transition-colors hover:bg-[#1a0508] hover:text-white">See the projects</a>
          <a href="/Mohamed_Affan_H_Resume.pdf" target="_blank" rel="noopener noreferrer" className="line">Resume</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="line">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="line">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
