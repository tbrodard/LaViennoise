import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { bar } from "@/lib/bar";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["800"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(bar.url),
  title: {
    default: "La Viennoise à Bulle — Café-bar, karaoké & scène ouverte",
    template: "%s · La Viennoise Bulle",
  },
  description:
    "Café-bar à Bulle (Gruyère) : soirées karaoké et scène ouverte pour musiciens chaque 3e vendredi du mois. Viens chanter, jouer ou simplement profiter.",
  keywords: ["bar Bulle", "karaoké Bulle", "scène ouverte Bulle", "concert Gruyère", "La Viennoise"],
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: "La Viennoise",
    title: "La Viennoise à Bulle — Karaoké & scène ouverte",
    description: "Karaoké et scène ouverte chaque 3e vendredi du mois. Viens chanter, viens jouer !",
    images: [{ url: "/ambiance.jpg", width: 2576, height: 1932, alt: "Ambiance à La Viennoise" }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A0A05",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`h-full ${display.variable} ${body.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
