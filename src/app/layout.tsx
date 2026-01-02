import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google"; // Keep Geist, it's premium enough
import "./globals.css";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CursorGlow from "@/components/ui/cursor-glow";
import Navbar from "@/components/layout/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NEXOVA | Premium Web Engineering",
  description: "Turn your website into a sales machine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-white selection:text-black`}
      >
        <SmoothScroll />
        <CursorGlow />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
