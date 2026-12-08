import { NextRequest, NextResponse } from "next/server";
import { persistContactEnquiry } from "@/lib/enquiryStore";

const ALLOWED_SERVICES = new Set([
  "Digital Marketing",
  "SEO",
  "Website Development",
  "App Development",
  "Software Development",
  "Other",
]);

// Simple in-memory sliding window rate limit per IP (5 requests / 10 minutes)
const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < WINDOW_MS
  );
  if (recent.length >= MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiry requests from this address. Please wait a few minutes or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot anti-spam trap (hidden field must remain empty)
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Automated submission rejected." },
        { status: 400 }
      );
    }

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const service =
      typeof body.service === "string" ? body.service.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = "Please enter your full name (2–120 characters).";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      fieldErrors.phone = "Please enter a valid phone number (7–15 digits).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 180) {
      fieldErrors.email = "Please enter a valid email address.";
    }

    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = "Please select a valid service.";
    }

    if (description.length < 10 || description.length > 3000) {
      fieldErrors.description =
        "Please describe your project (at least 10 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          error: "Please correct the highlighted fields.",
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const stored = await persistContactEnquiry({
      fullName,
      phone,
      email,
      service,
      description,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent") ?? undefined,
    });

    return NextResponse.json(
      {
        success: true,
        enquiryId: stored.id,
        storage: stored.storage,
        createdAt: stored.createdAt,
        message:
          "Your enquiry has been securely saved. Our WORLD BUILDING team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact enquiry error:", err);
    return NextResponse.json(
      {
        error:
          "Unable to save your enquiry right now due to a server error. Please try again or reach us on WhatsApp (+91 7901394765).",
      },
      { status: 500 }
    );
  }
}
