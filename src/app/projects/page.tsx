import type { Metadata } from "next";
import { Projects } from "@/sections/Projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/projects");

export default function ProjectsPage() {
  return (
    <main id="main">
      <Projects level={1} />
    </main>
  );
}
