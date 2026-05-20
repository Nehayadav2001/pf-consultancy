"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services", href: "#services",
    dropdown: [
      "PF & ESI Services", "PF Claim", "PF Death Claim",
      "Factory License", "Trade License", "Food License",
      "Payroll Outsourcing", "Labour Compliance", "KYC Update",
    ],
  },
  { label: "Why Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0B3C5D] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 opacity-90">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Aurangabad, Maharashtra, India
            </span>
            <a href="mailto:info@soniyapfesiconsultant.com" className="flex items-center gap-1.5 hover:text-green-300 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@soniyapfesiconsultant.com
            </a>
          </div>
          <div className="flex items-center gap-4 opacity-90">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Mon - Sat: 9:00 AM – 7:00 PM
            </span>
            <div className="flex items-center gap-2">
              {[
                { label: "FB", href: "#" },
                { label: "IG", href: "#" },
                { label: "YT", href: "#" },
                { label: "LI", href: "#" },
              ].map((s) => (
                <a key={s.label} href={s.href} className="hover:text-green-300 transition-colors font-bold text-[10px] w-5 h-5 border border-white/30 rounded flex items-center justify-center">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-xl shadow-slate-100/80 py-3" : "bg-white py-4 border-b border-slate-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-11 h-11 bg-[#0B3C5D] rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <div className="font-black text-[#0B3C5D] text-base leading-tight">Soniya PF ESI</div>
              <div className="font-black text-[#0F9D58] text-xs leading-tight">CONSULTANT</div>
              <div className="text-[9px] text-slate-400 tracking-widest uppercase font-semibold">Only For Your PF ESI Since 2015</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                <a
                  href={link.href}
                  className="flex items-center gap-1 px-3.5 py-2 text-slate-700 font-semibold text-sm hover:text-[#0B3C5D] transition-colors rounded-lg hover:bg-slate-50"
                >
                  {link.label}
                  {link.dropdown && (
                    <svg className="w-3.5 h-3.5 opacity-50 group-hover:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>
                {link.dropdown && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50">
                    {link.dropdown.map((item) => (
                      <a key={item} href="#services" className="block px-4 py-2.5 text-sm text-slate-600 hover:text-[#0B3C5D] hover:bg-blue-50 font-medium transition-colors">
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="tel:+919310497XXX"
            className="hidden lg:flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#0a3252] text-white font-black px-5 py-3 rounded-xl transition-all text-sm shadow-lg shadow-[#0B3C5D]/20 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <div className="text-[9px] text-blue-200 leading-none font-semibold">Call Us Now</div>
              <div>+91 93104 97XXX</div>
            </div>
          </a>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="block py-2.5 text-slate-700 font-semibold text-sm hover:text-[#0B3C5D] border-b border-slate-50" onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="tel:+919310497XXX" className="mt-3 flex items-center justify-center gap-2 bg-[#0B3C5D] text-white font-black px-5 py-3 rounded-xl text-sm">
              📞 Call Now: +91 93104 97XXX
            </a>
          </div>
        )}
      </nav>
    </>
  );
}