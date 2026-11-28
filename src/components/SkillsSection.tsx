import Section from "@/components/Section";
import { skillGroups } from "@/data";

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line">
        {skillGroups.map((group) => (
          <div key={group.name} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[170px_1fr] sm:gap-6">
            <dt className="font-semibold">{group.name}</dt>
            <dd className="text-muted">{group.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
