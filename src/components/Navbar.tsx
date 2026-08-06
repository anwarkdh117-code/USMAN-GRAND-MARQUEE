import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Sparkles, Menu as MenuIcon, X, ShieldCheck, Calendar } from 'lucide-react';
import { VENUE_DETAILS } from '../data/marqueeData';

interface NavbarProps {
  onOpenBooking: (pkgName?: string) => void;
  onOpenPromptGuide: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenPromptGuide, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/70 backdrop-blur-2xl border-b border-white/10 text-white shadow-2xl">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 p-0.5 shadow-lg shadow-amber-500/20">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center border border-amber-300/40">
              <span className="text-amber-400 font-serif font-bold text-lg tracking-wider">U</span>
            </div>
          </div>
          <div>
            <div className="font-serif font-bold text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 tracking-wide">
              USMAN GRAND MARQUEE
            </div>
            <div className="text-[10px] uppercase tracking-widest text-amber-400/80 font-medium">
              Faisalabad · Millat Road
            </div>
          </div>
        </motion.div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-amber-400 transition-colors cursor-pointer text-amber-300 font-semibold">
            Home
          </button>
          <button onClick={() => scrollTo('halls')} className="hover:text-amber-400 transition-colors cursor-pointer">
            Grand Halls
          </button>
          <button onClick={() => scrollTo('packages')} className="hover:text-amber-400 transition-colors cursor-pointer">
            Menu & Pricing
          </button>
          <button onClick={() => scrollTo('ai-planner')} className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-100 transition-colors cursor-pointer">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            AI Cost Planner
          </button>
          <button onClick={() => scrollTo('gallery')} className="hover:text-amber-400 transition-colors cursor-pointer">
            Gallery
          </button>
          <button onClick={() => scrollTo('reviews')} className="hover:text-amber-400 transition-colors cursor-pointer">
            Reviews
          </button>
          <button onClick={() => scrollTo('location')} className="hover:text-amber-400 transition-colors cursor-pointer">
            Location & Contact
          </button>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenAdmin}
            className="p-2 text-slate-400 hover:text-amber-300 hover:bg-slate-800/80 rounded-lg transition-all cursor-pointer"
            title="Admin Leads Portal"
          >
            <ShieldCheck className="w-5 h-5" />
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={`https://wa.me/${VENUE_DETAILS.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum! I would like to inquire about event booking at Usman Grand Marquee, Faisalabad.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm px-3.5 py-2 rounded-lg transition-all shadow-md shadow-emerald-900/30"
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-semibold text-sm px-4 py-2 rounded-lg transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Check Availability
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-slate-900 border-b border-amber-500/20 px-4 pt-3 pb-6 space-y-4 overflow-hidden"
          >
            <div className="flex flex-col space-y-3 text-base font-medium">
              <button
                onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left py-2 border-b border-slate-800 text-amber-300 font-semibold"
              >
                Home
              </button>
              <button
                onClick={() => scrollTo('halls')}
                className="text-left py-2 border-b border-slate-800 text-slate-200 hover:text-amber-400"
              >
                Grand Halls
              </button>
              <button
                onClick={() => scrollTo('packages')}
                className="text-left py-2 border-b border-slate-800 text-slate-200 hover:text-amber-400"
              >
                Menu & Packages
              </button>
              <button
                onClick={() => scrollTo('ai-planner')}
                className="text-left py-2 border-b border-slate-800 text-amber-300 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                AI Event Cost Planner
              </button>
              <button
                onClick={() => scrollTo('gallery')}
                className="text-left py-2 border-b border-slate-800 text-slate-200 hover:text-amber-400"
              >
                Photo Gallery
              </button>
              <button
                onClick={() => scrollTo('reviews')}
                className="text-left py-2 border-b border-slate-800 text-slate-200 hover:text-amber-400"
              >
                Customer Reviews
              </button>
              <button
                onClick={() => scrollTo('location')}
                className="text-left py-2 text-slate-200 hover:text-amber-400"
              >
                Location & Timings
              </button>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Book Date / Get Instant Quote
              </button>

              <a
                href={`https://wa.me/${VENUE_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp (+92 325 7910222)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

