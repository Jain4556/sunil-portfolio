import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Analytics } from "@vercel/analytics/next";


export default function Home() {
  return (
    <main className="space-y-32">
      <Hero />
     <Analytics/>
    </main>
  );
} 