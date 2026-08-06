import React from 'react';
import { VENUE_DETAILS } from '../data/marqueeData';
import { MapPin, Phone, Clock, MessageSquare, Code, Heart, ArrowUp, ExternalLink } from 'lucide-react';

export const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export const TikTokIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .56.04.82.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.91 1.62V7.22a4.85 4.85 0 0 1-1-.53z"/>
  </svg>
);

export const FacebookIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface FooterProps {
  onOpenPromptGuide: () => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPromptGuide, onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950/80 backdrop-blur-xl text-white border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                  <span className="text-amber-400 font-serif font-bold text-base">U</span>
                </div>
              </div>
              <span className="font-serif font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400">
                USMAN GRAND MARQUEE
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Faisalabad's premier event venue hosting royal wedding celebrations, Baraat, Valima, Mehndi functions, and corporate galas with 5-star catering on Millat Road.
            </p>

            <div className="text-xs text-amber-300 font-medium space-y-1">
              <div>📍 {VENUE_DETAILS.address}</div>
              <div>📍 Plus Code: {VENUE_DETAILS.plusCode}</div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2 space-y-2">
              <div className="text-xs font-semibold text-slate-300">Follow Us on Social Media:</div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={VENUE_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill px-3 py-1.5 rounded-lg text-xs text-pink-400 hover:text-pink-300 hover:border-pink-500/40 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href={VENUE_DETAILS.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill px-3 py-1.5 rounded-lg text-xs text-cyan-300 hover:text-cyan-200 hover:border-cyan-400/40 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <TikTokIcon className="w-4 h-4 text-cyan-300" />
                  <span>TikTok</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href={VENUE_DETAILS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill px-3 py-1.5 rounded-lg text-xs text-blue-400 hover:text-blue-300 hover:border-blue-500/40 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <FacebookIcon className="w-4 h-4 text-blue-400" />
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3 text-xs sm:text-sm">
            <h4 className="font-serif font-bold text-amber-300 text-base border-b border-slate-800 pb-2">
              Contact & Hours
            </h4>
            <div className="space-y-2 text-slate-300">
              <a href={`tel:${VENUE_DETAILS.phone}`} className="hover:text-amber-300 block font-semibold text-amber-400">
                📞 {VENUE_DETAILS.phoneFormatted}
              </a>
              <div>🕒 {VENUE_DETAILS.openingHours}</div>
              <a
                href={`https://wa.me/${VENUE_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline block font-medium"
              >
                💬 WhatsApp Chat Available
              </a>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3 text-xs sm:text-sm">
            <h4 className="font-serif font-bold text-amber-300 text-base border-b border-slate-800 pb-2">
              Website Tools
            </h4>
            <div className="space-y-2 text-slate-300">
              <button onClick={onOpenBooking} className="hover:text-amber-400 block cursor-pointer">
                • Date Availability Check
              </button>
              <button onClick={() => { const el = document.getElementById('reviews'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-amber-400 block cursor-pointer">
                • Verified Google Reviews
              </button>
              <button onClick={scrollToTop} className="hover:text-amber-400 block cursor-pointer">
                • Back to Top
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Usman Grand Marquee, Faisalabad, Pakistan. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a href={VENUE_DETAILS.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors" title="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href={VENUE_DETAILS.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" title="TikTok">
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a href={VENUE_DETAILS.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" title="Facebook">
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-amber-400 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              Top
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

