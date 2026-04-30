import { Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    href: profile.github,
    icon: GitHubIcon,
  },
  {
    label: "Telegram",
    href: profile.telegram,
    icon: Send,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-shell pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Card className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(99,102,241,0.12),transparent_30%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">
                  Let&apos;s build secure and reliable systems.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                  I am open to backend engineering, DevOps, Python, and security-focused
                  opportunities where careful implementation and responsible security
                  thinking matter.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                    {profile.location}
                  </span>
                  <span className="text-slate-300 dark:text-white/20">/</span>
                  <span>{profile.email}</span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {contactLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <Button
                      key={link.label}
                      href={link.href}
                      variant={link.label === "Email" ? "primary" : "secondary"}
                      className="h-12 justify-start"
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
