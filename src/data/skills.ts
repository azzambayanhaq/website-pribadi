export type SkillIcon = "layout" | "server" | "monitor" | "tools";

export type SkillGroup = {
  title: string;
  caption: string;
  icon: SkillIcon;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    caption: "Antarmuka yang rapi dan responsif",
    icon: "layout",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & Scripting",
    caption: "Logika server dan otomasi",
    icon: "server",
    items: ["Node.js", "Python", "asyncio", "Socket TCP"],
  },
  {
    title: "Desktop",
    caption: "Aplikasi native lintas platform",
    icon: "monitor",
    items: ["PySide6", "Qt", "Windows", "Linux"],
  },
  {
    title: "AI & Tooling",
    caption: "Alat kerja, AI, dan kolaborasi",
    icon: "tools",
    items: ["ChatGPT", "OpenCode", "Git", "GitHub", "Vercel", "ESLint", "VS Code"],
  },
];
