import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";

export default function SocialLinks() {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noreferrer">
        <FaGithub size={17} /> GitHub <ArrowUpRight size={13} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        <FaLinkedin size={17} /> LinkedIn <ArrowUpRight size={13} />
      </a>
      <a href={`mailto:${profile.email}`}>
        <Mail size={17} /> Email
      </a>
    </div>
  );
}
