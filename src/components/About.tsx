export default function About({ className = "" }: { className?: string }) {
  return (
    <section className={className}>
      <h2 className="text-2xl font-bold sm:text-3xl">About</h2>
      <p className="mt-4 max-w-3xl leading-7 text-zinc-700 dark:text-zinc-300">
        I&apos;m a final-year Computer Science and Engineering student building
        web and mobile apps with React, Next.js, and React Native. I especially
        enjoy the backend work behind those apps, from designing APIs to
        working with databases and real-time systems.
      </p>
    </section>
  );
}
