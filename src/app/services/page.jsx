import ServicesSection from "@/components/sections/ServicesSection";
import CTABanner from "@/components/sections/CTABanner";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export const metadata = {
  title: "Driving Instruction Services | Kanha Driving School Sanganer Jaipur",
  description:
    "Explore driving practice and maintenance programs at Kanha Driving School — car driving practice, two-wheeler driving practice, and vehicle maintenance classes in Sanganer, Jaipur.",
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
          What We Offer
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">Our Services</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Everything you need from your first lesson to your final licence — all under one roof.
        </p>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero />
      <ServicesSection />
      <WhyChooseUs />
      <CTABanner />
    </>
  );
}
