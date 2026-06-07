import CoursesSection from "@/components/sections/CoursesSection";
import FAQSection from "@/components/sections/FAQSection";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = {
  title: "Courses & Pricing | Kanha Driving School Jaipur",
  description:
    "Transparent driving course pricing at Kanha Driving School. Choose from Starter, Elite, or Premium Mastery packages — no hidden charges, full RTO assistance included.",
};

function PageHero() {
  return (
    <div className="pt-28 pb-16 bg-slate-950 text-white text-center relative overflow-hidden">
      {/* Premium indigo pattern overlay */}
      <div className="absolute inset-0 opacity-15 animate-pulse"
        style={{ backgroundImage: `radial-gradient(circle, #4f46e5 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider mb-4">
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
          Enroll Today
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">Courses & Pricing</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Flexible packages for every level of learner — no hidden fees, everything included.
        </p>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <>
      <PageHero />
      <CoursesSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
