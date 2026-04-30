import { certifications, education, experience, languages } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  const EducationIcon = education.icon;

  return (
    <section id="experience" className="section-shell">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on backend, DevOps, and security-oriented product work."
          description="A timeline of practical engineering roles, education, certifications, and language strengths."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative">
            <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-slate-300 to-transparent dark:from-cyan-400/70 dark:via-white/[0.15] md:block" />
            <div className="space-y-5">
              {experience.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={`${item.role}-${item.company}`} delay={index * 0.08}>
                    <div className="relative md:pl-14">
                      <div className="absolute left-0 top-6 hidden h-10 w-10 place-items-center rounded-lg border border-cyan-400/25 bg-cyan-300/10 text-cyan-700 backdrop-blur dark:text-cyan-200 md:grid">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Card className="p-5">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                              {item.role}
                            </h3>
                            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-200">
                              {item.company}
                            </p>
                          </div>
                          <Badge>{item.location}</Badge>
                        </div>
                        <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-300" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            <Reveal>
              <Card className="p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-400/25 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200">
                    <EducationIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                      Education
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {education.period}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-slate-950 dark:text-white">{education.school}</p>
                <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-200">
                  {education.degree}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {education.description}
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <Card className="p-5">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Certifications & Achievements
                </h3>
                <div className="mt-4 grid gap-3">
                  {certifications.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                        <span>{item.title}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.16}>
              <Card className="p-5">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  Languages
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {languages.map((language) => (
                    <Badge key={language.name}>
                      {language.name}: {language.level}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
