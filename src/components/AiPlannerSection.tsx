import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, CheckCircle2, ChefHat, Building2, RefreshCw, Lightbulb } from 'lucide-react';
import { AiPlanResponse } from '../types';

interface AiPlannerSectionProps {
  onApplyAiPlan: (plan: AiPlanResponse) => void;
}

export const AiPlannerSection: React.FC<AiPlannerSectionProps> = ({ onApplyAiPlan }) => {
  const [eventType, setEventType] = useState<string>('Baraat');
  const [guestCount, setGuestCount] = useState<number>(400);
  const [budgetRange, setBudgetRange] = useState<string>('Gold Imperial (Rs. 3200/head)');
  const [preferredHall, setPreferredHall] = useState<string>('Grand Royal Marquee (Hall A)');
  const [season, setSeason] = useState<string>('Winter (Nov - Feb)');
  const [customNotes, setCustomNotes] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [planResult, setPlanResult] = useState<AiPlanResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/estimate-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          guestCount,
          budgetRange,
          preferredHall,
          season,
          customNotes
        })
      });

      const resData = await response.json();
      if (resData.success && resData.data) {
        setPlanResult(resData.data);
      } else {
        setErrorMsg('Could not fetch AI event estimate. Please try again.');
      }
    } catch (err: any) {
      console.error('AI Estimator Error:', err);
      setErrorMsg('Network error. Generating fallback estimation...');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-planner" className="py-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white border-t border-b border-amber-500/20">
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
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Gemini AI Event Concierge
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            Smart Event Cost & Menu Planner
          </h2>
          <p className="text-slate-300 text-base">
            Get an instant custom consultation, budget estimation in PKR, hall recommendation, and tailored Pakistani banquet menu suggestions for your event at Usman Grand Marquee.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Controls */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 shadow-2xl space-y-5 border border-white/15"
          >
            <h3 className="font-serif text-xl font-bold text-amber-300 border-b border-white/10 pb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Event Specifications
            </h3>

            <form onSubmit={handleGeneratePlan} className="space-y-4 text-xs sm:text-sm">
              
              {/* Event Type */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Event Function Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                >
                  <option value="Baraat Wedding" className="bg-slate-900 text-slate-100">Baraat Wedding Function</option>
                  <option value="Valima Reception" className="bg-slate-900 text-slate-100">Valima Reception</option>
                  <option value="Mehndi & Mayun" className="bg-slate-900 text-slate-100">Mehndi & Mayun Night</option>
                  <option value="Engagement / Ring Ceremony" className="bg-slate-900 text-slate-100">Engagement / Ring Ceremony</option>
                  <option value="Corporate Annual Gala" className="bg-slate-900 text-slate-100">Corporate Annual Gala</option>
                  <option value="Birthday / Anniversary Party" className="bg-slate-900 text-slate-100">Birthday / Anniversary Party</option>
                </select>
              </div>

              {/* Guest Count Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300 font-medium">
                  <span>Guest Count</span>
                  <span className="text-amber-400 font-bold">{guestCount} Guests</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="1200"
                  step="25"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>150 (Intimate)</span>
                  <span>600 (Medium)</span>
                  <span>1,200 (Grand)</span>
                </div>
              </div>

              {/* Budget / Menu Level */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Preferred Budget Standard</label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                >
                  <option value="Silver Classic (Rs. 2200/head)" className="bg-slate-900 text-slate-100">Silver Classic (Rs. 2,200/head)</option>
                  <option value="Gold Imperial (Rs. 3200/head)" className="bg-slate-900 text-slate-100">Gold Imperial (Rs. 3,200/head)</option>
                  <option value="Platinum Royal (Rs. 4500/head)" className="bg-slate-900 text-slate-100">Platinum Royal (Rs. 4,500/head)</option>
                </select>
              </div>

              {/* Season */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Event Season / Timing</label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                >
                  <option value="Peak Winter (Nov - Feb)" className="bg-slate-900 text-slate-100">Peak Winter Season (Nov - Feb)</option>
                  <option value="Spring (Mar - Apr)" className="bg-slate-900 text-slate-100">Spring Season (Mar - Apr)</option>
                  <option value="Summer (May - Aug)" className="bg-slate-900 text-slate-100">Summer Season (May - Aug)</option>
                  <option value="Autumn (Sep - Oct)" className="bg-slate-900 text-slate-100">Autumn Season (Sep - Oct)</option>
                </select>
              </div>

              {/* Special Notes */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Custom Requests or Ideas (Optional)</label>
                <textarea
                  rows={2}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g. Need cold fire entrance, live BBQ station, white orchids stage setup..."
                  className="w-full glass-input text-slate-100 rounded-lg p-2.5 placeholder-slate-400 text-xs"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full glass-button-gold text-slate-950 font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                    Analyzing Event with Gemini AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    Generate AI Estimate & Plan
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>

          {/* AI Plan Output Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden border border-white/15"
          >
            
            {loading && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
                <div className="text-amber-300 font-serif font-bold text-lg">Consulting Usman Grand Marque AI...</div>
                <p className="text-xs text-slate-400 max-w-sm">Calculating per-head rates, venue capacity for {guestCount} guests, and preparing Pakistani gourmet menu options...</p>
              </div>
            )}

            <AnimatePresence mode="wait">
              {!planResult ? (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 border border-dashed border-slate-800 rounded-xl my-auto"
                >
                  <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-slate-200">
                    Your Custom Event Estimate Will Appear Here
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-md">
                    Select your guest count and function type on the left, then click "Generate AI Estimate & Plan" to receive an instant budget breakdown in PKR.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  
                  {/* Result Title & Summary */}
                  <div className="border-b border-slate-800 pb-4">
                    <div className="text-xs uppercase tracking-wider text-amber-400 font-bold mb-1">
                      Custom AI Event Consultation Summary
                    </div>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      {planResult.summary}
                    </p>
                  </div>

                  {/* Key Cost & Venue Banner */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-amber-950/80 to-slate-900 border border-amber-500/40 p-4 rounded-xl">
                      <div className="text-xs text-amber-300/80 uppercase font-semibold">Total Budget Estimation</div>
                      <div className="text-2xl font-extrabold text-amber-300 font-serif mt-1">
                        PKR {planResult.estimatedCostPkr.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        (~PKR {planResult.costPerHeadPkr.toLocaleString()} / head for {guestCount} guests)
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <div className="text-xs text-slate-400 uppercase font-semibold flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-amber-400" />
                        Recommended Venue Hall
                      </div>
                      <div className="text-lg font-bold text-slate-100 font-serif mt-1">
                        {planResult.recommendedHall}
                      </div>
                      <div className="text-[11px] text-emerald-400 mt-0.5 font-medium">
                        ✓ Optimal capacity & climate setup
                      </div>
                    </div>
                  </div>

                  {/* Suggested Menu */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <ChefHat className="w-4 h-4" />
                      Recommended Gourmet Menu Selection
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {planResult.suggestedMenu.map((dish, i) => (
                        <div key={i} className="flex items-center gap-2 bg-slate-900 p-2 rounded border border-slate-800 text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{dish}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Decor & Pro Tips */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Event Planner Recommendations
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 space-y-1.5">
                      <div className="text-amber-200 font-semibold">Theme: {planResult.decorTheme}</div>
                      <ul className="list-disc list-inside text-slate-400 space-y-1">
                        {planResult.proTips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Apply AI Plan to Booking Form */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onApplyAiPlan(planResult)}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Proceed to Book Date with this Plan
                  </motion.button>

                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

