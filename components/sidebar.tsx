import Image from "next/image";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

const socials = [
  {
    href: "https://github.com/mackyd1",
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: "https://linkedin.com/in/macdonald-nnadi/",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: "mailto:minnadi@uwaterloo.ca",
    label: "Email",
    icon: MailIcon,
  },
];

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-6rem)] lg:w-1/2 lg:flex-col lg:justify-between lg:py-16">
      <div>
        <div className="relative mb-6 h-36 w-36 overflow-hidden rounded-full ring-1 ring-accent/40">
          <Image
            src="/portrait.jpg"
            alt="Macdonald Nnadi"
            fill
            sizes="144px"
            priority
            className="object-cover"
          />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-lightest sm:text-5xl">
          Macdonald Nnadi
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-lightest sm:text-xl">
          Software Engineer
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          I build backend APIs, platform infrastructure, and applied AI.
        </p>
        <p className="mt-3 max-w-xs text-sm leading-normal">
          Waterloo · Graduating April 2027 · Available May 2027
        </p>
      </div>

      <ul className="mt-8 flex items-center gap-5" aria-label="Social links">
        {socials.map((social) => {
          const Icon = social.icon;
          const external = social.href.startsWith("http");
          return (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="block text-slate hover:text-slate-lightest"
              >
                <Icon className="h-6 w-6" />
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
