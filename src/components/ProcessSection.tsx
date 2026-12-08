"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORK_PROCESS_STEPS } from "@/data/siteContent";

export function ProcessSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".process-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Work Process"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
            STRUCTURED DELIVERY PIPELINE
          </span>
          <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
            OUR WORK <span className="text-hollow-red">PROCESS</span>
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-white/70">
          Five disciplined stages from discovery to production delivery.
        </p>
      </div>

      {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
      <div className="relative">
        {/* Desktop Glowing Horizontal Connector */}
        <div className="pointer-events-none hidden lg:block absolute top-9 left-8 right-8 h-[2px] bg-gradient-to-r from-[#FF2020]/30 via-[#FF2020] to-[#FF2020]/30 shadow-[0_0_16px_#FF2020]" />

        {/* Mobile Glowing Vertical Connector */}
        <div className="pointer-events-none lg:hidden absolute top-6 bottom-6 left-5 w-[2px] bg-gradient-to-b from-[#FF2020] via-white/40 to-[#FF2020] shadow-[0_0_14px_#FF2020]" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {WORK_PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="process-card relative pl-12 lg:pl-0 lg:pt-14"
            >
              {/* Timeline Node */}
              <div className="absolute left-2.5 top-5 lg:left-1/2 lg:top-6 lg:-translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full border border-[#FF2020] bg-black shadow-[0_0_18px_#FF2020]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF2020]" />
              </div>

              <div className="glass-panel-obsidian glass-sheen h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2020]/60">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#FF2020]">
                    {item.step}
                  </span>
                  <span className="font-tech text-[10px] text-white/40">
                    0{idx + 1}/05
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-sm sm:text-base font-bold uppercase tracking-[0.1em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
