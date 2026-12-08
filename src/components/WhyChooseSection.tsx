"use client";

import React from "react";
import {
  Target,
  Cpu,
  Palette,
  Award,
  Headphones,
  Wrench,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteContent";

const icons = [Target, Cpu, Palette, Award, Headphones, Wrench];

export function WhyChooseSection() {
  return (
    <section
      aria-label="Why Choose WORLD BUILDING"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-12 text-center">
        <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
          THE WORLD BUILDING ADVANTAGE
        </span>
        <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
          WHY CHOOSE <span className="text-hollow-red">WORLD BUILDING?</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE_ITEMS.map((item, index) => {
          const Icon = icons[index];
          return (
            <div
              key={item.number}
              className={`glass-sheen group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                index % 2 === 0
                  ? "glass-panel border-t-2 border-t-[#FF2020]"
                  : "glass-panel-obsidian border-b-2 border-b-[#FF2020]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF2020]/50 bg-[#FF2020]/15 shadow-[0_0_20px_rgba(255,32,32,0.28)] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-white drop-shadow-[0_0_8px_#FF2020]" />
                </div>
                <span className="font-display text-2xl font-black text-white/15 group-hover:text-[#FF2020]/55 transition-colors">
                  {item.number}
                </span>
              </div>

              <h3 className="font-display mt-5 text-sm sm:text-base font-bold uppercase tracking-[0.1em] text-white">
                {item.title}
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/75">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
