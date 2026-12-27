import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "./_components/sections";
import { SiteHeader } from "./_components/site-header";
import "./globals.css";

const geist = localFont({
  src: "./_assets/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CV Yulia Karya | Kontraktor & Renovasi Bangunan di Bali",
    template: "%s | CV Yulia Karya",
  },
  description: "Jasa pembangunan dan renovasi bangunan di Tabanan, Badung, Denpasar, dan sekitarnya. Hubungi CV Yulia Karya untuk RAB dan penawaran gratis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={geist.variable}>
      <body>
        <a href="#konten-utama" className="skip-link">Lewati ke konten utama</a>
        <SiteHeader />
        <main id="konten-utama" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
