import Link from "next/link";
import { FaCheck, FaStar } from "react-icons/fa";
import { courses } from "@/lib/data";

export default function CoursesSection() {
  return (
    <section id="courses" className="py-20 lg:py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
            Courses & Pricing
            <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Transparent Pricing,<br />No Hidden Charges
          </h2>
          <p className="text-slate-400 text-lg">
            Choose a plan that fits your timeline and learning goals.
          </p>
        </div>

        {/* Course cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((c, idx) => (
            <div
              key={c.name}
              id={`course-card-${idx}`}
              className={`relative rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${
                c.highlight
                  ? "bg-indigo-650 border-indigo-500 shadow-2xl shadow-indigo-600/35 text-white"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700 text-white"
              }`}
            >
              {/* Badge */}
              {c.badge && (
                <div
                  id={`course-badge-${idx}`}
                  className={`absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full whitespace-nowrap flex items-center gap-1.5 shadow-md ${
                    c.highlight ? "bg-white text-indigo-700" : "bg-indigo-600 text-white border border-indigo-550"
                  }`}
                >
                  <FaStar className={c.highlight ? "text-indigo-600 animate-spin-slow" : "text-white animate-spin-slow"} />
                  <span>{c.badge}</span>
                </div>
              )}

              <div>
                <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${c.highlight ? "text-indigo-200" : "text-slate-400"}`}>
                  {c.name}
                </div>
                <div className="font-display text-5xl font-extrabold mb-2">
                  {c.price}
                </div>
                <div className={`text-xs font-semibold mb-6 ${c.highlight ? "text-indigo-150" : "text-slate-500"}`}>
                  {c.duration} · {c.lessons}
                </div>

                <div className={`h-px ${c.highlight ? "bg-white/10" : "bg-slate-800"} mb-6`} />

                <ul className="space-y-4 mb-8">
                  {c.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <FaCheck className={`mt-0.5 text-xs flex-shrink-0 ${c.highlight ? "text-white" : "text-indigo-500"}`} />
                      <span className={c.highlight ? "text-indigo-50" : "text-slate-300"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                id={`course-cta-${idx}`}
                className={`block text-center font-bold py-4 rounded-2xl transition-all duration-300 ${
                  c.highlight
                    ? "bg-white text-indigo-700 hover:bg-slate-50 hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-white/5"
                    : "bg-indigo-600 text-white hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-650/15"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-xs mt-10">
          All prices include GST. Call us for customized group packages or corporate safety training options.
        </p>
      </div>
    </section>
  );
}
