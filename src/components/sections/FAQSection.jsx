"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { faqs } from "@/lib/data";

function FAQItem({ q, a, open, onClick, itemId }) {
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? "border-indigo-200 bg-indigo-50/30" : "border-slate-200/80 bg-white hover:border-slate-300"
      }`}
    >
      <button
        onClick={onClick}
        id={itemId}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 cursor-pointer"
      >
        <span className={`font-bold text-base sm:text-lg transition-colors ${open ? "text-indigo-700" : "text-slate-900"}`}>
          {q}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs transition-all duration-300 ${
            open ? "bg-indigo-600 text-white rotate-180" : "bg-slate-100 text-slate-600"
          }`}
        >
          <FaChevronDown />
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 animate-fade-in">
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            FAQ
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-lg">Everything you need to know before you start.</p>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              itemId={`faq-item-trigger-${i}`}
              q={item.q}
              a={item.a}
              open={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-10">
          Still have questions?{" "}
          <a href="/contact" id="faq-contact-redirect" className="text-indigo-600 font-semibold hover:underline">
            Contact us directly →
          </a>
        </p>
      </div>
    </section>
  );
}
