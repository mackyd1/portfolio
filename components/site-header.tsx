import Link from "next/link";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/90 backdrop-blur">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-6 px-6 py-4 md:px-12 lg:px-24">
        <Link
          href="/"
          className="whitespace-nowrap text-sm font-semibold tracking-tight text-slate-lightest hover:text-accent"
        >
          Macdonald Nnadi
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm text-slate"
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
