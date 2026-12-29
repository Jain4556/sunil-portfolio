import {
  SiHtml5,
  SiCss,
  SiPython,
  SiLinux,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiGitlab,
  SiVercel,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";

const tech = [
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Linux", icon: <SiLinux /> },
  { name: "VS Code", icon: <DiVisualstudio /> },
  { name: "React", icon: <SiReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "GitLab", icon: <SiGitlab /> },
  { name: "Vercel", icon: <SiVercel /> },
];

export default function TechStack() {
  return (
    <section className="w-full text-center">

      {/* Title */}
      <h2
        className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl"
      >
        Tech Stack
      </h2>

      <div className="mt-8 grid grid-cols-3 gap-y-7 sm:grid-cols-6 lg:grid-cols-9">

        {tech.map((item, i) => (
          <div
            key={i}
            className="group flex flex-col items-center motion-safe:transition-transform motion-safe:hover:-translate-y-1"
          >
            {/* ICON */}
            <div className="text-3xl text-zinc-700 transition duration-300 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-white sm:text-4xl">
              {item.icon}
            </div>

            {/* LABEL */}
            <span className="mt-2 text-xs leading-none text-zinc-700 dark:text-zinc-400">
              {item.name}
            </span>
          </div>
        ))}

      </div>
    </section>
  );
}
