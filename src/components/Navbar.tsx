import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        isScrolled ? 'bg-white shadow-md py-4 px-10' : 'bg-transparent py-6 px-10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-dark rounded-[2px]" />
          <span className="font-display font-black text-2xl tracking-tighter uppercase">
            Glovo
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-semibold hover:opacity-70 transition-opacity">Restaurants</a>
          <a href="#how-it-works" className="text-sm font-semibold hover:opacity-70 transition-opacity">Groceries</a>
          <a href="#testimonials" className="text-sm font-semibold hover:opacity-70 transition-opacity">Pharmacy</a>
          <button className="btn-black">
            Get the App
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-black p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-6 px-6 space-y-4"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-bold">Features</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-bold">How it works</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-lg font-bold">Reviews</a>
            <button className="w-full bg-primary text-dark py-4 rounded-xl font-bold text-lg uppercase tracking-tight">
              Start Ordering Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
