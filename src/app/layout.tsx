import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import AIChatWidget from "@/components/ai/AIChatWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "CosmoConnect | Your Guide to the Stars",
  description: "Premium Astrology, Horoscope & Live Consultations",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} bg-cosmic-900 text-white min-h-screen selection:bg-cosmic-gold selection:text-black`}>
        <Navbar />
        <main className="pt-20"> {/* Offset for fixed navbar */}
          {children}
        </main>
        
        {/* Global Floating AI Assistant */}
        <AIChatWidget /> 
      </body>
    </html>
  );
}