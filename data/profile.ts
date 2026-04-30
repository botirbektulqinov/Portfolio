import {
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  Globe2,
  GraduationCap,
  Languages,
  Network,
  ServerCog,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export const profile = {
  name: "Botirbek To’lqinov",
  initials: "BT",
  location: "Tashkent, Uzbekistan",
  email: "tulqinovbotirbek480@gmail.com",
  github: "https://github.com/botirbektulqinov",
  linkedin: "https://www.linkedin.com/in/botirbek-tulqinov-17ba28332",
  telegram: "https://t.me/hkarise",
  resume: "/botirbek-tolqinov-resume.pdf",
  headline:
    "Security-focused Software Engineer building backend systems, DevOps workflows, and offensive-security driven products.",
  subheadline:
    "I work across Python, FastAPI, DevOps, authorized testing, ethical hacking, and secure-by-design product development to help teams ship reliable systems with stronger security posture.",
  locationLine: "Based in Tashkent, building for production teams worldwide.",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const aboutHighlights = [
  {
    title: "Backend Engineering",
    description:
      "Python services, REST API design, database integration, and production-oriented backend architecture.",
    icon: ServerCog,
  },
  {
    title: "Offensive Security",
    description:
      "Authorized testing mindset across vulnerability assessment, web security workflows, and responsible security research.",
    icon: ShieldCheck,
  },
  {
    title: "DevOps & Infrastructure",
    description:
      "Docker, Jenkins, Nginx, cloud deployment, CI/CD workflows, monitoring, and reliable release operations.",
    icon: Network,
  },
];

export const skillGroups = [
  {
    title: "Backend",
    icon: Code2,
    skills: ["Python", "FastAPI", "Flask", "REST APIs", "SQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Security",
    icon: ShieldCheck,
    skills: [
      "Penetration Testing",
      "Ethical Hacking",
      "Vulnerability Assessment",
      "Burp Suite",
      "Nmap",
      "Linux",
      "Security Testing Methodologies",
    ],
  },
  {
    title: "DevOps",
    icon: ServerCog,
    skills: ["Docker", "Jenkins", "Nginx", "CI/CD", "Cloud Deployment", "Monitoring"],
  },
  {
    title: "Frontend/Product",
    icon: Globe2,
    skills: ["TypeScript", "React", "Next.js", "Vite", "UI thinking"],
  },
  {
    title: "Tools",
    icon: Terminal,
    skills: ["Git", "GitHub", "Postman", "Swagger", "Redis", "Celery"],
  },
  {
    title: "Data",
    icon: Database,
    skills: ["Schema design", "Query modeling", "Analytics systems", "Background jobs"],
  },
];

export const experience = [
  {
    role: "Backend Developer / Python",
    company: "Nextin",
    location: "Tashkent, Uzbekistan",
    icon: BriefcaseBusiness,
    bullets: [
      "Developed and deployed Python-based backend solutions for production use cases.",
      "Built the complete backend for an ELD truck monitoring program.",
      "Designed REST APIs with Flask and FastAPI, integrating PostgreSQL and MongoDB.",
      "Worked with Docker, Jenkins, Nginx, cloud services, deployment, and infrastructure reliability.",
    ],
  },
  {
    role: "DevOps Engineer",
    company: "SoftGroup",
    location: "Tashkent, Uzbekistan",
    icon: ServerCog,
    bullets: [
      "Built and maintained CI/CD pipelines using Docker and Jenkins.",
      "Managed server configurations and deployment environments with Nginx and cloud services.",
      "Implemented monitoring and alerting systems for operational visibility.",
    ],
  },
  {
    role: "Python Developer",
    company: "Freelance / Self-employed",
    location: "Remote",
    icon: Code2,
    bullets: [
      "Developed backend solutions for freelance projects.",
      "Designed REST APIs and worked with database-backed systems.",
      "Created scalable backend architecture for product-focused applications.",
    ],
  },
];

export const education = {
  school: "PDP University of Engineering",
  degree: "Bachelor of IT in Software Engineering",
  period: "Sep 2024 - Present",
  description:
    "Focused on software development, system design, project management, Python programming, web development, and databases.",
  icon: GraduationCap,
};

export const certifications = [
  { title: "Ethical Hacker by Cisco", icon: ShieldCheck },
  { title: "HackerRank certificate", icon: Code2 },
  { title: "Python hackathon in Byte Bridge by SATashkent", icon: Award },
  { title: "EF SET English certificate, C1", icon: Languages },
  { title: "Multilevel certificate", icon: Award },
  { title: "Unicorn Grand award for exceptional IT talent and outstanding potential", icon: Award },
];

export const languages = [
  { name: "Uzbek", level: "Native" },
  { name: "English", level: "B2/C1" },
  { name: "Russian", level: "B1" },
];
