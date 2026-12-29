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

      <div className="mt-8 mx-auto max-w-[934px]">
        <a href="/suniljain.pdf" aria-label="Open full-size résumé PDF" className="block rounded-2xl border border-zinc-200 bg-white/5 p-1 sm:p-4 dark:border-white/10 backdrop-blur-md shadow-xl">
          <Image
            src="/suniljain.svg"
            alt="Sunil Jain’s résumé"
            width={612}
            height={792}
            unoptimized
            priority
            className="block h-auto w-full rounded-lg bg-white"
          />
        </a>
      </div>
    </div>
  );
}
