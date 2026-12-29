import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectThumbnail({ project, full = false }: { project: Project; full?: boolean }) {
  return (
    <div
      className={full ? "project-preview full" : "project-preview"}
      style={{ backgroundColor: project.tint }}
    >
      <Image
        src={project.preview}
        alt={full ? project.alt : ""}
        width={1200}
        height={750}
        sizes={full ? "(max-width: 960px) 90vw, 900px" : "(max-width: 767px) 90vw, 480px"}
        preload={full}
      />
    </div>
  );
}
