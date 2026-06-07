import Link from "next/link";
import Image from "next/image";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { stats } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#093A6B] pt-28 lg:pt-36 pb-20">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-orange-200 rounded-full px-5 py-2 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Jaipur's Trusted Driving School
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              Learn Driving
              <span className="block text-orange-400">
                With Confidence
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Professional driving lessons, licence assistance,
              experienced instructors and flexible schedules designed
              for beginners and experienced learners.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-650 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-orange-500/20 transition-all hover:-translate-y-1 cursor-pointer"
              >
                Book Free Demo
                <FaArrowRight />
              </Link>

              <Link
                href="/courses"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-semibold backdrop-blur-sm transition-all hover:-translate-y-1"
              >
                View Courses
              </Link>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-200 justify-center lg:justify-start">
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-orange-500" />
                RTO Certified
              </span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-orange-500" />
                Dual Control Cars
              </span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-orange-500" />
                Licence Support
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-orange-500/15 blur-3xl rounded-full"></div>

            <Image
              src="/gallery/8.jpeg"
              alt="Kanha Driving School"
              width={700}
              height={500}
              priority
              className="relative z-10 w-full max-w-2xl drop-shadow-2xl"
            />

          </div>
        </div>
      </div>
    </section>
  );
}