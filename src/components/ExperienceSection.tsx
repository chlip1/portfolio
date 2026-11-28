import Section from "@/components/Section";
import { experiences } from "@/data";

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-14">
        {experiences.map((job) => (
          <li key={job.company}>
            <h3 className="text-2xl font-bold tracking-tight">{job.company}</h3>
            <ol className="mt-5 space-y-8">
              {job.roles.map((role) => (
                <li key={role.title} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <p className="text-sm font-semibold text-muted sm:pt-1">{role.date}</p>
                  <div>
                    <p className="text-lg font-semibold">{role.title}</p>
                    <ul className="mt-3 max-w-2xl space-y-2.5 leading-relaxed text-muted">
                      {role.highlights.map((highlight) => (
                        <li key={highlight} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted sm:pl-[174px]">{job.skills.join(" · ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
