import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <p>© {new Date().getFullYear()} Sunil Jain</p>
      <div className="flex items-center gap-5">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <Link href="/resume">Resume</Link>
      </div>
      <a href="#top">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
