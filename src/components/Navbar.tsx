"use client";
import { useEffect, useState } from "react";
import { GithubIcon } from "@/components/Icons";

const NAV = [
  { l: "About",    id: "about"    },
  { l: "Work",     id: "work"     },
  { l: "Projects", id: "projects" },
  { l: "Contact",  id: "contact"  },
];

export default function Navbar() {
  const [solid, setSolid]   = useState(false);
  const [mob, setMob]       = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      const sections = NAV.map(n => document.getElementById(n.id));
      let current = "";
      sections.forEach(s => {
        if (s && window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => { setMob(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
      height: 60, display: "flex", alignItems: "center",
      transition: "background .4s, border-color .4s",
      background: solid ? "rgba(9,9,11,.92)" : "transparent",
      borderBottom: solid ? "1px solid rgba(255,255,255,.07)" : "1px solid transparent",
      backdropFilter: solid ? "blur(20px)" : "none",
      WebkitBackdropFilter: solid ? "blur(20px)" : "none",
    }}>
      <div className="wrap" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: "none", border: "none", cursor: "none", fontSize: 15, fontWeight: 800, color: "#FAFAFA", letterSpacing: "-.03em", display: "flex", alignItems: "center", gap: 6 }}
          data-cur
        >
          <span style={{ color: "#EF4444" }}>L</span>ogesh
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#EF4444", boxShadow: "0 0 8px rgba(239,68,68,.9)", display: "inline-block", animation: "pulse-red 2s ease-in-out infinite" }} />
        </button>

        {/* Desktop nav */}
        <div className="desk-nav" style={{ display: "flex", gap: 2, alignItems: "center" }}>
          {NAV.map(n => {
            const isActive = active === n.id;
            return (
              <button key={n.id} onClick={() => go(n.id)} data-cur
                style={{
                  background: isActive ? "rgba(239,68,68,.08)" : "none",
                  border: isActive ? "1px solid rgba(239,68,68,.2)" : "1px solid transparent",
                  cursor: "none", fontSize: 13, fontWeight: 500,
                  color: isActive ? "#EF4444" : "#71717A",
                  padding: "6px 14px", borderRadius: 7, fontFamily: "inherit",
                  transition: "all .2s", letterSpacing: ".01em",
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = "#FAFAFA"; e.currentTarget.style.background = "rgba(255,255,255,.05)"; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = "#71717A"; e.currentTarget.style.background = "none"; }}}
              >
                {n.l}
              </button>
            );
          })}
          <div style={{ width: 1, height: 16, background: "rgba(255,255,255,.08)", margin: "0 8px" }} />
          <a href="https://github.com/LOGESH1910" target="_blank" rel="noopener noreferrer" data-cur
            className="btn btn-primary"
            style={{ padding: "7px 16px", fontSize: 12, borderRadius: 7, gap: 6 }}>
            <GithubIcon size={13} /> GitHub
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="mob-btn" onClick={() => setMob(!mob)}
          style={{ display: "none", background: "none", border: "1px solid rgba(255,255,255,.1)", borderRadius: 6, padding: "5px 12px", cursor: "auto", color: "#71717A", fontSize: 12, fontFamily: "inherit" }}>
          {mob ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu */}
      {mob && (
        <div style={{ position: "absolute", top: 60, left: 0, right: 0, background: "rgba(9,9,11,.97)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(255,255,255,.07)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)}
              style={{ background: "none", border: "none", cursor: "auto", fontSize: 16, color: "#71717A", padding: "12px 8px", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,.04)", fontFamily: "inherit", transition: "color .2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#EF4444")}
              onMouseLeave={e => (e.currentTarget.style.color = "#71717A")}>
              {n.l}
            </button>
          ))}
        </div>
      )}
      <style>{`@media(max-width:640px){.desk-nav{display:none!important;}.mob-btn{display:flex!important;}}`}</style>
    </nav>
  );
}
