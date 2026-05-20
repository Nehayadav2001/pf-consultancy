"use client";
import { useState } from "react";

const testimonials = [
  {
    stars: 5,
    text: "PF Consultant helped us in PF registration and monthly compliance. Very professional and reliable service!",
    name: "Rahul Sharma",
    role: "CEO, Tech Solutions Pvt. Ltd.",
    emoji: "👨‍💼",
  },
  {
    stars: 5,
    text: "Their team is very knowledgeable. They resolved our PF & pension issues quickly. Highly recommended!",
    name: "Priya Mehta",
    role: "HR Manager, ABC Industries",
    emoji: "👩‍💼",
  },
  {
    stars: 5,
    text: "Excellent support for UAN activation and PF withdrawal. Smooth process and great communication.",
    name: "Vikas Singh",
    role: "Business Owner",
    emoji: "👨‍🏭",
  },
  {
    stars: 5,
    text: "Transparent pricing, quick turnaround, and expert guidance. I'm very happy with the service.",
    name: "Anita Desai",
    role: "Freelancer",
    emoji: "👩‍💻",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const visible = 3;

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(testimonials.length - visible, c + 1));

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-[#0f2557] mb-3">What Our Clients Say</h2>
          <div className="w-16 h-1 bg-[#0f2557] rounded-full mx-auto" />
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(calc(-${current * (100 / visible)}% - ${current * 8}px))` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="min-w-[calc(33.333%-16px)] bg-[#f8faff] rounded-3xl p-6 border border-slate-100 hover:shadow-xl hover:shadow-blue-900/8 transition-all duration-300 flex-shrink-0">
                  <div className="flex text-amber-400 text-lg mb-4">{"★".repeat(t.stars)}</div>
                  <p className="text-slate-600 leading-relaxed text-sm mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="w-10 h-10 bg-[#0f2557]/10 rounded-full flex items-center justify-center text-xl">{t.emoji}</div>
                    <div>
                      <div className="font-bold text-[#0f2557] text-sm">{t.name}</div>
                      <div className="text-slate-400 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <button
            onClick={prev}
            disabled={current === 0}
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-md hover:bg-[#0f2557] hover:text-white hover:border-[#0f2557] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            disabled={current >= testimonials.length - visible}
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-md hover:bg-[#0f2557] hover:text-white hover:border-[#0f2557] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
