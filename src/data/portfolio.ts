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
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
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
    "I am a Year Two Cybersecurity student building secure digital systems, practicing digital forensics, and growing toward network security analysis.",
  location: "Arusha, Tanzania",
  email: "danielbukori185@gmail.com",
  phone: "+255 693 683 450",
  github: "https://github.com/DanielBukori",
  linkedin: "https://www.linkedin.com/in/daniel-bukori-1216b7398",
  instagram: "https://www.instagram.com/its_bukori",
};

export const CURRENTLY: CurrentlyItem[] = [
  {
    label: "Security & Forensics",
    detail:
      "Practicing packet analysis, OSINT, steganography, reverse engineering & digital evidence investigation",
  },
  {
    label: "ERP & Web Systems",
    detail: "Developing ShulePlusERP, TSMA & IAA Marketplace platforms",
  },
  {
    label: "Mobile App",
    detail:
      "Building the Apex application while its launch is pending final boss review",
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
    title: "Tanzania Sports Management Association",
    category: "Full-Stack",
    metric: "Web + Mobile",
    metricLabel: "Sports Federation Digital Platform",
    summary:
      "A digital platform for Tanzania sports management that connects sports professionals, administrators, members, and institutions for economic growth, training, conferences, and wider sports-industry collaboration.",
    techStack: ["Python", "Django", "React", "TypeScript", "Kotlin"],
    githubUrl: "https://github.com/DanielBukori/TSMA",
    liveUrl: "https://tsma-green.vercel.app/",
    imageUrl: "/screenshots/tsma.png",
  },
  {
    id: "iaa-marketplace",
    number: "03",
    title: "IAA Student Marketplace",
    category: "Full-Stack",
    metric: "Next.js 15",
    metricLabel: "Direct Campus Commerce & Housing",
    summary:
      "A learning-focused IAA Arusha marketplace for food, used goods, rooms, and other student or local services, designed to reduce reliance on costly middlemen.",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    githubUrl: "https://github.com/DanielBukori/marketplace",
    liveUrl: "https://marketplace-two-lac-10.vercel.app/",
    imageUrl: "/screenshots/marketplace.png",
  },
  {
    id: "apex-android",
    number: "04",
    title: "Apex Android App",
    category: "Mobile",
    metric: "Kotlin / UI",
    metricLabel: "Native Mobile Application",
    summary:
      "A mobile application in final boss review before launch, built around responsive Android experiences and structured application state.",
    techStack: ["Kotlin", "Android", "TypeScript", "REST APIs"],
  },
  {
    id: "cyber-forensics-labs",
    number: "05",
    title: "Cybersecurity Learning Labs",
    category: "Cybersecurity",
    metric: "Hands-On",
    metricLabel: "Offensive, Defensive & Forensics Practice",
    summary:
      "Continuous hands-on practice through PicoCTF and TryHackMe covering OSINT, steganography, reverse engineering, network security, digital forensics, and offensive and defensive labs.",
    techStack: ["Linux", "Wireshark", "Nmap", "PicoCTF", "TryHackMe", "Python"],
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
      "OSINT",
      "Steganography",
      "Reverse Engineering",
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
