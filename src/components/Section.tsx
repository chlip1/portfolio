import React from "react";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

// Title above the content on every screen; a side column clipped long titles like "Experience".
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="py-14 sm:py-20">
      <h2 className="text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] sm:text-6xl">{title}</h2>
      <div className="mt-8 min-w-0 sm:mt-10">{children}</div>
    </section>
  );
}
