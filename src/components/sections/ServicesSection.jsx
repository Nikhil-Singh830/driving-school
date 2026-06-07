import Link from "next/link";
import { services } from "@/lib/data";

export default function ServicesSection({ limit }) {
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Our Services
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Everything You Need<br />to Get on the Road
          </h2>
          <p className="text-slate-600 text-lg">
            Comprehensive driving services for every need and experience level.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((s, idx) => (
            <div
              key={s.title}
              id={`service-card-${idx}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {s.badge && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {s.badge}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">{s.desc}</p>
                <Link
                  href="/contact"
                  id={`service-enquire-${idx}`}
                  className="text-orange-500 font-bold text-sm hover:text-orange-650 flex items-center gap-1 group/link transition-colors cursor-pointer"
                >
                  Enquire Now
                  <span className="group-hover/link:translate-x-1.5 transition-transform inline-block">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {limit && (
          <div className="text-center mt-14">
            <Link
              href="/services"
              id="services-cta-view-all"
              className="inline-flex items-center gap-2 border-2 border-indigo-600 hover:bg-indigo-600 text-indigo-600 hover:text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-indigo-600/10"
            >
              View All Services →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
