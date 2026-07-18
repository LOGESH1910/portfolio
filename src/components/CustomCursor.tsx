"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot  = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos  = useRef({ x: -200, y: -200 });
  const rpos = useRef({ x: -200, y: -200 });
  const raf  = useRef(0);

  useEffect(() => {
    const d = dot.current; const r = ring.current;
    if (!d || !r) return;

    const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; d.style.left = e.clientX + "px"; d.style.top = e.clientY + "px"; };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const tick = () => {
      rpos.current.x = lerp(rpos.current.x, pos.current.x, .10);
      rpos.current.y = lerp(rpos.current.y, pos.current.y, .10);
      r.style.left = rpos.current.x + "px"; r.style.top = rpos.current.y + "px";
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);

    const on  = () => r.classList.add("big");
    const off = () => r.classList.remove("big");
    const attach = () => document.querySelectorAll("a,button,[data-cur]").forEach(el => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf.current); obs.disconnect(); };
  }, []);

  return (<><div ref={dot} className="cur-dot" /><div ref={ring} className="cur-ring" /></>);
}
