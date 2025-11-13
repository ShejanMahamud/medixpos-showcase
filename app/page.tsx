import { Calendar } from "@/components/Calender";
import { CallToAction } from "@/components/CallToAction";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import { SupportingFeatures } from "@/components/System";
import { SystemRequirements } from "@/components/SystemRequirements";
import { HowItWorks } from "@/components/ui/how-it-works";
import { Stats } from "@/components/ui/statistics-card";
import { TestimonialsSection } from "@/components/ui/testimonials-section";
import { Metadata } from "next";

// Page-specific metadata for better SEO
export const metadata: Metadata = {
  alternates: {
    canonical: "https://medixpos.johuniq.tech",
  },
};

export default function Home() {
  return (
    <main itemScope itemType="https://schema.org/WebPage">
      {/* Hidden h1 for SEO - visible h1 is in Hero component */}
      <h1 className="sr-only">
        MedixPOS - বাংলাদেশের #1 ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার | Best
        Pharmacy POS Software Bangladesh
      </h1>
      <Hero />
      <Features />
      <SupportingFeatures />
      <Stats />
      <HowItWorks />
      <Pricing />
      <SystemRequirements />
      <TestimonialsSection />
      <Calendar />
      <CallToAction />
      <footer>
        <Footer />
      </footer>
    </main>
  );
}
