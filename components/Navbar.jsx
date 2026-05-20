"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home",      href: "home" },
  { label: "Services",  href: "services",
    dropdown: [
      "PF & ESI Services", "PF Claim", "PF Death Claim",
      "Factory License",   "Trade License", "Food License",
      "Payroll Outsourcing","Labour Compliance","KYC Update",
    ],
  },
  { label: "Why Us",    href: "why-us" },
  // { label: "About",     href: "why-us" },
  { label: "Reviews",   href: "testimonials" },
  { label: "Contact",   href: "contact" },
];

// ✅ This function does the actual smooth scroll with navbar offset
function goTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navbarHeight = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled,    setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen]  = useState(false);
  const [active,     setActive]      = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Highlight active link based on scroll position
      ["home","services","why-us","testimonials","contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) setActive(id);
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, id) => {
    e.preventDefault();
    goTo(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* ─── Top Info Bar ─────────────────────────────────── */}
      <div className="bg-[#0a1c45] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 opacity-85">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#0F9D58]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
              Nashik, Maharashtra, India
            </span>
            <a href="mailto:anjana.gupta@gmail.com"
               className="flex items-center gap-1.5 hover:text-[#0F9D58] transition-colors">
              <svg className="w-3.5 h-3.5 text-[#0F9D58]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              anjana.gupta@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-5 opacity-85">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#0F9D58]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Mon – Sat: 9:00 AM – 7:00 PM
            </span>
            <div className="flex items-center gap-2">
              {["FB","IG","YT","LI"].map((s) => (
                <a key={s} href="#"
                   className="hover:text-[#0F9D58] hover:border-[#0F9D58] transition-colors font-bold text-[10px] w-5 h-5 border border-white/30 rounded flex items-center justify-center">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Main Navbar ──────────────────────────────────── */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0B3C5D] shadow-2xl shadow-black/30 py-3"
                 : "bg-[#0B3C5D] py-4"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">

          {/* Logo — clicking scrolls to top */}
          <button onClick={() => goTo("home")} className="flex items-center gap-3 flex-shrink-0">
            <div className="w-11 h-11 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <div className="text-left">
              <div className="font-black text-white text-base leading-tight">Anjana PF ESI</div>
              <div className="font-black text-[#0F9D58] text-xs leading-tight tracking-wide">CONSULTANT</div>
              <div className="text-[9px] text-blue-200/70 tracking-widest uppercase font-semibold">Only For Your PF ESI Since 2015</div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                <a
                  href={`#${link.href}`}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`flex items-center gap-1 px-3.5 py-2 font-semibold text-sm rounded-lg transition-all
                    ${active === link.href
                      ? "text-white bg-white/10"
                      : "text-blue-100 hover:text-white hover:bg-white/10"
                    }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <svg className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-200"
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  )}
                </a>

                {/* Active green underline */}
                <span className={`absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#0F9D58] rounded-full transition-transform duration-200 origin-left
                  ${active === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />

                {/* Dropdown */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-[#0a1c45] rounded-xl shadow-2xl border border-white/10 py-2
                                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                                  translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
                    {link.dropdown.map((item) => (
                      <a
                        key={item}
                        href="#services"
                        onClick={(e) => handleNav(e, "services")}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-blue-200 hover:text-white hover:bg-white/8 font-medium transition-colors"
                      >
                        <span className="w-1.5 h-1.5 bg-[#0F9D58] rounded-full flex-shrink-0"/>
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Call button */}
          <a href="tel:+917028608337"
             className="hidden lg:flex items-center gap-2.5 bg-[#0F9D58] hover:bg-[#0d8c4f] text-white font-black px-5 py-3 rounded-xl transition-all text-sm shadow-lg shadow-[#0F9D58]/30 hover:-translate-y-0.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <div>
              <div className="text-[9px] text-green-200 leading-none font-semibold">Call Us Now</div>
              <div>+91 70286 08337</div>
            </div>
          </a>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden p-2 rounded-lg text-white/80 hover:bg-white/10 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
              }
            </svg>
          </button>
        </div>

        {/* ─── Mobile Menu ─────────────────────────────── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0a1c45] px-6 py-4 space-y-1 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={`#${link.href}`}
                onClick={(e) => handleNav(e, link.href)}
                className={`flex items-center gap-2 py-3 font-semibold text-sm border-b border-white/8 transition-colors
                  ${active === link.href ? "text-white" : "text-blue-200 hover:text-white"}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active === link.href ? "bg-white" : "bg-[#0F9D58]"}`}/>
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <a href="tel:+917028608337"
                 className="flex items-center justify-center gap-2 bg-[#0F9D58] hover:bg-[#0d8c4f] text-white font-black px-5 py-3 rounded-xl text-sm transition-colors">
                📞 Call Now: +91 70286 08337
              </a>
              <a href="https://wa.me/917028608337"
                 className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white font-black px-5 py-3 rounded-xl text-sm transition-colors">
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}