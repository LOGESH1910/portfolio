"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const cases = [
  {
    id: "01", year: "2025",
    title: "Smart Campus Ecosystem",
    sub: "AI-powered campus super app",
    tags: ["Product Design", "EdTech", "AI", "Figma"],
    problem: "Students navigate 5+ disconnected portals for attendance, placements, events, and career guidance — creating cognitive overload and missed opportunities.",
    solution: "A unified AI-powered campus super app consolidating every student need into one seamless, intelligent experience with personalized dashboards.",
    process: ["User Research", "Journey Mapping", "Information Architecture", "Wireframes", "Design System", "Hi-Fi Prototype", "Usability Testing"],
    features: ["Smart Attendance Tracking", "Placement Pipeline", "AI Resume Builder", "Event Management", "AI Career Assistant", "Academic Analytics"],
    outcomes: ["70% reduction in app-switching", "3× faster placement discovery", "500+ students in pilot"],
  },
  {
    id: "02", year: "2024",
    title: "AI Disaster Intelligence",
    sub: "Emergency response platform",
    tags: ["UI/UX Design", "Safety Tech", "AI", "Figma"],
    problem: "Citizens have no unified platform for emergency alerts, shelter locations, SOS, or live response tracking during disasters.",
    solution: "AI-powered emergency platform with real-time disaster alerts, interactive shelter maps, one-tap SOS, and live emergency coordination.",
    process: ["User Interviews", "Personas", "User Flow Mapping", "Wireframes", "Design System", "High-fidelity Screens"],
    features: ["Real-time Disaster Alerts", "Shelter Map", "One-tap SOS", "Live Response Tracking", "AI Risk Assessment", "Community Reports"],
    outcomes: ["40% faster emergency response", "92% satisfaction in testing", "Accessibility-first design"],
  },
  {
    id: "03", year: "2025",
    title: "AI Job Scam Detection",
    sub: "Trust verification platform",
    tags: ["Product Design", "Safety Tech", "AI", "Figma"],
    problem: "Students lose opportunities through fake internships and fraudulent job postings with no reliable verification mechanism.",
    solution: "AI-powered verification platform that analyzes postings, generates trust scores, and sends real-time fraud alerts.",
    process: ["User Research", "Personas", "User Flow", "Wireframes", "Design System", "Final UI"],
    features: ["AI Trust Score Engine", "Scam Pattern Detection", "Employer Verification", "Report System", "Alerts", "Fraud Analytics"],
    outcomes: ["85% scam detection accuracy", "Protects 10K+ students", "Real-time alert system"],
  },
  {
    id: "04", year: "2025",
    title: "HealthSync AI",
    sub: "Smart healthcare ecosystem",
    tags: ["Product Design", "HealthTech", "AI", "Figma"],
    problem: "Patients navigate fragmented healthcare systems for appointments, records, and medical guidance on separate platforms.",
    solution: "Unified AI-powered platform with doctor discovery, smart scheduling, digital records, and predictive health analytics.",
    process: ["Research", "User Flow", "Design System", "Mobile Screens", "Dashboard", "Usability Testing"],
    features: ["AI Doctor Discovery", "Smart Booking", "Digital Records", "AI Symptom Checker", "Health Analytics", "Prescription Manager"],
    outcomes: ["60% faster booking", "Centralized health data", "88% AI symptom accuracy"],
  },
];

function CaseModal({ cs, onClose }: { cs: typeof cases[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 800, background: "rgba(0,0,0,.85)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, cursor: "none" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: .97 }} transition={{ duration: .28, ease: "easeOut" }}
        onClick={e => e.stopPropagation()}
        style={{ background: "#111114", border: "1px solid rgba(255,255,255,.08)", borderRadius: 20, width: "100%", maxWidth: 680, maxHeight: "88vh", overflowY: "auto" }}
      >
        {/* Red top bar */}
        <div style={{ height: 2, background: "linear-gradient(90deg,#EF4444,#B91C1C)", borderRadius: "20px 20px 0 0" }} />

        {/* Header */}
        <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid rgba(255,255,255,.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#EF4444", letterSpacing: ".16em", textTransform: "uppercase", marginBottom: 8 }}>
              Case Study {cs.id} · {cs.year}
            </div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#FAFAFA", letterSpacing: "-.025em", marginBottom: 4 }}>{cs.title}</h3>
            <p style={{ fontSize: 13, color: "#71717A" }}>{cs.sub}</p>
          </div>
          <button onClick={onClose} data-cur
            style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 8, padding: 7, cursor: "none", color: "#71717A", display: "flex", alignItems: "center", transition: "all .2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.1)"; e.currentTarget.style.color = "#EF4444"; e.currentTarget.style.borderColor = "rgba(239,68,68,.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.color = "#71717A"; e.currentTarget.style.borderColor = "rgba(255,255,255,.08)"; }}>
            <X size={15} />
          </button>
        </div>

        <div style={{ padding: 28 }}>
          {/* Tags */}
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 28 }}>
            {cs.tags.map(t => (
              <span key={t} style={{ padding: "3px 10px", borderRadius: 5, fontSize: 11, fontWeight: 600, background: "rgba(239,68,68,.08)", color: "#EF4444", border: "1px solid rgba(239,68,68,.2)", letterSpacing: ".02em" }}>{t}</span>
            ))}
          </div>

          {/* Problem / Solution */}
          <div className="modal-ps" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>
            <div style={{ background: "rgba(239,68,68,.04)", border: "1px solid rgba(239,68,68,.12)", borderRadius: 12, padding: 18 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#EF4444", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 10 }}>Problem</p>
              <p style={{ fontSize: 13, color: "#71717A", lineHeight: 1.7 }}>{cs.problem}</p>
            </div>
            <div style={{ background: "rgba(34,197,94,.04)", border: "1px solid rgba(34,197,94,.12)", borderRadius: 12, padding: 18 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#22c55e", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 10 }}>Solution</p>
              <p style={{ fontSize: 13, color: "#71717A", lineHeight: 1.7 }}>{cs.solution}</p>
            </div>
          </div>

          {/* Process */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#3F3F46", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 12 }}>Design Process</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {cs.process.map((s, i) => (
                <span key={s} style={{ padding: "4px 12px", borderRadius: 100, fontSize: 12, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", color: "#71717A" }}>
                  {i + 1}. {s}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#3F3F46", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 12 }}>Key Features</p>
            <div className="modal-feats" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              {cs.features.map(ft => (
                <div key={ft} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#EF4444", flexShrink: 0, opacity: .8 }} />
                  <span style={{ fontSize: 13, color: "#71717A" }}>{ft}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Impact */}
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#3F3F46", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 12 }}>Impact</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {cs.outcomes.map(o => (
                <div key={o} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#EF4444", flexShrink: 0, fontWeight: 700 }}>✓</div>
                  <span style={{ fontSize: 13, color: "#A1A1AA" }}>{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <style>{`@media(max-width:500px){.modal-ps,.modal-feats{grid-template-columns:1fr!important;}}`}</style>
    </motion.div>
  );
}

export default function Work() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [open, setOpen] = useState<typeof cases[0] | null>(null);

  return (
    <section id="work" ref={ref} className="section" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, ease: "easeOut" }}
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 80 }}>
          <span className="t-label">02 — Case Studies</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.06)" }} />
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: .05, ease: "easeOut" }}
          className="t-display" style={{ color: "#FAFAFA", marginBottom: 16, maxWidth: 600 }}>
          Selected<br />
          <span style={{ color: "#EF4444", textShadow: "0 0 40px rgba(239,68,68,.25)" }}>Design</span> Work
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, delay: .12, ease: "easeOut" }}
          className="t-body" style={{ marginBottom: 72 }}>
          End-to-end product design — from user research to high-fidelity screens
        </motion.p>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {cases.map((cs, i) => (
            <motion.div key={cs.id}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .5, delay: .1 + i * .07, ease: "easeOut" }}
              onClick={() => setOpen(cs)} data-cur
              style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", gap: 32, alignItems: "center", padding: "28px 16px", borderTop: "1px solid rgba(255,255,255,.05)", cursor: "none", borderRadius: 10, transition: "background .2s, padding-left .2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.03)"; e.currentTarget.style.paddingLeft = "24px"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "16px"; }}>
              <span style={{ fontSize: 11, color: "#EF4444", fontWeight: 700, letterSpacing: ".08em", opacity: .7 }}>{cs.id}</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: "clamp(16px,2.2vw,22px)", fontWeight: 700, color: "#FAFAFA", letterSpacing: "-.02em" }}>{cs.title}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    {cs.tags.slice(0, 2).map(t => (
                      <span key={t} style={{ padding: "2px 9px", borderRadius: 4, fontSize: 10, fontWeight: 600, background: "rgba(239,68,68,.08)", color: "#EF4444", border: "1px solid rgba(239,68,68,.18)", letterSpacing: ".02em" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: 13, color: "#71717A" }}>{cs.sub}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                <ArrowUpRight size={17} color="#3F3F46" style={{ transition: "color .2s" }} />
                <span style={{ fontSize: 11, color: "#27272A" }}>{cs.year}</span>
              </div>
            </motion.div>
          ))}
          <div style={{ borderTop: "1px solid rgba(255,255,255,.05)" }} />
        </div>
      </div>
      <AnimatePresence>{open && <CaseModal cs={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
