"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { NAV_LINKS } from "@/data/siteContent";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function Navbar({ reducedMotion, onToggleReducedMotion }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string, id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      window.location.hash = href;
    }
  };

  return (
    <>
      <header className="sticky top-3 z-50 mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className="glass-nav flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6"
        >
          {/* Left: Original Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home", "home");
            }}
            className="focus:outline-none focus:ring-2 focus:ring-[#FF2020] rounded-lg"
            aria-label="WORLD BUILDING Home"
          >
            <BrandLogo size="sm" />
          </a>

          {/* Centre: Desktop Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, link.id);
                  }}
                  className={`relative rounded-xl px-3.5 py-2 text-[11px] font-tech uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? "text-white bg-white/10 shadow-[0_0_16px_rgba(255,32,32,0.28)]"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right: Motion toggle + GET IN TOUCH + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleReducedMotion}
              title={
                reducedMotion
                  ? "Reduced Motion Enabled (Click for Full Motion)"
                  : "Full Motion Enabled (Click for Reduced Motion)"
              }
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[10px] font-tech uppercase tracking-[0.14em] transition ${
                reducedMotion
                  ? "border-[#FF2020] bg-[#FF2020]/20 text-white"
                  : "border-white/18 bg-white/5 text-white/70 hover:border-white/40 hover:text-white"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF2020]" />
              <span>{reducedMotion ? "MOTION: LOW" : "MOTION: 3D"}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact", "contact");
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl glass-panel-red px-4 py-2.5 text-[11px] font-tech font-semibold uppercase tracking-[0.16em] text-white transition hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(255,32,32,0.65)]"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex xl:hidden items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2.5 text-white transition hover:border-[#FF2020] hover:bg-[#FF2020]/15"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Glass Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-black/90 backdrop-blur-2xl p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <BrandLogo size="sm" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:border-[#FF2020]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="my-auto flex flex-col gap-3 py-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, link.id);
                  }}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-base uppercase tracking-[0.16em] transition ${
                    isActive
                      ? "border-[#FF2020] bg-[#FF2020]/15 text-white shadow-[0_0_20px_rgba(255,32,32,0.3)]"
                      : "border-white/15 bg-white/5 text-white/85 hover:border-white/35"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 pt-4">
            <button
              type="button"
              onClick={onToggleReducedMotion}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 py-3 text-xs font-tech uppercase tracking-[0.16em] text-white/80"
            >
              <Sparkles className="h-4 w-4 text-[#FF2020]" />
              <span>
                {reducedMotion ? "Enable 3D Motion" : "Enable Reduced Motion"}
              </span>
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact", "contact");
              }}
              className="flex items-center justify-center gap-2 rounded-2xl glass-panel-red py-4 text-xs font-tech font-bold uppercase tracking-[0.2em] text-white"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
