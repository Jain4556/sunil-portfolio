import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectThumbnail from "@/components/ProjectThumbnail";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <Link href="/projects" className="text-sm text-zinc-700 hover:underline dark:text-zinc-300">
        Back to projects
      </Link>

      <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 sm:p-8 md:p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-600 dark:text-zinc-400">Projects</p>
        <h1 className="mt-3 break-words text-2xl font-bold sm:text-4xl md:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-zinc-700 dark:text-zinc-300">{project.description}</p>

        <div className="mt-8">
          <ProjectThumbnail project={project} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.tech.map((tech: string) => (
            <span key={tech} className="rounded-md border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-sm text-zinc-700 dark:text-zinc-300">
              {tech}
            </span>
          ))}
        </div>

        <a href={project.link} className="mt-8 inline-block font-medium underline underline-offset-4">
          {project.link.includes("github.com") ? "View on GitHub" : "Visit project"}
        </a>
      </div>
    </div>
  );
}
