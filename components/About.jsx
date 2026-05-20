"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: "👥", value: 5000, suffix: "+", label: "Happy Clients" },
  { icon: "🏢", value: 2000, suffix: "+", label: "Companies Served" },
  { icon: "📅", value: 10, suffix: "+", label: "Years of Experience" },
  { icon: "🎧", value: "24/7", suffix: "", label: "Expert Support" },
];

function Counter({ value, suffix, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active || typeof value !== "number") return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      setCount(Math.floor(p * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, active]);
  return <>{typeof value === "number" ? count : value}{suffix}</>;
}

export default function StatsBanner() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#0B3C5D] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#0F9D58] rounded-full translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 divide-y lg:divide-y-0">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-4 py-10 px-6 group hover:bg-white/5 transition-colors">
              <div className="w-14 h-14 border-2 border-white/25 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:border-[#0F9D58] group-hover:scale-110 transition-all">
                {s.icon}
              </div>
              <div>
                <div className="text-4xl font-black text-white leading-tight">
                  <Counter value={s.value} suffix={s.suffix} active={active} />
                </div>
                
                <div className="text-blue-200 text-sm font-semibold mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}