import React from 'react';
import { motion } from 'motion/react';
import { REVIEWS_DATA, VENUE_DETAILS } from '../data/marqueeData';
import { Star, ExternalLink, ThumbsUp, Share2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 text-white relative">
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
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Google Verified Customer Reviews
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            What Our Honored Guests Say
          </h2>
          <p className="text-slate-300 text-base">
            Real feedback from recent wedding receptions and events hosted at Usman Grand Marquee, Faisalabad.
          </p>
        </motion.div>

        {/* Overall Google Rating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex justify-center"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            href={VENUE_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover px-6 py-3 rounded-2xl flex flex-wrap items-center justify-center gap-4 border border-white/15 shadow-xl hover:border-amber-500/40"
          >
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z" />
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 22.3 12 23z" />
              </svg>
              <span className="font-bold text-lg text-amber-200">Google Reviews</span>
            </div>
            
            <div className="flex items-center gap-1 text-amber-400">
              <span className="font-extrabold text-xl text-white">4.9</span>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-300 border-l border-white/10 pl-4 flex items-center gap-1.5">
              <span>Millat Road, Faisalabad</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </div>
          </motion.a>
        </motion.div>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-white/12 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Author Info Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full ${review.avatarColor} text-white font-bold flex items-center justify-center text-lg shadow-md shrink-0`}>
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-100 text-sm flex items-center gap-1.5">
                        {review.author}
                      </div>
                      <div className="text-xs text-slate-400 font-medium flex flex-wrap items-center gap-1 mt-0.5">
                        {review.badge && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold text-[10px]">
                            {review.badge}
                          </span>
                        )}
                        <span>{review.stats}</span>
                      </div>
                    </div>
                  </div>

                  <svg className="w-5 h-5 opacity-60" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                    <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12.5s.7 2.8 1.9 5.2l3.7-2.9z" />
                    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 22.3 12 23z" />
                  </svg>
                </div>

                {/* Stars and Time */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{review.timeAgo}</span>
                </div>

                {/* Review Quote */}
                <p className="text-slate-200 text-sm font-medium leading-relaxed italic pt-1">
                  "{review.text}"
                </p>
              </div>

              {/* Action Bar */}
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1 hover:text-amber-300 transition-colors cursor-pointer">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Like</span>
                </span>
                <span className="flex items-center gap-1 hover:text-amber-300 transition-colors cursor-pointer">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

