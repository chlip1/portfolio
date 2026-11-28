import Section from "@/components/Section";
import { educationList } from "@/data";

export default function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ul className="space-y-5">
        {educationList.map((item) => (
          <li key={item.degree} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
            <p className="text-sm font-semibold text-muted sm:pt-0.5">{item.dates}</p>
            <div>
              <p className="font-semibold">{item.degree}</p>
              <p className="text-muted">{item.school}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
