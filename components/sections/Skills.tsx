"use client";
import { SKILLS, ALL_SKILL_NAMES } from "@/lib/data";
export default function Skills() {
  const ticker = [...ALL_SKILL_NAMES, ...ALL_SKILL_NAMES];
  const M: React.CSSProperties = { fontFamily:"var(--fm)" };
  return (
    <section id="skills">
      <div style={{ borderTop:"1px solid rgba(0,255,148,.08)", borderBottom:"1px solid rgba(0,255,148,.08)", overflow:"hidden", padding:"13px 0", background:"var(--ink)" }}>
        <div className="mq">
          {ticker.map((n,i)=>(
            <span key={i} style={{ ...M, fontSize:11, letterSpacing:"0.15em", textTransform:"uppercase", color:i%4===0?"var(--c)":i%4===2?"var(--c2)":"var(--t4)", whiteSpace:"nowrap" }}>
              {n} <span style={{ color:"rgba(0,255,148,.2)", marginLeft:18 }}>◆</span>
            </span>
          ))}
        </div>
      </div>
      <div className="sec-pad" style={{ background:"var(--ink2)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="rv" style={{ marginBottom:12 }}>
            <span style={{ ...M, fontSize:10, letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(0,255,148,.45)" }}>— 002 / Capabilities</span>
          </div>
          <div className="rv sec-head">
            <h2 style={{ fontFamily:"var(--fb)", fontSize:"clamp(36px,6vw,78px)", letterSpacing:"0.04em", lineHeight:.92, color:"var(--t)" }}>
              WHAT I<br/><span style={{ color:"var(--c)" }}>MASTER</span>
            </h2>
            <p style={{ fontFamily:"var(--fu)", fontWeight:300, fontSize:16, color:"var(--t3)", maxWidth:280, lineHeight:1.7 }}>
              Every tool chosen with purpose. Every line written with intent.
            </p>
          </div>
          <div className="grid-4">
            {SKILLS.map((g,idx)=>(
              <div key={g.group} className="rv nbt pg"
                style={{ padding:"32px 26px", background:idx%2===0?"var(--ink3)":"var(--ink2)", border:"1px solid rgba(0,255,148,.06)", position:"relative", overflow:"hidden", cursor:"default" }}>
                <span style={{ position:"absolute", top:14, right:16, fontFamily:"var(--fb)", fontSize:60, color:"rgba(0,255,148,.03)", lineHeight:1, pointerEvents:"none", userSelect:"none" }}>
                  {String(idx+1).padStart(2,"0")}
                </span>
                <div style={{ ...M, fontSize:10, letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(0,255,148,.4)", marginBottom:12 }}>{String(idx+1).padStart(2,"0")}</div>
                <h3 style={{ fontFamily:"var(--fb)", fontSize:20, letterSpacing:"0.06em", color:"var(--t)", marginBottom:16 }}>{g.group.toUpperCase()}</h3>
                <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                  {g.items.map(s=>(
                    <span key={s} style={{ ...M, fontSize:9, letterSpacing:"0.1em", textTransform:"uppercase", padding:"4px 10px", border:"1px solid rgba(0,255,148,.15)", color:"rgba(0,255,148,.6)", background:"rgba(0,255,148,.04)", borderRadius:2 }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
