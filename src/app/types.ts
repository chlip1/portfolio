export interface Education {
  school: string;
  degree: string;
  dates: string;
}

export interface Role {
  title: string;
  date: string;
  highlights: string[];
}

export interface Experience {
  company: string;
  roles: Role[];
  skills: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  /** Exactly 16:10, so the card never crops it. */
  image?: string;
  /** Exactly 1:1, shown below 640px where a desktop window would be too small to read. */
  phoneImage?: string;
  /** Full-width card with a larger screenshot. */
  featured?: boolean;
  links: ProjectLink[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}
