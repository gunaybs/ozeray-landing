import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import { SITE } from "@/lib/config";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://yatirim.ozeraydevelopments.com"
  ),
  title: `${SITE.product} | ${SITE.brand}`,
  description:
    "Yaşam tarzınıza, bütçenize ve yatırım hedeflerinize en uygun Özeray projesini yaklaşık 30 saniyede keşfedin.",
  openGraph: {
    title: `${SITE.product} | ${SITE.brand}`,
    description:
      "Size özel yatırım profilinizi oluşturun, en uygun Kuzey Kıbrıs projesini keşfedin.",
    type: "website",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0F1A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
