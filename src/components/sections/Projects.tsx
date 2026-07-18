"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GithubIcon } from "@/components/Icons";
import { ArrowUpRight } from "lucide-react";

/* ── Campus Dashboard Mockup ───────────────────────────────── */
function CampusMockup() {
  return (
    <svg viewBox="0 0 760 440" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width="760" height="440" fill="#0C0C10" />
      <rect width="185" height="440" fill="#0F0F14" />
      <rect x="16" y="20" width="32" height="32" rx="9" fill="#EF4444" opacity=".85" />
      <rect x="57" y="26" width="76" height="8" rx="3" fill="#FAFAFA" opacity=".55" />
      <rect x="57" y="40" width="50" height="6" rx="2" fill="#71717A" opacity=".4" />
      {[0,1,2,3,4,5].map(i => (
        <g key={i}>
          <rect x="10" y={86+i*42} width="165" height="30" rx="7" fill={i===0?"#EF4444":"transparent"} opacity={i===0?.1:1} />
          <rect x="20" y={94+i*42} width="8" height="8" rx="2" fill={i===0?"#EF4444":"#2A2A30"} />
          <rect x="36" y={95+i*42} width={i===0?68:52} height="6" rx="2" fill={i===0?"#EF4444":"#2A2A30"} opacity={i===0?.8:.6} />
        </g>
      ))}
      <circle cx="28" cy="422" r="12" fill="#17171C" />
      <rect x="48" y="416" width="60" height="7" rx="2" fill="#27272A" />
      <rect x="48" y="427" width="40" height="5" rx="2" fill="#1C1C1F" />
      <rect x="185" y="0" width="575" height="52" fill="#0D0D12" />
      <rect x="200" y="16" width="170" height="10" rx="3" fill="#FAFAFA" opacity=".6" />
      <rect x="200" y="32" width="100" height="7" rx="2" fill="#71717A" opacity=".35" />
      <rect x="545" y="12" width="185" height="28" rx="8" fill="#111116" stroke="#1C1C1F" strokeWidth="1" />
      <rect x="560" y="22" width="80" height="6" rx="2" fill="#27272A" />
      <rect x="718" y="15" width="24" height="24" rx="6" fill="#17171C" />
      {[{x:200,a:"#EF4444",v:"94%",l:"Attendance"},{x:385,a:"#22c55e",v:"12",l:"Events"},{x:570,a:"#f59e0b",v:"47",l:"Job Listings"}].map(c=>(
        <g key={c.x}>
          <rect x={c.x} y="68" width="168" height="88" rx="12" fill="#13131A" stroke="#1C1C1F" strokeWidth="1" />
          <rect x={c.x+12} y="80" width="32" height="32" rx="8" fill={c.a} opacity=".12" />
          <rect x={c.x+18} y="90" width="18" height="10" rx="2" fill={c.a} opacity=".55" />
          <rect x={c.x+52} y="82" width="76" height="7" rx="2" fill="#27272A" />
          <rect x={c.x+52} y="96" width="44" height="16" rx="4" fill="#FAFAFA" opacity=".7" />
          <rect x={c.x+12} y="128" width="94" height="6" rx="2" fill="#1C1C1F" />
          <rect x={c.x+112} y="128" width="40" height="6" rx="2" fill={c.a} opacity=".35" />
        </g>
      ))}
      <rect x="200" y="170" width="344" height="160" rx="12" fill="#13131A" stroke="#1C1C1F" strokeWidth="1" />
      <rect x="216" y="182" width="104" height="8" rx="2" fill="#27272A" />
      <polyline points="216,296 250,268 284,278 320,248 358,260 394,232 428,244 462,218 496,230 520,210 534,202"
        stroke="#EF4444" strokeWidth="2" fill="none" opacity=".85" />
      <path d="M216 296 L250 268 L284 278 L320 248 L358 260 L394 232 L428 244 L462 218 L496 230 L520 210 L534 202 L534 312 L216 312 Z"
        fill="#EF4444" opacity=".06" />
      <rect x="560" y="170" width="200" height="160" rx="12" fill="#13131A" stroke="#1C1C1F" strokeWidth="1" />
      <rect x="576" y="182" width="90" height="8" rx="2" fill="#27272A" />
      {[0,1,2,3].map(i=>(
        <g key={i}>
          <rect x="576" y={206+i*32} width="20" height="20" rx="6" fill="#1C1C1F" />
          <rect x="604" y={208+i*32} width="84" height="7" rx="2" fill="#27272A" />
          <rect x="604" y={220+i*32} width="52" height="5" rx="2" fill="#1C1C1F" />
        </g>
      ))}
      <rect x="200" y="344" width="268" height="80" rx="12" fill="#13131A" stroke="#1C1C1F" strokeWidth="1" />
      <rect x="216" y="358" width="120" height="8" rx="2" fill="#27272A" />
      {[0,1,2].map(i=><rect key={i} x="216" y={375+i*16} width={80+i*24} height="6" rx="2" fill="#1C1C1F" />)}
      <rect x="484" y="344" width="276" height="80" rx="12" fill="#13131A" stroke="#1C1C1F" strokeWidth="1" />
      <rect x="500" y="358" width="100" height="8" rx="2" fill="#27272A" />
      {[0,1,2].map(i=><rect key={i} x="500" y={375+i*16} width={60+i*30} height="6" rx="2" fill="#1C1C1F" />)}
    </svg>
  );
}

/* ── Disaster Intelligence Mockup ──────────────────────────── */
function DisasterMockup() {
  return (
    <svg viewBox="0 0 760 440" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width="760" height="440" fill="#0C0C10" />
      <rect width="760" height="40" fill="#EF4444" opacity=".1" />
      <rect x="16" y="13" width="10" height="10" rx="2" fill="#EF4444" opacity=".75" />
      <rect x="34" y="15" width="160" height="7" rx="2" fill="#EF4444" opacity=".55" />
      <rect x="680" y="11" width="64" height="18" rx="6" fill="#EF4444" opacity=".2" />
      <rect x="692" y="16" width="40" height="8" rx="2" fill="#EF4444" opacity=".65" />
      <rect x="0" y="40" width="480" height="400" fill="#0A0A0E" />
      {[80,160,240,320,400].map(x=><line key={x} x1={x} y1="40" x2={x} y2="440" stroke="#fff" strokeOpacity=".02" strokeWidth="1"/>)}
      {[100,180,260,340,420].map(y=><line key={y} x1="0" y1={y} x2="480" y2={y} stroke="#fff" strokeOpacity=".02" strokeWidth="1"/>)}
      <path d="M60 140 L170 118 L230 172 L210 238 L120 248 L58 202Z" fill="#EF4444" opacity=".1" stroke="#EF4444" strokeOpacity=".28" strokeWidth="1" />
      <path d="M260 198 L348 186 L368 254 L302 282 L248 262Z" fill="#f59e0b" opacity=".07" stroke="#f59e0b" strokeOpacity=".22" strokeWidth="1" />
      <path d="M80 302 L162 290 L182 346 L118 374 L68 352Z" fill="#EF4444" opacity=".06" stroke="#EF4444" strokeOpacity=".18" strokeWidth="1" />
      {[{cx:135,cy:182,c:"#EF4444",r:13},{cx:302,cy:238,c:"#f59e0b",r:9},{cx:394,cy:308,c:"#22c55e",r:8},{cx:198,cy:390,c:"#EF4444",r:9}].map((p,i)=>(
        <g key={i}>
          <circle cx={p.cx} cy={p.cy} r={p.r+7} fill={p.c} opacity=".08"/>
          <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.c} opacity=".82"/>
          <rect x={p.cx-5} y={p.cy-5} width="10" height="10" rx="2" fill="white" opacity=".45"/>
        </g>
      ))}
      <rect x="14" y="404" width="210" height="26" rx="7" fill="#13131A" stroke="#1C1C1F" strokeWidth="1"/>
      {[{x:22,c:"#EF4444",l:"Critical"},{x:90,c:"#f59e0b",l:"Warning"},{x:156,c:"#22c55e",l:"Safe"}].map(it=>(
        <g key={it.x}><circle cx={it.x+5} cy="417" r="4" fill={it.c}/><rect x={it.x+14} y="413" width={it.l.length*5} height="6" rx="2" fill={it.c} opacity=".45"/></g>
      ))}
      <rect x="480" y="40" width="280" height="400" fill="#0E0E13" />
      <rect x="496" y="56" width="130" height="10" rx="3" fill="#FAFAFA" opacity=".6"/>
      <rect x="496" y="72" width="88" height="7" rx="2" fill="#71717A" opacity=".35"/>
      {[{c:"#EF4444",t:"Flood Warning",lo:"Zone A-3",lv:"CRITICAL"},{c:"#f59e0b",t:"Earthquake",lo:"Zone B-1",lv:"HIGH"},{c:"#22c55e",t:"Evacuation Route",lo:"Zone C-2",lv:"INFO"}].map((a,i)=>(
        <g key={i}>
          <rect x="490" y={100+i*86} width="256" height="74" rx="10" fill="#13131A" stroke="#1C1C1F" strokeWidth="1"/>
          <rect x="502" y={110+i*86} width="4" height="52" rx="2" fill={a.c} opacity=".8"/>
          <rect x="514" y={112+i*86} width="52" height="17" rx="5" fill={a.c} opacity=".12"/>
          <rect x="519" y={116+i*86} width={a.lv.length*6} height="7" rx="2" fill={a.c} opacity=".65"/>
          <rect x="514" y={135+i*86} width="114" height="8" rx="2" fill="#FAFAFA" opacity=".55"/>
          <rect x="514" y={149+i*86} width="72" height="6" rx="2" fill="#71717A" opacity=".35"/>
          <rect x="690" y={149+i*86} width="44" height="6" rx="2" fill="#27272A"/>
        </g>
      ))}
      <rect x="490" y="366" width="256" height="46" rx="10" fill="#EF4444" opacity=".12" stroke="#EF4444" strokeOpacity=".25" strokeWidth="1"/>
      <rect x="552" y="382" width="14" height="14" rx="3" fill="#EF4444" opacity=".75"/>
      <rect x="574" y="384" width="62" height="8" rx="3" fill="#FAFAFA" opacity=".65"/>
      <rect x="490" y="424" width="116" height="8" rx="3" fill="#1C1C1F"/>
      <rect x="614" y="424" width="116" height="8" rx="3" fill="#1C1C1F"/>
    </svg>
  );
}

/* ── Data ───────────────────────────────────────────────────── */
const projects = [
  {
    num: "01",
    title: "Smart Campus\nEcosystem",
    desc: "A unified AI-powered campus super app consolidating attendance tracking, placement pipeline, AI resume builder, event management, and career assistance into one seamless student experience.",
    tags: ["React", "JavaScript", "Figma", "AI", "Node.js"],
    features: ["Smart Attendance Tracking", "AI-Powered Placement Pipeline", "Resume Builder with AI", "Event Management System", "Career Assistant Chatbot"],
    github: "https://github.com/LOGESH1910/Smart-Campus-Ecosystem",
    Mockup: CampusMockup,
  },
  {
    num: "02",
    title: "AI Disaster\nIntelligence",
    desc: "AI-powered emergency response platform with real-time disaster alerts, interactive shelter mapping, one-tap SOS, live response tracking, and community incident reporting for crisis situations.",
    tags: ["React", "JavaScript", "Figma", "AI", "Maps API"],
    features: ["Real-time Disaster Alerts", "Interactive Shelter Mapping", "One-tap SOS System", "Live Response Coordination", "AI Risk Assessment Engine"],
    github: "https://github.com/LOGESH1910/AI-Disaster-Intelligence",
    Mockup: DisasterMockup,
  },
];

/* ── Card ───────────────────────────────────────────────────── */
function ProjectCard({ p, i, inView }: { p: typeof projects[0]; i: number; inView: boolean }) {
  const [hov, setHov] = useState(false);
  const reversed = i % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .7, delay: .1 + i * .18, ease: "easeOut" }}
    >
      <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }} data-cur>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "72px",
          alignItems: "center",
          direction: reversed ? "rtl" : "ltr",
        }}>
          {/* Image panel */}
          <div
            style={{ direction: "ltr", position: "relative", borderRadius: 18, overflow: "hidden", aspectRatio: "4/2.6", cursor: "pointer",
              border: hov ? "1px solid rgba(239,68,68,.45)" : "1px solid rgba(255,255,255,.07)",
              boxShadow: hov ? "0 0 0 1px rgba(239,68,68,.2), 0 0 60px rgba(239,68,68,.12), 0 40px 80px rgba(0,0,0,.6)" : "0 20px 60px rgba(0,0,0,.4)",
              transform: hov ? "translateY(-4px)" : "translateY(0)",
              transition: "border-color .35s, box-shadow .35s, transform .35s",
              background: "#13131A",
            }}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
          >
            {/* Mockup zoom */}
            <div style={{ width: "100%", height: "100%", transform: hov ? "scale(1.04)" : "scale(1)", transition: "transform .55s cubic-bezier(.22,.68,0,1.2)", transformOrigin: "center" }}>
              <p.Mockup />
            </div>

            {/* Gradient overlay on hover */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(9,9,11,.88) 0%, rgba(9,9,11,.5) 35%, transparent 100%)", opacity: hov ? 1 : 0, transition: "opacity .35s ease", borderRadius: 18 }} />

            {/* CTA pill slides up */}
            <div style={{
              position: "absolute", bottom: 20, left: "50%",
              transform: hov ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(14px)",
              opacity: hov ? 1 : 0, transition: "all .35s ease",
              display: "flex", alignItems: "center", gap: 8,
              background: "rgba(239,68,68,.15)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(239,68,68,.35)", borderRadius: 100,
              padding: "9px 18px", whiteSpace: "nowrap",
            }}>
              <GithubIcon size={13} style={{ color: "#FAFAFA" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#FAFAFA", letterSpacing: ".03em" }}>View on GitHub</span>
              <ArrowUpRight size={12} color="#FAFAFA" />
            </div>

            {/* Corner badge */}
            <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(9,9,11,.75)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 7, padding: "5px 10px" }}>
              <span style={{ fontSize: 10, color: "#71717A", fontWeight: 600, letterSpacing: ".06em" }}>LIVE PROJECT</span>
            </div>
          </div>

          {/* Text panel */}
          <div style={{ direction: "ltr" }}>
            <div style={{ fontSize: 12, color: "#EF4444", fontWeight: 700, letterSpacing: ".1em", marginBottom: 18, opacity: .6 }}>{p.num}</div>
            <h3 style={{ fontSize: "clamp(28px,3.5vw,46px)", fontWeight: 800, color: "#FAFAFA", letterSpacing: "-.035em", lineHeight: 1.0, marginBottom: 20, whiteSpace: "pre-line" }}>{p.title}</h3>
            <p className="t-body" style={{ marginBottom: 28, fontSize: 14, lineHeight: 1.8 }}>{p.desc}</p>

            {/* Features */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: "#3F3F46", letterSpacing: ".16em", textTransform: "uppercase", marginBottom: 12 }}>Key Features</div>
              {p.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#EF4444", flexShrink: 0, opacity: .7 }} />
                  <span style={{ fontSize: 13, color: "#71717A" }}>{f}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 32 }}>
              {p.tags.map(t => (
                <span key={t} style={{ padding: "4px 12px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "rgba(239,68,68,.08)", color: "#EF4444", border: "1px solid rgba(239,68,68,.2)", letterSpacing: ".02em" }}>{t}</span>
              ))}
            </div>

            {/* CTA */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 20px", borderRadius: 8,
              border: hov ? "1px solid rgba(239,68,68,.45)" : "1px solid rgba(255,255,255,.1)",
              color: hov ? "#EF4444" : "#FAFAFA", fontSize: 13, fontWeight: 600,
              background: hov ? "rgba(239,68,68,.06)" : "transparent",
              boxShadow: hov ? "0 0 20px rgba(239,68,68,.15)" : "none",
              transition: "all .25s",
            }}>
              <GithubIcon size={14} /> View on GitHub <ArrowUpRight size={13} />
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────────── */
export default function Projects() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section id="projects" ref={ref} className="section" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, ease: "easeOut" }}
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 80 }}>
          <span className="t-label">03 — Projects</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.06)" }} />
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: .06, ease: "easeOut" }}
          className="t-display" style={{ color: "#FAFAFA", marginBottom: 16, maxWidth: 520 }}>
          Built &amp;<br />
          <span style={{ color: "#EF4444", textShadow: "0 0 40px rgba(239,68,68,.25)" }}>Shipped</span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, delay: .12, ease: "easeOut" }}
          className="t-body" style={{ marginBottom: 100, maxWidth: 440, fontSize: 15 }}>
          Full-stack products designed and developed end-to-end — from Figma to production.
        </motion.p>

        <div style={{ display: "flex", flexDirection: "column", gap: 120 }}>
          {projects.map((p, i) => <ProjectCard key={p.num} p={p} i={i} inView={inView} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .proj-grid { grid-template-columns: 1fr !important; gap: 40px !important; direction: ltr !important; }
        }
      `}</style>
    </section>
  );
}
