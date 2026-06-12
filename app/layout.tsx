import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "CRM Mastery — Strategy, Software & Execution",
    template: "%s · CRM Mastery",
  },
  description:
    "A complete practitioner-grade course on Customer Relationship Management: strategy, software landscape, data & analytics, implementation, and the future of CRM.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} h-full`}>
      <body className="min-h-full bg-white text-zinc-900">{children}</body>
    </html>
  );
}
