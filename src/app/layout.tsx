import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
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
  title: "RusPath — آموزش زبان روسی",
  description: "یادگیری زبان روسی از صفر تا C2 بر اساس CEFR",
};

export const viewport: Metadata["viewport"] = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={`dark ${vazirmatn.variable}`}>
      <head />
      <body className="bg-neutral-950 text-white antialiased font-sans">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
