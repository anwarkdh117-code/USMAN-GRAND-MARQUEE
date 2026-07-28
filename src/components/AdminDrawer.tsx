import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, RefreshCw, CheckCircle2, Phone, Calendar, Clock, Search, MessageSquare } from 'lucide-react';
import { BookingInquiryData } from '../types';

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDrawer: React.FC<AdminDrawerProps> = ({ isOpen, onClose }) => {
  const [inquiries, setInquiries] = useState<BookingInquiryData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (data.inquiries) {
        setInquiries(data.inquiries);
      }
    } catch (err) {
      console.error('Failed to fetch inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchInquiries();
    }
  }, [isOpen]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchInquiries();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  if (!isOpen) return null;

  const filteredInquiries = inquiries.filter(i =>
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.phone.includes(searchTerm) ||
    i.eventType.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              Marquee Manager Portal
            </div>
            <h3 className="font-serif text-2xl font-bold text-amber-200">
              Submitted Booking Inquiries & Leads
            </h3>
          </div>

          <button
            onClick={fetchInquiries}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg flex items-center gap-2 text-xs font-medium cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh Leads
          </button>
        </div>

        {/* Search Filter */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by client name, phone number, or event type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs sm:text-sm pl-9 pr-4 py-2.5 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
          />
        </div>

        {/* Leads Table / Cards */}
        <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
          {filteredInquiries.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No booking inquiries found matching search criteria.
            </div>
          ) : (
            filteredInquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                      {inquiry.id}
                    </span>
                    <span className="font-serif font-bold text-slate-100 text-base">
                      {inquiry.name}
                    </span>
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={inquiry.status || 'Pending'}
                    onChange={(e) => updateStatus(inquiry.id!, e.target.value)}
                    className={`text-xs font-bold px-2.5 py-1 rounded border cursor-pointer ${
                      inquiry.status === 'Confirmed'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                        : inquiry.status === 'Contacted'
                        ? 'bg-amber-950 text-amber-300 border-amber-700'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Confirmed">Confirmed</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-300">
                  <div>
                    <span className="text-slate-500 block">Phone</span>
                    <a href={`tel:${inquiry.phone}`} className="text-amber-300 font-bold hover:underline">
                      {inquiry.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Event & Date</span>
                    <span className="font-medium text-slate-200">{inquiry.eventType} ({inquiry.eventDate})</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Guests & Package</span>
                    <span className="font-medium text-slate-200">{inquiry.guestCount} Guests · {inquiry.selectedPackage}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Total Quote</span>
                    <span className="font-bold font-serif text-emerald-400">PKR {inquiry.estimatedTotal?.toLocaleString()}</span>
                  </div>
                </div>

                {inquiry.specialRequests && (
                  <div className="text-xs bg-slate-900 p-2.5 rounded text-slate-400 border border-slate-800">
                    <span className="text-amber-400/90 font-medium">Notes: </span>
                    {inquiry.specialRequests}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
