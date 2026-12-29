import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
   <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Explore my web applications and their source code.
      </p>

   <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} compact />
        ))}
      </div>
    </div>
  );
}
