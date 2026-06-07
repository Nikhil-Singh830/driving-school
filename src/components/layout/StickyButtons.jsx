import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { siteConfig } from "@/lib/data";

export default function StickyButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3.5 md:hidden">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=Hi! I'm interested in joining Kanha Driving School.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        id="sticky-whatsapp"
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-lg shadow-green-500/40 text-white transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* Call */}
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label="Call us"
        id="sticky-call"
        className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-600/40 text-white transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <FaPhoneAlt className="w-5 h-5 animate-pulse" />
      </a>
    </div>
  );
}
