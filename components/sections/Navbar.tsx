"use client";
import { useState, useEffect } from "react";
import { SITE, SOCIALS } from "@/lib/data";

const LINKS = [
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "About",    href: "#about"    },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const M: React.CSSProperties = { fontFamily:"var(--fm)", fontSize:10, letterSpacing:"0.2em", textTransform:"uppercase" };
  return (
    <>
      <nav className={scrolled ? "nav-scrolled-pad" : "nav-pad"}
        style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, display:"flex", alignItems:"center", justifyContent:"space-between", background:scrolled?"rgba(3,7,18,0.93)":"transparent", backdropFilter:scrolled?"blur(20px)":"none", borderBottom:scrolled?"1px solid rgba(0,255,148,0.08)":"none", transition:"all .4s" }}>
        <a href="#" style={{ fontFamily:"var(--fb)", fontSize:20, color:"var(--c)", textDecoration:"none", letterSpacing:"0.06em" }}>
          OS<span style={{ color:"rgba(0,255,148,.3)" }}>.</span>
        </a>
        <div className="desk-only" style={{ alignItems:"center", gap:32 }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{ ...M, color:"var(--t3)", textDecoration:"none", transition:"color .3s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.color="var(--c)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.color="var(--t3)"}}>
              {l.label}
            </a>
          ))}
          <a href={`mailto:${SITE.email}`} style={{ ...M, color:"var(--ink)", background:"var(--c)", padding:"9px 20px", textDecoration:"none", borderRadius:2, transition:"background .3s" }}
            onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background="#00E5FF"}}
            onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background="var(--c)"}}>
            Hire me
          </a>
        </div>
        <button className="mob-only" onClick={()=>setOpen(true)} style={{ background:"none", border:"none", cursor:"none", flexDirection:"column", gap:5, padding:4 }} aria-label="Open menu">
          {[0,1,2].map(i=><span key={i} style={{ display:"block", width:22, height:1, background:"var(--c)" }}/>)}
        </button>
      </nav>
      {open && (
        <div style={{ position:"fixed", inset:0, zIndex:100, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:24, background:"rgba(3,7,18,.97)", padding:"0 24px" }}>
          <button onClick={()=>setOpen(false)} style={{ position:"absolute", top:24, right:24, background:"none", border:"none", cursor:"none", color:"var(--c)", fontSize:26 }} aria-label="Close">✕</button>
          {LINKS.map((l,i)=>(
            <a key={l.href} href={l.href} onClick={()=>setOpen(false)}
              style={{ fontFamily:"var(--fb)", fontSize:"clamp(28px,8vw,52px)", letterSpacing:"0.06em", color:i===0?"var(--c)":"rgba(240,244,255,.25)", textDecoration:"none", transition:"color .2s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.color="var(--c)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.color=i===0?"var(--c)":"rgba(240,244,255,.25)"}}>
              {l.label}
            </a>
          ))}
          <div style={{ display:"flex", gap:10, marginTop:8, flexWrap:"wrap", justifyContent:"center" }}>
            {SOCIALS.map(s=>(
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                style={{ fontFamily:"var(--fm)", fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:s.color, textDecoration:"none", padding:"8px 14px", border:`1px solid ${s.color}30`, borderRadius:2 }}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
