"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Self-contained on purpose: this used to also reach into the hero
 * (.eyebrow-mono, .role-line, .hero-statement, .cta-row, .hero-photo) and run
 * its own fromTo() on those elements — a second GSAP timeline racing Hero's
 * own entrance animation for control of the same DOM, which left the hero
 * text stuck invisible. Boot now only ever touches its own markup below and
 * then gets out of the way; Hero animates itself in underneath, independently,
 * so by the time the curtains open there's nothing left for Boot to drive.
 */
export default function Boot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const affanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (containerRef.current) containerRef.current.style.display = "none";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (containerRef.current) containerRef.current.style.display = "none";
        },
      });

      // Kept to ~1.5s in total so visitors reach the hero quickly.
      tl.fromTo(
        affanRef.current,
        { scale: 0.8, opacity: 0, filter: "blur(20px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "expo.out" }
      );

      // Curtains open & name zooms away — revealing the hero, which has been
      // animating itself in underneath this whole time, on its own timeline.
      tl.to(topCurtainRef.current, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "+=0.2");
      tl.to(bottomCurtainRef.current, { yPercent: 100, duration: 0.8, ease: "expo.inOut" }, "<");
      tl.to(affanRef.current, { scale: 5, opacity: 0, duration: 0.8, ease: "expo.inOut" }, "<");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="boot"
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden"
    >
      <div ref={topCurtainRef} className="absolute top-0 left-0 w-full h-[50vh] bg-[#050404]" />
      <div ref={bottomCurtainRef} className="absolute bottom-0 left-0 w-full h-[50vh] bg-[#050404]" />

      <div
        ref={affanRef}
        className="absolute z-20 font-display font-black text-[9vw] tracking-tighter text-[#FAF8F5] opacity-0 text-center whitespace-nowrap"
        style={{ filter: "blur(20px)" }}
      >
        MOHAMED AFFAN H
      </div>
    </div>
  );
}
