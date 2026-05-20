"use client";
import { useState, useEffect } from "react";

const words = ["Trusted", "Fast", "Expert", "Reliable"];
const highlights = [
  "PF & ESI Services",
  "PF Claim & Death Claim",
  "Factory & Trade License",
  "Payroll Outsourcing",
  "Labour Compliance",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [vis, setVis] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setVis(false);
      setTimeout(() => { setIdx((i) => (i + 1) % words.length); setVis(true); }, 280);
    }, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-[#f0f4ff] via-white to-[#e8f4ed] overflow-hidden min-h-[88vh] flex items-center">
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #0B3C5D 1px, transparent 0)", backgroundSize: "38px 38px" }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0B3C5D]/6 rounded-full -translate-y-1/3 translate-x-1/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#0F9D58]/6 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div className="space-y-7" style={{ animation: "fadein 0.75s ease-out both" }}>
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-[#0B3C5D]" />
              <span className="text-[#0B3C5D] text-xs font-black tracking-[0.18em] uppercase">Trusted PF & ESI Consultancy Since 2015</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-black text-[#0B3C5D] leading-[1.06] tracking-tight">
              <span
                className="text-[#0F9D58] inline-block transition-all duration-300"
                style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(-10px)" }}
              >
                {words[idx]}
              </span>{" "}
              EPFO & PF
              <br />
              <span className="text-slate-800">Consultancy</span>
              <br />
              <span className="relative">
                Services
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 250 10" fill="none">
                  <path d="M2 7 Q62 2 125 7 Q188 12 248 7" stroke="#0F9D58" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              End-to-end solutions for <strong className="text-[#0B3C5D]">PF, ESI, Factory License, Trade License, Payroll</strong> & all Labour Compliance needs. Hassle-free & professional services across India.
            </p>

            <div className="flex flex-wrap gap-5">
              {[{ icon: "🛡️", t: "100%", s: "Compliance" }, { icon: "⚡", t: "Fast &", s: "Reliable" }, { icon: "👩‍💼", t: "Expert", s: "Support" }].map((f) => (
                <div key={f.t} className="flex items-center gap-2.5">
                  <div className="w-11 h-11 bg-[#0B3C5D]/10 rounded-xl flex items-center justify-center text-xl">{f.icon}</div>
                  <div>
                    <div className="font-black text-[#0B3C5D] text-sm">{f.t}</div>
                    <div className="text-slate-500 text-xs">{f.s}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#booking" className="inline-flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#0a3252] text-white font-black px-7 py-4 rounded-xl transition-all shadow-lg shadow-[#0B3C5D]/25 hover:shadow-xl hover:-translate-y-0.5 text-sm">
                Book Consultation
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
              <a href="#services" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0B3C5D] font-black px-7 py-4 rounded-xl border-2 border-[#0B3C5D]/20 hover:border-[#0B3C5D]/50 transition-all text-sm">
                Our Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <div className="flex -space-x-2">
                {["👩", "👨", "👩‍💼"].map((e, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0B3C5D]/10 to-[#0F9D58]/10 border-2 border-white flex items-center justify-center text-sm shadow-sm">{e}</div>
                ))}
              </div>
              <div>
                <div className="flex text-amber-400 text-sm">★★★★★</div>
                <p className="text-xs text-slate-600 font-semibold">Trusted by <strong>5,000+</strong> clients across India</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="relative bg-gradient-to-b from-[#dce8f5] to-[#e8f4ed] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#0B3C5D]/15 min-h-[440px] flex items-end justify-center">
                <img
                  src="/images/hero-woman.png"
                  alt="Soniya - PF ESI Expert"
                  className="relative z-10 h-[430px] w-auto object-contain object-bottom"
                  onError={(e) => { e.target.style.display = "none"; document.getElementById("hf").style.display = "flex"; }}
                />
                <div id="hf" className="hidden absolute inset-0 items-center justify-center flex-col gap-3 text-[#0B3C5D] p-6 text-center">
                  <div className="text-8xl">👩‍💼</div>
                  <div className="bg-white/80 rounded-xl p-4 text-sm font-semibold text-slate-600">
                    Add photo at:<br /><code className="text-[#0B3C5D]">/public/images/hero-woman.png</code>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-[#0B3C5D] text-white rounded-2xl shadow-xl p-4 text-center" style={{ animation: "float 3.5s ease-in-out infinite" }}>
                <div className="font-black text-2xl">10+</div>
                <div className="text-xs text-blue-200 font-semibold">Yrs Experience</div>
              </div>

              <div className="absolute bottom-8 -left-6 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 w-52" style={{ animation: "floatslow 4.5s ease-in-out infinite" }}>
                <div className="font-black text-[#0B3C5D] text-sm mb-2.5">We Simplify PF<br /><span className="text-slate-500 font-semibold text-xs">You Focus on Growth</span></div>
                <ul className="space-y-1.5">
                  {highlights.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-[11px] text-slate-600 font-semibold">
                      <span className="w-3.5 h-3.5 bg-[#0F9D58] rounded-full flex-shrink-0 flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadein { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:none; } }
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
        @keyframes floatslow { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-5px); } }
      `}</style>
    </section>
  );
}