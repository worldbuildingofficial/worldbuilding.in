"use client";

import React from "react";
import {
  Megaphone,
  Search,
  Code2,
  Smartphone,
  Cog,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteContent";

interface ServiceCardsStripProps {
  reducedMotion: boolean;
}

const iconMap: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  megaphone: Megaphone,
  search: Search,
  code: Code2,
  smartphone: Smartphone,
  cog: Cog,
};

export function ServiceCardsStrip({ reducedMotion }: ServiceCardsStripProps) {
  const handleCardClick = (id: string) => {
    const target = document.getElementById(`service-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      aria-label="Core Digital Services"
      className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8"
    >
      {/* Mobile: horizontally scrollable snap track or clean vertical stack; Desktop: 5-column showcase */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SERVICES.map((service, index) => {
          const Icon = iconMap[service.iconName];
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => handleCardClick(service.id)}
              className="glass-card-service glass-sheen group relative flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/35 hover:shadow-[0_24px_55px_rgba(0,0,0,0.85),0_8px_32px_rgba(255,32,32,0.34)] focus:outline-none focus:ring-2 focus:ring-[#FF2020]"
            >
              <div>
                <div className="flex items-center justify-between">
                  {/* 3D-styled Icon Medallion */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-gradient-to-br from-white/15 via-black/70 to-[#FF2020]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_20px_rgba(255,32,32,0.28)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5 text-white drop-shadow-[0_0_8px_rgba(255,32,32,0.8)]" />
                  </div>
                  <span className="font-tech text-[10px] tracking-[0.22em] text-white/45 group-hover:text-[#FF2020]">
                    0{index + 1}
                  </span>
                </div>

                <h2 className="font-display mt-5 text-sm font-bold uppercase tracking-[0.12em] text-white">
                  {service.shortTitle}
                </h2>

                <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85 group-hover:text-[#FF2020]">
                  LEARN MORE
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#FF2020] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
