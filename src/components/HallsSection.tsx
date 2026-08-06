import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HALLS_DATA } from '../data/marqueeData';
import { Users, Maximize, CheckCircle2, Calendar, Sparkles, ChevronRight } from 'lucide-react';

interface HallsSectionProps {
  onSelectHallBooking: (hallName: string) => void;
}

export const HallsSection: React.FC<HallsSectionProps> = ({ onSelectHallBooking }) => {
  const [activeTab, setActiveTab] = useState<string>(HALLS_DATA[0].id);

  const selectedHall = HALLS_DATA.find(h => h.id === activeTab) || HALLS_DATA[0];

  return (
    <section id="halls" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Luxurious Event Venues
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            Our Grand Ballrooms & Marquee Halls
          </h2>
          <p className="text-slate-300 text-base">
            Designed to host grand royal weddings, intimate receptions, and corporate galas on Millat Road, Faisalabad.
          </p>
        </motion.div>

        {/* Hall Switcher Tabs */}
        <div className="mt-10 flex justify-center gap-3">
          {HALLS_DATA.map((hall) => (
            <motion.button
              key={hall.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTab(hall.id)}
              className={`px-6 py-3 rounded-xl font-medium text-sm sm:text-base transition-all cursor-pointer flex items-center gap-2 relative ${
                activeTab === hall.id
                  ? 'glass-button-gold text-slate-950 font-bold'
                  : 'glass-card text-slate-300 hover:text-amber-300 hover:border-amber-500/30'
              }`}
            >
              <span>{hall.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === hall.id ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-950/40 text-amber-300'}`}>
                {hall.capacity}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Hall Feature Detail Showcase with AnimatePresence */}
        <div className="mt-10 glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/15">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedHall.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Hall Image */}
              <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px] overflow-hidden">
                <motion.img
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1.0 }}
                  transition={{ duration: 0.6 }}
                  src={selectedHall.image}
                  alt={selectedHall.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/90" />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 glass-pill text-amber-300 px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow-lg">
                  Faisalabad · Millat Road Location
                </div>
              </div>

              {/* Hall Content */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-amber-400 font-semibold text-xs tracking-widest uppercase">
                    Usman Grand Marquee Venue Option
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-amber-200">
                    {selectedHall.name}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {selectedHall.description}
                  </p>

                  {/* Specs pill row */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <div className="flex items-center gap-2 glass-pill px-3 py-1.5 rounded-lg text-xs text-amber-300 font-medium">
                      <Users className="w-4 h-4 text-amber-400" />
                      <span>{selectedHall.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2 glass-pill px-3 py-1.5 rounded-lg text-xs text-amber-300 font-medium">
                      <Maximize className="w-4 h-4 text-amber-400" />
                      <span>{selectedHall.area}</span>
                    </div>
                  </div>

                  {/* Key Features list */}
                  <div className="space-y-2.5 pt-3">
                    <div className="text-slate-200 font-medium text-xs uppercase tracking-wider text-amber-400/90">
                      Included Hall Highlights:
                    </div>
                    {selectedHall.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.08 }}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Venue Direct Hotline</div>
                    <div className="text-amber-300 font-bold text-sm">+92 325 7910222</div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectHallBooking(selectedHall.name)}
                    className="glass-button-gold text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg text-sm flex items-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    Reserve {selectedHall.name.split('(')[0]}
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

