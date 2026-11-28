import React from "react";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="grid gap-8 border-t-2 border-ink py-14 sm:py-20 md:grid-cols-[200px_1fr] md:gap-12">
      <h2 className="text-3xl font-extrabold leading-none tracking-[-0.03em] sm:text-4xl md:sticky md:top-24 md:self-start">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
