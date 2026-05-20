"use client";
import { useState } from "react";

// Pre-filled WhatsApp message — exactly like the screenshot but with Anjana's details
const PHONE = "918830119562"; // +91 70286 08337 (from screenshot, no + or spaces)

const MESSAGE = `Hi Anjana PF ESI Consultants

Greetings, Thanks for associating with us. It shows your immense faith on us and our services:-
*PF & ESI | PF Claim | Pf Death Claim | Factory License| Pollution License| Fire License | Food License | Apda | IEC | Spice Board | Tea Board | Trade License | PSARA License| Gem Portal Registration| Ice Gate | Spa Registration| Tender Filing| Payroll Outsourcing | Labour Welfare Fund | Shop and Establishment | Professional Tax| Contract Labour License

ANJANA PF ESI CONSULTANT
https://pf-consultancy.vercel.app/`;

const WA_URL = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-[#25D366] text-white rounded-full shadow-2xl shadow-green-400/40 hover:shadow-green-400/60 transition-all duration-300 hover:-translate-y-1"
      style={{ padding: hovered ? "10px 20px 10px 14px" : "12px" }}
    >
      {/* Pulse ring animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />

      {/* WhatsApp SVG icon */}
      <svg className="w-7 h-7 flex-shrink-0 relative z-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.558 4.112 1.532 5.836L.057 23.804l6.124-1.606A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.37l-.36-.214-3.733.979 1.001-3.656-.235-.376A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
      </svg>

      {/* Expand label on hover */}
      <span
        className="font-bold text-sm whitespace-nowrap overflow-hidden transition-all duration-300 relative z-10"
        style={{ maxWidth: hovered ? "130px" : "0", opacity: hovered ? 1 : 0 }}
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}