"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { GitHubIcon } from "@/components/social-icons";

const terminalLines = [
  "scanning API surface",
  "testing security posture",
  "building scalable backend",
  "deploying secure systems",
];

const focusItems = ["Backend systems", "DevOps workflows", "Authorized testing"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-[5.5rem] sm:pt-24 xl:pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_12%,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_84%_16%,rgba(99,102,241,0.16),transparent_30%),linear-gradient(180deg,rgba(248,250,252,1),rgba(241,245,249,0.92))] dark:bg-[radial-gradient(circle_at_18%_10%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(99,102,241,0.18),transparent_32%),linear-gradient(180deg,#030711,#07111f_72%,#06101a)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.28] dark:opacity-[0.22] bg-[linear-gradient(rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.08)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]" />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1520px] items-center gap-12 px-4 pb-[4.5rem] sm:px-6 lg:px-10 xl:grid-cols-[minmax(540px,0.95fr)_minmax(520px,1.05fr)] xl:gap-14 xl:px-12 2xl:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-[760px]"
        >
          <Badge className="mb-6 border-cyan-400/30 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200">
            <ShieldCheck className="mr-2 h-3.5 w-3.5" />
            Authorized testing + secure-by-design engineering
          </Badge>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            {profile.name}
          </p>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.25rem] xl:text-[4rem] 2xl:text-[5rem] dark:text-white">
            <span className="block md:whitespace-nowrap">Security-focused</span>
            <span className="mt-2 block md:whitespace-nowrap">Software Engineer</span>
          </h1>
          <p className="mt-7 max-w-[680px] text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300">
            Building backend systems, DevOps workflows, and offensive-security driven
            products with Python, FastAPI, ethical hacking, and secure product
            development.
          </p>
          <div className="mt-7 grid max-w-[680px] gap-3 sm:grid-cols-3">
            {focusItems.map((item) => (
              <div
                key={item}
                className="flex min-h-12 items-center gap-2 rounded-md border border-slate-900/10 bg-white/[0.62] px-3 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
              {profile.locationLine}
            </span>
          </div>
          <div className="mt-9 grid max-w-[720px] gap-3 sm:grid-cols-2 xl:grid-cols-[160px_210px_160px_120px]">
            <Button href="#projects" className="h-12 w-full">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={profile.resume}
              download="Botirbek-Tolqinov-Resume.pdf"
              variant="secondary"
              className="h-12 w-full"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
            <Button href={`mailto:${profile.email}`} variant="secondary" className="h-12 w-full">
              <Mail className="h-4 w-4" />
              Contact Me
            </Button>
            <Button href={profile.github} variant="ghost" className="h-12 w-full">
              <GitHubIcon />
              GitHub
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.15 }}
          className="relative w-full justify-self-end xl:translate-x-8 xl:translate-y-8 2xl:translate-x-12 2xl:translate-y-10"
        >
          <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-cyan-300/10 blur-3xl dark:bg-cyan-300/[0.12]" />
          <div className="ml-auto w-full max-w-[720px] rounded-2xl border border-slate-900/10 bg-white/72 p-3 shadow-[0_30px_100px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.065] dark:shadow-[0_30px_110px_rgba(0,0,0,0.45)]">
            <div className="rounded-lg border border-slate-900/10 bg-slate-950 text-slate-100 shadow-2xl dark:border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5" />
                  security-dashboard
                </div>
              </div>
              <div className="space-y-5 p-4 font-mono text-sm sm:space-y-6 sm:p-6">
                <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                  {[
                    ["API", "surface map"],
                    ["CI/CD", "release gate"],
                    ["Risk", "review loop"],
                  ].map(([label, value], index) => (
                    <div key={label} className="rounded-md border border-white/10 bg-white/[0.04] p-3 sm:p-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                      <p className="mt-2 truncate text-xs text-slate-300">{value}</p>
                      <motion.div
                        className="mt-4 h-1.5 rounded-full bg-cyan-300"
                        initial={{ width: "35%" }}
                        animate={{ width: ["35%", `${72 + index * 7}%`, "58%"] }}
                        transition={{ duration: 3.4, repeat: Infinity, repeatType: "mirror", delay: index * 0.25 }}
                      />
                    </div>
                  ))}
                </div>
                <div className="rounded-md border border-cyan-300/[0.15] bg-cyan-300/[0.04] p-4 sm:p-5">
                  {terminalLines.map((line, index) => (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: [0.45, 1, 0.65] }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.35 }}
                      className="flex flex-col gap-1 border-b border-white/[0.06] py-2.5 text-slate-300 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-cyan-300">$</span>
                        {line}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                        ok
                      </span>
                    </motion.p>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <div className="rounded-md border border-emerald-300/[0.15] bg-emerald-300/[0.04] p-4 sm:p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-200/70">Focus</p>
                    <p className="mt-2 text-slate-200">Backend reliability</p>
                  </div>
                  <div className="rounded-md border border-violet-300/[0.15] bg-violet-300/[0.04] p-4 sm:p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-violet-200/70">Method</p>
                    <p className="mt-2 text-slate-200">Responsible testing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
