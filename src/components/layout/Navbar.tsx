"use client";
import Link from "next/link";
import { User, Menu, Star } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-cosmic-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Star className="w-8 h-8 text-cosmic-gold fill-cosmic-gold" />
            <span className="text-2xl font-serif font-bold text-white tracking-wide">
              Cosmo<span className="text-cosmic-gold">Connect</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {['Horoscopes', 'Matchmaking', 'Live Astrologers', 'Blog'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-300 hover:text-cosmic-gold transition-colors font-medium text-sm uppercase tracking-wider">
                {item}
              </Link>
            ))}
            
            <button className="bg-cosmic-gold hover:bg-yellow-500 text-black px-6 py-2 rounded-full font-bold transition-all shadow-lg shadow-cosmic-gold/20 flex items-center gap-2">
              <User size={18} /> Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Dropdown (Simplified) */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-cosmic-800 border-b border-white/10"
        >
          {/* Mobile links here */}
        </motion.div>
      )}
    </nav>
  );
}