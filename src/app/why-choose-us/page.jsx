import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTABanner from "@/components/sections/CTABanner";
import { stats } from "@/lib/data";

export const metadata = {
  title: "Why Choose Us | Kanha Driving School Sanganer Jaipur",
  description:
    "Discover why over 12,000 students chose Kanha Driving School — certified instructors, modern dual-control vehicles, full RTO support, and a 99% pass rate.",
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
          Our Advantage
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">Why Choose Kanha?</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          See what sets us apart from every other driving school in Sanganer, Jaipur — in every single lesson.
        </p>
      </div>
    </div>
  );
}

function StatsStrip() {
  return (
    <div className="bg-gradient-to-r from-[#093A6B] to-[#08325c] py-12">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white">
        {stats.map((s, idx) => (
          <div key={idx} id={`why-us-stat-${idx}`}>
            <div className="font-display text-4xl font-extrabold mb-1">{s.value}</div>
            <div className="text-indigo-200 text-sm font-semibold">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero />
      <StatsStrip />
      <WhyChooseUs />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
