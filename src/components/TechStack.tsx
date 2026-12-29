"use client";

import { motion } from "framer-motion";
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
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl"
      >
        Tech Stack
      </motion.h2>

      {/* 🔥 SINGLE LINE (AUTO WRAP) */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-6 sm:mt-12 sm:gap-x-8 sm:gap-y-8">

        {tech.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.1 }}
            className="group flex w-14 flex-col items-center sm:w-16"
          >
            {/* ICON */}
            <div className="text-3xl text-zinc-700 transition duration-300 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-white sm:text-4xl">
              {item.icon}
            </div>

            {/* LABEL */}
        <span className="mt-2 text-xs leading-none text-zinc-700 dark:text-zinc-400">
              {item.name}
            </span>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
