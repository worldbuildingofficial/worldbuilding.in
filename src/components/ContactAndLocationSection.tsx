"use client";

import React, { useEffect, useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/siteContent";

const SERVICE_OPTIONS = [
  "Digital Marketing",
  "SEO",
  "Website Development",
  "App Development",
  "Software Development",
  "Other",
] as const;

interface ContactAndLocationSectionProps {
  selectedService: string;
}

export function ContactAndLocationSection({
  selectedService,
}: ContactAndLocationSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(
    selectedService || "Website Development"
  );
  const [description, setDescription] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    storage: string;
    message: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!service) {
      errors.service = "Please select a service.";
    }
    if (description.trim().length < 10) {
      errors.description =
        "Please describe your project (minimum 10 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmittedRecord(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          description: description.trim(),
          website: websiteHoneypot,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        enquiryId?: string;
        storage?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.success || !data.enquiryId) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error ||
            "Submission failed on the server. Please try again or contact us on WhatsApp."
        );
        return;
      }

      setSubmittedRecord({
        id: data.enquiryId,
        storage: data.storage ?? "database",
        message:
          data.message ||
          "Your enquiry has been persisted successfully.",
      });
      setFullName("");
      setPhone("");
      setEmail("");
      setDescription("");
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address.fullFormatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-12">
        <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#FF2020]">
          START YOUR PROJECT
        </span>
        <h2 className="font-display mt-2 text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-white">
          LET&apos;S BUILD SOMETHING{" "}
          <span className="text-hollow-red">POWERFUL TOGETHER.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* SECTION 18: PREMIUM GLASS CONTACT FORM */}
        <div className="lg:col-span-7 glass-panel-obsidian rounded-3xl p-6 sm:p-8 border border-white/20">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot spam trap (invisible to humans) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="wb-website">Website</label>
              <input
                id="wb-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHoneypot}
                onChange={(e) => setWebsiteHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block font-tech text-[10px] uppercase tracking-[0.2em] text-white/80"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF2020] focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 text-xs text-[#FF2020]">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block font-tech text-[10px] uppercase tracking-[0.2em] text-white/80"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF2020] focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                />
                {fieldErrors.phone && (
                  <p className="mt-1.5 text-xs text-[#FF2020]">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-tech text-[10px] uppercase tracking-[0.2em] text-white/80"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF2020] focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-[#FF2020]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block font-tech text-[10px] uppercase tracking-[0.2em] text-white/80"
                >
                  Select a Service *
                </label>
                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-white/20 bg-black/85 px-4 py-3 text-sm text-white focus:border-[#FF2020] focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-black text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.service && (
                  <p className="mt-1.5 text-xs text-[#FF2020]">
                    {fieldErrors.service}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block font-tech text-[10px] uppercase tracking-[0.2em] text-white/80"
              >
                Project Description *
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us about your business goals, timeline, and required digital solution..."
                className="w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF2020] focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
              />
              {fieldErrors.description && (
                <p className="mt-1.5 text-xs text-[#FF2020]">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            {serverError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-[#FF2020] bg-[#FF2020]/15 p-4 text-xs sm:text-sm text-white"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FF2020] mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            {submittedRecord && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-4 text-xs sm:text-sm text-white"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <div>
                  <p className="font-semibold">{submittedRecord.message}</p>
                  <p className="mt-1 font-tech text-[10px] uppercase tracking-[0.14em] text-white/70">
                    REFERENCE ID: {submittedRecord.id} • STORED VIA{" "}
                    {submittedRecord.storage.toUpperCase()}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <ShieldCheck className="h-4 w-4 text-[#FF2020]" />
                <span>Validated &amp; spam-protected API submission</span>
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                disabled={submitting}
                className="glass-panel-red glass-sheen inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 font-tech text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(255,32,32,0.7)] disabled:opacity-60"
              >
                <span>{submitting ? "SUBMITTING..." : "SUBMIT ENQUIRY"}</span>
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* SECTION 20: BUSINESS ADDRESS & MAP PREVIEW */}
        <div
          id="location"
          className="lg:col-span-5 flex flex-col gap-5"
        >
          <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/20">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2020]/50 bg-[#FF2020]/15">
                  <MapPin className="h-5 w-5 text-[#FF2020]" />
                </div>
                <div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#FF2020]">
                    REGISTERED BUSINESS ADDRESS
                  </div>
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.1em] text-white">
                    {COMPANY_INFO.name}
                  </h3>
                </div>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  Building / Flat No.
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.building}
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  Road / Street
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.street}
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  Locality
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.locality}
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  City / District
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.city}, {COMPANY_INFO.address.district}
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  State
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.state}
                </dd>
              </div>
              <div>
                <dt className="font-tech text-[9px] uppercase tracking-[0.16em] text-white/50">
                  PIN Code / Country
                </dt>
                <dd className="text-white font-medium">
                  {COMPANY_INFO.address.pinCode}, {COMPANY_INFO.address.country}
                </dd>
              </div>
            </dl>

            {/* Map Preview Card (City-level Ongole reference + Google Maps verification link) */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-black/70">
              <div className="relative h-44 w-full">
                <iframe
                  title="Ongole, Andhra Pradesh Area Map Preview"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=80.005%2C15.475%2C80.095%2C15.535&layer=mapnik"
                  className="h-full w-full border-0 opacity-85 invert-[0.9] hue-rotate-180 contrast-110"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 border border-[#FF2020]/25" />
              </div>
              <div className="border-t border-white/15 bg-black/80 px-3.5 py-2 text-[10px] text-white/70">
                City/Area reference map (Ongole 523001). Open Google Maps below
                to verify the exact building-level pin before visiting.
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-red flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:shadow-[0_0_24px_rgba(255,32,32,0.6)]"
              >
                <span>GET DIRECTIONS</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="glass-panel flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-tech text-[10px] uppercase tracking-[0.16em] text-white transition hover:border-[#FF2020]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#FF2020]" />
                    <span>COPY ADDRESS</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Phone & Quick Assistance Card */}
          <div className="glass-panel-obsidian flex items-center justify-between rounded-2xl px-6 py-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#FF2020]" />
              <div>
                <div className="font-tech text-[9px] uppercase tracking-[0.2em] text-white/60">
                  DIRECT STUDIO LINE
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="font-display text-sm sm:text-base text-white hover:text-[#FF2020] transition"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
            <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#FF2020]">
              ONGOLE, AP
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
