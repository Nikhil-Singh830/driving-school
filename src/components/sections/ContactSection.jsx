"use client";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import { siteConfig } from "@/lib/data";

const contactCards = [
  {
    icon: <FaMapMarkerAlt className="text-lg" />,
    label: "Visit Us",
    accent: "from-[#093A6B] to-[#0d5299]",
    content: (
      <p className="text-slate-500 text-sm leading-relaxed">
        Plot No. 14, Riddhi Siddhi Nagar,
        <br />
        Near Muhana Mandi Gate No. 1,
        <br />
        Sanganer, Jaipur – 302029
      </p>
    ),
  },
  {
    icon: <FaPhoneAlt className="text-lg" />,
    label: "Call Us",
    accent: "from-[#093A6B] to-[#0d5299]",
    content: (
      <div className="flex flex-col gap-2">
        <a
          href="tel:8306630317"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#F07206] transition-colors"
        >
          <span>+91 83066 30317</span>
          <FaArrowRight className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </a>
        <a
          href="tel:9516667030"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#F07206] transition-colors"
        >
          <span>+91 95166 67030</span>
          <FaArrowRight className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </a>
      </div>
    ),
  },
  {
    icon: <FaEnvelope className="text-lg" />,
    label: "Email Us",
    accent: "from-[#093A6B] to-[#0d5299]",
    content: (
      <a
        href={`mailto:${siteConfig.email}`}
        className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#F07206] transition-colors break-all"
      >
        <span>{siteConfig.email}</span>
        <FaArrowRight className="flex-shrink-0 text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </a>
    ),
  },
  {
    icon: <FaClock className="text-lg" />,
    label: "Working Hours",
    accent: "from-[#093A6B] to-[#0d5299]",
    content: (
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-slate-700">Mon – Sat</p>
        <p className="text-sm text-slate-500">7:00 AM – 7:00 PM</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Open Now
        </span>
      </div>
    ),
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 bg-[#f8f9fb] overflow-hidden"
    >
      {/* Decorative background shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#093A6B]/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 w-[360px] h-[360px] rounded-full bg-[#F07206]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        {/* <div className="text-center mb-14 lg:mb-20">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-10 bg-[#F07206]" />
            <span className="text-[#F07206] text-xs font-bold tracking-[0.2em] uppercase">
              Get In Touch
            </span>
            <span className="h-px w-10 bg-[#F07206]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#093A6B] leading-tight mb-4">
            Contact{" "}
            <span className="relative inline-block">
              Kanha Driving School
              <svg
                aria-hidden
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 300 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 Q75 0 150 4 Q225 8 300 2"
                  stroke="#F07206"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mt-4">
            Call us, WhatsApp us, or visit our driving school for course details,
            pricing, and enrollment assistance.
          </p>
        </div> */}

        {/* ── Two-column layout: Cards + Map ── */}
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-12 items-start">

          {/* Left: Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactCards.map(({ icon, label, content }) => (
              <div
                key={label}
                className="group relative bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Accent bar */}
                {/* <span className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r from-[#093A6B] to-[#F07206] opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> */}

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-[#093A6B] text-white flex items-center justify-center mb-4 shadow-md shadow-[#093A6B]/20">
                  {icon}
                </div>

                {/* Label */}
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#F07206] mb-1">
                  {label}
                </p>

                {/* Content */}
                {content}
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/918306633017"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:col-span-2 group flex items-center justify-between gap-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="text-xl" />
                </span>
                <div className="text-left">
                  <p className="text-sm font-black">Chat on WhatsApp</p>
                  <p className="text-xs text-green-100 font-normal">
                    Quick replies · Usually within minutes
                  </p>
                </div>
              </div>
              <FaArrowRight className="text-sm opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </div>

          {/* Right: Map */}
          <div className="flex flex-col gap-4">
            {/* Map frame */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg h-72 sm:h-80 lg:h-full lg:min-h-[440px]">
              {/* Corner badge */}
              <div className="absolute top-3 left-3 z-10 bg-white text-[#093A6B] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-[#F07206]" />
                Kanha Driving School
              </div>

              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                title="Kanha Driving School Location on Google Maps"
              />
            </div>

            {/* Direction hint */}
            <a
              href="https://maps.google.com/?q=Kanha+Driving+School+Jaipur"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 border border-[#093A6B]/20 hover:border-[#093A6B] text-[#093A6B] text-sm font-semibold py-3 px-5 rounded-xl bg-white hover:bg-[#093A6B] hover:text-white transition-all duration-200 shadow-sm"
            >
              <FaMapMarkerAlt />
              <span>Get Directions on Google Maps</span>
              <FaArrowRight className="text-xs opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}