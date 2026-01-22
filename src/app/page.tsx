"use client";
import { motion } from "framer-motion";
import ZodiacGrid from "@/components/home/ZodiacGrid";
import AstrologerCarousel from "@/components/home/AstrologerCarousel";

export default function Home() {
  return (
    <div className="bg-space-gradient min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        
        {/* Background Animation Element */}
        <div className="absolute inset-0 bg-[url('/stars-bg.png')] opacity-30 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cosmic-purple/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400"
          >
            Discover Your <span className="text-cosmic-gold">Cosmic Path</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-300 mb-10 leading-relaxed"
          >
            Connect with India's top Vedic astrologers or ask our AI Oracle for instant clarity on career, love, and life.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="bg-cosmic-gold text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
              Chat with Astrologer
            </button>
            <button className="border border-white/30 hover:border-cosmic-gold hover:text-cosmic-gold text-white px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm transition-all">
              Free Daily Horoscope
            </button>
          </motion.div>
        </div>
      </section>

      {/* Daily Horoscope Selector */}
      <ZodiacGrid />
      
      {/* Featured Astrologers */}
      <AstrologerCarousel />
      
    </div>
  );
}