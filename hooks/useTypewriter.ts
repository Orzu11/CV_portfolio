"use client";
import { useState, useEffect } from "react";
export function useTypewriter(words: string[], speed=65, del=30, pause=2000) {
  const [txt, setTxt] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const w = words[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && txt.length < w.length)      t = setTimeout(() => setTxt(w.slice(0,txt.length+1)), speed);
    else if (!deleting && txt.length === w.length) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && txt.length > 0)          t = setTimeout(() => setTxt(p=>p.slice(0,-1)), del);
    else { setDeleting(false); setIdx(i=>(i+1)%words.length); }
    return () => clearTimeout(t);
  },[txt,deleting,idx,words,speed,del,pause]);
  return txt;
}
