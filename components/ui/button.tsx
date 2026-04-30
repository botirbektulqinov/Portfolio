import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  target?: string;
  ariaLabel?: string;
  download?: boolean | string;
};

const variants = {
  primary:
    "border-cyan-300/40 bg-cyan-300 text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.22)] hover:bg-cyan-200",
  secondary:
    "border-slate-900/10 bg-slate-950/[0.04] text-slate-800 hover:border-cyan-300/[0.35] hover:bg-cyan-300/10 dark:border-white/[0.12] dark:bg-white/[0.07] dark:text-white",
  ghost:
    "border-transparent bg-transparent text-slate-700 hover:bg-slate-950/5 dark:text-slate-200 dark:hover:bg-white/[0.08]",
};

export function Button({
  href,
  children,
  className,
  variant = "primary",
  target,
  ariaLabel,
  download,
}: ButtonProps) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
    variants[variant],
    className,
  );

  if (href && download) {
    return (
      <a
        aria-label={ariaLabel}
        className={classes}
        href={href}
        download={download}
      >
        {children}
      </a>
    );
  }

  if (href?.startsWith("#")) {
    return (
      <a aria-label={ariaLabel} className={classes} href={href}>
        {children}
      </a>
    );
  }

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");

    return (
      <Link
        aria-label={ariaLabel}
        className={classes}
        href={href}
        target={target ?? (external ? "_blank" : undefined)}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button aria-label={ariaLabel} className={classes} type="button">
      {children}
    </button>
  );
}
