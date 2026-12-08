export type ProjectCategory = "All" | "Full-Stack" | "Cybersecurity" | "Mobile";

export interface Project {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  metric: string;
  metricLabel: string;
  summary: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface CurrentlyItem {
  label: string;
  detail: string;
}

export interface SkillPillar {
  number: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  firstName: "Daniel",
  lastName: "BUKORI",
  role: "Cybersecurity & Digital Forensics · Full-Stack & ERP Developer",
  tagline:
    "I build resilient web, ERP, and mobile applications while investigating network traffic, system vulnerabilities, and digital evidence.",
  location: "Tanzania",
  email: "danielbukori185@gmail.com",
  github: "https://github.com/DanielBukori",
  linkedin: "https://www.linkedin.com/in/daniel-bukori-1216b7398",
  instagram: "https://www.instagram.com/its_bukori",
};

export const CURRENTLY: CurrentlyItem[] = [
  {
    label: "Security & Forensics",
    detail:
      "Practicing packet analysis, network defense & digital evidence investigation",
  },
  {
    label: "ERP & Web Systems",
    detail: "Developing ShulePlusERP, TSMA & IAA Marketplace platforms",
  },
  {
    label: "Mobile App",
    detail:
      "Building Apex Android application & Tsma-app companion experiences",
  },
  {
    label: "Live Routine",
    detail:
      "Tracking daily academic, coding & security lab execution via Google Sheets",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "shuleplus-erp",
    number: "01",
    title: "ShulePlus ERP",
    category: "Full-Stack",
    metric: "Multi-Tenant",
    metricLabel: "Full School Management Architecture",
    summary:
      "Comprehensive school ERP for Tanzanian schools covering academics, attendance, store, discipline, accounting, branding, family portal, SMS alerts, and PDF/Excel automation.",
    techStack: ["Python", "Django", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/DanielBukori/ShulePlusERP",
  },
  {
    id: "tsma-ecosystem",
    number: "02",
    title: "TSMA Digital Ecosystem",
    category: "Full-Stack",
    metric: "Web + Mobile",
    metricLabel: "Sports Federation Digital Platform",
    summary:
      "Digital ecosystem for Tanzania sports management featuring member workflows, structured institutional portals, and mobile companion integration.",
    techStack: ["Python", "Django", "React", "TypeScript", "Kotlin"],
    githubUrl: "https://github.com/DanielBukori/TSMA",
  },
  {
    id: "iaa-marketplace",
    number: "03",
    title: "IAA Student Marketplace",
    category: "Full-Stack",
    metric: "Next.js 15",
    metricLabel: "Direct Campus Commerce & Housing",
    summary:
      "Student marketplace built for IAA Arusha to connect students directly for rooms, goods, food, and services without costly middlemen.",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    githubUrl: "https://github.com/DanielBukori/marketplace",
  },
  {
    id: "apex-android",
    number: "04",
    title: "Apex Android App",
    category: "Mobile",
    metric: "Kotlin / UI",
    metricLabel: "Native Mobile Application",
    summary:
      "Mobile application built in Kotlin for campus and youth engagement, structured for responsive mobile performance and clean state management.",
    techStack: ["Kotlin", "Android", "TypeScript", "REST APIs"],
    githubUrl: "https://github.com/DanielBukori/Apex",
  },
  {
    id: "cyber-forensics-labs",
    number: "05",
    title: "Networking & Digital Forensics Labs",
    category: "Cybersecurity",
    metric: "Hands-On",
    metricLabel: "Traffic & Artifact Investigation",
    summary:
      "Practical cybersecurity and digital forensics work covering Wireshark packet inspection, Nmap reconnaissance, network security, and log/artifact analysis.",
    techStack: ["Wireshark", "Nmap", "Linux", "Python"],
    githubUrl: "https://github.com/DanielBukori",
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    number: "01",
    title: "Networking & Network Security",
    subtitle:
      "Perimeter awareness, traffic inspection & resilient architecture",
    items: [
      "TCP/IP & Subnetting",
      "Network Security",
      "Packet Analysis (Wireshark)",
      "Network Discovery (Nmap)",
      "Secure System Design",
    ],
  },
  {
    number: "02",
    title: "Digital Forensics",
    subtitle: "Evidence analysis, system artifacts & incident investigation",
    items: [
      "Digital Forensics Fundamentals",
      "Log & Artifact Inspection",
      "Network Capture Forensics",
      "Linux & Windows Environments",
    ],
  },
  {
    number: "03",
    title: "Full-Stack & Backend Systems",
    subtitle: "Production web apps, ERPs & relational databases",
    items: ["Python", "Django", "Next.js 15", "React", "PostgreSQL / Supabase"],
  },
  {
    number: "04",
    title: "Frontend & Mobile Engineering",
    subtitle: "Type-safe interfaces, utility styling & mobile builds",
    items: ["TypeScript", "JavaScript", "Tailwind CSS", "Kotlin"],
  },
];
