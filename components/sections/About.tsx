"use client";
import { useRef, useState, useEffect } from "react";
import { STATS, LANGUAGES, SOCIALS, SITE } from "@/lib/data";
const SI: Record<string,string> = {
  tg:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
  gh:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
  ig:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
  li:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
};
export default function About() {
  const [animated,setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const M: React.CSSProperties = { fontFamily:"var(--fm)" };
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const obs=new IntersectionObserver(([e])=>{ if(e.isIntersecting) setAnimated(true); },{threshold:.3});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);
  return (
    <section id="about" className="sec-pad stripe" style={{ background:"var(--ink2)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div className="rv" style={{ marginBottom:12 }}>
          <span style={{ ...M, fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(0,255,148,.45)" }}>— 004 / About</span>
        </div>
        <div className="two-col">
          <div className="rv">
            <h2 style={{ fontFamily:"var(--fb)", fontSize:"clamp(28px,4.5vw,60px)", letterSpacing:"0.04em", lineHeight:.92, color:"var(--t)", marginBottom:36 }}>
              THE PERSON<br/>BEHIND<br/><span style={{ color:"var(--c)" }}>THE CODE</span>
            </h2>
            <p style={{ fontFamily:"var(--fu)", fontWeight:300, fontSize:16, color:"var(--t3)", lineHeight:1.75, marginBottom:14 }}>
              I&apos;m <strong style={{ color:"var(--t)", fontWeight:500 }}>Orzumurod</strong> — a Junior Frontend Developer from Tashkent, Uzbekistan.
            </p>
            <p style={{ ...M, fontSize:12, color:"var(--t4)", lineHeight:2, marginBottom:14 }}>
              Tashkent International University + <span style={{ color:"rgba(0,255,148,.6)" }}>Najot Ta&apos;lim</span>. I turn Figma designs into fast, pixel-perfect interfaces.
            </p>
            <p style={{ ...M, fontSize:12, color:"var(--t4)", lineHeight:2, marginBottom:32 }}>
              Open to full-time roles, internships and freelance. Clean code, fast delivery.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:28 }}>
              {SOCIALS.map(s=>(
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", background:"var(--ink3)", border:`1px solid ${s.color}18`, borderRadius:2, textDecoration:"none", transition:"all .3s" }}
                  onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.borderColor=s.color+"50";el.style.background=s.color+"0a";el.style.transform="translateX(5px)"}}
                  onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.borderColor=s.color+"18";el.style.background="var(--ink3)";el.style.transform="translateX(0)"}}>
                  <span style={{ width:16, height:16, color:s.color, flexShrink:0 }} dangerouslySetInnerHTML={{ __html:SI[s.icon] }}/>
                  <span style={{ ...M, fontSize:11, letterSpacing:"0.1em", textTransform:"uppercase", color:s.color }}>{s.label}</span>
                  <span style={{ marginLeft:"auto", ...M, fontSize:10, color:"var(--t4)" }}>↗</span>
                </a>
              ))}
            </div>
            <a href={`mailto:${SITE.email}`}
              style={{ ...M, fontSize:11, letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--ink)", background:"var(--c)", padding:"12px 26px", textDecoration:"none", borderRadius:2, display:"inline-block", transition:"background .3s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background="#00E5FF"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background="var(--c)"}}>
              Get in touch →
            </a>
          </div>
          <div>
            <div className="stats-grid">
              {STATS.map(s=>(
                <div key={s.label} className="rv pg" style={{ padding:"22px 18px", background:"var(--ink3)", border:"1px solid rgba(0,255,148,.06)", cursor:"default" }}>
                  <div style={{ fontFamily:"var(--fb)", fontSize:36, letterSpacing:"0.04em", color:"var(--c)", lineHeight:1, marginBottom:5 }}>{s.value}</div>
                  <div style={{ ...M, fontSize:9, letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--t4)" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div ref={ref} className="rv" style={{ padding:"22px 18px", background:"var(--ink3)", border:"1px solid rgba(0,255,148,.06)" }}>
              <p style={{ ...M, fontSize:9, letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(0,255,148,.45)", marginBottom:18 }}>Languages</p>
              <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
                {LANGUAGES.map(l=>(
                  <div key={l.name} style={{ display:"flex", alignItems:"center", gap:11 }}>
                    <span style={{ ...M, fontSize:10, color:"var(--t3)", width:54, flexShrink:0 }}>{l.name}</span>
                    <div style={{ flex:1, height:2, background:"rgba(0,255,148,.08)", overflow:"hidden", borderRadius:99 }}>
                      <div style={{ height:"100%", background:"linear-gradient(to right,var(--c),var(--c2))", width:animated?`${l.pct}%`:"0%", transition:"width 1.5s cubic-bezier(.16,1,.3,1)", borderRadius:99 }}/>
                    </div>
                    <span style={{ ...M, fontSize:9, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(0,255,148,.4)", width:50, textAlign:"right" }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
