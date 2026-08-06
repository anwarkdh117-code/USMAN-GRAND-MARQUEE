import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PACKAGES_DATA, OFFICIAL_SWEETS_OPTIONS, MENU_ITEMS_CATALOG, OFFICIAL_TERMS, VENUE_DETAILS } from '../data/marqueeData';
import { FileText, Phone, Sparkles, CheckCircle2, ShieldAlert, Clock, Info, ArrowRight, Download, Share2, Printer } from 'lucide-react';

interface OfficialRateCardProps {
  onSelectOption: (optionName: string, pricePerHead: number) => void;
}

export const OfficialRateCard: React.FC<OfficialRateCardProps> = ({ onSelectOption }) => {
  const [activeTab, setActiveTab] = useState<'options' | 'addons' | 'terms'>('options');
  const [selectedLanguage, setSelectedLanguage] = useState<'both' | 'ur' | 'en'>('both');

  const printRateCard = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-8">
      
      {/* Rate Card Header Box */}
      <div className="glass-card border border-amber-500/30 rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/40 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Official Verified Marquee Rate Card
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-100">
              Usman Grand Marquee Faisalabad
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm font-medium flex items-center justify-center md:justify-start gap-2">
              <span>📍 Millat Road, Khayaban E Kareem, Fsd.</span>
              <span>•</span>
              <span className="text-amber-300">📞 {VENUE_DETAILS.phoneFormatted}</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={printRateCard}
              className="px-4 py-2 rounded-xl glass-pill text-xs font-semibold text-slate-200 hover:text-white border border-white/20 flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              Print Menu Card
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${VENUE_DETAILS.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum! Please send me the official PDF Rate List for Usman Grand Marquee.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Share2 className="w-4 h-4" />
              Get PDF on WhatsApp
            </motion.a>
          </div>
        </div>

        {/* Navigation Tabs Inside Rate Card */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('options')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'options'
                  ? 'glass-button-gold text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white glass-pill'
              }`}
            >
              📋 Package Options (1 to 4)
            </button>
            <button
              onClick={() => setActiveTab('addons')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'addons'
                  ? 'glass-button-gold text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white glass-pill'
              }`}
            >
              🍢 Extra Items Catalog (اضافی اشیاء)
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'terms'
                  ? 'glass-button-gold text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white glass-pill'
              }`}
            >
              📜 Terms & Booking Rules (شرائط و ضوابط)
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-lg border border-white/10 text-[11px]">
            <span className="text-slate-400 px-2 font-medium">Display:</span>
            <button
              onClick={() => setSelectedLanguage('both')}
              className={`px-2 py-0.5 rounded ${selectedLanguage === 'both' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'}`}
            >
              Bilingual (Eng+Urdu)
            </button>
            <button
              onClick={() => setSelectedLanguage('ur')}
              className={`px-2 py-0.5 rounded ${selectedLanguage === 'ur' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'}`}
            >
              اردو
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: 4 OFFICIAL MENU OPTIONS */}
      {activeTab === 'options' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES_DATA.map((pkg) => (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-2xl p-5 border shadow-xl flex flex-col justify-between relative ${
                  pkg.featured ? 'border-amber-400 ring-2 ring-amber-400/40 bg-slate-900/90' : 'border-white/12 bg-slate-900/70'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase px-3 py-0.5 rounded-full shadow">
                    Most Demanded
                  </div>
                )}

                <div className="space-y-4">
                  <div className="border-b border-white/10 pb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-xs uppercase tracking-wider mb-1">
                      {pkg.optionNumber}
                    </span>
                    <h4 className="font-serif font-bold text-slate-100 text-lg">
                      {pkg.name}
                    </h4>
                    <p className="font-sans text-amber-300 font-bold text-sm tracking-wide dir-rtl text-right">
                      {pkg.urduName}
                    </p>
                  </div>

                  {/* Rate Badge */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-white/10 text-center">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">Per Head Rate</span>
                    <span className="text-2xl font-extrabold text-amber-300 font-serif">
                      Rs. {pkg.pricePerHeadPkr.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-amber-400/90 block font-semibold">+ Tax</span>
                  </div>

                  {/* Menu Dishes List */}
                  <div>
                    <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-2">
                      Menu Selection / مینو ڈشز:
                    </div>
                    <ul className="space-y-2 text-xs text-slate-200">
                      {pkg.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 bg-slate-950/40 p-1.5 rounded border border-white/5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">
                            {selectedLanguage === 'ur' && pkg.urduItems ? pkg.urduItems[idx] : item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectOption(pkg.name, pkg.pricePerHeadPkr)}
                    className="w-full glass-button-gold text-slate-950 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <span>Book With {pkg.optionNumber}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sweets Selection Banner */}
          <div className="glass-card border border-amber-500/30 rounded-2xl p-6 bg-slate-900/90 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h4 className="font-serif text-lg font-bold text-amber-200">
                Sweets Choice Included in Packages (سویٹس مینو - کوئی ایک منتخب کریں)
              </h4>
            </div>
            <p className="text-xs text-slate-300">
              Every package rate includes 1 sweet of your choice from our traditional Pakistani dessert list:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {OFFICIAL_SWEETS_OPTIONS.map((sweet, idx) => (
                <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-white/10 text-center space-y-1 hover:border-amber-400/50 transition-colors">
                  <div className="text-xs font-bold text-amber-300">{sweet.en}</div>
                  <div className="text-sm font-bold text-amber-100 font-sans dir-rtl">{sweet.ur}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXTRA ADD-ONS CATALOG (اضافی اشیاء) */}
      {activeTab === 'addons' && (
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-white/15 space-y-4 bg-slate-900/90">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <h4 className="font-serif text-xl font-bold text-amber-200">
                  Extra Items & Live Station Add-ons (اضافی اشیاء و ریٹ)
                </h4>
                <p className="text-xs text-slate-300">
                  Enhance your wedding menu with additional starters, drinks, live BBQ counters, or whole goat roasts.
                </p>
              </div>
              <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 font-semibold self-start">
                Per-Head & Unit Add-ons
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MENU_ITEMS_CATALOG.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-950/80 p-4 rounded-xl border border-white/10 flex items-center justify-between gap-3 hover:border-amber-500/40 transition-all shadow-md"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-100">{item.name}</span>
                      {item.isPopular && (
                        <span className="bg-amber-500 text-slate-950 text-[9px] font-extrabold px-1.5 py-0.2 rounded">
                          HOT
                        </span>
                      )}
                    </div>
                    {item.urduName && (
                      <div className="text-xs text-amber-300 font-bold dir-rtl">
                        {item.urduName}
                      </div>
                    )}
                    <div className="text-[11px] text-slate-400">{item.description}</div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs text-slate-400 block font-medium">Rate</span>
                    <span className="text-sm font-extrabold text-amber-300 font-serif">
                      {typeof item.priceDeltaPkr === 'number'
                        ? `Rs. ${item.priceDeltaPkr.toLocaleString()}`
                        : item.priceDeltaPkr}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TERMS & CONDITIONS */}
      {activeTab === 'terms' && (
        <div className="space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/15 space-y-6 bg-slate-900/90">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0" />
              <div>
                <h4 className="font-serif text-xl font-bold text-amber-200">
                  Official Terms & Booking Conditions (شرائط و ضوابط)
                </h4>
                <p className="text-xs text-slate-300">
                  Please read the venue rules carefully prior to depositing advance booking payment.
                </p>
              </div>
            </div>

            {/* Event Shift Timings Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-amber-950/60 to-slate-950 p-4 rounded-xl border border-amber-500/30 flex items-center gap-3">
                <Clock className="w-8 h-8 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">Lunch Shift Timings</div>
                  <div className="text-lg font-bold text-slate-100 font-serif">1:00 PM – 4:00 PM</div>
                  <div className="text-[11px] text-slate-400">Day Event Banquet Window</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-950/60 to-slate-950 p-4 rounded-xl border border-amber-500/30 flex items-center gap-3">
                <Clock className="w-8 h-8 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">Dinner Shift Timings</div>
                  <div className="text-lg font-bold text-slate-100 font-serif">7:00 PM – 10:00 PM</div>
                  <div className="text-[11px] text-slate-400">Strict Punjab Govt 10 PM Closure</div>
                </div>
              </div>
            </div>

            {/* List of 10 Terms */}
            <div className="space-y-3">
              {OFFICIAL_TERMS.map((term, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-white/5 text-xs text-slate-200 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {idx + 1}
                  </span>
                  <span>{term}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/20 text-center space-y-1">
              <p className="text-xs text-amber-300 font-semibold">
                For Booking & Date Reservations Contact Venue Management:
              </p>
              <div className="text-lg font-extrabold text-white font-serif tracking-wider">
                📞 {VENUE_DETAILS.phoneFormatted}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
