import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <Badge className="mb-4 border-cyan-400/30 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200">
        {eyebrow}
      </Badge>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
        {description}
      </p>
    </div>
  );
}
