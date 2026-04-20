"use client";
import { useEffect } from "react";
export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e,i) => { if(e.isIntersecting) setTimeout(()=>e.target.classList.add("on"),i*90); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".rv").forEach(el=>obs.observe(el));
    return () => obs.disconnect();
  },[]);
}
