import Image from "next/image";

export default function Resume() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <div className="text-center">
        <h1 className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
          Sunil&apos;s Resume
        </h1>

        <a
          href="/suniljain.pdf"
          download
          className="mt-5 inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Download PDF
        </a>
      </div>

      <div className="mt-8 flex justify-center">
        <a href="/suniljain.pdf" aria-label="Open full-size résumé PDF" className="rounded-2xl border border-zinc-200 bg-white/5 p-1 sm:p-4 dark:border-white/10 backdrop-blur-md shadow-xl">
          <Image
            src="/suniljain.png"
            alt="Sunil Jain’s résumé"
            width={900}
            height={1165}
            sizes="(max-width: 960px) 100vw, 900px"
            priority
            className="h-auto w-full max-w-[900px] rounded-lg bg-white"
          />
        </a>
      </div>
    </div>
  );
}
