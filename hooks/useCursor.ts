"use client";
import { useEffect } from "react";
export function useCursor() {
  useEffect(() => {
    const c = document.getElementById("cur");
    const r = document.getElementById("cur-r");
    if (!c || !r) return;
    let mx=0,my=0,rx=0,ry=0,raf:number;
    const mv = (e:MouseEvent) => { mx=e.clientX; my=e.clientY; c.style.left=mx+"px"; c.style.top=my+"px"; };
    const tick = () => { rx+=(mx-rx)*.11; ry+=(my-ry)*.11; r.style.left=rx+"px"; r.style.top=ry+"px"; raf=requestAnimationFrame(tick); };
    window.addEventListener("mousemove",mv);
    raf=requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove",mv); cancelAnimationFrame(raf); };
  },[]);
}
