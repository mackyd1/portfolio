"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
];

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
  const [active, setActive] = useState("about");

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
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
          <a href="#content" className="hover:text-accent">
            Macdonald Nnadi
          </a>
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

        <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 lg:hidden" aria-label="In-page">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-xs font-bold uppercase tracking-widest text-slate hover:text-slate-lightest"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <nav className="mt-16 hidden lg:block" aria-label="In-page">
          <ul className="w-max">
            {sections.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex items-center py-3"
                  >
                    <span
                      className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                        isActive
                          ? "w-16 bg-slate-lightest"
                          : "w-8 bg-slate group-hover:w-16 group-hover:bg-slate-lightest"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        isActive
                          ? "text-slate-lightest"
                          : "text-slate group-hover:text-slate-lightest"
                      }`}
                    >
                      {section.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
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
    </header>
  );
}
