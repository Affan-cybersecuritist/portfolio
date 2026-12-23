/** Where the visitor is inside a section that moves with the scroll. */
export default function Dots({ names, at, onPick }: { names: string[]; at: number; onPick: (i: number) => void }) {
  return (
    <ul className="absolute inset-x-0 bottom-3 flex justify-center gap-1 md:bottom-5">
      {names.map((n, i) => <li key={n}><button onClick={() => onPick(i)} aria-label={`Show ${n}`} aria-current={i === at ? "true" : undefined} className="px-1 py-3"><i className="block h-1.5 rounded-full transition-all duration-300" style={{ width: i === at ? 44 : 18, background: i === at ? "#fff" : "rgba(255,255,255,.4)" }} /></button></li>)}
    </ul>
  );
}
