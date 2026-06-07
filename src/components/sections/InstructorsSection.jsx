import { FaAward, FaCalendarAlt, FaCarSide, FaGraduationCap } from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

const instructors = [
  {
    name: "Ramesh Kumar",
    role: "Head Instructor · 14 Years Exp.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    specialty: "Highway & Defensive Driving",
    certifications: ["Govt. RTO Certified Trainer", "First Aid Specialist"],
    bio: "Ramesh is a veteran on the road, known for his calm attitude and expert highway training methods.",
  },
  {
    name: "Sunita Verma",
    role: "Senior Instructor · 9 Years Exp.",
    img: "https://images.unsplash.com/photo-1494790108755-2616b332c117?w=400&q=80",
    specialty: "Beginner & Refresher Courses",
    certifications: ["RTO Approved Instructor", "Women Safety Advocate"],
    bio: "Sunita specializes in nervous beginners and refresher training. She has successfully trained over 2,500 women drivers.",
  },
  {
    name: "Ajay Sharma",
    role: "RTO & License Expert · 10 Years Exp.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    specialty: "RTO Test Prep & Two-Wheelers",
    certifications: ["RTO Liaison Officer", "Advanced Driving Coach"],
    bio: "Ajay prepares students for the exact layout of the RTO license tests. He handles all student mock trials.",
  },
];

export default function InstructorsSection() {
  return (
    <section id="instructors" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Our Professional Team
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Learn from Certified Instructors
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            All our instructors are government RTO approved, patient, highly skilled, and committed to your safety on the road.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {instructors.map((ins, idx) => (
            <div
              key={ins.name}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Photo */}
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={ins.img}
                  alt={ins.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="bg-indigo-600 text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <FaShield className="text-[10px]" /> Verified Profile
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <FaCalendarAlt className="text-indigo-500" /> {ins.role}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                  {ins.name}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4 italic">
                  "{ins.bio}"
                </p>

                <div className="h-px bg-slate-100 my-4" />

                {/* Specialties */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                    <FaCarSide className="text-indigo-600" />
                    <span>Specialty: {ins.specialty}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ins.certifications.map((c, i) => (
                      <span
                        key={i}
                        className="bg-blue-50 text-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 border border-blue-100"
                      >
                        <FaAward className="text-blue-500" /> {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
