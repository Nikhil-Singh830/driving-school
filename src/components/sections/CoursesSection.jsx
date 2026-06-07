"use client";

import Link from "next/link";
import { FaCheck, FaStar, FaArrowRight } from "react-icons/fa";
import { courses } from "@/lib/data";

export default function CoursesSection() {
  return (
    <section
      id="courses"
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Subtle background texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(9,58,107,0.06),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#093A6B]/20 to-transparent"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="text-center mb-14 lg:mb-20">
          {/* <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-10 bg-[#F07206]" />
            <span className="text-[#F07206] text-xs font-bold tracking-[0.2em] uppercase">
              Courses & Pricing
            </span>
            <span className="h-px w-10 bg-[#F07206]" />
          </div> */}

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#093A6B] leading-tight mb-4">
            Transparent Pricing,{" "}
            <span className="relative inline-block whitespace-nowrap">
              No Hidden Charges
              <svg
                aria-hidden
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 260 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 Q65 0 130 4 Q195 8 260 2"
                  stroke="#F07206"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mt-4">
            Choose a plan that fits your timeline and learning goals. Every
            course includes hands-on training with certified instructors.
          </p>
        </div>

        {/* ── Course Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {courses.map((c, idx) => (
            <div
              key={c.name}
              id={`course-card-${idx}`}
              className={`relative flex flex-col rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 ${
                c.highlight
                  ? "bg-[#093A6B] border-[#093A6B] shadow-2xl shadow-[#093A6B]/25"
                  : "bg-white border-slate-200 shadow-sm hover:shadow-xl hover:border-[#093A6B]/30"
              }`}
            >
              {/* Top accent stripe */}
              {c.highlight && (
                <div className="h-1.5 w-full bg-gradient-to-r from-[#F07206] via-orange-400 to-[#F07206]" />
              )}

              {/* Badge */}
              {c.badge && (
                <div
                  id={`course-badge-${idx}`}
                  className="absolute top-5 right-5 inline-flex items-center gap-1.5 bg-[#F07206] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg shadow-orange-500/30"
                >
                  <FaStar className="text-[8px]" />
                  {c.badge}
                </div>
              )}

              <div className="flex flex-col flex-1 p-7 sm:p-8">
                {/* Course name tag */}
                <span
                  className={`inline-block text-[10px] font-black uppercase tracking-[0.18em] mb-4 px-3 py-1 rounded-full w-fit ${
                    c.highlight
                      ? "bg-white/10 text-orange-300"
                      : "bg-[#093A6B]/8 text-[#093A6B]"
                  }`}
                >
                  {c.name}
                </span>

                {/* Price */}
                <div className="mb-1">
                  <span
                    className={`text-5xl sm:text-6xl font-black leading-none tracking-tight ${
                      c.highlight ? "text-white" : "text-[#093A6B]"
                    }`}
                  >
                    {c.price}
                  </span>
                </div>

                {/* Duration & lessons */}
                <p
                  className={`text-sm font-semibold mb-6 ${
                    c.highlight ? "text-blue-200" : "text-slate-400"
                  }`}
                >
                  {c.duration} · {c.lessons}
                </p>

                {/* Divider */}
                <div
                  className={`h-px mb-6 ${
                    c.highlight ? "bg-white/10" : "bg-slate-100"
                  }`}
                />

                {/* Features */}
                <ul className="space-y-3.5 mb-8 flex-1">
                  {c.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <span
                        className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                          c.highlight
                            ? "bg-white/15 text-white"
                            : "bg-[#F07206]/10 text-[#F07206]"
                        }`}
                      >
                        <FaCheck className="text-[8px]" />
                      </span>
                      <span
                        className={
                          c.highlight ? "text-blue-50/90" : "text-slate-600"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  id={`course-cta-${idx}`}
                  className={`group flex items-center justify-center gap-2 font-bold py-4 px-6 rounded-2xl transition-all duration-200 active:scale-[0.98] shadow-md ${
                    c.highlight
                      ? "bg-[#F07206] hover:bg-orange-500 text-white shadow-orange-500/30 hover:shadow-orange-500/50"
                      : "bg-[#093A6B] hover:bg-[#0d5299] text-white shadow-[#093A6B]/20 hover:shadow-[#093A6B]/35"
                  }`}
                >
                  <span>Get Started</span>
                  <FaArrowRight className="text-xs opacity-70 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer note ── */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <FaCheck className="text-emerald-500 text-[10px]" />
            All prices include GST
          </span>
          <span className="hidden sm:block text-slate-200">·</span>
          <span className="text-xs text-slate-400 text-center">
            Call us for customised group packages or corporate safety training
          </span>
        </div>
      </div>
    </section>
  );
}
