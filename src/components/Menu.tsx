"use client";

import { useState } from "react";

export default function Menu({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="py-2 font-semibold">{open ? "Close" : "Menu"}</button>
      {open && (
        <div id="menu" className="absolute inset-x-0 top-full border-t border-white/20 bg-[#120b0b] px-6 pb-5">
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={() => setOpen(false)} className="block border-b border-white/20 py-3.5 font-display text-2xl font-bold">{name}</a>
          ))}
        </div>
      )}
    </div>
  );
}
