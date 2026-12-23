import { site } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="py-[30px] border-t border-[var(--line)] font-mono text-[10.5px] text-[var(--ink-muted)] font-bold">
      <div className="wrap flex justify-between items-center flex-wrap gap-4">
        <span>© 2026 MOHAMED AFFAN H</span>
        <div className="flex items-center gap-6 tracking-[.08em] uppercase">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--red)] transition-colors">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--red)] transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-[var(--red)] transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
