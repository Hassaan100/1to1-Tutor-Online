"use client";

import { FaWhatsapp } from "react-icons/fa6";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber = "447538023657",
  message = "Hello! I would like to know more about 1to1 Tutors Online.",
}: WhatsAppButtonProps) {
  // Clean phone number (strip spaces, dashes, parentheses, +)
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-[999] flex items-center">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (+44 7538 023657)"
        className="relative group flex items-center"
      >
        {/* Soft Animated Radar Wave / Pulse */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping pointer-events-none"
          aria-hidden="true"
        />

        {/* Ambient Glow */}
        <span
          className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-50! blur-md group-hover:opacity-90 group-hover:scale-110 transition duration-300 pointer-events-none"
          aria-hidden="true"
        />

        {/* Main WhatsApp Button */}
        <div className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white! shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-[0_10px_30px_rgba(37,211,102,0.65)] group-hover:-translate-y-1 active:scale-95">
          <FaWhatsapp className="text-2xl sm:text-3xl transition-transform duration-300 ease-out group-hover:rotate-12" />

          {/* Active Online Status Badge */}
          <span className="absolute top-0! right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75!" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white! shadow-xs" />
          </span>
        </div>

        {/* Professional Tooltip / Chat Prompt (Visible on desktop hover) */}
        <div className="hidden sm:flex absolute left-full ml-3.5 top-1/2 -translate-y-1/2 flex-col rounded-2xl bg-white! px-3.5 py-2! shadow-xl [border:1px_solid_#dee2e6]! border-gray-100/90 whitespace-nowrap opacity-0! -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out">
          {/* Arrow pointing left to the icon */}
          <span
            className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 bg-white! border-l border-b border-gray-100"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="text-xs font-bold text-gray-900 tracking-wide">
              Chat with us
            </span>
          </div>
          <span className="relative z-10 text-[11px] font-medium text-gray-500 mt-0.5">
            +44 7538 023657 • Online
          </span>
        </div>
      </a>
    </div>
  );
}
