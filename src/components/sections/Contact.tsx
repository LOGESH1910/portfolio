"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "@/components/Icons";

const links = [
  { l: "Email",    v: "hglogeshyt007@gmail.com",            href: "mailto:hglogeshyt007@gmail.com",             Icon: Mail,         ext: false },
  { l: "LinkedIn", v: "linkedin.com/in/logesh-m-95aa732a5", href: "https://linkedin.com/in/logesh-m-95aa732a5", Icon: LinkedinIcon, ext: true  },
  { l: "GitHub",   v: "github.com/LOGESH1910",               href: "https://github.com/LOGESH1910",              Icon: GithubIcon,   ext: true  },
  { l: "LeetCode", v: "leetcode.com/u/Logesh__19",           href: "https://leetcode.com/u/Logesh__19/",         Icon: LeetcodeIcon, ext: true  },
];

export default function Contact() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const f = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: .55, delay: d } });

  return (
    <section id="contact" ref={ref} className="section" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="wrap">
        <motion.div {...f(0)} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 80 }}>
          <span className="t-label">05 — Contact</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.06)" }} />
        </motion.div>

        {/* Statement */}
        <motion.div {...f(.06)} style={{ marginBottom: 100 }}>
          <h2 className="t-display" style={{ color: "#FAFAFA", maxWidth: 700, marginBottom: 24 }}>
            Let&apos;s build<br />
            something <span style={{ color: "#EF4444", textShadow: "0 0 40px rgba(239,68,68,.3)" }}>real.</span>
          </h2>
          <p className="t-body" style={{ maxWidth: 420, fontSize: 16 }}>
            Open to UI/UX internships, product design roles, and frontend engineering opportunities. I respond within 24 hours.
          </p>
        </motion.div>

        {/* Links */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {links.map((lk, i) => {
            const Ico = lk.Icon;
            return (
              <motion.a key={lk.l} {...f(.12 + i * .07)}
                href={lk.href} target={lk.ext ? "_blank" : undefined} rel={lk.ext ? "noopener noreferrer" : undefined}
                data-cur
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 16px", borderTop: "1px solid rgba(255,255,255,.05)", textDecoration: "none", cursor: "none", borderRadius: 10, transition: "background .2s, padding-left .2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.03)"; e.currentTarget.style.paddingLeft = "24px"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "16px"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.16)", display: "flex", alignItems: "center", justifyContent: "center", color: "#EF4444", flexShrink: 0, transition: "box-shadow .2s" }}>
                    <Ico size={17} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#3F3F46", letterSpacing: ".16em", textTransform: "uppercase", marginBottom: 4 }}>{lk.l}</div>
                    <div style={{ fontSize: "clamp(13px,1.8vw,17px)", color: "#71717A", letterSpacing: "-.01em", transition: "color .2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#EF4444")}
                      onMouseLeave={e => (e.currentTarget.style.color = "#71717A")}>
                      {lk.v}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={16} color="#3F3F46" />
              </motion.a>
            );
          })}
          <div style={{ borderTop: "1px solid rgba(255,255,255,.05)" }} />
        </div>

        {/* Availability */}
        <motion.div {...f(.48)} style={{ marginTop: 56, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 12px rgba(34,197,94,.8)", animation: "pulse-red 2s ease-in-out infinite", flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "#3F3F46" }}>Available for new opportunities — UI/UX internships · Product design · Frontend engineering</span>
        </motion.div>
      </div>
    </section>
  );
}
