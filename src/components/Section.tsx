import React from "react";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="grid gap-6 py-14 sm:py-20 md:grid-cols-[220px_1fr] md:gap-12">
      <h2 className="text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] sm:text-5xl md:sticky md:top-24 md:self-start">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
