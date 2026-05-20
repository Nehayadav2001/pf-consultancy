"use client";

export function CTABar() {
  return (
    <section id="contact" className="bg-[#f8faff] border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#0f2557] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-blue-900/20">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-white font-black text-xl">Need Expert Help with PF or Compliance?</div>
              <div className="text-blue-200 text-sm mt-0.5">Contact us today & get hassle-free solutions for all your PF needs.</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 bg-white text-[#0f2557] font-bold px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-sm shadow-lg"
            >
              Contact Us Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-white/30 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a1c45] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <div className="font-black text-white text-lg">PF Consultant</div>
                <div className="text-[10px] text-blue-300 tracking-widest uppercase">EPFO & PF Experts</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              Trusted EPFO & PF consultancy providing hassle-free solutions for individuals and businesses across India.
            </p>
            <div className="flex gap-3">
              {["facebook", "twitter", "instagram", "linkedin"].map((s) => (
                <a key={s} href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors text-sm">
                  {s === "facebook" ? "f" : s === "twitter" ? "𝕏" : s === "instagram" ? "📷" : "in"}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2.5">
              {["PF Registration", "UAN Activation", "PF Withdrawal", "Pension Services", "KYC Update", "PF Compliance"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-blue-200 hover:text-white text-sm transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-blue-400 rounded-full" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Home", "About Us", "Why Choose Us", "Blog", "FAQ", "Contact Us"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-blue-200 hover:text-white text-sm transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-blue-400 rounded-full" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              {[
                { icon: "📍", text: "123 Business Park, New Delhi, India" },
                { icon: "📧", text: "info@pfconsultant.com" },
                { icon: "📞", text: "+91 98765 43210" },
                { icon: "🕐", text: "Mon - Sat: 9:00 AM – 7:00 PM" },
              ].map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-blue-200">
                  <span className="mt-0.5">{c.icon}</span>
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-blue-300 text-xs">
          <span>© {new Date().getFullYear()} PF Consultant. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
