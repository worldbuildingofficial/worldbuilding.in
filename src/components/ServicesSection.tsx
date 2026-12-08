"use client";

import React from "react";
import {
  CheckCircle2,
  ArrowRight,
  Megaphone,
  Search,
  Code2,
  Smartphone,
  Cog,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteContent";
import { Service3DVisual } from "./Service3DVisual";

interface ServicesSectionProps {
  reducedMotion: boolean;
  onEnquireService: (serviceValue: string) => void;
}

const iconMap: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  megaphone: Megaphone,
  search: Search,
  code: Code2,
  smartphone: Smartphone,
  cog: Cog,
};

export function ServicesSection({
  reducedMotion,
  onEnquireService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
            COMPREHENSIVE CAPABILITIES
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
            CORE <span className="text-hollow-red">SERVICES</span>
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm leading-relaxed text-white/70">
          Five specialized practices engineered under one roof to launch,
          market, optimize, and automate your digital ecosystem.
        </p>
      </div>

      {/* Five Alternating Glass Service Blocks */}
      <div className="space-y-10">
        {SERVICES.map((service, index) => {
          const Icon = iconMap[service.iconName];
          const isReversed = index % 2 === 1;

          return (
            <article
              key={service.id}
              id={`service-${service.id}`}
              className={`scroll-mt-28 rounded-3xl p-6 sm:p-8 lg:p-10 transition-all ${
                index % 2 === 0
                  ? "glass-panel-obsidian border-l-2 border-l-[#FF2020]"
                  : "glass-panel border-r-2 border-r-[#FF2020]"
              }`}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Text & Features Glass Card */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF2020]/50 bg-[#FF2020]/15 shadow-[0_0_18px_rgba(255,32,32,0.3)]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#FF2020]">
                        SERVICE 0{index + 1} • {service.metricsLabel}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.08em] text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-white/80">
                    {service.description}
                  </p>

                  {/* Feature Pills Grid */}
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 pt-1">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF2020]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.selectValue)}
                      className="glass-panel-red glass-sheen inline-flex items-center gap-2.5 rounded-xl px-6 py-3 font-tech text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:scale-[1.02] hover:shadow-[0_0_26px_rgba(255,32,32,0.65)]"
                    >
                      <span>ENQUIRE NOW</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Interactive 3D Visual */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Service3DVisual
                    type={service.visualType}
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
