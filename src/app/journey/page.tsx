import type { Metadata } from "next";
import { Experience } from "@/sections/Experience";

export const metadata: Metadata = {
  title: "Perjalanan",
  description: "Perjalanan belajar dan proyek Nice Dream.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <main id="main">
      <Experience />
    </main>
  );
}
