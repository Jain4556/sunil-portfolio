import About from "@/components/About";
import Education from "@/components/Education";
import TechStack from "@/components/TechStack";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <About standalone />
      <TechStack />
      <Education />
    </>
  );
}
