const links = [
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="text-lg font-extrabold tracking-[-0.02em]">
          Łukasz Chlipała
        </a>
        <ul className="hidden items-center gap-7 font-semibold text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/Łukasz_Chlipała_CV.pdf" download className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper">
          Download PDF
        </a>
      </nav>
    </header>
  );
}
