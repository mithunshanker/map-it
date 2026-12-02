import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "MapIt Technologies | Business Websites, Portals & Online Stores",
  description:
    "MapIt Technologies designs and builds custom business websites, staff and customer portals, direct ordering systems, and online stores.",
  keywords: [
    "MapIt Technologies",
    "Web Design Agency",
    "Business Websites",
    "Online Stores",
    "Customer Portals",
  ],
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
        {children}
      </body>
    </html>
  );
}
