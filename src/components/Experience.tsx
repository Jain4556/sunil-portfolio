import { BriefcaseBusiness } from "lucide-react";

const technologies = [
  "React Native", "JavaScript", "REST APIs", "SQL", "phpMyAdmin", "GitLab",
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mt-12 scroll-mt-6 sm:mt-16">
      <h2 id="experience-title" className="text-2xl font-bold sm:text-3xl">
        Experience
      </h2>
      <article className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8 dark:border-white/10 dark:bg-zinc-950">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
          <div className="flex items-start gap-4">
            <span className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-800 sm:flex dark:text-amber-400">
              <BriefcaseBusiness aria-hidden="true" size={22} />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Software Developer Intern
              </h3>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-medium">Digitattava Technolabs</span>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">Surat, Gujarat</span>
              </p>
            </div>
          </div>
          <div className="shrink-0 text-sm md:text-right">
            <p className="font-medium">
              <time dateTime="2026-09">Sep 2026</time> – <time dateTime="2026-12">Dec 2026</time>
            </p>
            <p className="mt-1 text-amber-800 dark:text-amber-400">4 months</p>
          </div>
        </div>
        <ul className="my-6 list-disc space-y-2 border-t border-zinc-200 pt-5 pl-5 text-[15px] leading-7 text-zinc-700 marker:text-amber-600 dark:border-white/10 dark:text-zinc-300 dark:marker:text-amber-400">
          <li>Built cross-platform mobile apps in React Native with reusable UI components that adapt to different screen sizes.</li>
          <li>Worked with backend developers to integrate REST APIs into the mobile apps.</li>
          <li>Improved app performance and stability by debugging, testing, and optimizing code.</li>
          <li>Worked with SQL and phpMyAdmin and used Git and GitHub for version control on an Agile team.</li>
        </ul>
        <ul aria-label="Internship tech stack" className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li key={technology} className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
              {technology}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
