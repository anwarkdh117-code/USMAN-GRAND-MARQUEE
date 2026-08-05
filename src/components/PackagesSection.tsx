import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PACKAGES_DATA, MENU_ITEMS_CATALOG } from '../data/marqueeData';
import { Check, Star, Sparkles, ChefHat, Plus, ShoppingBag, Calculator, MessageSquare, ArrowRight, FileText } from 'lucide-react';
import { OfficialRateCard } from './OfficialRateCard';

interface PackagesSectionProps {
  onSelectPackageBooking: (pkgName: string, calculatedPricePerHead?: number, selectedDishes?: string[]) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackageBooking }) => {
  const [activeMode, setActiveMode] = useState<'rate-card' | 'packages' | 'customizer'>('rate-card');
  
  // Custom Menu Builder state
  const [customGuests, setCustomGuests] = useState<number>(350);
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>([
    'm1', // Mutton Dum Biryani
    'm3', // Desi Ghee Mutton Karahi
    'b1', // Chicken Seekh Kabab
    'br1', // Roghani Naan
    'd1', // Hot Gulab Jamun
    'bev1' // Soft drinks
  ]);

  const toggleDish = (id: string) => {
    setSelectedDishIds(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const basePricePerHead = 1200; // Venue base rent & setup cost
  const customDishes = MENU_ITEMS_CATALOG.filter(item => selectedDishIds.includes(item.id));
  const customDishCost = customDishes.reduce((sum, item) => sum + (typeof item.priceDeltaPkr === 'number' ? item.priceDeltaPkr : 0), 0);
  const calculatedPerHead = basePricePerHead + customDishCost;
  const calculatedTotalPkr = calculatedPerHead * customGuests;

  return (
    <section id="packages" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <ChefHat className="w-3.5 h-3.5" />
            5-Star Culinary & Setup Packages
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            Per-Head Catering & Event Menu Rates
          </h2>
          <p className="text-slate-400 text-base">
            Choose from our signature banquet plans or customize your own menu with live cooking stations.
          </p>
        </motion.div>

        {/* View Switcher Tabs */}
        <div className="mt-8 flex justify-center">
          <div className="glass-pill p-1.5 rounded-xl flex flex-wrap justify-center gap-2 max-w-full">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveMode('rate-card')}
              className={`px-4 sm:px-5 py-2 rounded-lg font-medium text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'rate-card'
                  ? 'glass-button-gold text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Official Rate List Card (اصلی ریٹ لسٹ)</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveMode('packages')}
              className={`px-4 sm:px-5 py-2 rounded-lg font-medium text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'packages'
                  ? 'glass-button-gold text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>Package Cards (Options 1-4)</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveMode('customizer')}
              className={`px-4 sm:px-5 py-2 rounded-lg font-medium text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                activeMode === 'customizer'
                  ? 'glass-button-gold text-slate-950 font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Build Custom Menu</span>
            </motion.button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* MODE 0: OFFICIAL RATE CARD VIEW */}
          {activeMode === 'rate-card' && (
            <motion.div
              key="official-rate-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-12"
            >
              <OfficialRateCard
                onSelectOption={(optionName, pricePerHead) => onSelectPackageBooking(optionName, pricePerHead)}
              />
            </motion.div>
          )}

          {/* MODE 1: STANDARD PACKAGES GRID */}
          {activeMode === 'packages' && (
            <motion.div
              key="packages-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {PACKAGES_DATA.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between glass-card glass-card-hover ${
                    pkg.featured ? 'scale-105 shadow-2xl ring-2 ring-amber-400/80 z-10 border-amber-500/40' : 'shadow-xl'
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Most Popular Choice
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-amber-200 mb-1">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-slate-300 mb-4">{pkg.tagline}</p>

                    <div className="glass-pill p-4 rounded-xl border border-white/15 mb-6 text-center shadow-inner">
                      <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">Rate Per Head</span>
                      <span className="text-3xl font-extrabold text-amber-300 font-serif">
                        PKR {pkg.pricePerHeadPkr.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 block font-medium">+ Govt Taxes</span>
                    </div>

                    {/* Menu Items */}
                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400/90 mb-2 border-b border-white/10 pb-1">
                          Culinary Feast Included:
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                          {pkg.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400/90 mb-2 border-b border-white/10 pb-1">
                          Hall & Decor Inclusions:
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {pkg.includedServices.map((service, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectPackageBooking(pkg.name)}
                    className="w-full py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 glass-button-gold text-slate-950"
                  >
                    Select {pkg.name} Package
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* MODE 2: CUSTOM MENU BUILDER */}
          {activeMode === 'customizer' && (
            <motion.div
              key="customizer-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-12 bg-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Dish Selection List */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-xl font-bold font-serif text-amber-200">
                      Pick Dishes for Your Custom Menu
                    </h3>
                    <p className="text-xs text-slate-400">
                      Select starter, main course, live barbecue, breads & desserts.
                    </p>
                  </div>

                  {/* Guest Count Input */}
                  <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-400">Guests:</span>
                    <input
                      type="number"
                      min="100"
                      max="1200"
                      step="50"
                      value={customGuests}
                      onChange={(e) => setCustomGuests(Math.max(100, Number(e.target.value)))}
                      className="w-20 bg-slate-900 text-amber-300 font-bold text-sm px-2 py-1 rounded border border-slate-700 text-center"
                    />
                  </div>
                </div>

                {/* Categorized Menu Catalog */}
                {['Starter', 'Main Course', 'BBQ Station', 'Breads', 'Dessert', 'Beverages'].map((cat) => {
                  const categoryItems = MENU_ITEMS_CATALOG.filter(i => i.category === cat);
                  if (categoryItems.length === 0) return null;

                  return (
                    <div key={cat} className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800/80 pb-1">
                        {cat}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {categoryItems.map((item) => {
                          const isSelected = selectedDishIds.includes(item.id);
                          return (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => toggleDish(item.id)}
                              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                                isSelected
                                  ? 'bg-amber-950/40 border-amber-400 text-amber-200 shadow-md'
                                  : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-sm">{item.name}</span>
                                  {item.isPopular && (
                                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
                                      Popular
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-400 leading-tight">{item.description}</p>
                                <div className="text-xs font-mono text-amber-400/90 font-medium">
                                  +PKR {item.priceDeltaPkr}/head
                                </div>
                              </div>

                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                                isSelected ? 'bg-amber-500 border-amber-300 text-slate-950' : 'border-slate-700'
                              }`}>
                                {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5 text-slate-500" />}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Customizer Live Summary Panel */}
              <div className="lg:col-span-4 bg-slate-950 border border-amber-500/30 rounded-xl p-5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                    <span className="font-serif font-bold text-amber-300 text-lg">Custom Menu Summary</span>
                    <ShoppingBag className="w-5 h-5 text-amber-400" />
                  </div>

                  <div className="text-xs text-slate-400">
                    Selected Items ({customDishes.length}):
                  </div>

                  <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1 text-xs">
                    {customDishes.length === 0 ? (
                      <div className="text-slate-500 italic py-4 text-center">No dishes selected yet. Click any dish to add to menu!</div>
                    ) : (
                      customDishes.map(d => (
                        <div key={d.id} className="flex items-center justify-between bg-slate-900 p-2 rounded border border-slate-800">
                          <span className="text-slate-200 font-medium">{d.name}</span>
                          <span className="text-amber-400 font-mono">+PKR {d.priceDeltaPkr}</span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Base Venue & Setup Rate:</span>
                      <span className="font-mono text-slate-200">PKR {basePricePerHead}/head</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Selected Culinary Additions:</span>
                      <span className="font-mono text-amber-400">+PKR {customDishCost}/head</span>
                    </div>
                    <div className="border-t border-slate-800 pt-2 flex justify-between text-sm font-bold text-amber-300">
                      <span>Calculated Per Head:</span>
                      <span className="font-mono text-lg text-amber-300">PKR {calculatedPerHead.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Estimated Total ({customGuests} Guests):</span>
                      <span className="font-bold text-emerald-400 font-mono text-sm">
                        PKR {calculatedTotalPkr.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectPackageBooking(
                    'Custom Personalized Menu',
                    calculatedPerHead,
                    customDishes.map(d => d.name)
                  )}
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-yellow-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Request Quote with Custom Menu
                </motion.button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

