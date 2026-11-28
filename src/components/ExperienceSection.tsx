import Section from "@/components/Section";
import { experiences } from "@/data";
import type { Experience } from "@/app/types";

const span = (job: Experience) => {
  const first = job.roles[job.roles.length - 1].date.split("—")[0].trim();
  const last = job.roles[0].date.split("—")[1].trim();
  return `${first} — ${last}`;
};

// Every company looks the same: one row that folds open. The current job starts open.
export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="divide-y divide-line border-y border-line">
        {experiences.map((job, i) => (
          <details key={job.company} open={i === 0} className="py-6">
            <summary className="flex items-center gap-4">
              <span className="flex-1">
                <span className="block text-2xl font-extrabold tracking-tight">{job.company}</span>
                <span className="mt-1 block text-muted">
                  {job.roles.map((r) => r.title).join(", ")} · <span className="whitespace-nowrap">{span(job)}</span>
                </span>
              </span>
              <span className="fold-mark grid h-10 w-10 flex-none place-items-center rounded-full text-2xl leading-none ring-1 ring-line transition-transform" aria-hidden>
                +
              </span>
            </summary>
            <div className="mt-6 space-y-7">
              {job.roles.map((role) => (
                <div key={role.title}>
                  {job.roles.length > 1 && (
                    <p className="mb-3 font-semibold">
                      {role.title} <span className="font-normal text-muted">· {role.date}</span>
                    </p>
                  )}
                  <ul className="space-y-2.5 leading-relaxed text-muted">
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
          </details>
        ))}
      </div>
    </Section>
  );
}
