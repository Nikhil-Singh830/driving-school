import ContactSection from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact Us | Kanha Driving School Sanganer Jaipur",
  description:
    "Get in touch with Kanha Driving School in Sanganer, Jaipur. Call, WhatsApp, email, or fill out our quick enquiry form. We respond within 2 hours.",
};

function PageHero() {
  return (
    <div className="pt-28 pb-16 bg-slate-950 text-white text-center relative overflow-hidden">
      {/* Premium indigo pattern overlay */}
      <div
        className="absolute inset-0 opacity-15 animate-pulse"
        style={{
          backgroundImage: `radial-gradient(circle, #093A6B 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider mb-4">
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
          Get In Touch
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        {/* <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">Contact Us</h1> */}
        <h2 className="font-display text-5xl font-black mb-4">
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
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Call us, WhatsApp us, or visit our driving school for course details,
          pricing, and enrollment assistance.
        </p>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero />
      <ContactSection />
    </>
  );
}
