import { Header } from "@/components/features/landing/Header";
import { Hero } from "@/components/features/landing/Hero";
import { HowItWorks } from "@/components/features/landing/HowItWorks";
import { Benefits } from "@/components/features/landing/Benefits";
import { Stats } from "@/components/features/landing/Stats";
import { CTA } from "@/components/features/landing/CTA";
import { Footer } from "@/components/features/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
