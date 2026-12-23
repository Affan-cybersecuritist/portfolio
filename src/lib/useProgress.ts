import { useEffect, useRef, useState } from "react";

/** How far the page has scrolled through a tall section, from 0 to 1. */
export function useProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(false); // the visitor asked for less motion
  useEffect(() => {
    let raf = 0;
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const read = () => {
      raf = 0;
      const r = ref.current!.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))));
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);
  /** Bring a keyboard-focused item into view, since these sections move by scroll and not by focus. */
  const goTo = (to: number, glide = false) => {
    const r = ref.current!.getBoundingClientRect();
    window.scrollTo({ top: scrollY + r.top + to * (r.height - innerHeight), behavior: glide && !still ? "smooth" : "instant" });
  };
  return { ref, p, goTo, still };
}
