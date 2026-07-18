"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timeline = [
  { year: "2023", title: "V.S.B Engineering College", sub: "Started B.Tech Information Technology", active: false },
  { year: "2024", title: "Web Dev Internship",         sub: "EtherInfoTech — Frontend Engineering",  active: false },
  { year: "2025", title: "Java Virtual Internship",    sub: "Infosys Springboard — Enterprise Java", active: false },
  { year: "Now",  title: "UI/UX & Product Design",     sub: "Building human-centered digital products", active: true },
];

const skills = ["Figma","User Research","Wireframing","Prototyping","Design Systems","Information Architecture","Design Thinking","HTML5","CSS3","JavaScript","React.js","Tailwind CSS","Java","SQL","Git","VS Code","Canva"];

const values = [
  { n: "01", t: "Human-first",   d: "Design decisions rooted in real user needs, not assumptions." },
  { n: "02", t: "Less, but better", d: "Radical simplicity. Every element earns its place." },
  { n: "03", t: "Craft matters", d: "Details no one notices consciously but everyone feels." },
];

export default function About() {
  const ref   = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const f = (d = 0) => ({ initial: { opacity: 0, y: 28 }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: .65, delay: d } });

  return (
    <section id="about" ref={ref} className="section" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="wrap">

        {/* Label */}
        <motion.div {...f(0)} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 80 }}>
          <span className="t-label">01 — About</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.06)" }} />
        </motion.div>

        {/* Split headline */}
        <div className="about-top" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px 100px", marginBottom: 100 }}>
          <motion.div {...f(.08)}>
            <h2 className="t-display" style={{ color: "#FAFAFA" }}>
              Designer<br />
              who <span style={{ color: "#EF4444", textShadow: "0 0 40px rgba(239,68,68,.3)" }}>codes.</span>
            </h2>
          </motion.div>
          <motion.div {...f(.15)} style={{ paddingTop: 8 }}>
            <p className="t-body" style={{ marginBottom: 20 }}>
              I&apos;m an aspiring product designer and frontend engineer from Karur, Tamil Nadu. My work lives at the intersection of visual craft and functional code.
            </p>
            <p className="t-body" style={{ marginBottom: 20 }}>
              I approach every problem by understanding people first — their goals, frustrations, and mental models — then designing with precision and building with clean, maintainable code.
            </p>
            <p className="t-body">
              Currently pursuing B.Tech in IT at V.S.B Engineering College, CGPA{" "}
              <span style={{ color: "#EF4444", fontWeight: 600 }}>8.10</span>, graduating May 2027.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div {...f(.2)} style={{ marginBottom: 100 }}>
          <span className="t-label" style={{ display: "block", marginBottom: 40 }}>Career Journey</span>
          <div className="timeline-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
            {timeline.map(t => (
              <div key={t.year} style={{ borderLeft: `1px solid ${t.active ? "rgba(239,68,68,.4)" : "rgba(255,255,255,.07)"}`, paddingLeft: 24, paddingBottom: 8, position: "relative" }}>
                <div style={{
                  position: "absolute", left: -5, top: 0, width: 9, height: 9, borderRadius: "50%",
                  background: t.active ? "#EF4444" : "#17171C",
                  border: `1px solid ${t.active ? "#EF4444" : "rgba(255,255,255,.15)"}`,
                  boxShadow: t.active ? "0 0 14px rgba(239,68,68,.7)" : "none",
                }} />
                <div style={{ fontSize: 11, fontWeight: 700, color: t.active ? "#EF4444" : "#3F3F46", letterSpacing: ".1em", marginBottom: 10 }}>{t.year}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#FAFAFA", marginBottom: 6, letterSpacing: "-.01em", opacity: t.active ? 1 : .85 }}>{t.title}</div>
                <div style={{ fontSize: 12, color: "#71717A", lineHeight: 1.55 }}>{t.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div {...f(.28)} style={{ marginBottom: 80 }}>
          <span className="t-label" style={{ display: "block", marginBottom: 40 }}>Design Values</span>
          <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "rgba(255,255,255,.06)", borderRadius: 16, overflow: "hidden" }}>
            {values.map((v, i) => (
              <div key={v.n}
                style={{ background: "#09090B", padding: "36px 32px", transition: "background .3s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#111114")}
                onMouseLeave={e => (e.currentTarget.style.background = "#09090B")}>
                <div style={{ fontSize: 11, color: i === 0 ? "#EF4444" : "#3F3F46", fontWeight: 700, letterSpacing: ".1em", marginBottom: 16 }}>{v.n}</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#FAFAFA", letterSpacing: "-.02em", marginBottom: 12 }}>{v.t}</div>
                <div style={{ fontSize: 13, color: "#71717A", lineHeight: 1.65 }}>{v.d}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills marquee */}
        <motion.div {...f(.35)} style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,.06)", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "18px 0" }}>
          <div className="marquee-track">
            {[...skills, ...skills].map((s, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>
                <span style={{ fontSize: 12, color: "#3F3F46", padding: "0 24px", fontWeight: 500, transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#EF4444")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#3F3F46")}>
                  {s}
                </span>
                <span style={{ color: "#1e1e20", fontSize: 8 }}>◆</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media(max-width:768px){
          .about-top{grid-template-columns:1fr!important;gap:40px!important;}
          .timeline-grid{grid-template-columns:1fr 1fr!important;row-gap:36px!important;}
          .values-grid{grid-template-columns:1fr!important;}
        }
      `}</style>
    </section>
  );
}
