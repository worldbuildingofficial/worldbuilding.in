"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, Users, Monitor, ShieldAlert } from "lucide-react";
import { OFFICE_CONCEPT_ZONES } from "@/data/siteContent";

export function OfficeAndTeamSection() {
  const [activeZone, setActiveZone] = useState(0);
  const current = OFFICE_CONCEPT_ZONES[activeZone];

  return (
    <>
      {/* SECTION 15: OUR OFFICE */}
      <section
        id="our-office"
        className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
              OUR OFFICE • 3D ARCHITECTURAL CONCEPT
            </span>
            <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
              INSIDE <span className="text-hollow-red">WORLD BUILDING.</span>
            </h2>
          </div>

          <div className="glass-panel inline-flex items-center gap-2.5 rounded-2xl border-[#FF2020]/40 px-4 py-2.5 text-xs text-white/85">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#FF2020]" />
            <span>
              Conceptual AI-generated 3D architectural visualization — not an
              actual photograph of the registered office.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Large Viewport */}
          <div className="lg:col-span-8 glass-panel-obsidian rounded-3xl p-3 sm:p-4">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15">
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute top-3 left-3 rounded-full border border-white/25 bg-black/75 backdrop-blur-md px-3.5 py-1 font-tech text-[9px] uppercase tracking-[0.18em] text-white">
                3D OFFICE CONCEPT • AI VISUALIZATION
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <div className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#FF2020]">
                    {current.label}
                  </div>
                  <h3 className="font-display mt-1 text-lg sm:text-2xl font-bold uppercase text-white">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80">
                    {current.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Zone Selector Stack */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {OFFICE_CONCEPT_ZONES.map((zone, idx) => {
              const isSelected = idx === activeZone;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZone(idx)}
                  className={`glass-sheen flex flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                    isSelected
                      ? "glass-panel-red border-[#FF2020]"
                      : "glass-panel hover:border-white/35"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/80">
                      0{idx + 1} • {zone.label}
                    </span>
                    <Building2 className="h-4 w-4 text-[#FF2020]" />
                  </div>
                  <div className="font-display mt-2 text-sm font-bold uppercase tracking-[0.08em] text-white">
                    {zone.title}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {zone.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-white/15 bg-black/45 px-2 py-0.5 font-tech text-[9px] uppercase tracking-[0.12em] text-white/80"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 16: OUR TEAM */}
      <section
        id="our-team"
        className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
              OUR TEAM • COLLABORATIVE CULTURE
            </span>
            <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
              PEOPLE BEHIND THE{" "}
              <span className="text-hollow-red">DIGITAL FUTURE.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-white/75">
            Conceptual studio environment depicting collaborative engineering,
            UI/UX brainstorming, and digital campaign workflows (fictional
            concept visuals; no fabricated employee profiles).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "ENGINEERING & SOFTWARE WORKSTATIONS",
              subtitle:
                "Fictional developers collaborating on full-stack web apps, custom CRM systems, and API integrations.",
              image: "/images/office-workstations.jpg",
              badge: "DEVELOPMENT FLOOR",
            },
            {
              title: "CLIENT RECEPTION & CONSULTATION",
              subtitle:
                "Fictional front-desk and strategy specialists welcoming visitors into glass-walled meeting suites.",
              image: "/images/office-reception.jpg",
              badge: "MEETING ROOMS & RECEPTION",
            },
            {
              title: "CREATIVE BRAINSTORMING & GROWTH",
              subtitle:
                "Cross-functional digital marketing, SEO, and design collaboration inside our futuristic headquarters.",
              image: "/images/office-exterior.jpg",
              badge: "DIGITAL STRATEGY HQ",
            },
          ].map((frame) => (
            <article
              key={frame.title}
              className="glass-panel-obsidian glass-sheen group overflow-hidden rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF2020]/60"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15">
                <Image
                  src={frame.image}
                  alt={frame.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#FF2020]/50 bg-black/75 px-3 py-1 font-tech text-[9px] uppercase tracking-[0.16em] text-white">
                  <Users className="h-3 w-3 text-[#FF2020]" />
                  {frame.badge}
                </div>
              </div>

              <div className="mt-4 px-1 pb-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-white">
                    {frame.title}
                  </h3>
                  <Monitor className="h-4 w-4 shrink-0 text-[#FF2020]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {frame.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
