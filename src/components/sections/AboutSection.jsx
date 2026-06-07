import Link from "next/link";
import { FaAward, FaCar, FaUserTie, FaMapMarkerAlt } from "react-icons/fa";

export default function AboutSection({ compact = false }) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80"
                alt="Student driver with instructor at Kanha Driving School"
                className="rounded-3xl shadow-xl w-full h-64 object-cover border border-slate-100"
              />
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
                alt="Modern training car with dual controls"
                className="rounded-3xl shadow-xl w-full h-64 object-cover mt-10 border border-slate-100"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-6 bg-indigo-600 text-white rounded-2xl px-6 py-4.5 shadow-xl border border-indigo-500">
              <div className="font-display text-3xl font-extrabold">15+</div>
              <div className="text-xs font-bold uppercase tracking-wider opacity-90">Years of Safety</div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
              About Kanha Driving School
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Shaping Safe & Confident<br />Drivers Since 2011
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-5">
              Kanha Driving School was founded with a single commitment — to deliver premium, structured, and safety-focused driving instruction in Jaipur. Over the past 15 years, we have successfully trained more than 12,000 students using our personalized, student-first curriculum.
            </p>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Whether you are a beginner sitting behind the wheel for the first time or an experienced driver looking to polish your defensive driving skills, our certified trainers provide a stress-free environment. We are approved by the Rajasthan RTO and maintain the highest safety standard with our dual-control training vehicles.
            </p>

            {/* Mini highlights */}
            <div className="grid grid-cols-2 gap-5 mb-8">
              {[
                { icon: <FaAward className="text-indigo-600 text-lg" />, text: "Govt. RTO Approved" },
                { icon: <FaCar className="text-indigo-600 text-lg" />, text: "15+ Modern Vehicles" },
                { icon: <FaUserTie className="text-indigo-600 text-lg" />, text: "30+ Expert Trainers" },
                { icon: <FaMapMarkerAlt className="text-indigo-600 text-lg" />, text: "Serving Across Jaipur" },
              ].map((item, idx) => (
                <div key={idx} id={`about-highlight-${idx}`} className="flex items-center gap-3 text-sm text-slate-700 font-semibold bg-slate-50 p-3.5 rounded-xl border border-slate-100/50">
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {!compact && (
              <Link
                href="/about"
                id="about-cta-learn-more"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white font-bold px-7 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-indigo-600/20"
              >
                Learn More About Us →
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
