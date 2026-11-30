import type { Metadata } from "next";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Nice Dream untuk proyek dan kolaborasi.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <Contact />
    </main>
  );
}
