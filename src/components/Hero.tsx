import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Sparkles, Star, ArrowRight, Calendar, Users, Award, Zap } from 'lucide-react';
import { VENUE_DETAILS } from '../data/marqueeData';
import marqueeExteriorImg from '../assets/images/usman_marquee_hero_1785233348654.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAiPlanner: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAiPlanner }) => {
  return (
    <section id="home" className="relative bg-slate-950 text-white min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Hero Image with Elegant Overlay and slow scale animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 10, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse' }}
          src={marqueeExteriorImg}
          alt="Usman Grand Marquee Exterior Faisalabad"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Soft gradient overlays for text readability without obscuring the building */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl space-y-6"
        >
          
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-amber-300 text-xs sm:text-sm font-medium shadow-lg shadow-amber-950/40"
          >
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Millat Rd, Millat Town Khayaban E Kareem, Faisalabad</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </motion.div>

          {/* Royal Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            Faisalabad's Most <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              Grand & Luxury
            </span>{" "}
            Event Marquee
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl"
          >
            Host your wedding Baraat, Valima, Mehndi & corporate galas in opulent pillarless ballrooms with crystal chandeliers, gourmet custom catering, and 5-star service.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-2 flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03, translateY: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-base px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Calendar className="w-5 h-5 text-slate-950" />
              Book Your Date / Get Quote
              <ArrowRight className="w-4 h-4 ml-1" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, translateY: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAiPlanner}
              className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 font-semibold text-base px-5 py-3.5 rounded-xl transition-all cursor-pointer backdrop-blur-md"
            >
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              AI Budget & Menu Estimator
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.02 }}
              href={`tel:${VENUE_DETAILS.phone}`}
              className="inline-flex items-center gap-2 text-slate-300 hover:text-amber-300 font-medium text-sm px-4 py-3 rounded-lg hover:bg-slate-900/60 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              Direct Call: {VENUE_DETAILS.phoneFormatted}
            </motion.a>
          </motion.div>

          {/* Venue Feature Badges Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10"
          >
            {[
              { icon: Users, val: "1,200+", label: "Guest Capacity" },
              { icon: Award, val: "2 Halls", label: "Grand & Aesthetic" },
              { icon: Zap, val: "100%", label: "Generator Backup" },
              { icon: Star, val: "Valet", label: "300+ Cars Parking" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card glass-card-hover p-4 rounded-xl cursor-default"
              >
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xl font-serif">
                  <item.icon className="w-5 h-5" />
                  {item.val}
                </div>
                <div className="text-slate-300 text-xs font-medium mt-1">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

