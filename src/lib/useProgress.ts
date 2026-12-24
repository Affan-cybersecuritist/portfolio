import { useEffect, useRef, useState } from "react";

// The height that stays the same while a phone hides its address bar.
const view = () => document.documentElement.clientHeight;

/** How far the page has scrolled through a tall section, from 0 to 1. With steps, it only changes from one step to the next. */
export function useProgress<T extends HTMLElement>(steps?: number) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(false); // the visitor asked for less motion
  useEffect(() => {
    let raf = 0;
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const read = () => {
      raf = 0;
      const r = ref.current!.getBoundingClientRect();
      const at = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - view())));
      setP(steps ? Math.round(at * steps) / steps : at);
    };
    const ask = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, [steps]);
  /** Bring a keyboard-focused item into view, since these sections move by scroll and not by focus. */
  const goTo = (to: number, glide = false) => {
    const r = ref.current!.getBoundingClientRect();
    window.scrollTo({ top: scrollY + r.top + to * (r.height - view()), behavior: glide && !still ? "smooth" : "instant" });
  };
  return { ref, p, goTo, still };
}
