import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VENUE_DETAILS, FAQS } from '../data/marqueeData';
import { MapPin, Phone, Clock, MessageSquare, Navigation, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { InstagramIcon, TikTokIcon, FacebookIcon } from './Footer';

export const LocationSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section id="location" className="py-20 bg-slate-950 text-white relative border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            Prime Location & Access
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            Visit Usman Grand Marquee in Faisalabad
          </h2>
          <p className="text-slate-300 text-base">
            Conveniently situated on Millat Road with ample valet parking for up to 300 vehicles.
          </p>
        </motion.div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Business Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl border border-white/15"
          >
            <h3 className="font-serif text-2xl font-bold text-amber-200 border-b border-white/10 pb-3">
              Venue Information
            </h3>

            <div className="space-y-4 text-sm">
              
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg glass-pill text-amber-400 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">Street Address</div>
                  <div className="text-slate-200 font-medium leading-relaxed">
                    {VENUE_DETAILS.address}
                  </div>
                  <div className="text-xs text-amber-400/90 font-mono mt-1">
                    Plus Code: {VENUE_DETAILS.plusCode}
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg glass-pill text-amber-400 shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">Booking Helpline</div>
                  <a
                    href={`tel:${VENUE_DETAILS.phone}`}
                    className="text-amber-300 font-bold text-lg hover:underline block"
                  >
                    {VENUE_DETAILS.phoneFormatted}
                  </a>
                  <div className="text-xs text-slate-400">Calls & WhatsApp Available</div>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg glass-pill text-amber-400 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase font-semibold">Operating Hours</div>
                  <div className="text-emerald-400 font-semibold text-sm">
                    {VENUE_DETAILS.openingHours}
                  </div>
                </div>
              </div>

            </div>

            {/* CTAs */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={VENUE_DETAILS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full glass-button-gold text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg text-sm"
              >
                <Navigation className="w-4 h-4" />
                Open Directions in Google Maps
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${VENUE_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Contact Venue Manager on WhatsApp
              </motion.a>

              {/* Social Channels */}
              <div className="pt-2">
                <div className="text-xs font-semibold text-slate-300 mb-2">Connect via Social Channels:</div>
                <div className="grid grid-cols-3 gap-2">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href={VENUE_DETAILS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-2.5 py-2 rounded-xl text-xs text-pink-400 hover:text-pink-300 hover:border-pink-500/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-medium"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Instagram</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href={VENUE_DETAILS.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-2.5 py-2 rounded-xl text-xs text-cyan-300 hover:text-cyan-200 hover:border-cyan-400/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-medium"
                  >
                    <TikTokIcon className="w-4 h-4" />
                    <span>TikTok</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href={VENUE_DETAILS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-2.5 py-2 rounded-xl text-xs text-blue-400 hover:text-blue-300 hover:border-blue-500/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer font-medium"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    <span>Facebook</span>
                  </motion.a>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Embedded Google Map Simulation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl overflow-hidden shadow-2xl relative min-h-[420px] flex flex-col border border-white/15"
          >
            <div className="bg-slate-950/80 p-3 px-4 border-b border-white/10 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-amber-400" />
                Usman Grand Marquee - Millat Road, Faisalabad
              </span>
              <span className="text-emerald-400 font-mono">31.4500° N, 73.0833° E</span>
            </div>

            {/* Embedded Interactive Map iframe targeting Usman Grand Marquee Millat Road Faisalabad */}
            <div className="w-full flex-1 min-h-[380px] relative">
              <iframe
                title="Usman Grand Marquee Map Location"
                src="https://maps.google.com/maps?q=Usman+Grand+Marquee+Millat+Road+Faisalabad+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px', filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

        </div>

        {/* FAQ Accordion Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto pt-10 space-y-6"
        >
          <div className="text-center space-y-2">
            <h3 className="font-serif text-2xl font-bold text-amber-300 flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-amber-400" />
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-slate-400">Everything you need to know about booking at Usman Grand Marquee.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 text-left font-serif font-semibold text-slate-200 text-sm sm:text-base flex items-center justify-between gap-4 cursor-pointer hover:text-amber-300"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? <ChevronUp className="w-5 h-5 text-amber-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />}
                </button>

                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4 text-xs sm:text-sm text-slate-400 border-t border-slate-800/80 pt-3 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

