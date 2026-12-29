import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section className="section">
      <h2 className="section-title">Education</h2>
      <div className="mt-7 flex gap-4">
        <GraduationCap size={26} className="accent mt-0.5 shrink-0" />
        <div className="flex grow flex-col justify-between gap-3 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
              B.Tech in Computer Science and Engineering
            </h3>
            <p className="body-copy mt-1">Uka Tarsadia University · Bardoli, Gujarat</p>
          </div>
          <div className="meta shrink-0 space-y-2 sm:text-right">
            <p>
              <time dateTime="2023-07">Jul 2023</time> – Present
            </p>
            <p className="accent">CGPA 8.47 / 10</p>
          </div>
        </div>
      </div>
    </section>
  );
}
