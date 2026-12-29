import Contact from "@/components/Contact";
import SocialLinks from "@/components/SocialLinks";

export const metadata = {
  title: "Contact",
  description: "Contact Sunil Jain about software development roles, internships and collaborations.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <Contact standalone />
      <SocialLinks />
    </div>
  );
}
