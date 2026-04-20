"use client";
import { useEffect, useRef } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";
import { ROLES, SOCIALS, STATS, SITE } from "@/lib/data";

function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, raf: number;
    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const N = 55;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * 1000, y: Math.random() * 1000,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.4 + .4,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,255,148,0.5)"; ctx.fill();
      });
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = `rgba(0,255,148,${(1 - d / 110) * .12})`; ctx.lineWidth = .6; ctx.stroke(); }
      }));
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} />;
}

const SI: Record<string, string> = {
  tg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
  gh: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
  li: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
};

export default function Hero() {
  const txt = useTypewriter(ROLES);
  const M: React.CSSProperties = { fontFamily: "var(--fm)" };
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--ink)" }}>
      <ParticleCanvas />
      <div className="grid-bg" />
      <div className="scan-wrap"><div className="scan-line" /></div>
      <div className="fl" style={{ position: "absolute", width: "min(600px,80vw)", height: "min(600px,80vw)", borderRadius: "50%", background: "radial-gradient(circle,rgba(0,255,148,.05) 0%,transparent 70%)", top: "5%", right: "-10%", pointerEvents: "none", zIndex: 1 }} />
      <div className="sp" style={{ position: "absolute", width: "min(550px,75vw)", height: "min(550px,75vw)", borderRadius: "50%", border: "1px solid rgba(0,229,255,.05)", top: "50%", right: "-8%", marginTop: "min(-275px,-37.5vw)", pointerEvents: "none", zIndex: 1 }} />

      <div className="hero-pad" style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1200, margin: "0 auto" }}>
        {/* badge */}
        <div className="h0" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28, padding: "6px 14px", background: "rgba(0,255,148,.07)", border: "1px solid rgba(0,255,148,.18)", borderRadius: 2 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--c)", animation: "blink .8s infinite", display: "inline-block" }} />
          <span style={{ ...M, fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--c)" }}>Available for work</span>
        </div>
        {/* name */}
        <div className="h1" style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: "var(--fb)", fontSize: "clamp(40px,10vw,128px)", letterSpacing: "0.04em", lineHeight: .88, color: "var(--t)" }}>ORZUMUROD</div>
          <div style={{ fontFamily: "var(--fb)", fontSize: "clamp(40px,10vw,128px)", letterSpacing: "0.04em", lineHeight: .88, color: "var(--c)" }}>SUYUNBOYEV</div>
        </div>
        {/* typewriter */}
        <div className="h2" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{ ...M, fontSize: "clamp(11px,2vw,18px)", color: "rgba(0,255,148,.4)" }}>{">"}</span>
          <span className="tw" style={{ ...M, fontSize: "clamp(11px,2vw,18px)", color: "var(--c)" }}>{txt}</span>
        </div>
        {/* tagline */}
        <p className="h3" style={{ fontFamily: "var(--fu)", fontWeight: 300, fontSize: "clamp(14px,2vw,20px)", color: "var(--t3)", maxWidth: 480, lineHeight: 1.7, marginBottom: 36 }}>
          Crafting interfaces that feel alive — pixel-perfect, fast, and impossible to forget.
        </p>
        {/* buttons */}
        <div className="h4" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
          <a href="#projects" className="neon" style={{ ...M, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ink)", background: "var(--c)", padding: "13px 28px", textDecoration: "none", borderRadius: 2, transition: "background .3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#00E5FF"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--c)"; }}>
            View projects →
          </a>
          <a href={`mailto:${SITE.email}`} style={{ ...M, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--c)", padding: "12px 28px", textDecoration: "none", border: "1px solid rgba(0,255,148,.3)", borderRadius: 2, transition: "all .3s" }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "var(--c)"; el.style.background = "rgba(0,255,148,.05)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(0,255,148,.3)"; el.style.background = "transparent"; }}>
            Get in touch
          </a>
        </div>
        {/* socials */}
        <div className="h4" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 44, flexWrap: "wrap" }}>
          <span style={{ ...M, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--t4)" }}>Follow</span>
          <div style={{ width: 32, height: 1, background: "rgba(0,255,148,.15)", flexShrink: 0 }} />
          {SOCIALS.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
              style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(240,244,255,.08)", borderRadius: 2, color: s.color, textDecoration: "none", transition: "all .3s", flexShrink: 0 }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = s.color; el.style.background = s.color + "14"; el.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(240,244,255,.08)"; el.style.background = "transparent"; el.style.transform = "translateY(0)"; }}>
              <span style={{ width: 16, height: 16, display: "block" }} dangerouslySetInnerHTML={{ __html: SI[s.icon] }} />
            </a>
          ))}
        </div>
        {/* stats */}
        <div className="h4" style={{ display: "flex", alignItems: "center", gap: "clamp(16px,4vw,36px)", flexWrap: "wrap" }}>
          {STATS.map(s => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span style={{ fontFamily: "var(--fb)", fontSize: "clamp(22px,3.5vw,40px)", letterSpacing: "0.06em", color: "var(--c)" }}>{s.value}</span>
              <span style={{ ...M, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--t4)" }}>{s.label}</span>
            </div>
          ))}
          <div style={{ flex: 1, minWidth: 20, height: 1, background: "linear-gradient(to right,rgba(0,255,148,.2),transparent)" }} />
        </div>
      </div>
      {/* scroll */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: .4, zIndex: 2 }}>
        <span style={{ ...M, fontSize: 8, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--c)" }}>Scroll</span>
        <div className="sl" style={{ width: 1, height: 48, background: "linear-gradient(to bottom,var(--c),transparent)" }} />
      </div>
    </section>
  );
}
