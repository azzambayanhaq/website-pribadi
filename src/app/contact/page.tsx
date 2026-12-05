import type { Metadata } from "next";
import { Contact } from "@/sections/Contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <main id="main">
      <Contact level={1} />
    </main>
  );
}
