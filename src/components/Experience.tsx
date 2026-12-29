import Image from "next/image";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <article className="timeline mt-8">
        <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Software Developer Intern</h3>
            <p className="mt-2 font-medium">
              Digitattava Technolabs{" "}
              <span className="muted ml-2 inline-block text-sm font-normal">Surat, Gujarat</span>
            </p>
            <p className="meta mt-2">
              <time dateTime="2026-09">Sep 2026</time> – <time dateTime="2026-12">Dec 2026</time> · 4 months
            </p>
          </div>
          <Image
            src="/digitattva.png"
            alt=""
            width={140}
            height={38}
            className="w-28 rounded-lg bg-white px-3 py-2 sm:w-36"
          />
        </div>
        <ul className="body-copy mt-5 list-disc space-y-2 pl-5 marker:text-[var(--accent)]">
          <li>
            Built reusable <strong>React Native</strong> components for mobile apps across different screen
            sizes.
          </li>
          <li>
            Integrated <strong>REST APIs</strong> with the backend team and checked app data using SQL and
            phpMyAdmin.
          </li>
          <li>
            Tracked down bugs, tested fixes and optimized code to improve app stability and responsiveness.
          </li>
          <li>Used Git and GitHub for version control and took part in code reviews with an Agile team.</li>
        </ul>
        <p className="meta mt-5 leading-6">
          React Native · JavaScript · REST APIs · SQL · phpMyAdmin · GitLab
        </p>
      </article>
    </section>
  );
}
