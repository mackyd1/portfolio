import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Sidebar } from "@/components/sidebar";
import { experience } from "@/lib/experience";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { featuredProjects, smallProjects } from "@/lib/projects";
import { skillGroups } from "@/lib/skills";

function tagsFromStack(stack?: string): string[] {
  if (!stack) return [];
  return stack
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function Home() {
  const posts = getAllPosts().slice(0, 4);

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:flex lg:justify-between lg:gap-4 lg:px-24 lg:py-0">
      <Sidebar />

      <main id="content" className="pt-16 lg:w-1/2 lg:py-24">
        <section
          id="about"
          className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
          aria-label="About"
        >
          <h2 className="section-heading">About</h2>
          <div className="space-y-4">
            <p>
              I am a Computer Engineering student at the University of Waterloo,
              graduating in April 2027 and available for new-grad software
              engineering roles starting May 2027. I am based in Toronto.
            </p>
            <p>
              Most recently I was a Software Engineer Intern at{" "}
              <span className="font-medium text-slate-lightest">TD</span>, where I
              built access-provisioning workflows and provisioned AWS
              infrastructure with Terraform. Before that I interned at{" "}
              <span className="font-medium text-slate-lightest">VITALL</span>,{" "}
              <span className="font-medium text-slate-lightest">Dozr</span>, and{" "}
              <span className="font-medium text-slate-lightest">
                Environment and Climate Change Canada
              </span>
              .
            </p>
            <p>
              I like systems I can explain end to end: APIs, infrastructure, and
              retrieval that has to cite the files it used. When I am not coding
              I am usually playing sports, overthinking a chess game, or getting
              too invested in a side project.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {skillGroups.map((group) => (
              <p key={group.category} className="text-sm leading-6">
                <span className="font-medium text-slate-lightest">
                  {group.category}.{" "}
                </span>
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
          aria-label="Experience"
        >
          <h2 className="section-heading">Experience</h2>
          <ol className="group/list">
            {experience.map((role) => (
              <li key={`${role.company}-${role.period}`} className="mb-12">
                <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-navy-light/70 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                  <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2 lg:col-span-3 lg:whitespace-nowrap">
                    {role.period}
                  </header>
                  <div className="z-10 sm:col-span-6 lg:col-span-5">
                    <h3 className="font-medium leading-snug text-slate-lightest">
                      {role.role} · {role.company}
                    </h3>
                    <p className="mt-1 text-sm">{role.location}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-normal">
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                      {tagsFromStack(role.stack).map((tag) => (
                        <li key={tag} className="pill">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="projects"
          className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
          aria-label="Projects"
        >
          <h2 className="section-heading">Projects</h2>
          <ul className="group/list">
            {featuredProjects.map((project) => {
              const href = project.liveUrl ?? project.repoUrl;
              return (
                <li key={project.title} className="mb-12">
                  <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-navy-light/70 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    <div className="z-10 sm:col-span-8">
                      <h3 className="font-medium leading-snug text-slate-lightest">
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-baseline gap-1 hover:text-accent focus-visible:text-accent"
                          >
                            {project.title}
                            <ArrowIcon className="h-3.5 w-3.5 shrink-0 translate-y-px" />
                          </a>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="mt-1 text-sm text-slate-light">{project.tagline}</p>
                      <p className="mt-3 text-sm leading-normal">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-x-4 text-sm">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-light hover:text-accent"
                          >
                            Live
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-light hover:text-accent"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                      <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                        {project.tags.map((tag) => (
                          <li key={tag} className="pill">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}

            {smallProjects.map((project) => (
              <li key={project.title} className="mb-12">
                <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-navy-light/70 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                  <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2 lg:col-span-3">
                    {project.year}
                  </header>
                  <div className="z-10 sm:col-span-6 lg:col-span-5">
                    <h3 className="font-medium leading-snug text-slate-lightest">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-1 hover:text-accent"
                        >
                          {project.title}
                          <ArrowIcon className="h-3.5 w-3.5 shrink-0 translate-y-px" />
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="mt-3 text-sm leading-normal">{project.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="blog"
          className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
          aria-label="Blog"
        >
          <h2 className="section-heading">Blog</h2>
          {posts.length === 0 ? (
            <div className="group relative rounded-md transition lg:hover:bg-navy-light/70 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
              <div className="lg:p-6">
                <h3 className="font-medium leading-snug text-slate-lightest">
                  Notes on the tools and systems I am learning
                </h3>
                <p className="mt-3 text-sm leading-normal">
                  Longer write-ups live here and on the blog. Nothing is
                  published yet.
                </p>
                <p className="mt-4">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-lightest hover:text-accent"
                  >
                    Open the blog
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <ul className="group/list">
              {posts.map((post) => (
                <li key={post.slug} className="mb-12">
                  <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-navy-light/70 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2 lg:col-span-3">
                      {formatPostDate(post.date)}
                    </header>
                    <div className="z-10 sm:col-span-6 lg:col-span-5">
                      <h3 className="font-medium leading-snug text-slate-lightest">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-baseline gap-1 hover:text-accent"
                        >
                          {post.title}
                          <ArrowIcon className="h-3.5 w-3.5 shrink-0 translate-y-px" />
                        </Link>
                      </h3>
                      {post.description && (
                        <p className="mt-3 text-sm leading-normal">
                          {post.description}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {posts.length > 0 && (
            <p className="mt-2">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 font-medium text-slate-lightest hover:text-accent"
              >
                View the blog
                <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </p>
          )}
        </section>

        <footer className="max-w-md pb-16 text-sm text-slate">
          <p>
            Looking for new-grad roles starting May 2027. Write to{" "}
            <a
              href="mailto:minnadi@uwaterloo.ca"
              className="font-medium text-slate-lightest hover:text-accent"
            >
              minnadi@uwaterloo.ca
            </a>
            .
          </p>
          <p className="mt-4">© {new Date().getFullYear()} Macdonald Nnadi</p>
        </footer>
      </main>
    </div>
  );
}
