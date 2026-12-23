import Builds from "@/components/Builds";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Intro from "@/components/Intro";
import Journey from "@/components/Journey";
import Menu from "@/components/Menu";
import NavLinks from "@/components/NavLinks";
import Stage from "@/components/Stage";
import Work from "@/components/Work";

const NAV = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Journey", "#experience"], ["Certificates", "#certificates"], ["Contact", "#contact"]];

export default function Home() {
  return (
    <div className="text-[17px] leading-relaxed text-white">
      <Stage />
      <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(16,8,9,.88)]">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="#top" className="font-display text-xl font-bold">Affan</a>
          <nav aria-label="Primary" className="flex items-center gap-7">
            <NavLinks links={NAV} />
            <a href="/Mohamed_Affan_H_Resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-sm bg-[var(--red)] px-4 py-2 font-semibold transition-colors hover:bg-white hover:text-[var(--ink)]">Resume</a>
            <Menu links={NAV} />
          </nav>
        </div>
      </header>
      <main id="main" className="relative z-10">
        <Intro />
        <Work />
        <Journey />
        <Certificates />
        <Builds />
      </main>
      <div className="relative z-10"><Contact /></div>
    </div>
  );
}
