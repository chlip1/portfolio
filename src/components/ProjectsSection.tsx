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
              className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(var(--ink)/0.5)] ${
                featured ? "sm:col-span-2 lg:flex-row" : ""
              }`}
            >
              {project.image && (
                <div className={`aspect-[16/10] overflow-hidden ${featured ? "lg:aspect-auto lg:w-3/5" : ""}`}>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-9" : ""}`}>
                <h3 className={`font-extrabold leading-none tracking-[-0.03em] ${featured ? "text-5xl" : "text-3xl"}`}>{project.title}</h3>
                <p className="mt-2 font-semibold text-muted">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
                <p className="mt-5 text-sm text-muted">{project.technologies.join(" · ")}</p>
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
