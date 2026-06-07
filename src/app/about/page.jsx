import AboutSection from "@/components/sections/AboutSection";
import InstructorsSection from "@/components/sections/InstructorsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = {
  title: "About Us | Kanha Driving School Sanganer Jaipur",
  description:
    "Learn about Kanha Driving School — Sanganer, Jaipur's most trusted driving academy since 2011. Meet our certified trainers and discover our commitment to safety.",
};

function PageHero() {
  return (
    <div className="pt-28 pb-16 bg-slate-950 text-white text-center relative overflow-hidden">
      {/* Premium indigo pattern overlay */}
      <div className="absolute inset-0 opacity-15 animate-pulse"
        style={{ backgroundImage: `radial-gradient(circle, #093A6B 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider mb-4">
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
          Our Story
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">About Kanha</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Over 15 years of transforming nervous beginners into safe, responsible drivers across Sanganer & Jaipur.
        </p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <AboutSection compact />
      {/* <InstructorsSection /> */}
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
