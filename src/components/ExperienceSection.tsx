import Section from "@/components/Section";
import { experiences } from "@/data";
import type { Experience } from "@/app/types";

const span = (job: Experience) => {
  const first = job.roles[job.roles.length - 1].date.split("—")[0].trim();
  const last = job.roles[0].date.split("—")[1].trim();
  return `${first} — ${last}`;
};

function Roles({ job }: { job: Experience }) {
  return (
    <div className="mt-5 space-y-7">
      {job.roles.map((role) => (
        <div key={role.title}>
          <p className="font-semibold">
            {role.title} <span className="font-normal text-muted">· {role.date}</span>
          </p>
          <ul className="mt-3 space-y-2.5 leading-relaxed text-muted">
            {role.highlights.map((highlight) => (
              <li key={highlight} className="relative pl-5 before:absolute before:left-0 before:top-[0.68em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <ul className="flex flex-wrap gap-2">
        {job.skills.map((s) => (
          <li key={s} className="rounded-full bg-card px-3 py-1 text-sm text-muted ring-1 ring-line">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ExperienceSection() {
  const [current, ...older] = experiences;
  return (
    <Section id="experience" title="Experience">
      <div className="rounded-3xl bg-card p-6 ring-1 ring-line sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{current.company}</h3>
          <p className="text-sm font-semibold text-accent">{span(current)}</p>
        </div>
        <Roles job={current} />
      </div>
      <div className="mt-4 divide-y divide-line border-y border-line">
        {older.map((job) => (
          <details key={job.company} className="group py-5">
            <summary className="flex items-center gap-4">
              <span className="flex-1">
                <span className="block text-xl font-extrabold tracking-tight">{job.company}</span>
                <span className="text-sm text-muted">
                  {job.roles.map((r) => r.title).join(", ")} · {span(job)}
                </span>
              </span>
              <span className="fold-mark grid h-10 w-10 flex-none place-items-center rounded-full text-2xl leading-none ring-1 ring-line transition-transform" aria-hidden>
                +
              </span>
            </summary>
            <Roles job={job} />
          </details>
        ))}
      </div>
    </Section>
  );
}
