
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Distraction Cost Calculator | RECLAIM",
  description:
    "Discover how much time you lose to distraction and calculate the opportunity cost of your lost focus.",
  applicationName: "RECLAIM",
  keywords: [
    "Distraction Cost Calculator",
    "Productivity",
    "Time Management",
    "Focus",
    "RECLAIM",
  ],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030F1A] text-[#F4F7FA]">
        {children}
      </body>
    </html>
  );
}
