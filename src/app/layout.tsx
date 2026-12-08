import type { Metadata } from "next";
import "@fontsource/michroma/400.css";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/800.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import { COMPANY_INFO } from "@/data/siteContent";

export const metadata: Metadata = {
  metadataBase: new URL("https://worldbuilding.in"),
  title:
    "WORLD BUILDING | Digital Marketing & Custom Software Development Company in Ongole",
  description:
    "WORLD BUILDING is a digital marketing and software development company in Ongole, Andhra Pradesh, delivering SEO, website development, mobile applications, and custom business software.",
  keywords: [
    "WORLD BUILDING",
    "Digital Marketing Ongole",
    "Software Development Ongole",
    "Website Development Andhra Pradesh",
    "SEO Services India",
    "App Development",
    "Custom CRM Software",
  ],
  openGraph: {
    title: "WORLD BUILDING — Building The Digital Future",
    description:
      "Digital Marketing, SEO, Website Development, App Development, and Custom Software Solutions.",
    url: "https://worldbuilding.in",
    siteName: "WORLD BUILDING",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/office-exterior.jpg",
        width: 1376,
        height: 768,
        alt: "WORLD BUILDING 3D Corporate Headquarters Concept",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WORLD BUILDING — Building The Digital Future",
    description:
      "Digital Marketing & Software Development Company based in Ongole, Andhra Pradesh, India.",
    images: ["/images/office-exterior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY_INFO.name,
    url: "https://worldbuilding.in",
    telephone: COMPANY_INFO.phoneDisplay,
    description:
      "Digital Marketing, Search Engine Optimization, Website Development, Mobile App Development, and Custom Software Solutions.",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY_INFO.address.building}, ${COMPANY_INFO.address.street}, ${COMPANY_INFO.address.locality}`,
      addressLocality: COMPANY_INFO.address.city,
      addressRegion: COMPANY_INFO.address.state,
      postalCode: COMPANY_INFO.address.pinCode,
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
