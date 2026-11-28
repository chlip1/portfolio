const EMAIL = "lukasz@chlipala.dev";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t-2 border-ink py-16 sm:py-24">
      <h2 className="max-w-3xl text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">Have a role or a project in mind?</h2>
      <a href={`mailto:${EMAIL}`} className="mt-8 inline-block text-2xl font-bold link-underline sm:text-3xl">
        {EMAIL}
      </a>
      <p className="mt-10 max-w-xl text-muted">
        On the side I build websites for local businesses in Poland:{" "}
        <a href="https://chlipala.dev" className="font-semibold text-ink link-underline">
          chlipala.dev
        </a>
      </p>
    </section>
  );
}
