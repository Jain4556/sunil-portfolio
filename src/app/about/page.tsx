import Experience from "@/components/Experience";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold">About me</h1>
      <p className="mt-5 max-w-3xl leading-7 text-zinc-700 dark:text-zinc-300">
        I&apos;m Sunil Jain, a final-year Computer Science and Engineering
        student. I build web and mobile apps with React, Next.js, and React
        Native. During my internship at Digitattava Technolabs, I worked
        with backend developers to connect mobile screens to REST APIs.
      </p>
      <p className="mt-4 max-w-3xl leading-7 text-zinc-700 dark:text-zinc-300">
        My projects give me a chance to explore databases, real-time systems,
        and automation. I&apos;m open to internships, freelance work, and collaborations.
      </p>
      <Experience />
    </div>
  );
}
