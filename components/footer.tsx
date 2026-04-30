import { Send } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 bg-slate-50/70 py-8 dark:border-white/10 dark:bg-[#030711]/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 dark:text-slate-400">
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">{profile.name}</p>
          <p>Built with Next.js, TypeScript, and security-first thinking.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="transition hover:text-cyan-600 dark:hover:text-cyan-200">
            <GitHubIcon className="h-5 w-5" />
          </Link>
          <Link href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="transition hover:text-cyan-600 dark:hover:text-cyan-200">
            <LinkedInIcon className="h-5 w-5" />
          </Link>
          <Link href={profile.telegram} target="_blank" rel="noreferrer" aria-label="Telegram contact" className="transition hover:text-cyan-600 dark:hover:text-cyan-200">
            <Send className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
