"use client";

import React from "react";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, SERVICES } from "@/data/siteContent";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="relative mt-8 border-t border-[#FF2020]/50 bg-black/85 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" />
            <p className="text-xs sm:text-sm leading-relaxed text-white/75 max-w-sm">
              WORLD BUILDING is a digital marketing and software development
              company transforming ideas into modern digital products, search
              growth, and custom business systems.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2020]/40 bg-[#FF2020]/10 px-3.5 py-1.5 font-tech text-[10px] uppercase tracking-[0.18em] text-white">
              BUILDING THE DIGITAL FUTURE.
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#FF2020] border-b border-[#FF2020]/30 pb-2">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-white/75 transition hover:text-white hover:pl-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Five Services */}
          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#FF2020] border-b border-[#FF2020]/30 pb-2">
              OUR SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`#service-${svc.id}`}
                    className="text-white/75 transition hover:text-white hover:pl-1"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#FF2020] border-b border-[#FF2020]/30 pb-2">
              CONNECT &amp; ADDRESS
            </h3>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF2020]" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/15 px-3 py-1.5 font-tech text-[10px] uppercase tracking-[0.16em] text-white hover:bg-[#FF2020]/30"
                >
                  <span>WHATSAPP CHAT</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="flex items-start gap-2.5 leading-relaxed text-white/70">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF2020] mt-0.5" />
                <span>{COMPANY_INFO.address.fullFormatted}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#FF2020]/35 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} WORLD BUILDING. All rights
            reserved.
          </p>
          <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-white/50">
            ONGOLE • ANDHRA PRADESH • INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
