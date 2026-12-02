import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mapittechnologies.com";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#04724d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MapIt Technologies | Business Websites, Portals & Online Stores",
    template: "%s | MapIt Technologies",
  },
  description:
    "MapIt Technologies designs and builds custom business websites, staff and customer portals, commission-free direct ordering systems, and online stores.",
  applicationName: "MapIt Technologies",
  authors: [{ name: "MapIt Technologies" }],
  creator: "MapIt Technologies",
  publisher: "MapIt Technologies",
  category: "Web Design & Software Agency",
  keywords: [
    "MapIt Technologies",
    "business website design agency",
    "custom client portals",
    "commission-free restaurant ordering website",
    "online store development",
    "e-commerce website agency",
    "staff and student portal development",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "MapIt Technologies",
    title: "MapIt Technologies | Websites & Online Systems Built to Run Your Business",
    description:
      "Custom business websites, staff and customer portals, direct ordering apps, and online stores built with full business ownership.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MapIt Technologies | Business Websites, Portals & Online Stores",
    description:
      "Custom business websites, staff and customer portals, direct ordering systems, and online stores.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink selection:bg-mint selection:text-ink">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
