import { Project } from "@/app/types";

export const projects: Project[] = [
  {
    title: "JoinBee",
    tagline: "SaaS for schools, academies and clubs",
    description:
      "Schedule, attendance, payments and a public page for dance schools, sports academies and kids' clubs. Parents confirm attendance, pay by BLIK or card and chat with the school in one PWA. Each school gets a showcase page it can share with one link.",
    technologies: ["TypeScript", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "CDK", "React", "Next.js"],
    image: "/projects/joinbee.webp",
    featured: true,
    links: [
      { label: "joinbee.pl", href: "https://joinbee.pl" },
      { label: "Docs", href: "https://docs.joinbee.pl" },
    ],
  },
  {
    title: "Orbit",
    tagline: "Private journal and shared expenses for friends",
    description:
      "One installable app for a personal day (tasks, habits, notes, events) and for groups of friends (shared expenses, balances, games). Each person's journal is private to them, and each group is visible only to its members.",
    technologies: ["TypeScript", "React", "AWS Lambda", "DynamoDB", "Cognito", "CloudFront", "OpenTofu", "PWA"],
    image: "/projects/orbit.webp",
    phoneImage: "/projects/orbit-phone.webp",
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/chlip1/orbit" }],
  },
  {
    title: "Sentinel",
    tagline: "Local voice assistant that runs a team of AI agents",
    description:
      "Talk to it, and it plans the work and hands it to specialised coding agents running in isolated worktrees, while you watch their progress live. Speech recognition and synthesis run on the device, and risky actions such as deployments wait for approval with Touch ID or Face ID. Works as a desktop app and on the phone.",
    technologies: ["TypeScript", "Node.js", "Electron", "Three.js", "WebAuthn", "Python"],
    image: "/projects/sentinel.webp",
    phoneImage: "/projects/sentinel-phone.webp",
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/chlip1/sentinel" }],
  },
  {
    title: "Creative Development",
    tagline: "Booking and payments for a social enterprise",
    description:
      "Customers book basic services and pay online, send inquiries about larger jobs and sign up for training sessions. Staff manage everything from an employee panel.",
    technologies: ["TypeScript", "Angular", "AWS", "MongoDB", "Stripe", "Tailwind CSS"],
    image: "/projects/creative-development.webp",
    links: [
      { label: "creative-development.pl", href: "https://www.creative-development.pl" },
      { label: "Docs", href: "https://chlip1.github.io/CreativeDevelopment/en/" },
    ],
  },
  {
    title: "BMP Projekt",
    tagline: "Company website",
    description: "Website created for BMP Projekt, presenting the company's offer.",
    technologies: ["WordPress"],
    image: "/projects/bmp-projekt.webp",
    links: [{ label: "bmp-projekt.pl", href: "https://www.bmp-projekt.pl" }],
  },
];
