import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { description, siteName, siteUrl, slogan } from "@/domain/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${siteName} — Bienes raíces en Honduras`,
    template: `%s · ${siteName}`,
  },
  description,
  applicationName: siteName,
  icons: {
    icon: [
      { url: "/brand/mark.svg", type: "image/svg+xml" },
      { url: "/brand/mark.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "es_HN",
    siteName,
    title: `${siteName} — ${slogan}`,
    description,
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "Hogar Ya" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#172B28",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={`${playfair.variable} ${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
