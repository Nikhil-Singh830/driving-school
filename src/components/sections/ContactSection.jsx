"use client";
import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaCheckCircle, FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { siteConfig } from "@/lib/data";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider mb-4">
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
            Contact Us
            <span className="w-8 h-0.5 bg-indigo-600 inline-block" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-slate-600 text-lg">Fill in the form below or reach us directly. We respond within 2 hours.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: <FaMapMarkerAlt />, label: "Visit Us", value: siteConfig.address },
              { icon: <FaPhoneAlt />, label: "Call Us", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
              { icon: <FaEnvelope />, label: "Email Us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { icon: <FaClock />, label: "Working Hours", value: "Mon – Sat: 7:00 AM – 7:00 PM\nSun: 8:00 AM – 1:00 PM" },
            ].map((item, idx) => (
              <div key={item.label} id={`contact-info-card-${idx}`} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:border-indigo-200 transition-colors">
                <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-slate-800 font-semibold hover:text-indigo-600 transition-colors text-sm">{item.value}</a>
                  ) : (
                    <p className="text-slate-800 font-semibold text-sm whitespace-pre-line">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Hi! I want to enroll at Kanha Driving School.`}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-chat"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-green-500/20"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-slate-50 rounded-3xl p-8 border border-slate-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center animate-fade-in">
                <FaCheckCircle className="text-5xl text-indigo-600 mb-4 animate-bounce" />
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">Message Received!</h3>
                <p className="text-slate-600 text-sm">Thanks {form.name}! We will contact you on {form.phone} within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      id="name-input"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Phone Number *</label>
                    <input
                      id="phone-input"
                      name="phone"
                      required
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    id="email-input"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor="course-select" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Interested In</label>
                  <select
                    id="course-select"
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  >
                    <option value="">Select a course...</option>
                    <option>Starter Pack (₹2,999)</option>
                    <option>Elite Program (₹5,499)</option>
                    <option>Premium Mastery (₹8,999)</option>
                    <option>Two-Wheeler Training</option>
                    <option>Refresher Course</option>
                    <option>Just enquiring</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message-textarea" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    id="message-textarea"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any questions or preferred schedule..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  id="contact-form-submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-indigo-650/15 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  Send Enquiry <FaArrowRight className="text-xs" />
                </button>
                <p className="text-xs text-slate-400 text-center">We never share your info. Expect an expert callback within 2 hours.</p>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div id="contact-map-container" className="mt-12 rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-80 sm:h-96 relative">
          <iframe
            src={siteConfig.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kanha Driving School Location Map"
          />
        </div>
      </div>
    </section>
  );
}
