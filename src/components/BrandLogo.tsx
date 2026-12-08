"use client";

import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  animateOutline?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "md",
  animateOutline = false,
  className = "",
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-16 w-16",
  }[size];

  const titleSizes = {
    sm: "text-xs sm:text-sm",
    md: "text-sm sm:text-base",
    lg: "text-xl sm:text-2xl",
  }[size];

  const subSizes = {
    sm: "text-[8px] tracking-[0.34em]",
    md: "text-[9px] tracking-[0.38em]",
    lg: "text-xs tracking-[0.45em]",
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className={`relative shrink-0 ${iconSizes}`}>
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="h-full w-full drop-shadow-[0_0_12px_rgba(255,32,32,0.55)]"
          aria-hidden="true"
        >
          {/* Outer orbital ring */}
          <circle
            cx="32"
            cy="32"
            r="27"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2"
            strokeDasharray={animateOutline ? "170" : undefined}
            strokeDashoffset={animateOutline ? "0" : undefined}
            className={animateOutline ? "transition-all duration-1000" : ""}
          />
          {/* Inner red neon ring */}
          <circle
            cx="32"
            cy="32"
            r="22"
            stroke="#FF2020"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          {/* Meridian & Equator */}
          <ellipse
            cx="32"
            cy="32"
            rx="12"
            ry="27"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.2"
          />
          <line
            x1="5"
            y1="32"
            x2="59"
            y2="32"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.2"
          />
          {/* Architectural W/B Monogram */}
          <path
            d="M17 23L23.5 41L32 25L40.5 41L47 23"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 23L23.5 41L32 25L40.5 41L47 23"
            stroke="#FF2020"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-80"
          />
          {/* Ongole Beacon Node */}
          <circle cx="51" cy="14" r="3.5" fill="#FF2020" />
          <circle
            cx="51"
            cy="14"
            r="6"
            stroke="#FF2020"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold uppercase text-white tracking-[0.14em] ${titleSizes}`}
        >
          WORLD <span className="text-[#FF2020]">BUILDING</span>
        </span>
        <span
          className={`font-tech uppercase text-white/70 mt-1 ${subSizes}`}
        >
          DIGITAL TECH
        </span>
      </div>
    </div>
  );
}
