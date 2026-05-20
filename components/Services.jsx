"use client";

const services = [
  { icon: "📋", title: "PF & ESI Services", desc: "Complete PF & ESI registration, compliance and management for employers and employees.", color: "bg-[#0B3C5D]" },
  { icon: "💰", title: "PF Claim & Death Claim", desc: "Fast PF withdrawal & death claim processing with 98% success rate.", color: "bg-[#0F9D58]" },
  { icon: "🏭", title: "Factory & Pollution License", desc: "Factory license, pollution license & fire license registration assistance.", color: "bg-[#0B3C5D]" },
  { icon: "🍽️", title: "Food & Trade License", desc: "Food license, trade license, PSARA license & APDA registration.", color: "bg-[#0F9D58]" },
  { icon: "🌐", title: "IEC & Spice Board", desc: "IEC registration, Spice Board, Tea Board & Gem Portal registration.", color: "bg-[#0B3C5D]" },
  { icon: "👷", title: "Payroll Outsourcing", desc: "Complete payroll management, Labour Welfare Fund & Professional Tax.", color: "bg-[#0F9D58]" },
  { icon: "🏪", title: "Shop & Establishment", desc: "Shop & Establishment registration and renewal across Maharashtra.", color: "bg-[#0B3C5D]" },
  { icon: "📝", title: "Tender Filing", desc: "Government tender filing, ice gate, spa registration & contract labour license.", color: "bg-[#0F9D58]" },
  { icon: "🔄", title: "KYC & UAN Update", desc: "Aadhaar, PAN, Bank KYC updates & UAN activation for smooth PF operations.", color: "bg-[#0B3C5D]" },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-8 bg-[#0B3C5D]" />
            <span className="text-[#0B3C5D] text-xs font-black tracking-widest uppercase">What We Offer</span>
            <div className="h-px w-8 bg-[#0B3C5D]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0B3C5D] mb-4">Our Services</h2>
          <div className="w-16 h-1 bg-[#0F9D58] rounded-full mx-auto mb-5" />
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Complete PF, ESI & Labour Compliance solutions under one roof
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-2xl hover:shadow-[#0B3C5D]/10 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0B3C5D]/0 to-[#0B3C5D]/0 group-hover:from-[#0B3C5D]/2 group-hover:to-[#0F9D58]/3 transition-all duration-300" />
              <div className={`relative w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {s.icon}
              </div>
              <h3 className="relative text-lg font-black text-[#0B3C5D] mb-2">{s.title}</h3>
              <p className="relative text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              <div className="relative mt-4 flex items-center gap-1 text-[#0F9D58] text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity translate-x-0 group-hover:translate-x-1 duration-300">
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contact" className="inline-flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#0a3252] text-white font-black px-8 py-4 rounded-xl transition-all shadow-lg shadow-[#0B3C5D]/20 hover:shadow-xl hover:-translate-y-0.5">
            View All Services
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}