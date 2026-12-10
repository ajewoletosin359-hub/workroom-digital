import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { faqs } from "@/data/content";
import { baseUrl } from "@/data/url";

// Self-hosted font, so there is no runtime fetch to Google Fonts.
const sans = localFont({
  src: [
    { path: "../public/fonts/Manrope-400.woff2", weight: "400" },
    { path: "../public/fonts/Manrope-500.woff2", weight: "500" },
    { path: "../public/fonts/Manrope-600.woff2", weight: "600" },
    { path: "../public/fonts/Manrope-700.woff2", weight: "700" },
    { path: "../public/fonts/Manrope-700.woff2", weight: "800" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const title = `${site.name}: AI Automation, AI Agents & Web Apps`;
const description =
  "I build AI agents, automated workflows and custom web apps that take repetitive work off your team's plate.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: ["AI automation", "AI agents", "workflow automation", "n8n", "web app development", "business automation"],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title,
    description,
    // TODO: regenerate og-default.png with the new design and name.
    images: [{ url: "/images/social/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/social/og-default.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: baseUrl },
};

export const viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      email: site.email,
      url: baseUrl,
      sameAs: site.socials.map((s) => s.href),
      knowsAbout: ["AI Automation", "AI Agents", "Workflow Automation", "Web App Development"],
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: baseUrl },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <html lang="en" className={sans.variable}>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body id="top" className="bg-white font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
