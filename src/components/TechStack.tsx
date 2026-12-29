import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPostman,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

type Skill = [name: string, icon: IconType, brand?: string];

const categories: Record<string, Skill[]> = {
  Languages: [
    ["JavaScript", SiJavascript, "#f7df1e"],
    ["TypeScript", SiTypescript, "#3178c6"],
    ["Python", SiPython, "#3776ab"],
    ["C", SiC, "#659ad2"],
    ["C++", SiCplusplus, "#659ad2"],
  ],
  Frontend: [
    ["React", SiReact, "#61dafb"],
    ["Next.js", SiNextdotjs],
    ["Tailwind CSS", SiTailwindcss, "#06b6d4"],
  ],
  Mobile: [["React Native", SiReact, "#61dafb"]],
  Backend: [
    ["Node.js", SiNodedotjs, "#65b74b"],
    ["Express", SiExpress],
    ["Socket.IO", SiSocketdotio],
    ["REST APIs", SiOpenapiinitiative, "#89bf04"],
  ],
  Databases: [
    ["MongoDB", SiMongodb, "#47a248"],
    ["MySQL", SiMysql, "#00758f"],
  ],
  Tools: [
    ["Git", SiGit, "#f05032"],
    ["GitHub", SiGithub],
    ["GitLab", SiGitlab, "#fc6d26"],
    ["Docker", SiDocker, "#2496ed"],
    ["Postman", SiPostman, "#ff6c37"],
    ["Vercel", SiVercel],
  ],
};

export default function TechStack() {
  return (
    <section className="section">
      <h2 className="section-title">Tech stack</h2>
      <dl className="skills mt-6">
        {Object.entries(categories).map(([category, skills]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>
              {skills.map(([name, Icon, brand]) => (
                <span key={name} style={{ "--brand": brand } as CSSProperties}>
                  <Icon aria-hidden size={18} /> {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
