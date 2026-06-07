import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { siteConfig, navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400" id="main-footer">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-md">
              K
            </div>
            <div className="leading-tight">
              <div className="font-display font-black text-white text-lg leading-none">Kanha</div>
              <div className="text-[10px] text-indigo-500 font-bold tracking-wider uppercase">Driving School</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Jaipur's most trusted driving school. RTO-certified, student-first approach with modern dual-control training vehicles.
          </p>
          <div className="flex gap-3">
            {[
              { icon: <FaFacebookF />, href: siteConfig.socialLinks.facebook, label: "Facebook" },
              { icon: <FaInstagram />, href: siteConfig.socialLinks.instagram, label: "Instagram" },
              { icon: <FaYoutube />, href: siteConfig.socialLinks.youtube, label: "YouTube" },
            ].map((s, idx) => (
              <a
                key={s.label}
                href={s.href}
                id={`footer-social-${idx}`}
                aria-label={s.label}
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-indigo-600 flex items-center justify-center text-sm text-slate-300 hover:text-white transition-all duration-300 border border-slate-900 hover:border-indigo-500 shadow-md hover:-translate-y-0.5"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-3">
            {navLinks.map((l, idx) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  id={`footer-nav-link-${idx}`}
                  className="text-sm hover:text-indigo-400 transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
                >
                  <span className="text-indigo-600 text-xs">›</span> {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Services</h3>
          <ul className="space-y-3">
            {["Car Driving Lessons", "Two-Wheeler Training", "Defensive Driving", "LL Test Prep", "License Assistance", "Refresher Courses"].map((s, idx) => (
              <li key={s}>
                <Link
                  href="/services"
                  id={`footer-service-link-${idx}`}
                  className="text-sm hover:text-indigo-400 transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
                >
                  <span className="text-indigo-600 text-xs">›</span> {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm">
              <FaMapMarkerAlt className="text-indigo-500 mt-1 flex-shrink-0 text-base" />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.phone}`}
                id="footer-contact-phone"
                className="flex items-center gap-3 text-sm hover:text-indigo-400 transition-colors"
              >
                <FaPhoneAlt className="text-indigo-500 flex-shrink-0" />
                <span>{siteConfig.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                id="footer-contact-email"
                className="flex items-center gap-3 text-sm hover:text-indigo-400 transition-colors"
              >
                <FaEnvelope className="text-indigo-500 flex-shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <FaClock className="text-indigo-500 mt-0.5 flex-shrink-0" />
              <div>
                <p>Mon – Sat: 7:00 AM – 7:00 PM</p>
                <p>Sun: 8:00 AM – 1:00 PM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-900 bg-slate-950/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {year} Kanha Driving School. All rights reserved.</p>
          <p>
            Designed for safer roads in Jaipur, Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );
}
