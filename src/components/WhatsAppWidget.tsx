"use client";

import React, { useEffect, useState } from "react";
import { COMPANY_INFO } from "@/data/siteContent";

export function WhatsAppWidget() {
  const [compactOnMobile, setCompactOnMobile] = useState(false);

  // Prevent covering the contact form submit button on narrow mobile screens
  useEffect(() => {
    const target = document.getElementById("contact-submit-btn");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        setCompactOnMobile(isVisible);
      },
      { threshold: 0.1 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with WORLD BUILDING at ${COMPANY_INFO.phoneDisplay}`}
      className={`fixed z-40 right-4 sm:right-6 transition-all duration-300 ${
        compactOnMobile
          ? "bottom-3 sm:bottom-6 scale-90 sm:scale-100 opacity-85 sm:opacity-100"
          : "bottom-4 sm:bottom-6"
      }`}
    >
      <div className="animate-float-slow flex items-center gap-3 rounded-2xl border border-[#FF2020] bg-black/80 px-3.5 py-2.5 sm:px-4 sm:py-3 text-white backdrop-blur-xl shadow-[0_14px_35px_rgba(0,0,0,0.85),0_0_24px_rgba(255,32,32,0.45)] hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(255,32,32,0.75)]">
        {/* Standard WhatsApp SVG Icon */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-[#25D366]/15">
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="h-5 w-5 text-[#25D366]"
            aria-hidden="true"
          >
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.76 12.76 0 0 0 6.33 1.67h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.73 12.73 0 0 0 16.01 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.6 10.6 0 0 1-1.63-5.67c0-5.85 4.76-10.62 10.62-10.62 2.84 0 5.5 1.11 7.5 3.11a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.76 10.62-10.68 10.56zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </div>

        <div className="hidden sm:block leading-tight">
          <div className="font-tech text-[9px] uppercase tracking-[0.2em] text-[#FF2020]">
            TALK TO OUR TEAM
          </div>
          <div className="font-display text-xs font-bold tracking-[0.08em] text-white mt-0.5">
            {COMPANY_INFO.phoneDisplay}
          </div>
        </div>

        <div className="sm:hidden leading-tight">
          <div className="font-tech text-[9px] uppercase tracking-[0.14em] text-white">
            WHATSAPP
          </div>
        </div>
      </div>
    </a>
  );
}
