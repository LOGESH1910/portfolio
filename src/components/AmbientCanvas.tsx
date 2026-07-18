"use client";
import { useEffect, useRef } from "react";

export default function AmbientCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let W = c.width = window.innerWidth, H = c.height = window.innerHeight;
    let t = 0, raf = 0;
    const mx = { x: W / 2, y: H / 2 };

    const blobs = [
      { ox: .15, oy: .25, r: .52, col: "239,68,68",   s: .0003,  op: .07 },
      { ox: .82, oy: .7,  r: .42, col: "185,28,28",   s: .00025, op: .06 },
      { ox: .55, oy: .12, r: .38, col: "255,77,109",  s: .0004,  op: .05 },
      { ox: .35, oy: .8,  r: .3,  col: "120,20,20",   s: .00035, op: .04 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      blobs.forEach((b, i) => {
        const bx = (b.ox + Math.sin(t * b.s * 1000 + i) * .07 + (mx.x / W - .5) * .05) * W;
        const by = (b.oy + Math.cos(t * b.s * 1000 + i * 1.4) * .05 + (mx.y / H - .5) * .05) * H;
        const rad = b.r * Math.min(W, H);
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
        g.addColorStop(0, `rgba(${b.col},${b.op})`);
        g.addColorStop(1, `rgba(${b.col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, rad, 0, Math.PI * 2);
        ctx.fill();
      });
      t += 16;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onResize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    const onMouse  = (e: MouseEvent) => { mx.x = e.clientX; mx.y = e.clientY; };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); window.removeEventListener("mousemove", onMouse); };
  }, []);

  return <canvas ref={ref} id="ambient" style={{ opacity: 1 }} />;
}
