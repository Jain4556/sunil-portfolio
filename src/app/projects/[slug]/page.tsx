import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectLinks } from "@/components/ProjectCard";
import ProjectThumbnail from "@/components/ProjectThumbnail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await findProject(props);
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: [{ url: project.preview, alt: project.alt }] },
  };
}

export default async function ProjectDetailPage(props: Props) {
  const project = await findProject(props);
  return (
    <article className="page-section mx-auto max-w-[920px]">
      <Link href="/projects" className="text-link mb-5">
        <ArrowLeft size={16} /> All projects
      </Link>
      <h1 className="page-title">{project.title}</h1>
      <p className="lead mt-4 max-w-prose">{project.description}</p>
      <p className="meta my-4">{project.tech.join(" · ")}</p>
      <ProjectLinks project={project} />
      <ProjectThumbnail project={project} full />
      <h2 className="section-title mt-10">What I built</h2>
      <ul className="body-copy mt-5 max-w-prose list-disc space-y-3 pl-5 marker:text-[var(--accent)]">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
