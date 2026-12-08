"use client";

import React, { useState } from "react";
import { Layers, Sparkles, ArrowUpRight, AlertCircle } from "lucide-react";
import {
  DEMO_PROJECTS,
  type PortfolioCategory,
} from "@/data/siteContent";

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "Digital Marketing",
  "SEO",
  "Applications",
  "Software",
];

export function PortfolioSection({
  onEnquireProject,
}: {
  onEnquireProject: (serviceValue: string) => void;
}) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");

  const filtered =
    activeCategory === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === activeCategory);

  const mapCategoryToService = (cat: string) => {
    if (cat === "Websites") return "Website Development";
    if (cat === "Applications") return "App Development";
    if (cat === "Software") return "Software Development";
    return cat;
  };

  return (
    <section
      id="our-work"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
            OUR WORK • PORTFOLIO CONCEPTS
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
            DIGITAL IDEAS.{" "}
            <span className="text-hollow-red">POWERFUL EXECUTION.</span>
          </h2>
        </div>

        {/* Honest Demo Label Banner */}
        <div className="glass-panel inline-flex items-center gap-2.5 rounded-2xl border-[#FF2020]/40 px-4 py-2.5 text-xs text-white/85">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#FF2020]" />
          <span>
            <strong className="font-tech text-[10px] tracking-[0.14em] text-white">
              DEMO PROJECTS:
            </strong>{" "}
            Sample architectural concepts displayed until client case studies
            are published.
          </span>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl border px-4 py-2 font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] transition ${
                active
                  ? "border-[#FF2020] bg-[#FF2020]/20 text-white shadow-[0_0_18px_rgba(255,32,32,0.35)]"
                  : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/35 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="glass-panel-obsidian glass-sheen group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF2020]/60"
          >
            <div>
              {/* Concept Mockup Viewport */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0e0e13] via-black to-[#1a0507] p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-[#FF2020]/50 bg-[#FF2020]/15 px-2.5 py-1 font-tech text-[9px] uppercase tracking-[0.16em] text-white">
                    {project.accentTag}
                  </span>
                  <Layers className="h-4 w-4 text-white/40 group-hover:text-[#FF2020]" />
                </div>

                {/* Abstract UI Blueprint Preview */}
                <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-black/70 p-3">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-20 rounded bg-white/30" />
                    <div className="h-2 w-8 rounded bg-[#FF2020]/80" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="h-10 rounded-lg border border-white/10 bg-white/5" />
                    <div className="h-10 rounded-lg border border-[#FF2020]/30 bg-[#FF2020]/10" />
                    <div className="h-10 rounded-lg border border-white/10 bg-white/5" />
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#FF2020]">
                  {project.category}
                </span>
                <h3 className="font-display mt-1.5 text-base font-bold uppercase tracking-[0.06em] text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 font-tech text-[9px] uppercase tracking-[0.14em] text-white/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onEnquireProject(mapCategoryToService(project.category))
                }
                className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/18 bg-white/[0.05] px-4 py-2.5 font-tech text-[10px] uppercase tracking-[0.18em] text-white transition hover:border-[#FF2020] hover:bg-[#FF2020]/20"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF2020]" />
                  REQUEST SIMILAR SOLUTION
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#FF2020]" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
