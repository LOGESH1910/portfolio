"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "@/components/Icons";

const ROLES = ["UI/UX Designer", "Frontend Developer", "Product Designer", "Problem Solver"];

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [idx, setIdx]   = useState(0);
  const [del, setDel]   = useState(false);
  useEffect(() => {
    const cur = words[idx];
    const id = setTimeout(() => {
      if (!del) {
        setText(cur.slice(0, text.length + 1));
        if (text.length + 1 === cur.length) setTimeout(() => setDel(true), 1800);
      } else {
        setText(cur.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setIdx(i => (i + 1) % words.length); }
      }
    }, del ? 30 : 55);
    return () => clearTimeout(id);
  }, [text, del, idx, words]);
  return text;
}

const SOCIALS = [
  { href: "https://github.com/LOGESH1910",              Icon: GithubIcon,   l: "GitHub"   },
  { href: "https://linkedin.com/in/logesh-m-95aa732a5", Icon: LinkedinIcon, l: "LinkedIn" },
  { href: "https://leetcode.com/u/Logesh__19/",         Icon: LeetcodeIcon, l: "LeetCode" },
  { href: "mailto:hglogeshyt007@gmail.com",             Icon: Mail,         l: "Email"    },
];

export default function Hero() {
  const ref  = useRef<HTMLElement>(null);
  const role = useTypewriter(ROLES);
  const [imgOk, setImgOk] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y  = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const op = useTransform(scrollYProgress, [0, .55], [1, 0]);

  return (
    <section ref={ref} style={{ minHeight: "100svh", display: "flex", alignItems: "center", paddingTop: 60, position: "relative", overflow: "hidden" }}>
      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 40%,black 30%,transparent 100%)",
      }} />

      <motion.div style={{ y, opacity: op, width: "100%", position: "relative", zIndex: 2 }}>
        <div className="wrap" style={{ width: "100%", position: "relative", zIndex: 2 }}>
          <div className="hero-layout" style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "72px", alignItems: "center", minHeight: "calc(100svh - 60px)", paddingBottom: 80 }}>

            {/* ── LEFT ── */}
            <div>
              {/* Available pill */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .05 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 100, border: "1px solid rgba(34,197,94,.22)", background: "rgba(34,197,94,.06)", fontSize: 11, color: "#22c55e", fontWeight: 600, marginBottom: 40, letterSpacing: ".04em" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse-red 2s ease-in-out infinite", boxShadow: "0 0 8px rgba(34,197,94,.8)" }} />
                  Available for opportunities
                </span>
              </motion.div>

              {/* Name */}
              <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .1, ease: "easeOut" }}>
                <h1 className="t-hero" style={{ color: "#FAFAFA", marginBottom: 0, marginTop: 20 }}>
                  Logesh<br />
                  <span style={{ color: "#EF4444", WebkitTextStroke: "0px", textShadow: "0 0 60px rgba(239,68,68,.35)" }}>M.</span>
                </h1>
              </motion.div>

              {/* Typewriter */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .28 }} style={{ margin: "24px 0 28px", height: 34 }}>
                <span style={{ fontSize: "clamp(16px,2.2vw,22px)", fontWeight: 500, color: "#3F3F46", letterSpacing: "-.01em" }}>
                  {role}
                  <span style={{ display: "inline-block", width: 2, height: "1em", background: "#EF4444", marginLeft: 3, verticalAlign: "middle", animation: "blink 1s step-end infinite", boxShadow: "0 0 8px rgba(239,68,68,.8)" }} />
                </span>
              </motion.div>

              {/* Sub */}
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .36 }}
                className="t-body" style={{ maxWidth: 420, marginBottom: 44, fontSize: 16 }}>
                Designing intuitive digital experiences at the intersection of{" "}
                <span style={{ color: "#EF4444", fontWeight: 500 }}>product</span>,{" "}
                technology and human behavior.
              </motion.p>

              {/* CTAs */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .46 }}
                style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
                <button
                  onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                  className="btn btn-primary" data-cur
                  style={{ gap: 8 }}>
                  View Work <ArrowUpRight size={14} />
                </button>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-cur>
                  Resume
                </a>
              </motion.div>

              {/* Socials */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5, delay: .56 }}
                style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
                {SOCIALS.map(({ href, Icon, l }) => (
                  <a key={l} href={href} target={l !== "Email" ? "_blank" : undefined} rel="noopener noreferrer"
                    aria-label={l} data-cur
                    style={{ display: "flex", alignItems: "center", gap: 6, color: "#3F3F46", textDecoration: "none", fontSize: 12, fontWeight: 500, transition: "color .2s", letterSpacing: ".01em" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#EF4444")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#3F3F46")}>
                    <Icon size={14} /><span>{l}</span>
                  </a>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT: Photo ── */}
            <motion.div
              initial={{ opacity: 0, scale: .92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: .85, delay: .2, ease: "easeOut" }}
              className="hero-photo"
              style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}
            >
              {/* Red glow behind photo */}
              <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(239,68,68,.15) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

              {/* Photo frame */}
              <div style={{ position: "relative", zIndex: 1, width: 270, height: 330, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(239,68,68,.2)", boxShadow: "0 0 0 1px rgba(255,255,255,.05), 0 40px 80px rgba(0,0,0,.7), 0 0 60px rgba(239,68,68,.08)", background: "#17171C" }}>
                {imgOk ? (
                  <Image src="/profile.png" alt="Logesh M" fill priority style={{ objectFit: "cover", objectPosition: "center 10%" }} onError={() => setImgOk(false)} />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#1a0505,#2a0a0a)", fontSize: 64, fontWeight: 800, color: "#EF4444", letterSpacing: "-.04em" }}>LM</div>
                )}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 55%,rgba(9,9,11,.85) 100%)" }} />
                {/* Name overlay */}
                <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#FAFAFA", letterSpacing: "-.01em" }}>Logesh M</div>
                  <div style={{ fontSize: 11, color: "#EF4444", fontWeight: 500, marginTop: 2 }}>UI/UX & Frontend</div>
                </div>
              </div>

              {/* Info chip */}
              <motion.div
                animate={{ y: [0, -6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: "rgba(23,23,28,.9)", border: "1px solid rgba(239,68,68,.15)", borderRadius: 12, padding: "12px 20px", textAlign: "center", backdropFilter: "blur(12px)", position: "relative", zIndex: 1, boxShadow: "0 0 24px rgba(239,68,68,.06)" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#FAFAFA", marginBottom: 2, letterSpacing: "-.01em" }}>CGPA 8.10</div>
                <div style={{ fontSize: 11, color: "#71717A" }}>V.S.B Engineering College</div>
              </motion.div>

              {/* Rotating geometry */}
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", top: -16, right: -16, width: 56, height: 56, border: "1px solid rgba(239,68,68,.18)", borderRadius: 10, zIndex: 0 }} />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", bottom: 70, left: -28, width: 36, height: 36, border: "1px solid rgba(255,255,255,.06)", borderRadius: "50%", zIndex: 0 }} />
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            style={{ position: "absolute", bottom: 32, left: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 2 }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "#EF4444" }}>Scroll</span>
            <motion.div animate={{ scaleY: [1, .4, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: 1, height: 36, background: "linear-gradient(to bottom,#EF4444,transparent)", transformOrigin: "top" }} />
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width:768px) {
          .hero-layout { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-photo { order: -1; }
        }
      `}</style>
    </section>
  );
}
