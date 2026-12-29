import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import ProjectThumbnail from "./ProjectThumbnail";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Live demo of ${project.title} (new tab)`}
        >
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      <a
        href={`${profile.github}/${project.repo}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} on GitHub (new tab)`}
      >
        <FaGithub size={16} /> GitHub <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

export default function ProjectCard({
  project,
  heading: Heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-link">
        <ProjectThumbnail project={project} />
        <Heading className="project-name flex items-center justify-between gap-2 text-xl font-semibold tracking-tight sm:text-[22px]">
          {project.title} <ArrowRight size={20} />
        </Heading>
      </Link>
      <p className="body-copy grow">{project.description}</p>
      <p className="meta my-4 leading-6">{project.tech.join(" · ")}</p>
      <ProjectLinks project={project} />
    </article>
  );
}
