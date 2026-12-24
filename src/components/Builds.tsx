import { otherProjects } from "@/data/projects";

const NAMES: Record<string, string> = { AJENSIKS: "AJENSIKS", DEGENT: "DEGENT", RXSETU: "RxSetu", CIVICVERSE: "CivicVerse", JARVIS: "Jarvis", PHANTASM: "Phantasm", "SAHAYAK SCORE": "Sahayak Score", "SHADOW AUDIT": "Shadow Audit" };
const TONES = ["#d7263d", "#f1ece5", "#14213d", "#9e1b2e", "#e6dccb", "#0b5a40", "#f1ece5", "#d7263d"];
const DARK = new Set(["#f1ece5", "#e6dccb"]);

export default function Builds() {
  return (
    <section id="builds" data-bg="#120b0b" className="flex min-h-[100svh] items-center py-20">
      <div className="wrap w-full">
        <h2 className="title" data-in>Eight more builds</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {otherProjects.map((x, i) => (
            <li key={x.title} data-in style={{ "--d": `${(i % 4) * 60}ms` } as React.CSSProperties}>
              <a href={x.github} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-between gap-6 rounded-md p-5 transition-transform duration-300 hover:-translate-y-1.5 md:p-6" style={{ background: TONES[i], color: DARK.has(TONES[i]) ? "#141110" : "#fff" }}>
                <span>
                  <span className="block font-display text-[26px] font-extrabold leading-none tracking-[-0.03em]">{NAMES[x.title]}</span>
                  <span className="mt-3 block text-[15px] leading-snug">{x.desc}</span>
                </span>
                <span className="text-[15px] font-semibold"><span className="block">{x.tech}</span><span className="line mt-2 inline-block">View code</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
