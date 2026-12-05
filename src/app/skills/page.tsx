import type { Metadata } from "next";
import { Skills } from "@/sections/Skills";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/skills");

export default function SkillsPage() {
  return (
    <main id="main">
      <Skills level={1} />
    </main>
  );
}
