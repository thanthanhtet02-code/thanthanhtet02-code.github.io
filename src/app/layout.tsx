import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `Personal Training in Singapore | ${siteConfig.shortName}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_SG",
    siteName: siteConfig.name,
    title: `Personal Training in Singapore | ${siteConfig.shortName}`,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    images: [
      {
        url: "/images/training-action-v2.webp",
        width: 1536,
        height: 1024,
        alt: "Personal training session in a bright Singapore gym studio.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Personal Training in Singapore | ${siteConfig.shortName}`,
    description: siteConfig.description,
    images: ["/images/training-action-v2.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  areaServed: siteConfig.serviceArea,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location,
    addressCountry: "SG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          type="application/ld+json"
        />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
