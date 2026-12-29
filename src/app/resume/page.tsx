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
          className="mt-5 inline-block text-xl font-medium underline underline-offset-8 text-zinc-900 dark:text-white"
        >
          Download PDF
        </a>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="rounded-2xl border border-zinc-200 bg-white/5 p-1 sm:p-4 dark:border-white/10 backdrop-blur-md shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
          <Image
            src="/suniljain.png"
            alt="Sunil Jain’s résumé"
            width={900}
            height={1165}
            priority
            className="h-auto w-full max-w-[900px] rounded-lg bg-white"
          />
        </div>
      </div>    
    </div>
  );
}
