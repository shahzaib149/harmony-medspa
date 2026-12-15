"use client";

import { useEffect, useState } from "react";
import styles from "./Xmas.module.css";

/** A pine garland with gold and red baubles, drawn in SVG (no images of people). Decorative only. */
export function Garland({ className = "" }: { className?: string }) {
  const baubles = [
    { x: 90, y: 30, c: "#c9a24a" }, { x: 250, y: 38, c: "#a3182b" }, { x: 410, y: 30, c: "#e8cf8a" },
    { x: 570, y: 38, c: "#a3182b" }, { x: 730, y: 30, c: "#c9a24a" }, { x: 890, y: 38, c: "#a3182b" },
    { x: 1050, y: 30, c: "#e8cf8a" }, { x: 1210, y: 38, c: "#a3182b" },
  ];
  return (
    <svg className={`${styles.garland} ${className}`} viewBox="0 0 1300 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="xg-pine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6b4a" />
          <stop offset="1" stopColor="#123d2a" />
        </linearGradient>
        <radialGradient id="xg-shine" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 8 Q 162 42 325 14 T 650 14 T 975 14 T 1300 8" fill="none" stroke="url(#xg-pine)" strokeWidth="18" strokeLinecap="round" />
      <path d="M0 8 Q 162 42 325 14 T 650 14 T 975 14 T 1300 8" fill="none" stroke="#0c2b1e" strokeWidth="2" strokeDasharray="2 7" opacity="0.6" />
      {baubles.map((b) => (
        <g key={b.x}>
          <line x1={b.x} y1={b.y - 18} x2={b.x} y2={b.y - 9} stroke="#c9a24a" strokeWidth="1.5" />
          <rect x={b.x - 3} y={b.y - 11} width="6" height="4" rx="1" fill="#c9a24a" />
          <circle cx={b.x} cy={b.y} r="9" fill={b.c} />
          <circle cx={b.x} cy={b.y} r="9" fill="url(#xg-shine)" />
        </g>
      ))}
    </svg>
  );
}

/** Gentle CSS snowfall. Hidden for people who prefer reduced motion. */
export function Snow() {
  return <div className={styles.snow} aria-hidden="true"><span /><span /><span /></div>;
}

const ET_OFFSET_MS = 5 * 60 * 60 * 1000; // December has no DST change: ET is -05:00.

function remainingToday(now: number) {
  const etNow = now - ET_OFFSET_MS;
  const nextMidnight = Math.floor(etNow / 86_400_000) * 86_400_000 + 86_400_000;
  const left = nextMidnight - etNow;
  return { h: Math.floor(left / 3_600_000), m: Math.floor((left % 3_600_000) / 60_000) };
}

/** "Ends in 6h 12m": today's gift closes at 11:59 PM ET. Rendered only after hydration. */
export function TodayCountdown() {
  const [left, setLeft] = useState<{ h: number; m: number } | null>(null);
  useEffect(() => {
    const tick = () => setLeft(remainingToday(Date.now()));
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  if (!left) return null;
  return <span className={styles.chip}><span aria-hidden="true">⏳</span> Ends in {left.h}h {left.m}m</span>;
}
