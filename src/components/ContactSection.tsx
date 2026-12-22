const EMAIL = "lukasz@chlipala.dev";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line bg-card">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="max-w-3xl text-[clamp(2.4rem,8vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">Have a role or a project in mind?</h2>
        <a href={`mailto:${EMAIL}`} className="mt-8 inline-block break-all text-2xl font-bold underline decoration-accent decoration-2 underline-offset-[6px] sm:text-4xl">
          {EMAIL}
        </a>
        <p className="mt-12 max-w-xl text-muted">
          On the side I build websites for local businesses in Poland:{" "}
          <a href="https://chlipala.dev" className="link-underline font-semibold text-ink">
            chlipala.dev
          </a>
        </p>
      </div>
    </section>
  );
}
