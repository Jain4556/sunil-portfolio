import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="hero">
      <div className="portrait">
        <div className="portrait-crop">
          <Image
            src="/sunil-jain.jpg"
            width={1438}
            height={1440}
            sizes="(min-width: 768px) 640px, 280px"
            alt="Sunil Jain"
            preload
          />
        </div>
      </div>
      <div>
        <p className="availability">
          <span />
          Available for opportunities
        </p>
        <h1 className="hero-name">
          Hi, I’m Sunil Jain<span className="accent">.</span>
        </h1>
        <p className="role">Full Stack &amp; React Native Developer</p>
        <p className="lead mt-4 max-w-[29em]">
          I build web and mobile apps with React and Node.js, including a real-time chat app and an AI code
          editor.
        </p>
        <div className="actions mt-7">
          <a href="#projects" className="btn primary">
            View projects <ArrowDownRight />
          </a>
          <a href={profile.resume} download="Sunil-Jain-Resume.pdf" className="btn">
            Download CV <Download />
          </a>
        </div>
        <div className="mt-4">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
