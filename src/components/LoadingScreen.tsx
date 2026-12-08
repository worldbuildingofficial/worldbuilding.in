"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 2100; // short, cinematic, responsive

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
        setTimeout(onComplete, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wb-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-6"
          role="dialog"
          aria-label="Loading WORLD BUILDING"
        >
          {/* Ambient subtle neon radial */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(255,32,32,0.16) 0%, rgba(0,0,0,0) 58%)",
            }}
          />

          {/* Animated Neon Frame Reveal */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative flex flex-col items-center text-center"
          >
            {/* Animated Red Neon Outline Ring */}
            <div className="relative mb-7 flex items-center justify-center p-6">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 260 110"
                fill="none"
              >
                <motion.rect
                  x="3"
                  y="3"
                  width="254"
                  height="104"
                  rx="20"
                  stroke="#FF2020"
                  strokeWidth="1.8"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.35, ease: "easeInOut" }}
                />
              </svg>
              <div className="glass-panel rounded-2xl px-6 py-4">
                <BrandLogo size="lg" animateOutline />
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="font-display text-xl sm:text-3xl font-bold uppercase tracking-[0.2em] text-white"
            >
              WORLD BUILDING
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.45 }}
              className="font-tech mt-2 text-xs sm:text-sm uppercase tracking-[0.28em] text-[#FF2020]"
            >
              BUILDING THE DIGITAL FUTURE.
            </motion.p>

            {/* Premium Progress Indicator */}
            <div className="mt-8 w-64 sm:w-80">
              <div className="mb-2 flex items-center justify-between text-[11px] font-tech tracking-[0.22em] text-white/60">
                <span>INITIALIZING 3D EARTH</span>
                <span className="text-white">{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 border border-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF2020] via-white to-[#FF2020] shadow-[0_0_14px_#FF2020] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-xs font-tech uppercase tracking-[0.22em] text-white/80 transition hover:border-[#FF2020] hover:bg-[#FF2020]/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2020]"
            >
              Skip Intro →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
