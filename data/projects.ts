import {
  BarChart3,
  Bot,
  BrainCircuit,
  Calculator,
  GraduationCap,
  LockKeyhole,
  Search,
  ShieldAlert,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

export const featuredProjects = [
  {
    name: "EduTrack",
    liveUrl: "https://edutrack.systems/",
    githubUrl: "https://github.com/botirbektulqinov/EduTrack",
    description: "University assessment and analytics platform.",
    problem:
      "Helps education teams manage assessment workflows and understand academic performance through structured analytics.",
    role:
      "Focused on backend architecture, analytics workflows, database-backed APIs, and scalable service design.",
    relevance: "Backend, analytics, queues, and production architecture.",
    tech: ["FastAPI", "PostgreSQL", "Redis", "Celery", "React", "Vite"],
    icon: GraduationCap,
    tone: "from-cyan-400/20 via-blue-500/10 to-emerald-400/10",
  },
  {
    name: "FinMateUz / FinMates",
    liveUrl: "https://finmates.app/",
    githubUrl: "https://github.com/botirbektulqinov/FinMateUz",
    description: "Telegram-first cash flow management SaaS for SMBs in Uzbekistan.",
    problem:
      "Lets teams log income and expenses from Telegram using natural text or voice while owners track business cash flow.",
    role:
      "Designed product-oriented backend flows for finance records, team usage, and management visibility.",
    relevance: "SaaS architecture, automation, and business-critical workflows.",
    tech: ["Python", "Telegram Bot", "PostgreSQL", "SaaS", "Automation"],
    icon: TrendingUp,
    tone: "from-emerald-400/20 via-cyan-400/10 to-sky-400/10",
  },
  {
    name: "Northline Vault",
    liveUrl: "https://northline-vault.vercel.app/",
    githubUrl: "https://github.com/botirbektulqinov/Northline-Vault",
    description: "Team password manager and internal credential vault concept.",
    problem:
      "Gives internal teams a polished credential storage workflow with lock-screen protection and security-focused product UX.",
    role:
      "Built a security-oriented interface with client-side protection patterns and an internal-tool experience.",
    relevance: "Security product thinking, sensitive workflow UX, and frontend polish.",
    tech: ["Next.js", "TypeScript", "Security UX", "Client-side protection"],
    icon: LockKeyhole,
    tone: "from-violet-400/20 via-cyan-400/10 to-fuchsia-400/10",
  },
  {
    name: "Meme Sounds Bot",
    liveUrl: "https://t.me/englishmemesoundsbot",
    githubUrl: "https://github.com/botirbektulqinov/-Meme-Audio-Bot",
    description: "Telegram inline bot for searching and sending meme sounds in chats.",
    problem:
      "Makes sound search and inline sharing fast inside Telegram conversations without switching context.",
    role:
      "Implemented bot logic, search-oriented UX, and Telegram inline sharing behavior for practical day-to-day use.",
    relevance: "Bot engineering, search UX, and high-utility automation.",
    tech: ["Python", "Telegram Bot API", "Inline Search", "Automation"],
    icon: Bot,
    tone: "from-amber-400/20 via-cyan-400/10 to-rose-400/10",
  },
] as const;

export const moreProjects = [
  {
    name: "AI-Commerce-Platform",
    description:
      "Production-oriented AI-powered ecommerce app with Next.js, TypeScript, Prisma, PostgreSQL, Stripe, Redis, and provider abstraction.",
    icon: ShoppingCart,
    tags: ["Next.js", "Prisma", "Stripe", "Redis"],
    githubUrl: "https://github.com/botirbektulqinov/AI-Commerce-Platform",
  },
  {
    name: "Malware-analyzer",
    description:
      "Cross-platform C++ CLI for finding malware, backdoors, and suspicious files.",
    icon: ShieldAlert,
    tags: ["C++", "CLI", "Security"],
    githubUrl: "https://github.com/botirbektulqinov/Malware-analyzer",
  },
  {
    name: "bojxona-calculator",
    description: "Uzbekistan customs calculator backend for practical cost estimation workflows.",
    icon: Calculator,
    tags: ["Backend", "API", "Uzbekistan"],
    githubUrl: "https://github.com/botirbektulqinov/bojxona-calculator",
  },
  {
    name: "SMP",
    description: "Student Performance Checker for academic tracking and reporting workflows.",
    icon: BarChart3,
    tags: ["Education", "Analytics", "Backend"],
    githubUrl: "https://github.com/botirbektulqinov/SMP",
  },
  {
    name: "OSINT-n8n",
    description: "Automation-oriented OSINT workflow experiments using n8n.",
    icon: Search,
    tags: ["OSINT", "n8n", "Automation"],
    githubUrl: "https://github.com/botirbektulqinov/OSINT-n8n",
  },
  {
    name: "Tingla-bot",
    description: "Media downloader bot focused on utility and streamlined Telegram interaction.",
    icon: BrainCircuit,
    tags: ["Telegram", "Bot", "Automation"],
    githubUrl: "https://github.com/botirbektulqinov/Tingla-bot",
  },
] as const;
