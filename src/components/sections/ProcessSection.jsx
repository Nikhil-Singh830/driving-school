import { FaUserPlus, FaBookOpen, FaCar, FaRoad, FaIdCard } from "react-icons/fa6";

const steps = [
  {
    num: "01",
    title: "Enroll & Documentation",
    desc: "Sign up for your preferred batch. We handle all your Learner's Licence (LL) applications, document verification, and RTO slot bookings.",
    icon: FaUserPlus,
  },
  {
    num: "02",
    title: "Theory & Simulator Prep",
    desc: "Learn traffic laws, road signs, and safe driving protocols through interactive sessions. Get ready for your RTO written test with our mock papers.",
    icon: FaBookOpen,
  },
  {
    num: "03",
    title: "Basic Controls Training",
    desc: "Get behind the wheel in a controlled environment. Master clutch control, steering precision, gear shifting, and braking with a dual-control vehicle.",
    icon: FaCar,
  },
  {
    num: "04",
    title: "On-Road Practical Lessons",
    desc: "Take on Jaipur's traffic confidently with an instructor by your side. Practice highway cruising, busy market navigation, and complex parking styles.",
    icon: FaRoad,
  },
  {
    num: "05",
    title: "RTO Driving Test",
    desc: "Pass your final RTO driving test on our course with guidance from our documentation experts. Get your official driving licence sent straight home!",
    icon: FaIdCard,
  },
];

export default function ProcessSection() {
  return (
    <section id="training-process" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Our Training Process
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            How We Turn You into a Confident Driver
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Our systematic, step-by-step curriculum is designed to guide you smoothly from a complete beginner to a licensed driver.
          </p>
        </div>

        {/* Timeline Desktop */}
        <div className="hidden lg:block relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-indigo-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex flex-col items-center text-center group">
                  {/* Step bubble */}
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-indigo-600 text-3xl mb-6 relative group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 hover:scale-105">
                    <Icon className="transition-transform group-hover:scale-110" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-sm">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xs px-2">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Mobile/Tablet */}
        <div className="lg:hidden relative pl-8 sm:pl-12 border-l-2 border-indigo-100 space-y-12 max-w-lg mx-auto">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative group">
                {/* Step indicator dot */}
                <div className="absolute -left-14 sm:-left-[76px] top-0 w-12 h-12 rounded-xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-indigo-600 text-xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <Icon />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center border border-white">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-2 group-hover:text-indigo-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
