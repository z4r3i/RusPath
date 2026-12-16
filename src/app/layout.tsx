import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LanguageProvider } from "@/lib/i18n";
import localFont from "next/font/local";

const vazirmatn = localFont({
  src: [
    { path: "../../public/fonts/vazirmatn-400.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/vazirmatn-500.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/vazirmatn-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RusPath — Learn Russian",
  description: "Learn Russian from zero to C2 with the CEFR framework — bilingual English/Persian",
};

export const viewport: Metadata["viewport"] = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`dark ${vazirmatn.variable}`}>
      <head />
      <body className="bg-neutral-950 text-white antialiased font-sans">
        <LanguageProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
