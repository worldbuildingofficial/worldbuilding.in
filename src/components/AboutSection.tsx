"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Lightbulb, Sparkles, Cpu, TrendingUp, Phone } from "lucide-react";
import { ABOUT_PILLARS, COMPANY_INFO } from "@/data/siteContent";

const AboutLaptopCanvas = dynamic(
  () =>
    import("./three/AboutLaptopCanvas").then((mod) => ({
      default: mod.AboutLaptopCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel-obsidian flex h-full w-full items-center justify-center rounded-3xl">
        <span className="font-tech text-xs uppercase tracking-[0.2em] text-white/60">
          LOADING 3D WORKSTATION
        </span>
      </div>
    ),
  }
);

const pillarIcons = [Lightbulb, Sparkles, Cpu, TrendingUp];

export function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: Copy + Four Unique Glass Feature Widgets */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2020]/50 bg-[#FF2020]/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" />
            <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-white">
              ABOUT WORLD BUILDING
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase leading-tight tracking-[0.06em] text-white">
            WE BUILD MORE THAN{" "}
            <span className="text-hollow-red block sm:inline">
              DIGITAL SOLUTIONS.
            </span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-white/80">
            WORLD BUILDING is a digital marketing and technology company focused
            on helping businesses grow through innovative digital marketing,
            search engine optimization, website development, application
            development and custom software solutions.
          </p>

          {/* 4 Glass Feature Widgets with distinct staggered border/accent arrangement */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx];
              const isHighlighted = idx % 2 === 1;
              return (
                <div
                  key={pillar.title}
                  className={`glass-sheen rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? "glass-panel-obsidian border-l-2 border-l-[#FF2020]"
                      : "glass-panel border-t-2 border-t-[#FF2020]/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/5">
                      <Icon className="h-4 w-4 text-[#FF2020]" />
                    </div>
                    <span className="font-tech text-[10px] tracking-[0.22em] text-white/45">
                      {pillar.code}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    {pillar.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Premium 3D Laptop + Floating Glass Tech Icons + Floating Info Widget */}
        <div className="lg:col-span-6">
          <div className="relative h-[380px] sm:h-[460px] w-full rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.04] to-black/85 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_32px_rgba(255,32,32,0.16)]">
            <AboutLaptopCanvas reducedMotion={reducedMotion} />

            {/* Floating Glass Technology Badges (kept at corners so 3D laptop stays central) */}
            <div className="pointer-events-none absolute top-4 left-4 glass-panel rounded-xl px-3.5 py-2">
              <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white">
                INTERACTIVE 3D STUDIO
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="glass-panel rounded-xl px-3.5 py-2 text-[10px] font-tech uppercase tracking-[0.16em] text-white/80">
                INNOVATION • CREATIVITY • TECHNOLOGY • DIGITAL GROWTH
              </div>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="glass-panel-red inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-tech text-[10px] uppercase tracking-[0.16em] text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
