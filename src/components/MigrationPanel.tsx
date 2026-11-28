"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL = 1_300_000;
const fmt = (n: number) => n.toLocaleString("en-US");

// The one moving element on the page: the biggest piece of work told as what it was, a cutover.
export default function MigrationPanel() {
  const [n, setN] = useState(TOTAL);
  const [done, setDone] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    setDone(false);
    const t0 = performance.now();
    const dur = 2600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(TOTAL * e));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    const start = setTimeout(() => (raf = requestAnimationFrame(tick)), 400);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pct = n / TOTAL;
  return (
    <figure className="rounded-3xl border border-line bg-card p-6 shadow-[0_30px_60px_-40px_rgb(var(--ink)/0.45)] sm:p-8" aria-label="1.3 million subscribers migrated to a new microservice">
      <p className="flex items-center gap-2 text-sm font-semibold text-muted">
        <span className={`h-2.5 w-2.5 rounded-full ${done ? "bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.2)]" : "bg-line"}`} aria-hidden />
        {done ? "Cutover complete" : "Migration in progress"}
      </p>
      <p className="mt-5 text-[clamp(2.6rem,6vw,4.2rem)] font-extrabold leading-none tracking-[-0.04em]" style={{ fontVariantNumeric: "lining-nums" }}>{fmt(n)}</p>
      <p className="mt-2 text-lg text-muted">subscribers moved to a new microservice, by one engineer, from architecture to cutover</p>

      <div className="mt-8 grid grid-cols-[auto_1fr_auto] items-center gap-3 text-sm font-semibold">
        <span className="rounded-lg border border-line px-3 py-2 text-muted">Legacy system</span>
        <span className="relative h-2 overflow-hidden rounded-full bg-line" aria-hidden>
          <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${pct * 100}%` }} />
        </span>
        <span className={`rounded-lg px-3 py-2 ${done ? "bg-ink text-paper" : "border border-line text-muted"}`}>New service</span>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6">
        <div>
          <dt className="text-sm text-muted">Vehicle import across UK registries</dt>
          <dd className="mt-1 text-2xl font-bold tracking-tight">10 min → 2 min</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Search across many sources</dt>
          <dd className="mt-1 text-2xl font-bold tracking-tight">one index</dd>
        </div>
      </dl>
    </figure>
  );
}
