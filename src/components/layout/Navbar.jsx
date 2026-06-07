"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-white/95 backdrop-blur py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" id="navbar-logo">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:bg-indigo-700 transition-colors">
            K
          </div>
          <div className="leading-tight">
            <div className="font-display font-black text-slate-900 text-lg sm:text-xl tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
              Kanha
            </div>
            <div className="text-[10px] text-indigo-600 font-bold tracking-wider uppercase">
              Driving School
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l, idx) => (
            <Link
              key={l.href}
              href={l.href}
              id={`nav-link-${idx}`}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                pathname === l.href
                  ? "text-indigo-600 bg-indigo-50/70"
                  : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/50"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href={`tel:${siteConfig.phone}`}
            id="nav-phone-link"
            className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-800 hover:text-indigo-600 transition-colors"
          >
            <FaPhoneAlt className="text-indigo-600 text-xs animate-bounce" />
            {siteConfig.phone}
          </a>
          <Link
            href="/contact"
            id="nav-enroll-cta"
            className="hidden md:inline-flex bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-6 py-3 rounded-full shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/25 transition-all hover:-translate-y-0.5"
          >
            Enroll Now
          </Link>
          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            id="nav-mobile-toggle"
            className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors border border-slate-100"
            aria-label="Toggle menu"
          >
            {open ? (
              <HiX className="w-5 h-5" />
            ) : (
              <HiMenu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1.5">
            {navLinks.map((l, idx) => (
              <Link
                key={l.href}
                href={l.href}
                id={`nav-link-mobile-${idx}`}
                className={`px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  pathname === l.href
                    ? "text-indigo-600 bg-indigo-50"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                id="nav-phone-link-mobile"
                className="flex items-center gap-2.5 px-4 py-3 text-sm font-bold text-slate-800"
              >
                <FaPhoneAlt className="text-indigo-600 text-sm" />
                {siteConfig.phone}
              </a>
              <Link
                href="/contact"
                id="nav-enroll-cta-mobile"
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-3.5 rounded-2xl text-center shadow-lg shadow-indigo-600/15"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
