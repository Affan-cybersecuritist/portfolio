"use client";

import { useEffect, useState } from "react";

/** Header links that show which part of the page the visitor is in. */
export default function NavLinks({ links }: { links: string[][] }) {
  const [at, setAt] = useState("");
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("section[id], footer[id]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const upTo = secs.slice(0, secs.indexOf(e.target as HTMLElement) + 1).map((s) => `#${s.id}`);
      setAt(links.map((l) => l[1]).filter((h) => upTo.includes(h)).pop() ?? "");
    }), { rootMargin: "-45% 0px -54% 0px" });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);
  return links.map(([name, href]) => (
    <a key={href} href={href} aria-current={href === at ? "true" : undefined} className="hidden border-b-2 border-transparent py-1 transition-colors hover:text-[var(--red)] aria-[current=true]:border-[var(--red)] aria-[current=true]:font-semibold lg:inline">{name}</a>
  ));
}
