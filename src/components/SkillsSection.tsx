import Section from "@/components/Section";
import { skillGroups } from "@/data";

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-7 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <dt className="font-extrabold tracking-tight">{group.name}</dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-card px-3 py-1 text-sm ring-1 ring-line">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
