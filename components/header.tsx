"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems, profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/10 bg-slate-50/[0.82] backdrop-blur-xl dark:border-white/10 dark:bg-[#030711]/[0.78]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          aria-label="Go to top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/[0.12] text-sm font-black text-cyan-700 shadow-[0_0_28px_rgba(34,211,238,0.14)] dark:text-cyan-200">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-slate-950 dark:text-white sm:block">
            Botirbek
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-950/5 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={profile.resume}
            download="Botirbek-Tolqinov-Resume.pdf"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 text-sm font-semibold text-cyan-800 transition hover:border-cyan-300/60 hover:bg-cyan-300/[0.18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:text-cyan-100"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <Link
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/10 bg-white/70 text-slate-700 backdrop-blur transition hover:border-cyan-400/40 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-200"
          >
            <GitHubIcon />
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/10 bg-white/70 text-slate-700 backdrop-blur transition hover:border-cyan-400/40 hover:text-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-cyan-200"
          >
            <LinkedInIcon />
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-900/10 bg-white/70 text-slate-700 backdrop-blur transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid border-t border-slate-900/10 transition-all duration-200 dark:border-white/10 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav className="overflow-hidden px-4" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-950/5 dark:text-slate-200 dark:hover:bg-white/[0.08]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 px-3">
              <Link href={profile.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-600 dark:text-slate-300">
                GitHub
              </Link>
              <Link href={profile.linkedin} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-600 dark:text-slate-300">
                LinkedIn
              </Link>
            </div>
            <a
              href={profile.resume}
              download="Botirbek-Tolqinov-Resume.pdf"
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 py-3 text-sm font-semibold text-cyan-800 dark:text-cyan-100"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
