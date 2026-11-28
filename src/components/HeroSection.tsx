import { FaGithub, FaLinkedin } from "react-icons/fa";
import MigrationPanel from "@/components/MigrationPanel";

export default function HeroSection() {
  return (
    <section id="top" className="grid items-center gap-12 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28">
      <div>
        <div className="flex items-center gap-4">
          <img src="/avatar.jpg" alt="" width={56} height={56} className="h-14 w-14 rounded-full border border-line object-cover" />
          <p className="text-muted">
            Software Engineer II at <span className="text-ink">ADTRAN</span>
            <br />
            Gdańsk, Poland
          </p>
        </div>
        <h1 className="mt-8 text-[clamp(3.2rem,9vw,6.4rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
          Łukasz
          <br />
          Chlipała
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          I build <span className="font-semibold text-ink">serverless backends on AWS</span> and the TypeScript products on top of
          them. Four years in production: telecom device management at ADTRAN, UK government services at Kainos, and{" "}
          <span className="font-semibold text-ink">JoinBee</span>, a SaaS for schools and clubs, after hours.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="mailto:lukasz@chlipala.dev" className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-accent">
            Email me
          </a>
          <a href="https://github.com/chlip1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold link-underline">
            <FaGithub aria-hidden /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/lchlipala" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold link-underline">
            <FaLinkedin aria-hidden /> LinkedIn
          </a>
        </div>
      </div>
      <MigrationPanel />
    </section>
  );
}
