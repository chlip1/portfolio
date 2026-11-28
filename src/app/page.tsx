import HeroSection from "@/components/HeroSection";
import MigrationPanel from "@/components/MigrationPanel";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HeroSection />
      </div>
      <MigrationPanel />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
        <SkillsSection />
      </div>
      <ContactSection />
    </main>
  );
}
