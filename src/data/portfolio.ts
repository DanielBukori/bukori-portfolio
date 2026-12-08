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
  role: "Full-Stack Developer & Cybersecurity Practitioner (Networking & Forensics)",
  tagline:
    "I build full-stack web applications with Django and React while securing networks and investigating digital evidence.",
  location: "Tanzania",
  email: "daniel185bukori@gmail.com",
  github: "https://github.com/DanielBukori",
  linkedin: "https://www.linkedin.com/in/daniel-bukori-1216b7398",
};

export const CURRENTLY: CurrentlyItem[] = [
  {
    label: "Academic",
    detail: "Pursuing Cybersecurity & Software Development coursework at IAA",
  },
  {
    label: "Building",
    detail: "Apex — youth campus career & opportunity platform",
  },
  {
    label: "Security Labs",
    detail: "Hands-on networking, packet analysis & digital forensics labs",
  },
  {
    label: "Reading",
    detail: "Network defense architecture & clean system design",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "shuleplus-erp",
    number: "01",
    title: "ShulePlus ERP",
    category: "Full-Stack",
    metric: "Multi-Tenant",
    metricLabel: "Role-Based School Architecture",
    summary:
      "End-to-end school management platform featuring bulk student registration, granular role-based access control, and automated academic reporting.",
    techStack: ["Django", "React", "TypeScript", "Python", "Tailwind CSS"],
    githubUrl: "https://github.com/DanielBukori",
  },
  {
    id: "tsma-ecosystem",
    number: "02",
    title: "TSMA Digital Ecosystem",
    category: "Full-Stack",
    metric: "Web Platform",
    metricLabel: "Member Portal & Payment Integration",
    summary:
      "Full-stack digital portal for seamless member management, real-time updates, and automated digital payment workflows.",
    techStack: ["React", "TypeScript", "Django", "Python"],
    githubUrl: "https://github.com/DanielBukori",
  },
  {
    id: "apex-platform",
    number: "03",
    title: "Apex Campus Platform",
    category: "Full-Stack",
    metric: "IAA Launch",
    metricLabel: "Student Career & Mentorship Hub",
    summary:
      "Youth-focused campus platform connecting university students with industry speakers, practical career training, and self-employment pathways.",
    techStack: ["React", "TypeScript", "Django", "Python"],
    githubUrl: "https://github.com/DanielBukori",
  },
  {
    id: "cyber-forensics-labs",
    number: "04",
    title: "Networking & Digital Forensics Labs",
    category: "Cybersecurity",
    metric: "100% Hands-On",
    metricLabel: "Traffic & Artifact Investigation",
    summary:
      "Documented network security configurations, Wireshark packet capture investigations, Nmap network mapping, and digital forensics case exercises.",
    techStack: ["Python", "Wireshark", "Nmap", "Linux"],
    githubUrl: "https://github.com/DanielBukori",
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    number: "01",
    title: "Networking & Network Security",
    subtitle: "Traffic analysis, network architecture & perimeter defense",
    items: [
      "TCP/IP & Subnetting",
      "Network Security",
      "Packet Analysis (Wireshark)",
      "Network Discovery (Nmap)",
      "Firewall & Routing Basics",
    ],
  },
  {
    number: "02",
    title: "Digital Forensics",
    subtitle: "Evidence acquisition, log inspection & incident tracing",
    items: [
      "Digital Forensics Fundamentals",
      "Log & File System Analysis",
      "Packet Capture Forensics",
      "Linux & Windows Artifacts",
    ],
  },
  {
    number: "03",
    title: "Core Frameworks & Web Stack",
    subtitle: "Full-stack systems built from scratch",
    items: ["Django", "React", "Django REST Framework", "Tailwind CSS"],
  },
  {
    number: "04",
    title: "Programming Languages",
    subtitle: "Backend development, type-safe UI & scripting",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
];
