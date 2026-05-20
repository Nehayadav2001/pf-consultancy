"use client";
import { useState } from "react";

// ─── Contact Form Modal ───────────────────────────────────────────────────────
function ContactModal({ onClose }) {
  const [form, setForm]       = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [status, setStatus]   = useState("idle"); // idle | sending | success | error

  const services = [
    "-- Select Service --",
    "PF & ESI Services", "PF Claim", "PF Death Claim",
    "Factory License", "Trade License", "Food License",
    "Payroll Outsourcing", "Labour Compliance", "KYC Update",
  ];

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, to: "nehaayadavv.2001@gmail.com" }),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", email: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(10,28,69,0.7)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-modal">

        {/* Header */}
        <div className="bg-[#0B3C5D] px-7 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white font-black text-xl">Send Us a Message</h2>
            <p className="text-blue-200 text-sm mt-0.5">We'll reply within 24 hours</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-7 py-6">
          {status === "success" ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-black text-[#0B3C5D] mb-2">Message Sent!</h3>
              <p className="text-slate-500 mb-6">
                Thank you! We've received your message and will get back to you within 24 hours.
              </p>
              <button
                onClick={onClose}
                className="bg-[#0B3C5D] text-white font-black px-8 py-3 rounded-xl hover:bg-[#0a3252] transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name + Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase tracking-wide">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text" name="name" required
                    value={form.name} onChange={handleChange}
                    placeholder="Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B3C5D] focus:outline-none text-sm font-medium text-slate-800 placeholder-slate-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase tracking-wide">
                    Mobile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel" name="phone" required
                    value={form.phone} onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B3C5D] focus:outline-none text-sm font-medium text-slate-800 placeholder-slate-400 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase tracking-wide">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email" name="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B3C5D] focus:outline-none text-sm font-medium text-slate-800 placeholder-slate-400 transition-colors"
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase tracking-wide">
                  Select Service <span className="text-red-500">*</span>
                </label>
                <select
                  name="service" required
                  value={form.service} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B3C5D] focus:outline-none text-sm font-medium text-slate-800 transition-colors bg-white"
                >
                  {services.map((s) => (
                    <option key={s} value={s === "-- Select Service --" ? "" : s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  name="message" rows={3}
                  value={form.message} onChange={handleChange}
                  placeholder="Describe your PF / ESI issue briefly..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#0B3C5D] focus:outline-none text-sm font-medium text-slate-800 placeholder-slate-400 transition-colors resize-none"
                />
              </div>

              {/* Error */}
              {status === "error" && (
                <p className="text-red-500 text-sm font-semibold bg-red-50 px-4 py-3 rounded-xl">
                  ❌ Something went wrong. Please try again or call us directly.
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-[#0B3C5D] hover:bg-[#0a3252] disabled:opacity-60 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-[#0B3C5D]/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm"
              >
                {status === "sending" ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    Send Message to Anjana
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400 font-medium">
                📧 Message will be sent to <span className="text-[#0B3C5D] font-black">nehaayadavvv.2001@gmail.com</span>
              </p>
            </form>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.93) translateY(16px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        .animate-modal { animation: modal-in 0.25s ease-out both; }
      `}</style>
    </div>
  );
}

// ─── CTA Bar ─────────────────────────────────────────────────────────────────
export function CTABar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="bg-[#f8faff] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-[#0B3C5D] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-[#0B3C5D]/20">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-black text-xl">Need Expert Help with PF or Compliance?</div>
                <div className="text-blue-200 text-sm mt-0.5">Contact us today & get hassle-free solutions for all your PF & ESI needs.</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {/* ✅ Opens the contact modal */}
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 bg-white text-[#0B3C5D] font-black px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-all text-sm shadow-lg hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Contact Us Now
              </button>

              <a
                href="tel:+917028608337"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white/30 text-white font-black px-6 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +91 70286 08337
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      {showModal && <ContactModal onClose={() => setShowModal(false)} />}
    </>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
export function Footer() {
  const [showModal, setShowModal] = useState(false);

  const footerServices = [
    "PF & ESI Services", "PF Claim", "PF Death Claim",
    "Factory License", "Payroll Outsourcing", "Labour Compliance",
  ];
  const quickLinks = [
    { label: "Home",        id: "home" },
    { label: "Services",    id: "services" },
    { label: "Why Choose Us", id: "why-us" },
    { label: "Reviews",     id: "testimonials" },
    { label: "Contact Us",  id: "contact" },
  ];

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#0a1c45] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-4 gap-10">

            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-black text-white text-lg">Anjana PF ESI</div>
                  <div className="text-[10px] text-[#0F9D58] tracking-widest uppercase font-black">CONSULTANT</div>
                  <div className="text-[9px] text-blue-300/70 tracking-widest uppercase">Since 2015</div>
                </div>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed mb-5">
                Trusted EPFO, PF & ESI consultancy providing hassle-free solutions for individuals and businesses across India.
              </p>
              <div className="flex gap-2">
                {["FB","𝕏","📷","in"].map((s) => (
                  <a key={s} href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0F9D58] transition-colors text-sm font-bold">
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Our Services</h4>
              <ul className="space-y-2.5">
                {footerServices.map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => goTo("services")}
                      className="text-blue-200 hover:text-white text-sm transition-colors flex items-center gap-1.5 text-left"
                    >
                      <span className="w-1 h-1 bg-[#0F9D58] rounded-full flex-shrink-0"/>
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => goTo(l.id)}
                      className="text-blue-200 hover:text-white text-sm transition-colors flex items-center gap-1.5 text-left"
                    >
                      <span className="w-1 h-1 bg-[#0F9D58] rounded-full flex-shrink-0"/>
                      {l.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => setShowModal(true)}
                    className="text-blue-200 hover:text-white text-sm transition-colors flex items-center gap-1.5 text-left"
                  >
                    <span className="w-1 h-1 bg-[#0F9D58] rounded-full flex-shrink-0"/>
                    Send Email
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
              <ul className="space-y-4 mb-6">
                {[
                  { icon: "📍", text: "Nashik, Maharashtra, India" },
                  { icon: "📧", text: "anjana.gupta@gmail.com", href: "mailto:anjana.gupta@gmail.com" },
                  { icon: "📞", text: "+91 70286 08337", href: "tel:+917028608337" },
                  { icon: "🕐", text: "Mon – Sat: 9:00 AM – 7:00 PM" },
                ].map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-blue-200">
                    <span className="mt-0.5 flex-shrink-0">{c.icon}</span>
                    {c.href
                      ? <a href={c.href} className="hover:text-white transition-colors">{c.text}</a>
                      : <span>{c.text}</span>
                    }
                  </li>
                ))}
              </ul>
              {/* Email CTA in footer */}
              <button
                onClick={() => setShowModal(true)}
                className="w-full flex items-center justify-center gap-2 bg-[#0F9D58] hover:bg-[#0d8c4f] text-white font-black px-4 py-3 rounded-xl text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-[#0F9D58]/20"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Send Us a Message
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-blue-300 text-xs">
            <span>© {new Date().getFullYear()} Anjana PF ESI Consultant. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {showModal && <ContactModal onClose={() => setShowModal(false)} />}
    </>
  );
}