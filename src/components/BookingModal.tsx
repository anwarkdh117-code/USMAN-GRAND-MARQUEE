import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: string;
  initialRatePerHead?: number;
  initialDishes?: string[];
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialPackage = 'Gold Imperial (Rs. 3200/head)',
  initialRatePerHead = 3200,
  initialDishes = []
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState('Baraat Wedding');
  const [eventDate, setEventDate] = useState('2026-11-20');
  const [timeSlot, setTimeSlot] = useState<'Lunch' | 'Dinner'>('Dinner');
  const [guestCount, setGuestCount] = useState<number>(350);
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);
  const [specialRequests, setSpecialRequests] = useState('');

  const [loading, setLoading] = useState(false);
  const [successVoucher, setSuccessVoucher] = useState<any | null>(null);
  const [whatsappLink, setWhatsappLink] = useState('');

  if (!isOpen) return null;

  const estimatedTotal = (initialRatePerHead || 3200) * guestCount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/submit-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          eventType,
          eventDate,
          timeSlot,
          guestCount,
          selectedPackage,
          estimatedTotal,
          specialRequests: initialDishes.length > 0 
            ? `Custom Dishes: ${initialDishes.join(', ')}. Note: ${specialRequests}`
            : specialRequests
        })
      });

      const resData = await response.json();
      if (resData.success) {
        setSuccessVoucher(resData.inquiry);
        setWhatsappLink(resData.whatsappUrl);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error('Booking submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="glass-card border border-white/15 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative"
      >
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-lg glass-pill transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!successVoucher ? (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3 space-y-1">
              <div className="text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Usman Grand Marquee Date Reservation
              </div>
              <h3 className="font-serif text-2xl font-bold text-amber-200">
                Book Event Date & Request Quote
              </h3>
              <p className="text-xs text-slate-400">
                Submit your event details to check date availability and receive a formal quotation for Millat Road, Faisalabad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chaudhry Usman"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Mobile Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Event Function Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                  >
                    <option value="Baraat Wedding" className="bg-slate-900 text-slate-100">Baraat Wedding Function</option>
                    <option value="Valima Reception" className="bg-slate-900 text-slate-100">Valima Reception</option>
                    <option value="Mehndi / Mayun" className="bg-slate-900 text-slate-100">Mehndi / Mayun Night</option>
                    <option value="Engagement Ceremony" className="bg-slate-900 text-slate-100">Engagement Ceremony</option>
                    <option value="Corporate Event" className="bg-slate-900 text-slate-100">Corporate Annual Event</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Target Event Date *</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full glass-input text-slate-100 rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value as 'Lunch' | 'Dinner')}
                    className="w-full bg-slate-950 text-slate-100 border border-slate-700 rounded-lg p-2.5 focus:border-amber-400 focus:outline-none"
                  >
                    <option value="Dinner">Dinner (7:00 PM - 10:00 PM)</option>
                    <option value="Lunch">Lunch (1:00 PM - 4:00 PM)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Expected Guest Count</label>
                  <input
                    type="number"
                    min="100"
                    max="1200"
                    step="25"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full bg-slate-950 text-slate-100 border border-slate-700 rounded-lg p-2.5 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Selected Package</label>
                  <input
                    type="text"
                    disabled
                    value={selectedPackage}
                    className="w-full bg-slate-900 text-amber-300 font-semibold border border-slate-800 rounded-lg p-2.5"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium">Special Requests or Notes</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Stage floral preferences, cold fire entry, bridal room requirement..."
                  className="w-full bg-slate-950 text-slate-100 border border-slate-700 rounded-lg p-2.5 focus:border-amber-400 focus:outline-none placeholder-slate-600"
                />
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Estimated Total Quote</div>
                  <div className="text-xl font-bold font-serif text-amber-300">
                    PKR {estimatedTotal.toLocaleString()}
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <span>{guestCount} Guests</span> · <span className="text-emerald-400">Free Valet Parking</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold py-3.5 rounded-xl transition-all shadow-xl shadow-amber-500/20 text-base cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Processing Inquiry...' : 'Submit Inquiry & Get WhatsApp Voucher'}
              </motion.button>

            </form>
          </div>
        ) : (
          /* Official Quotation Voucher */
          <div className="space-y-6 text-slate-100">
            <div className="text-center space-y-2 border-b border-amber-500/30 pb-4">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-amber-200">
                Inquiry Received Successfully!
              </h3>
              <p className="text-xs text-slate-300">
                Inquiry Voucher ID: <span className="text-amber-400 font-mono font-bold">{successVoucher.id}</span>
              </p>
            </div>

            {/* Voucher Details */}
            <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-5 space-y-3 text-xs sm:text-sm font-sans">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Client Name:</span>
                <span className="font-bold text-slate-100">{successVoucher.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Phone Contact:</span>
                <span className="font-bold text-amber-300">{successVoucher.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Event & Date:</span>
                <span className="font-bold text-slate-100">{successVoucher.eventType} on {successVoucher.eventDate} ({successVoucher.timeSlot})</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Guest Count & Package:</span>
                <span className="font-bold text-slate-100">{successVoucher.guestCount} Guests ({successVoucher.selectedPackage})</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">Estimated Total:</span>
                <span className="font-bold text-lg font-serif text-emerald-400">PKR {Number(successVoucher.estimatedTotal).toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg text-sm"
              >
                <MessageSquare className="w-5 h-5" />
                Send Inquiry Voucher via WhatsApp (+92 325 7910222)
              </a>

              <button
                onClick={onClose}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl text-xs"
              >
                Close Window
              </button>
            </div>

          </div>
        )}

      </motion.div>
    </motion.div>
  );
};

