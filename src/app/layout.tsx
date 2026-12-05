import type { Metadata } from "next";
import Link from "next/link";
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-neutral-950 text-white antialiased font-[Vazirmatn,system-ui,sans-serif]">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
