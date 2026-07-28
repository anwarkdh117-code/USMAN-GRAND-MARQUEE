import React, { useState } from 'react';
import { Code, Copy, Check, Sparkles, Terminal, FileCode, Layers, ShieldCheck, X } from 'lucide-react';

interface PromptGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromptGuideSection: React.FC<PromptGuideProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const professionalPromptText = `Create a ultra-luxurious, modern, high-converting React + Tailwind CSS web application for "Usman Grand Marque", a premier wedding marquee and banquet hall located at Millat Road, Millat Town Khayaban E Kareem, Faisalabad, Pakistan (Phone: +92 325 7910222, Hours: Open daily until 10:00 PM).

Key Design & Aesthetic Standards:
- Visual Theme: Royal Gold (#D97706 / #F59E0B), Emerald Green accents, Cream Ivory, and Deep Obsidian Dark Canvas. Use elegant serif typography for headings (Playfair / Cormorant / Cinzel style) with generous padding and crisp glassmorphic cards.
- Mobile First & Responsive Layout: Desktop sticky navigation bar with operational badge "Open Daily · Closes 10:00 PM", direct phone hotline (+92 325 7910222), and quick WhatsApp quote button.

Core Features & Functional Modules:
1. Hero Banner: High-impact full-width marquee exterior image background, location tags ("Millat Rd, Faisalabad"), capacity counters (1,200+ Guests, 2 Grand Halls, 300+ Valet Parking, 100% Industrial Generator Backup), and CTA buttons to check date availability.
2. Grand Halls Showcase: Interactive tabbed view comparing Hall A (Grand Royal Marquee - 1,200 capacity with 28ft ceilings and crystal chandeliers) and Hall B (Executive Crystal Hall - 500 capacity with 4K LED stage backdrop).
3. Culinary Menu & Package Customizer:
   - Silver Classic (Rs. 2,200/head), Gold Imperial (Rs. 3,200/head), Platinum Royal (Rs. 4,500/head) banquet packages.
   - Interactive Menu Customizer where users select starters, main courses (Mutton Dum Biryani, Desi Ghee Mutton Karahi), live BBQ stations (Seekh Kabab), desserts (Hot Gulab Jamun), and drinks to dynamically calculate per-head and total event cost in PKR.
4. AI Event Concierge & Budget Planner: Gemini AI API integration (/api/estimate-event) providing personalized budget breakdowns, decor theme advice, and timing tips based on guest count and function type (Baraat, Valima, Mehndi, Corporate).
5. Booking Inquiry Modal & Voucher Generator: Modal form collecting Name, Phone, Date, Guest Count, Hall choice, generating an official quotation voucher and redirecting with pre-filled WhatsApp message to +92 325 7910222.
6. Photo Gallery: Filterable wedding event photography showcase.
7. Location & Google Map: Millat Road Faisalabad embedded map, directions button, and FAQ accordion.
8. Admin Leads Drawer: In-memory lead management portal to track booking inquiries.`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(professionalPromptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto flex items-center justify-center">
      <div className="glass-card border border-white/15 rounded-2xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-lg glass-pill transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 border-b border-slate-800 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Code className="w-3.5 h-3.5 text-amber-400" />
            Professional AI Prompt Blueprint
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-amber-200">
            Marquee & Wedding Venue Website Prompt
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm">
            Yeh professional-level prompt aap kisi bhi AI Model (Gemini, Claude, GPT-4o) ko de kar aisi luxurious marquee website generate karwa sakte hain:
          </p>
        </div>

        {/* Prompt Code Block */}
        <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-200 space-y-3 max-h-[360px] overflow-y-auto leading-relaxed">
          <div className="flex items-center justify-between text-slate-500 border-b border-slate-800/80 pb-2 text-[11px] font-sans">
            <span className="flex items-center gap-1.5 font-mono text-amber-400">
              <Terminal className="w-3.5 h-3.5" />
              PROMPT_BLUEPRINT.txt
            </span>
            <span>Usman Grand Marque Architecture</span>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-amber-100/90 leading-normal">
            {professionalPromptText}
          </pre>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Tested & Verified for full-stack React, Vite, Express & Gemini AI
          </div>

          <button
            onClick={copyToClipboard}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center gap-2 cursor-pointer ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 hover:from-amber-400 hover:to-yellow-400'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                Prompt Copied to Clipboard!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Full Professional Prompt
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
