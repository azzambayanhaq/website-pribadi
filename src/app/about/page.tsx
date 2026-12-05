import type { Metadata } from "next";
import { About } from "@/sections/About";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <main id="main">
      <About level={1} />
    </main>
  );
}
