import type { Metadata } from "next";
import { Experience } from "@/sections/Experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/journey");

export default function JourneyPage() {
  return (
    <main id="main">
      <Experience level={1} />
    </main>
  );
}
