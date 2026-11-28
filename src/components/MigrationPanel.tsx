"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL = 1_300_000;
const fmt = (n: number) => n.toLocaleString("en-US");

// The one moving element on the page: the biggest piece of work told as what it was, a cutover.
// It counts once, when the band scrolls into view.
export default function MigrationPanel() {
  const [n, setN] = useState(TOTAL);
  const [done, setDone] = useState(true);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    setN(0);
    setDone(false);
    const run = () => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 2400);
        setN(Math.round(TOTAL * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
        else setDone(true);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={ref} className="bg-accent text-on-accent" aria-label="1.3 million subscribers migrated to a new microservice">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="flex items-center gap-2.5 font-semibold">
          <span className={`h-2.5 w-2.5 rounded-full transition-colors ${done ? "bg-on-accent" : "bg-on-accent/40"}`} aria-hidden />
          {done ? "Cutover complete" : "Migrating subscribers…"}
        </p>
        <p className="mt-4 text-[clamp(3.4rem,14vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em]" style={{ fontVariantNumeric: "lining-nums" }}>
          {fmt(n)}
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-snug opacity-90 sm:text-2xl">
          subscribers moved by me to a new microservice at ADTRAN, from the architecture to the cutover.
        </p>
        <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-on-accent/25" aria-hidden>
          <div className="h-full rounded-full bg-on-accent" style={{ width: `${(n / TOTAL) * 100}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-sm font-semibold opacity-80">
          <span>Legacy system</span>
          <span>New service</span>
        </div>
      </div>
    </section>
  );
}
