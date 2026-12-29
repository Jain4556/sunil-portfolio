import Link from "next/link";
import Image from "next/image";
import About from "./About";
import Experience from "./Experience";
import TechStack from "./TechStack";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import { FaLinkedin, FaGithub } from "react-icons/fa";


const heroPhrases = [
  "Full Stack Developer",
  "React Native Developer",
  "Problem Solver",
];

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <div className="w-full">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-8 sm:text-left">
              <div className="group relative size-32 sm:size-44 lg:size-52 shrink-0">
                <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,rgba(255,255,255,0.35),rgba(59,130,246,0.95),rgba(255,255,255,0.35),rgba(16,185,129,0.95),rgba(255,255,255,0.35))] opacity-0 blur-[2px] transition-opacity duration-300 group-hover:opacity-100 motion-safe:group-hover:animate-[spin_6s_linear_infinite] dark:bg-[conic-gradient(from_180deg,rgba(255,255,255,0.18),rgba(96,165,250,0.95),rgba(255,255,255,0.18),rgba(45,212,191,0.95),rgba(255,255,255,0.18))]" />
                <div className="absolute inset-1 overflow-hidden rounded-full border-4 border-white/80 bg-zinc-200 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-800">
                  <Image src="/profile.png" alt="Sunil Jain" fill sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 128px" className="object-cover" priority />
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Hi, I&apos;m <span className="bg-linear-to-r from-zinc-800 via-zinc-950 to-zinc-800 bg-clip-text text-transparent dark:from-zinc-200 dark:via-white dark:to-zinc-300">Sunil Jain</span>
                </h1>

                <div className="mt-1.5 flex h-7 items-center justify-center sm:justify-start sm:h-8">
                  <span className="sr-only">Full Stack and React Native Developer</span>
                  <span aria-hidden="true" className="grid text-center font-medium tracking-wide text-zinc-700 sm:text-left sm:text-lg dark:text-zinc-300">
                    {heroPhrases.map((phrase) => (
                      <span key={phrase} className="hero-role">{phrase}</span>
                    ))}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-sm font-semibold text-amber-800 dark:text-amber-400">
                    Open to Work
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="w-full">
                <div className="mb-4 text-center sm:text-left">
                  <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">Find me on</p>
                  <div className="mt-2 flex justify-center gap-3 sm:justify-start">
                    <a aria-label="LinkedIn" href="https://www.linkedin.com/in/sunil-jain-1308a12a9/" target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition duration-200 motion-safe:hover:scale-105 hover:bg-zinc-100  dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 hover:text-[#0A66C2]">
                      <FaLinkedin size={16} />
                    </a>
                    <a aria-label="GitHub" href="https://github.com/Jain4556" target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition duration-200 motion-safe:hover:scale-105 hover:bg-zinc-100  dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white
">
                      <FaGithub size={16} />
                    </a>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-200 pt-8 dark:border-white/10 sm:pt-10">
                  <About />
                </div>

                <Experience />

                <div className="pt-14">
                  <TechStack />
                </div>

                <section
                  className="mt-10 border-t border-zinc-200 dark:border-white/5 pt-14"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>

                      <h2 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                        Projects
                      </h2>
                    </div>

                    <Link
                      href="/projects"
                      className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-700 transition-colors duration-200 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    >
                      View all
                    </Link>
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {projects.slice(0, 4).map((project) => (
                      <ProjectCard key={project.slug} project={project} compact />
                    ))}
                  </div>
                </section>
              </div>

              <div />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
