import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { navItems } from "@/data/site";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <div className="md:hidden">
        <section id={navItems[0].id}><About /></section>
        <section id={navItems[1].id}><Projects /></section>
        <section id={navItems[2].id}><Skills /></section>
        <section id={navItems[3].id}><Experience /></section>
        <section id={navItems[4].id}><Contact /></section>
      </div>
    </main>
  );
}
