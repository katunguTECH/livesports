"use client";
import { useEffect, useState } from "react";

// EDIT THESE TWO LINES
const FIGHT_START_UTC = "2026-12-12T20:00:00Z"; // 23:00 EAT = 20:00 UTC (change the date if needed)
const FIGHT_URL = "https://www.viprow.lc/boxing/tyson-fury-vs-anthony-joshua-online-stream-1";
const HIDE_AFTER_UTC = "2026-12-12T13:43:44Z"; // banner disappears after this

export default function FeaturedFight() {
  const [show, setShow] = useState(false);
  const [local, setLocal] = useState("");
  useEffect(() => {
    const start = new Date(FIGHT_START_UTC);
    setShow(Date.now() < new Date(HIDE_AFTER_UTC).getTime()); // auto-hide 4h after start
    setLocal(start.toLocaleString([], { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }));
  }, []);
  if (!show) return null;
  return (
    <a href={FIGHT_URL} target="_blank" rel="noopener noreferrer"
       style={{ display: "block", margin: "16px auto", maxWidth: 1100, padding: "16px 20px", borderRadius: 12,
                background: "linear-gradient(90deg,#b91c1c,#7f1d1d)", color: "#fff", textDecoration: "none" }}>
      <div style={{ fontSize: 12, letterSpacing: 1, opacity: 0.85 }}>&#129354; BOXING &middot; ONE-NIGHT EVENT</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>Tyson Fury vs Anthony Joshua</div>
      <div style={{ fontSize: 14, opacity: 0.9 }}>{local} (your local time) &middot; Watch here &rarr;</div>
    </a>
  );
}





