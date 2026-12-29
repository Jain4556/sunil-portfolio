import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata = {
  title: "Resume",
  description:
    "View or download Sunil Jain’s résumé, including his React Native internship, projects, education and technical skills.",
};

export default function Resume() {
  return (
    <section className="page-section mx-auto max-w-[940px]">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h1 className="page-title">
          Resume<span className="accent">.</span>
        </h1>
        <div className="actions">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn">
            Open PDF <ArrowUpRight />
          </a>
          <a href={profile.resume} download="Sunil-Jain-Resume.pdf" className="btn primary">
            Download PDF <Download />
          </a>
        </div>
      </div>
      <a
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
        aria-label="Open full-size résumé PDF in a new tab"
        className="mt-8 block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 sm:p-4"
      >
        <Image
          src="/suniljain.svg"
          alt="Sunil Jain’s résumé"
          width={612}
          height={792}
          unoptimized
          preload
          className="block h-auto w-full rounded-lg bg-white"
        />
      </a>
    </section>
  );
}
