import Section from "@/components/Section";
import { projects } from "@/data";

export default function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => {
          const featured = index === 0;
          return (
            <li
              key={project.title}
              className={`group flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-line ${featured ? "sm:col-span-2 lg:flex-row" : ""}`}
            >
              {project.image && (
                <div className={`aspect-[16/10] overflow-hidden bg-line ${featured ? "lg:aspect-auto lg:w-3/5" : ""}`}>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading={featured ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-9" : ""}`}>
                <h3 className={`font-extrabold leading-none tracking-[-0.035em] ${featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{project.title}</h3>
                <p className="mt-2 font-semibold text-accent">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-full px-3 py-1 text-sm text-muted ring-1 ring-line">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 font-semibold">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
