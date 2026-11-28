import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section id="top" className="grid min-h-[calc(100svh-4rem)] items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_auto]">
      <div>
      <div className="flex items-center gap-3 sm:gap-4">
        <img src="/avatar.jpg" alt="" width={56} height={56} className="h-12 w-12 rounded-full border border-line object-cover sm:h-14 sm:w-14 lg:hidden" />
        <p className="leading-snug text-muted">
          Software Engineer II at <span className="font-semibold text-ink">ADTRAN</span>
          <br />
          Gdańsk, Poland
        </p>
      </div>
      <h1 className="mt-8 text-[clamp(3.6rem,15vw,9.5rem)] font-extrabold leading-[0.86] tracking-[-0.05em]">
        Łukasz
        <br />
        Chlipała<span className="text-accent">.</span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-2xl sm:leading-snug">
        I build <span className="font-semibold text-ink">serverless backends on AWS</span> and the TypeScript products on top of them, four years in
        production.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
        <a href="mailto:lukasz@chlipala.dev" className="col-span-2 rounded-full bg-ink px-7 py-3.5 text-center font-semibold text-paper transition-colors hover:bg-accent sm:col-span-1">
          Email me
        </a>
        <a href="https://github.com/chlip1" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-line py-3 font-semibold sm:border-0 sm:py-0 sm:link-underline">
          <FaGithub aria-hidden /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/lchlipala" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-line py-3 font-semibold sm:border-0 sm:py-0 sm:link-underline">
          <FaLinkedin aria-hidden /> LinkedIn
        </a>
      </div>
      </div>
      <img
        src="/avatar.jpg"
        alt="Illustrated portrait of Łukasz Chlipała"
        width={320}
        height={320}
        className="hidden h-80 w-80 rotate-2 rounded-[2rem] object-cover shadow-[10px_10px_0_rgb(var(--accent))] transition-transform duration-300 hover:-rotate-1 lg:block"
      />
    </section>
  );
}
