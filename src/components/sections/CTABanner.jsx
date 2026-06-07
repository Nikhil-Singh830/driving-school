import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { siteConfig } from "@/lib/data";

export default function CTABanner() {
  return (
    <section id="cta-banner" className="relative py-20 overflow-hidden bg-gradient-to-r from-indigo-600 to-indigo-800">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
          Ready to Get Your Driving Licence?
        </h2>
        <p className="text-indigo-100 text-lg mb-8 max-w-xl mx-auto">
          Join thousands of safe, confident drivers who trained with Kanha Driving School. Enroll today — limited slots available!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            id="cta-banner-enroll"
            className="inline-flex items-center justify-center bg-white text-indigo-600 font-extrabold px-8 py-4 rounded-full text-base hover:bg-slate-50 transition-all shadow-xl hover:-translate-y-0.5"
          >
            Enroll Now →
          </Link>
          <a
            href={`tel:${siteConfig.phone}`}
            id="cta-banner-phone"
            className="inline-flex items-center justify-center bg-indigo-900 hover:bg-indigo-950 text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:-translate-y-0.5 gap-2.5 border border-indigo-900"
          >
            <FaPhoneAlt className="text-sm" /> {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
