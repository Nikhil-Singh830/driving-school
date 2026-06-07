import ContactSection from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact Us | Kanha Driving School Jaipur",
  description:
    "Get in touch with Kanha Driving School in Malviya Nagar, Jaipur. Call, WhatsApp, email, or fill out our quick enquiry form. We respond within 2 hours.",
};

function PageHero() {
  return (
    <div className="pt-28 pb-16 bg-slate-950 text-white text-center relative overflow-hidden">
      {/* Premium indigo pattern overlay */}
      <div className="absolute inset-0 opacity-15 animate-pulse"
        style={{ backgroundImage: `radial-gradient(circle, #4f46e5 1px, transparent 1px)`, backgroundSize: "40px 40px" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-wider mb-4">
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
          Get In Touch
          <span className="w-8 h-0.5 bg-indigo-500 inline-block" />
        </div>
        <h1 className="font-display text-5xl lg:text-6xl font-black mb-4">Contact Us</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          We are here 6 days a week. Reach us by phone call, WhatsApp, or the form below.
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
