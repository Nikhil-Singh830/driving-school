import { FaAward, FaCar, FaCalendarAlt, FaFileContract, FaShieldAlt, FaUserCheck } from "react-icons/fa";
import { features } from "@/lib/data";

const iconMap = {
  FaAward: FaAward,
  FaCar: FaCar,
  FaCalendarAlt: FaCalendarAlt,
  FaFileContract: FaFileContract,
  FaShieldAlt: FaShieldAlt,
  FaUserCheck: FaUserCheck,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Why Choose Us
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The Kanha Advantage
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            We don't just teach driving — we build responsible, confident drivers for life.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const IconComponent = iconMap[f.icon] || FaAward;
            return (
              <div
                key={f.title}
                id={`feature-card-${idx}`}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100/80 hover:shadow-xl hover:border-orange-200 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 group-hover:bg-orange-500 group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all duration-300">
                  <IconComponent className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
