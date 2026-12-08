"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  Search,
  Globe,
  Smartphone,
  Cpu,
  BarChart3,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface Service3DVisualProps {
  type: "marketing" | "seo" | "website" | "app" | "software";
  reducedMotion: boolean;
}

export function Service3DVisual({ type, reducedMotion }: Service3DVisualProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 14 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative flex min-h-[300px] sm:min-h-[340px] w-full items-center justify-center p-4"
      style={{ perspective: "1100px" }}
    >
      {/* Ambient Neon Backglow */}
      <div
        className="pointer-events-none absolute inset-8 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,32,32,0.28) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div
        className="relative w-full max-w-[440px] transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {type === "marketing" && (
          <div className="glass-panel-obsidian rounded-2xl p-5 border border-white/20">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#FF2020]" />
                <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-white">
                  3D AD ANALYTICS ENGINE
                </span>
              </div>
              <span className="rounded-full border border-[#FF2020]/50 bg-[#FF2020]/15 px-2.5 py-0.5 font-tech text-[9px] text-white">
                META + SOCIAL
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { label: "REACH", val: "4.8x", delta: "TARGETED" },
                { label: "LEADS", val: "FLOW", delta: "ACTIVE" },
                { label: "ROAS", val: "OPTIMAL", delta: "SCALE" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-2.5"
                  style={{ transform: "translateZ(18px)" }}
                >
                  <div className="font-tech text-[9px] text-white/55">
                    {m.label}
                  </div>
                  <div className="font-display mt-1 text-sm text-white">
                    {m.val}
                  </div>
                  <div className="mt-1 font-tech text-[9px] text-[#FF2020]">
                    {m.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* 3D Bar Graph */}
            <div className="mt-5 flex h-28 items-end justify-between gap-2 rounded-xl border border-white/10 bg-black/50 p-3">
              {[38, 56, 48, 74, 68, 92, 84].map((h, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-[#FF2020]/40 via-[#FF2020] to-white/90 shadow-[0_0_12px_rgba(255,32,32,0.5)] transition-all duration-500"
                    style={{ height: `${h}%` }}
                  />
                  <span className="font-tech text-[8px] text-white/45">
                    D{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "seo" && (
          <div className="glass-panel-obsidian rounded-2xl p-5 border border-white/20">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-[#FF2020]" />
                <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-white">
                  3D SEARCH RANKING MATRIX
                </span>
              </div>
              <span className="font-tech text-[9px] text-[#FF2020]">
                INDEX HEALTH
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { kw: "Technical Architecture & Core Web Vitals", score: 96 },
                { kw: "On-Page Semantic & Schema Markup", score: 92 },
                { kw: "Keyword Intent & Regional Discovery", score: 89 },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/12 bg-white/[0.04] p-3"
                  style={{ transform: `translateZ(${14 + idx * 6}px)` }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/90">{item.kw}</span>
                    <span className="font-tech text-[#FF2020]">
                      {item.score}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF2020] to-white"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#FF2020]/35 bg-[#FF2020]/10 px-3.5 py-2.5 text-[11px]">
              <span className="flex items-center gap-2 font-tech text-white">
                <TrendingUp className="h-3.5 w-3.5 text-[#FF2020]" />
                ORGANIC VISIBILITY PIPELINE
              </span>
              <span className="font-tech text-white/80">VERIFIED</span>
            </div>
          </div>
        )}

        {type === "website" && (
          <div className="relative mx-auto w-full max-w-[420px]">
            {/* 3D Laptop Mockup Frame */}
            <div
              className="glass-panel-obsidian rounded-t-2xl border border-white/25 p-3.5"
              style={{ transform: "translateZ(20px)" }}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF2020]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <div className="rounded-full border border-white/15 bg-black/60 px-3 py-0.5 font-tech text-[9px] text-white/70">
                  https://worldbuilding.in
                </div>
                <Globe className="h-3.5 w-3.5 text-white/60" />
              </div>

              <div className="rounded-xl border border-white/15 bg-gradient-to-br from-black via-[#120406] to-black p-4">
                <div className="font-tech text-[9px] tracking-[0.25em] text-[#FF2020]">
                  RESPONSIVE WEB INTERFACE
                </div>
                <div className="font-display mt-1 text-base text-white">
                  NEXT-GEN CORPORATE ARCHITECTURE
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-white/15 bg-white/5 p-2.5">
                    <Zap className="h-3.5 w-3.5 text-[#FF2020]" />
                    <div className="mt-1 text-[10px] font-semibold text-white">
                      Fast Edge Delivery
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/15 bg-white/5 p-2.5">
                    <Layers className="h-3.5 w-3.5 text-white" />
                    <div className="mt-1 text-[10px] font-semibold text-white">
                      Adaptive Grids
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Laptop Metallic Lip */}
            <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-b-xl border border-t-0 border-white/20 bg-gradient-to-b from-white/20 to-white/5 shadow-[0_14px_30px_rgba(255,32,32,0.25)]" />
          </div>
        )}

        {type === "app" && (
          <div className="flex items-center justify-center gap-4">
            {/* 3D Smartphone Frame */}
            <div
              className="glass-panel-obsidian relative w-[220px] rounded-[2rem] border-2 border-white/25 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_28px_rgba(255,32,32,0.28)]"
              style={{ transform: "translateZ(26px)" }}
            >
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-white/25" />
              <div className="rounded-2xl border border-white/10 bg-black/80 p-3">
                <div className="flex items-center justify-between">
                  <Smartphone className="h-4 w-4 text-[#FF2020]" />
                  <span className="font-tech text-[9px] text-white/60">
                    iOS • ANDROID
                  </span>
                </div>
                <div className="font-display mt-3 text-xs text-white">
                  MOBILE EXPERIENCE
                </div>
                <div className="mt-3 space-y-2">
                  <div className="rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/15 p-2 text-[10px] text-white">
                    Native Gesture UI
                  </div>
                  <div className="rounded-lg border border-white/15 bg-white/5 p-2 text-[10px] text-white/80">
                    Realtime API Sync
                  </div>
                  <div className="rounded-lg border border-white/15 bg-white/5 p-2 text-[10px] text-white/80">
                    Offline Resilience
                  </div>
                </div>
              </div>
              <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-white/30" />
            </div>

            {/* Floating Companion Widget */}
            <div
              className="hidden sm:flex flex-col gap-2.5"
              style={{ transform: "translateZ(42px)" }}
            >
              <div className="glass-panel rounded-xl px-3.5 py-2.5 text-xs">
                <div className="font-tech text-[9px] text-[#FF2020]">
                  UI/UX SYSTEM
                </div>
                <div className="mt-0.5 text-white font-medium">
                  Touch-First Flows
                </div>
              </div>
              <div className="glass-panel rounded-xl px-3.5 py-2.5 text-xs">
                <div className="font-tech text-[9px] text-white/60">
                  LIFECYCLE
                </div>
                <div className="mt-0.5 text-white font-medium">
                  Continuous Maintenance
                </div>
              </div>
            </div>
          </div>
        )}

        {type === "software" && (
          <div className="glass-panel-obsidian rounded-2xl p-5 border border-white/20">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#FF2020]" />
                <span className="font-tech text-[11px] uppercase tracking-[0.2em] text-white">
                  CUSTOM SOFTWARE CORE
                </span>
              </div>
              <span className="flex items-center gap-1 font-tech text-[9px] text-white/75">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF2020]" />
                CRM / ERP
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div
                className="rounded-xl border border-white/15 bg-white/[0.04] p-3"
                style={{ transform: "translateZ(18px)" }}
              >
                <div className="font-tech text-[9px] text-white/55">
                  AUTOMATION
                </div>
                <div className="font-display mt-1 text-xs text-white">
                  WORKFLOW ENGINE
                </div>
                <div className="mt-2 h-1 w-full rounded bg-white/10">
                  <div className="h-full w-4/5 rounded bg-[#FF2020]" />
                </div>
              </div>
              <div
                className="rounded-xl border border-white/15 bg-white/[0.04] p-3"
                style={{ transform: "translateZ(26px)" }}
              >
                <div className="font-tech text-[9px] text-white/55">
                  ADMIN CONTROL
                </div>
                <div className="font-display mt-1 text-xs text-white">
                  ROLE DASHBOARDS
                </div>
                <div className="mt-2 h-1 w-full rounded bg-white/10">
                  <div className="h-full w-full rounded bg-white" />
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-white/12 bg-black/60 p-3 font-mono text-[10px] text-white/75">
              <div className="text-[#FF2020]">
                &gt; pipeline.sync(&quot;CRM_MODULES&quot;)
              </div>
              <div className="mt-1">
                [OK] Custom APIs • Inventory • Billing • Analytics
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
