import Section from "@/components/Section";
import { educationList } from "@/data";

export default function EducationSection() {
  return (
    <Section id="education" title="Education">
      <p className="text-muted">Gdańsk University of Technology</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {educationList.map((item) => (
          <li key={item.degree} className="flex items-baseline justify-between gap-4 py-4">
            <p className="font-semibold">{item.degree}</p>
            <p className="flex-none text-sm text-muted">{item.dates}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
