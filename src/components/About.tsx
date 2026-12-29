const focusAreas = [
  { label: "Web", detail: "React, Next.js, TypeScript" },
  { label: "Mobile", detail: "React Native" },
  { label: "Backend", detail: "REST APIs, SQL, MongoDB" },
];

export default function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      aria-labelledby="about-title"
      className="grid items-center gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-14"
    >
      <div>
        <Heading id="about-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
          {standalone ? "About me" : "About"}
        </Heading>
        <div className="mt-4 max-w-prose space-y-3 text-[15px] leading-7 text-pretty text-zinc-700 sm:text-base sm:leading-7 dark:text-zinc-300">
          <p>
            I&apos;m {standalone && "Sunil Jain, "}a final-year Computer Science
            and Engineering student. I build web and mobile apps with React,
            Next.js, and React Native.
          </p>
          <p>
            I especially enjoy the backend work that connects those apps to
            their data, from designing APIs and writing SQL queries to keeping
            real-time updates in sync.
          </p>
          {standalone && (
            <p>
              At Digitattava Technolabs, I worked with backend developers to
              connect mobile screens to REST APIs. I&apos;m open to internships,
              freelance work, and collaborations.
            </p>
          )}
        </div>
      </div>
      <ul className="list-disc space-y-3 pl-5 text-[15px] leading-7 text-zinc-700 marker:text-amber-600 sm:text-base dark:text-zinc-300 dark:marker:text-amber-400">
        {focusAreas.map(({ label, detail }) => (
          <li key={label} className="pl-1">
            <strong className="mr-2 font-semibold text-zinc-900 dark:text-white">{label}</strong>
            {detail}
          </li>
        ))}
      </ul>
    </section>
  );
}
