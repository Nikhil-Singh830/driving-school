import Link from "next/link";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { siteConfig, stats } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1600&q=80"
          alt="Driving lessons at Kanha Driving School"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/60" />
      </div>

      {/* Decorative indigo bar */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-600/30 rounded-full px-4.5 py-1.5 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-indigo-300 text-xs sm:text-sm font-semibold tracking-wide">Jaipur's #1 Rated Driving School</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Drive with{" "}
            <span className="text-indigo-400 italic">Confidence</span>
            <br />
            Arrive with Pride.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
            Expert driving lessons, RTO licence assistance, and flexible schedules — tailored for Jaipur's next generation of safe drivers.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Link
              href="/contact"
              id="hero-cta-start"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-full text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-500/40 transition-all hover:-translate-y-0.5"
            >
              Start Your Journey <FaArrowRight className="text-sm" />
            </Link>
            <Link
              href="/courses"
              id="hero-cta-courses"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-full text-base backdrop-blur transition-all hover:-translate-y-0.5"
            >
              View Courses & Pricing
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-5 text-sm text-slate-400 font-medium">
            {[
              { text: "RTO Certified Trainer" },
              { text: "Dual-Control Cars" },
              { text: "Complete License Support" }
            ].map((b, idx) => (
              <span key={idx} className="flex items-center gap-2" id={`hero-trust-badge-${idx}`}>
                <FaCheckCircle className="text-indigo-500" />
                {b.text}
              </span>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
          {stats.map((s, idx) => (
            <div key={s.label} id={`hero-stat-${idx}`} className="bg-slate-900/90 backdrop-blur px-6 py-6 text-center hover:bg-slate-850 transition-colors">
              <div className="font-display text-3xl font-extrabold text-indigo-400 mb-1">{s.value}</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
