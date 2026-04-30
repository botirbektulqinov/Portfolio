import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { featuredProjects, moreProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon } from "@/components/social-icons";

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Production-minded products across education, finance, security, and automation."
          description="Selected work that shows backend architecture, product thinking, deployment discipline, and security-focused engineering."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <Reveal key={project.name} delay={index * 0.08}>
                <Card className="group relative flex h-full min-h-[620px] overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-cyan-400/[0.35] hover:shadow-[0_26px_90px_rgba(34,211,238,0.12)]">
                  <div className={`absolute inset-x-0 top-0 h-36 bg-gradient-to-br ${project.tone}`} />
                  <div className="relative flex h-full w-full flex-col p-6">
                    <div className="mb-7 flex min-h-16 items-start justify-between gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-lg border border-white/[0.12] bg-slate-950 text-cyan-200 shadow-[0_16px_44px_rgba(15,23,42,0.22)]">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} live site`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/10 bg-white/[0.65] text-slate-700 backdrop-blur transition hover:border-cyan-400/40 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-200"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/10 bg-white/[0.65] text-slate-700 backdrop-blur transition hover:border-cyan-400/40 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-200"
                        >
                          <GitHubIcon />
                        </Link>
                      </div>
                    </div>

                    <div className="min-h-[98px]">
                      <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm font-semibold leading-6 text-cyan-700 dark:text-cyan-200">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="min-h-[168px] rounded-lg border border-slate-900/[0.08] bg-slate-950/[0.03] p-4 dark:border-white/[0.08] dark:bg-white/[0.035]">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-500">
                          Problem
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                          {project.problem}
                        </p>
                      </div>
                      <div className="min-h-[168px] rounded-lg border border-slate-900/[0.08] bg-slate-950/[0.03] p-4 dark:border-white/[0.08] dark:bg-white/[0.035]">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-500">
                          Contribution
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                          {project.role}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-5">
                      <p className="rounded-md border border-cyan-400/20 bg-cyan-300/[0.08] p-3 text-sm font-medium leading-6 text-slate-700 dark:text-slate-300">
                        {project.relevance}
                      </p>

                      <div className="mt-5 flex min-h-8 flex-wrap content-start gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                More Projects
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Smaller experiments and focused utilities that round out the engineering range.
              </p>
            </div>
          </div>

          <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
            {moreProjects.map((project, index) => {
              const Icon = project.icon;

              return (
                <Reveal key={project.name} delay={index * 0.04}>
                  <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="block h-full">
                    <Card className="flex h-full min-h-[300px] flex-col p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/[0.35] hover:shadow-[0_22px_70px_rgba(34,211,238,0.09)]">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-lg border border-slate-900/10 bg-slate-950 text-cyan-200 dark:border-white/10">
                          <Icon className="h-5 w-5" />
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-slate-400" />
                      </div>
                      <h4 className="text-base font-semibold text-slate-950 dark:text-white">
                        {project.name}
                      </h4>
                      <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>
                      <div className="mt-auto flex min-h-8 flex-wrap content-start gap-2 pt-5">
                        {project.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
