"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const certs = [
  {
    num: "01", year: "2024",
    title: "NPTEL Programming in Java",
    issuer: "NPTEL — IIT",
    badge: "Elite Medal",
    score: "61%",
    desc: "Achieved Elite category with distinction in a comprehensive Java programming course by IIT faculty. Ranked in the top percentile nationally.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
        <circle cx="20" cy="20" r="18" stroke="#EF4444" strokeWidth="1.5" opacity=".4" />
        <circle cx="20" cy="20" r="11" fill="#EF4444" opacity=".12" />
        <text x="20" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="#EF4444">★</text>
      </svg>
    ),
  },
  {
    num: "02", year: "2025",
    title: "Infosys Springboard Java Internship",
    issuer: "Infosys",
    badge: "Virtual Internship 6.0",
    score: null,
    desc: "Completed advanced Java enterprise development under Infosys mentorship, working through structured training in OOP principles and real-world case studies.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
        <rect x="3" y="8" width="34" height="24" rx="4" stroke="#EF4444" strokeWidth="1.5" opacity=".4" />
        <rect x="8" y="13" width="24" height="14" rx="2" fill="#EF4444" opacity=".1" />
        <text x="20" y="24" textAnchor="middle" fontSize="9" fontWeight="800" fill="#EF4444">INF</text>
      </svg>
    ),
  },
  {
    num: "03", year: "2024",
    title: "Web Development Internship",
    issuer: "EtherInfoTech, Coimbatore",
    badge: "Frontend Engineering",
    score: null,
    desc: "Gained hands-on experience building production-ready web applications, implementing responsive UI components and collaborating on real client projects.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
        <polygon points="20,3 37,11.5 37,28.5 20,37 3,28.5 3,11.5" stroke="#EF4444" strokeWidth="1.5" opacity=".4" />
        <polygon points="20,10 30,15 30,25 20,30 10,25 10,15" fill="#EF4444" opacity=".1" />
        <text x="20" y="24" textAnchor="middle" fontSize="8" fontWeight="800" fill="#EF4444">&lt;/&gt;</text>
      </svg>
    ),
  },
];

const stats = [
  { v: "8.10", l: "CGPA"             },
  { v: "220+", l: "LeetCode Problems" },
  { v: "2",    l: "Internships"       },
  { v: "4+",   l: "Projects Built"    },
];

export default function Certifications() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const f = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: .55, delay: d } });

  return (
    <section id="certifications" ref={ref} className="section" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="wrap">
        <motion.div {...f(0)} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 80 }}>
          <span className="t-label">04 — Credentials</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.06)" }} />
        </motion.div>

        <motion.h2 {...f(.05)} className="t-display" style={{ color: "#FAFAFA", marginBottom: 72, maxWidth: 560 }}>
          Recognition &amp;<br />
          <span style={{ color: "#EF4444", textShadow: "0 0 40px rgba(239,68,68,.25)" }}>Credentials</span>
        </motion.h2>

        {/* Cert list */}
        <div style={{ display: "flex", flexDirection: "column", marginBottom: 80 }}>
          {certs.map((c, i) => (
            <motion.div key={c.num} {...f(.1 + i * .08)}
              style={{ display: "grid", gridTemplateColumns: "56px 1fr auto", gap: 28, alignItems: "start", padding: "32px 16px", borderTop: "1px solid rgba(255,255,255,.05)", borderRadius: 10, transition: "background .2s, padding-left .2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.025)"; e.currentTarget.style.paddingLeft = "24px"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "16px"; }}>
              {/* Icon */}
              <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {c.icon}
              </div>
              {/* Info */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#FAFAFA", letterSpacing: "-.015em" }}>{c.title}</span>
                  <span style={{ padding: "2px 9px", borderRadius: 4, fontSize: 10, fontWeight: 700, background: "rgba(239,68,68,.08)", color: "#EF4444", border: "1px solid rgba(239,68,68,.2)", textTransform: "uppercase", letterSpacing: ".08em" }}>{c.badge}</span>
                  {c.score && <span style={{ fontSize: 11, color: "#3F3F46" }}>Score: {c.score}</span>}
                </div>
                <div style={{ fontSize: 12, color: "#3F3F46", marginBottom: 10 }}>{c.issuer}</div>
                <div style={{ fontSize: 13, color: "#71717A", lineHeight: 1.68, maxWidth: 560 }}>{c.desc}</div>
              </div>
              <span style={{ fontSize: 11, color: "#27272A", fontWeight: 600, paddingTop: 4, whiteSpace: "nowrap" }}>{c.year}</span>
            </motion.div>
          ))}
          <div style={{ borderTop: "1px solid rgba(255,255,255,.05)" }} />
        </div>

        {/* Stats grid */}
        <motion.div {...f(.35)}
          className="stats-row"
          style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1px", background: "rgba(255,255,255,.06)", borderRadius: 20, overflow: "hidden" }}>
          {stats.map((s, i) => (
            <div key={s.l}
              style={{ background: "#09090B", padding: "40px 32px", textAlign: "center", transition: "background .3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#111114")}
              onMouseLeave={e => (e.currentTarget.style.background = "#09090B")}>
              <div style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-.05em", marginBottom: 8, color: i === 0 ? "#EF4444" : "#FAFAFA", textShadow: i === 0 ? "0 0 40px rgba(239,68,68,.3)" : "none" }}>{s.v}</div>
              <div style={{ fontSize: 12, color: "#3F3F46", letterSpacing: ".06em" }}>{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
      <style>{`@media(max-width:640px){.stats-row{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
    </section>
  );
}
