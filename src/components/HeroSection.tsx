"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  MapPin,
  Cpu,
  Phone,
  ArrowRight,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Building2,
  Layers,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteContent";
import { BrandLogo } from "./BrandLogo";
import {
  JOURNEY_STAGES,
  type JourneyStage,
} from "./three/EarthGlobeCanvas";

const EarthGlobeCanvas = dynamic(
  () =>
    import("./three/EarthGlobeCanvas").then((mod) => ({
      default: mod.EarthGlobeCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#071f3c] via-[#040c1a] to-black">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-[#FF2020]" />
          <p className="font-tech mt-3 text-[10px] uppercase tracking-[0.25em] text-white/70">
            LOADING 3D EARTH
          </p>
        </div>
      </div>
    ),
  }
);

interface HeroSectionProps {
  reducedMotion: boolean;
  onSelectService?: (serviceName: string) => void;
}

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const [journeyStage, setJourneyStage] = useState<JourneyStage | null>(null);
  const [journeyRunning, setJourneyRunning] = useState(false);
  const [zoomOffset, setZoomOffset] = useState(0);
  const [officePreview, setOfficePreview] = useState<
    "exterior" | "reception" | "workstations"
  >("exterior");

  // Run Space -> Earth -> India -> Andhra Pradesh -> Ongole -> Office camera sequence
  useEffect(() => {
    if (!journeyRunning) return;
    let idx = 0;
    setJourneyStage(JOURNEY_STAGES[0]);

    const timer = setInterval(() => {
      idx += 1;
      if (idx < JOURNEY_STAGES.length) {
        setJourneyStage(JOURNEY_STAGES[idx]);
        if (JOURNEY_STAGES[idx] === "OFFICE") {
          setOfficePreview("exterior");
        }
      } else {
        setJourneyRunning(false);
        clearInterval(timer);
      }
    }, 1850);

    return () => clearInterval(timer);
  }, [journeyRunning]);

  const startJourney = () => {
    setZoomOffset(0);
    setJourneyRunning(true);
  };

  const resetOrbit = () => {
    setJourneyRunning(false);
    setJourneyStage(null);
    setZoomOffset(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const officeImageMap = {
    exterior: {
      src: "/images/office-exterior.jpg",
      label: "HQ EXTERIOR • 3D CONCEPT",
    },
    reception: {
      src: "/images/office-reception.jpg",
      label: "RECEPTION LOBBY • 3D CONCEPT",
    },
    workstations: {
      src: "/images/office-workstations.jpg",
      label: "WORKSTATIONS & TEAM • 3D CONCEPT",
    },
  }[officePreview];

  return (
    <section
      id="home"
      className="relative mx-auto w-full max-w-[1440px] px-4 pt-5 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16"
    >
      {/* Ambient cinematic space glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.34) 0%, rgba(255,32,32,0.12) 45%, rgba(0,0,0,0) 75%)",
        }}
      />

      {/* DESKTOP HERO (12-column composition matching reference: Earth + Heading Left, Futuristic Office + Floating Glass Widgets Right) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* LEFT COLUMN: 3D Earth (top/prominent on mobile; integrated left hero visual + main heading on desktop) */}
        <div className="order-1 lg:col-span-6 flex flex-col gap-6">
          {/* 3D Earth Viewport */}
          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <div className="relative aspect-square max-h-[360px] sm:max-h-[430px] lg:max-h-[450px] w-full overflow-hidden rounded-3xl border border-white/15 bg-black/70 shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_36px_rgba(255,32,32,0.14)]">
              <EarthGlobeCanvas
                reducedMotion={reducedMotion}
                journeyStage={journeyStage}
                zoomOffset={zoomOffset}
                onUserInteract={() => setJourneyRunning(false)}
              />

              {/* Top-left Space-to-Ongole status HUD (kept compact in corner so Earth stays unobstructed) */}
              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF2020] shadow-[0_0_8px_#FF2020]" />
                <span className="font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-white/90">
                  {journeyStage
                    ? `STAGE: ${journeyStage}`
                    : "360° LIVE EARTH • 60S ORBIT"}
                </span>
              </div>

              {/* Bottom-left Globe Controls (Drag hint + Zoom + Journey) */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={startJourney}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2020]/60 bg-black/75 backdrop-blur-md px-3 py-1.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-white transition hover:bg-[#FF2020]/25"
                >
                  <Compass className="h-3.5 w-3.5 text-[#FF2020]" />
                  <span>
                    {journeyRunning ? "JOURNEY ACTIVE..." : "SPACE → ONGOLE"}
                  </span>
                </button>

                <div className="flex items-center gap-1.5 rounded-full border border-white/18 bg-black/70 backdrop-blur-md p-1">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomOffset((z) => Math.max(-1.8, z - 0.55))
                    }
                    aria-label="Zoom in Earth"
                    className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomOffset((z) => Math.min(2.2, z + 0.55))
                    }
                    aria-label="Zoom out Earth"
                    className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={resetOrbit}
                    aria-label="Reset Earth camera"
                    className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Journey Stepper Pill Strip */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {JOURNEY_STAGES.map((stage) => {
                const active = journeyStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => {
                      setJourneyRunning(false);
                      setJourneyStage(stage);
                      if (stage === "OFFICE") setOfficePreview("exterior");
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-tech text-[9px] uppercase tracking-[0.14em] transition ${
                      active
                        ? "border-[#FF2020] bg-[#FF2020]/20 text-white shadow-[0_0_14px_rgba(255,32,32,0.35)]"
                        : "border-white/15 bg-white/[0.04] text-white/65 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Heading, Description & CTAs (Left side on Desktop, directly below Earth on Mobile) */}
          <div className="space-y-5">
            {/* Widget 1 & 2 Badges above heading (never overlapping heading or Earth) */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF2020]" />
                <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white">
                  ONGOLE, INDIA
                </span>
              </div>
              <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <Cpu className="h-3.5 w-3.5 text-[#FF2020]" />
                <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/90">
                  DIGITAL TECHNOLOGY COMPANY
                </span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl xl:text-[54px] font-black uppercase leading-[1.06] tracking-[0.06em]">
              <span className="block text-hollow-white">BUILDING THE</span>
              <span className="block text-hollow-red mt-1">
                DIGITAL FUTURE.
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/80">
              We transform ideas into powerful digital experiences through
              innovative technology, intelligent software and creative digital
              solutions.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="glass-panel-red glass-sheen inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 font-tech text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(255,32,32,0.7)]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="glass-panel glass-sheen inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 font-tech text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#FF2020]/70 hover:bg-white/10"
              >
                <span>LET&apos;S TALK</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Futuristic WORLD BUILDING Office + Floating Hero Glass Widgets */}
        <div className="order-2 lg:col-span-6 flex flex-col gap-5">
          {/* Futuristic 3D Office Concept Showcase Frame */}
          <div className="glass-panel-obsidian glass-sheen relative overflow-hidden rounded-3xl p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#FF2020]" />
                <span className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white">
                  {officeImageMap.label}
                </span>
              </div>
              <span className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 font-tech text-[9px] uppercase tracking-[0.14em] text-white/75">
                3D OFFICE CONCEPT (NOT REGISTERED PHOTO)
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15">
              <Image
                src={officeImageMap.src}
                alt="WORLD BUILDING Futuristic 3D Corporate Headquarters Concept"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Bottom Office Interior Switcher */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: "exterior", label: "EXTERIOR" },
                      { key: "reception", label: "RECEPTION" },
                      { key: "workstations", label: "EMPLOYEES & DESKS" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setOfficePreview(tab.key)}
                      className={`rounded-lg border px-2.5 py-1 font-tech text-[9px] uppercase tracking-[0.14em] backdrop-blur-md transition ${
                        officePreview === tab.key
                          ? "border-[#FF2020] bg-[#FF2020]/30 text-white"
                          : "border-white/20 bg-black/60 text-white/75 hover:border-white/45 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection("our-office")}
                  className="rounded-lg border border-white/25 bg-black/70 px-3 py-1 font-tech text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur-md hover:border-[#FF2020]"
                >
                  EXPLORE HQ →
                </button>
              </div>
            </div>
          </div>

          {/* Floating Hero Glass Widgets Grid (Widgets 3, 4, 5 — neatly arranged, never overlapping Earth/heading) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Widget 4: WORLD BUILDING Identity Card */}
            <div className="glass-panel animate-float-slow rounded-2xl p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <BrandLogo size="sm" />
                <span className="h-2 w-2 rounded-full bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                Digital Marketing &amp; Custom Software Engineering Studio
                serving ambitious businesses from Ongole to global markets.
              </p>
              <div className="mt-3 flex items-center justify-between text-[10px] font-tech text-white/60">
                <span>EST. DIGITAL TECH</span>
                <span className="text-[#FF2020]">AP, INDIA</span>
              </div>
            </div>

            {/* Widget 3: OUR SERVICES Floating Panel */}
            <div className="glass-panel animate-float-delayed rounded-2xl p-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <span className="flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.2em] text-white">
                  <Layers className="h-3.5 w-3.5 text-[#FF2020]" />
                  OUR SERVICES
                </span>
                <span className="font-tech text-[9px] text-[#FF2020]">
                  05 CORE
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(`service-${svc.id}`)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-left text-xs text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                      <span>{svc.shortTitle}</span>
                      <span className="text-[#FF2020]">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Widget 5: CONTACT US Mini Widget (Full width across 2 cols on sm+) */}
            <div className="glass-panel-red sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-black/50">
                  <Phone className="h-4 w-4 text-[#FF2020]" />
                </div>
                <div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/80">
                    CONTACT US DIRECTLY
                  </div>
                  <div className="font-display text-sm sm:text-base text-white">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/25 bg-black/60 px-3.5 py-2 font-tech text-[10px] uppercase tracking-[0.16em] text-white transition hover:border-white hover:bg-black"
                >
                  WHATSAPP
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="rounded-xl bg-white px-3.5 py-2 font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-black transition hover:bg-[#FF2020] hover:text-white"
                >
                  ENQUIRE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
