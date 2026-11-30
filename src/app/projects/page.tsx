import type { Metadata } from "next";
import { Projects } from "@/sections/Projects";

export const metadata: Metadata = {
  title: "Proyek",
  description: "Proyek aplikasi desktop dan web yang dibangun Nice Dream.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <Projects />
    </main>
  );
}
