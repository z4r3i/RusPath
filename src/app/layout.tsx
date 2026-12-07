import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "RusPath — آموزش زبان روسی",
  description: "یادگیری زبان روسی از صفر تا C2 بر اساس CEFR",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <head />
      <body className="bg-neutral-950 text-white antialiased font-[Vazirmatn,system-ui,sans-serif]">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
