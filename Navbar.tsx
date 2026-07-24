"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Features", "Solutions", "Pricing", "Docs", "Resources", "FAQ"];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 glass border-b border-border/50 shadow-lg" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center glow">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">ChatBolt</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-muted-text hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-white hover:text-primary transition-colors px-4 py-2">
            Login
          </button>
          <button className="text-sm font-medium bg-primary/10 text-primary border border-primary/30 px-5 py-2.5 rounded-full hover:bg-primary/20 transition-all glow-hover">
            Get Started
          </button>
        </div>
        
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 border-b border-border p-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-muted-text p-2 hover:bg-white/5 rounded-md">
              {link}
            </a>
          ))}
          <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border/50">
            <button className="w-full text-center py-2 text-white">Login</button>
            <button className="w-full py-2 bg-primary/10 text-primary rounded-md border border-primary/30">
              Get Started
            </button>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
