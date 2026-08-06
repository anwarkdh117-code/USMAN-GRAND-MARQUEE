import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_IMAGES } from '../data/marqueeData';
import { Camera, Eye, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const categories = ['All', 'Baraat', 'Valima', 'Mehndi', 'Stage Decor', 'Buffet'];

  const filteredImages = activeFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-amber-400" />
            Visual Splendor
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            Usman Grand Marquee Photo Gallery
          </h2>
          <p className="text-slate-300 text-base">
            Explore recent grand wedding setups, floral backdrops, and culinary banquets in Faisalabad.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'glass-button-gold text-slate-950 font-bold shadow-md'
                  : 'glass-pill text-slate-300 hover:text-amber-300'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                onClick={() => setLightboxImage(item.image)}
                className="group relative glass-card glass-card-hover rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/40 cursor-pointer shadow-lg transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 rounded-full glass-button-gold text-slate-950 flex items-center justify-center shadow-lg"
                    >
                      <Eye className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-bold text-slate-200 text-base group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-[10px] glass-pill text-amber-300 px-2 py-0.5 rounded border border-white/10">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md p-4 flex items-center justify-center cursor-pointer"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 text-slate-300 hover:text-white p-2 rounded-full bg-slate-800"
              >
                <X className="w-6 h-6" />
              </button>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl border border-amber-500/40"
              >
                <img
                  src={lightboxImage}
                  alt="Enlarged View"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

