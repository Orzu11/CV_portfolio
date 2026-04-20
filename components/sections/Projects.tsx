"use client";
import { useState } from "react";
import { PROJECTS, SITE } from "@/lib/data";
export default function Projects() {
  const [hovered, setHovered] = useState<string|null>(null);
  const M: React.CSSProperties = { fontFamily:"var(--fm)" };
  return (
    <section id="projects" className="sec-pad" style={{ background:"var(--ink)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div className="rv" style={{ marginBottom:12 }}>
          <span style={{ ...M, fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(0,255,148,.45)" }}>— 003 / Selected Work</span>
        </div>
        <div className="rv sec-head">
          <h2 style={{ fontFamily:"var(--fb)", fontSize:"clamp(36px,6vw,78px)", letterSpacing:"0.04em", lineHeight:.92, color:"var(--t)" }}>
            THINGS I&apos;VE<br/><span style={{ color:"var(--c)" }}>BUILT</span>
          </h2>
          <a href={SITE.github} target="_blank" rel="noreferrer"
            style={{ ...M, fontSize:11, letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(0,255,148,.5)", textDecoration:"none", borderBottom:"1px solid rgba(0,255,148,.2)", paddingBottom:2, transition:"color .3s, border-color .3s" }}
            onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.color="var(--c)";el.style.borderColor="var(--c)"}}
            onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.color="rgba(0,255,148,.5)";el.style.borderColor="rgba(0,255,148,.2)"}}>
            All on GitHub ↗
          </a>
        </div>
        <div className="proj-grid">
          {PROJECTS.map(p=>(
            <div key={p.id} className="rv nbt pg"
              style={{ background:"var(--ink2)", border:"1px solid rgba(0,255,148,.06)", position:"relative", overflow:"hidden", transition:"border-color .3s, box-shadow .3s", cursor:"default" }}
              onMouseEnter={()=>setHovered(p.id)} onMouseLeave={()=>setHovered(null)}>
              {/* preview */}
              <div style={{ height:160, overflow:"hidden", position:"relative", borderBottom:"1px solid rgba(0,255,148,.06)", background:"var(--ink3)" }}>
                {hovered===p.id ? (
                  <iframe src={p.url} title={p.title} style={{ width:"200%", height:"200%", transform:"scale(.5)", transformOrigin:"top left", border:"none", pointerEvents:"none" }} loading="lazy"/>
                ) : (
                  <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:10 }}>
                    <span style={{ fontFamily:"var(--fb)", fontSize:52, color:"rgba(0,255,148,.05)", letterSpacing:"0.06em" }}>{p.id}</span>
                    <span style={{ ...M, fontSize:9, letterSpacing:"0.18em", textTransform:"uppercase", color:"var(--t4)" }}>Hover to preview</span>
                  </div>
                )}
                {hovered===p.id && <div style={{ position:"absolute", inset:0, pointerEvents:"none", background:"linear-gradient(to bottom,rgba(0,255,148,.04),transparent 40%,transparent 60%,rgba(0,255,148,.04))" }}/>}
              </div>
              <div style={{ padding:"20px 22px" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                  <span style={{ ...M, fontSize:9, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(0,229,255,.5)", padding:"2px 7px", border:"1px solid rgba(0,229,255,.15)", borderRadius:2 }}>{p.tag}</span>
                  <span style={{ ...M, fontSize:9, color:"var(--t4)", letterSpacing:"0.1em" }}>{p.year}</span>
                </div>
                <h3 style={{ fontFamily:"var(--fb)", fontSize:20, letterSpacing:"0.04em", color:"var(--t)", marginBottom:6 }}>{p.title}</h3>
                <p style={{ fontFamily:"var(--fu)", fontWeight:300, fontSize:13, color:"var(--t3)", lineHeight:1.7, marginBottom:14 }}>{p.desc}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:16 }}>
                  {p.tech.map(t=>(
                    <span key={t} style={{ ...M, fontSize:9, letterSpacing:"0.1em", textTransform:"uppercase", padding:"2px 7px", border:"1px solid rgba(0,255,148,.12)", color:"rgba(0,255,148,.45)" }}>{t}</span>
                  ))}
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <a href={p.url} target="_blank" rel="noreferrer"
                    style={{ ...M, fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:"var(--ink)", background:"var(--c)", padding:"9px 16px", textDecoration:"none", borderRadius:2, flex:1, textAlign:"center", transition:"background .3s" }}
                    onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background="#00E5FF"}}
                    onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background="var(--c)"}}>
                    Live ↗
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer"
                    style={{ ...M, fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:"var(--c)", padding:"9px 16px", textDecoration:"none", border:"1px solid rgba(0,255,148,.25)", borderRadius:2, transition:"all .3s" }}
                    onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.borderColor="var(--c)";el.style.background="rgba(0,255,148,.05)"}}
                    onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.borderColor="rgba(0,255,148,.25)";el.style.background="transparent"}}>
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
