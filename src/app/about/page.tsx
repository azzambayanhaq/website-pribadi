import type { Metadata } from "next";
import { About } from "@/sections/About";

export const metadata: Metadata = {
  title: "Tentang Saya",
  description: "Kenali latar belakang, fokus, dan cara kerja Nice Dream.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <About />
    </main>
  );
}
