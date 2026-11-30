import type { Metadata } from "next";
import { Skills } from "@/sections/Skills";

export const metadata: Metadata = {
  title: "Keahlian",
  description: "Teknologi dan alat yang digunakan Nice Dream.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <main id="main">
      <Skills />
    </main>
  );
}
