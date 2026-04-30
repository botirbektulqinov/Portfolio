import { aboutHighlights } from "@/data/profile";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineering with an attacker mindset and defender responsibility."
          description="I build backend systems and deployment workflows while continuously studying how software fails, how attackers think, and how teams can reduce risk before real threats emerge."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-300">
              <p>
                My work sits at the intersection of Python backend engineering, DevOps,
                and cybersecurity fundamentals. I design REST APIs, connect databases,
                deploy services, and think carefully about how systems behave under real
                operational and security pressure.
              </p>
              <p>
                Security is part of the engineering process, not a decoration after
                launch. I focus on authorized testing, ethical hacking, vulnerability
                assessment, clear reporting, and responsible security research so product
                teams can make practical decisions.
              </p>
              <p>
                I value clean documentation, disciplined collaboration, and continuous
                learning through labs, backend projects, infrastructure work, and
                security testing methodologies.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {aboutHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <Card className="group h-full p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/[0.35] hover:shadow-[0_22px_80px_rgba(34,211,238,0.12)]">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
