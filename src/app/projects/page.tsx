import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata = {
  title: "Projects",
  description:
    "Explore Vibe Code Editor, Real-Time Chat, PassOP and other projects by Sunil Jain, with demos and source code.",
};

export default function Projects() {
  return (
    <section className="page-section">
      <h1 className="page-title">
        Projects<span className="accent">.</span>
      </h1>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} heading="h2" />
        ))}
      </div>
    </section>
  );
}
