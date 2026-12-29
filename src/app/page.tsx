import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <section id="projects" className="section">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <h2 className="section-title">Featured projects</h2>
          <Link href="/projects" className="text-link">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="project-grid">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </section>
      <TechStack />
      <Education />
      <Contact />
    </>
  );
}
