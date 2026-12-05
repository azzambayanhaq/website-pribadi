export type SkillIcon = "layout" | "server" | "monitor" | "tools";

export type SkillGroup = {
  title: string;
  titleEn: string;
  caption: string;
  captionEn: string;
  icon: SkillIcon;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    titleEn: "Frontend",
    caption: "Antarmuka yang rapi dan responsif",
    captionEn: "Clean, responsive interfaces",
    icon: "layout",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & Scripting",
    titleEn: "Backend & Scripting",
    caption: "Logika server dan otomasi",
    captionEn: "Server logic and automation",
    icon: "server",
    items: ["Node.js", "Python", "asyncio", "Socket TCP"],
  },
  {
    title: "Desktop",
    titleEn: "Desktop",
    caption: "Aplikasi native lintas platform",
    captionEn: "Cross-platform native apps",
    icon: "monitor",
    items: ["PySide6", "Qt", "Windows", "Linux"],
  },
  {
    title: "AI & Tooling",
    titleEn: "AI & Tooling",
    caption: "Alat kerja, AI, dan kolaborasi",
    captionEn: "Workflow, AI, and collaboration",
    icon: "tools",
    items: ["ChatGPT", "OpenCode", "Git", "GitHub", "Vercel", "ESLint", "VS Code"],
  },
];
