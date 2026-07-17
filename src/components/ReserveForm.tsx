import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Check, FileText, Send } from "lucide-react";

interface ReserveFormProps {
  prefilledNotes?: string;
}

export default function ReserveForm({ prefilledNotes }: ReserveFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    phone: "",
    preferredDealer: "",
    acceptConfidentiality: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ token: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.acceptConfidentiality) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          specifications: prefilledNotes || "Standard SF90 Spider Specifications",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Reservation failed");
      }

      setSuccessData({
        token: data.token,
        message: data.message,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="reserve" className="py-24 md:py-32 bg-matte-black border-t border-white/5 relative select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          {!successData ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              {/* Header */}
              <div className="space-y-4 text-center">
                <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">EXCLUSIVE INTENT REGISTRATION</span>
                <div className="flex flex-col items-center my-2">
                  <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
                    RESERVE YOUR
                  </h2>
                  <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
                    Ferrari
                  </h2>
                </div>
                <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-lg mx-auto">
                  Reserve your allocation in the absolute highest priority circle. Fill out the discrete registration file. A Maranello Private Portfolio Representative will connect with you.
                </p>
              </div>

              {/* Minimal Luxury Form */}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Panel: Client Personal Dossier */}
                <div className="col-span-1 lg:col-span-3 p-6 liquid-glass-intense border border-white/10 rounded-3xl space-y-4 shadow-lg">
                  <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase block border-b border-white/5 pb-2">Client Portfolio Dossier</span>
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="font-display text-[9px] font-bold uppercase tracking-widest text-neutral-400 block" htmlFor="form-name">
                      Full Legal Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sterling Hunt"
                      className="w-full liquid-glass-input rounded-xl px-3.5 py-2.5 text-xs text-white bg-black/40 focus:outline-none focus:border-white cursor-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="font-display text-[9px] font-bold uppercase tracking-widest text-neutral-400 block" htmlFor="form-email">
                      Email Address
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sterling@portfolio.com"
                      className="w-full liquid-glass-input rounded-xl px-3.5 py-2.5 text-xs text-white bg-black/40 focus:outline-none focus:border-white cursor-none"
                    />
                  </div>

                  {/* Country */}
                  <div className="space-y-1.5">
                    <label className="font-display text-[9px] font-bold uppercase tracking-widest text-neutral-400 block" htmlFor="form-country">
                      Country of Residence
                    </label>
                    <input
                      id="form-country"
                      type="text"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="e.g. Monaco"
                      className="w-full liquid-glass-input rounded-xl px-3.5 py-2.5 text-xs text-white bg-black/40 focus:outline-none focus:border-white cursor-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="font-display text-[9px] font-bold uppercase tracking-widest text-neutral-400 block" htmlFor="form-phone">
                      Contact Phone
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +377 93 00 00 00"
                      className="w-full liquid-glass-input rounded-xl px-3.5 py-2.5 text-xs text-white bg-black/40 focus:outline-none focus:border-white cursor-none"
                    />
                  </div>
                </div>

                {/* Middle 50% Spacer */}
                <div className="hidden lg:block lg:col-span-6 h-full pointer-events-none" />

                {/* Right Panel: Dealer & Transmission */}
                <div className="col-span-1 lg:col-span-3 p-6 liquid-glass-intense border border-white/10 rounded-3xl space-y-4 shadow-lg">
                  <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase block border-b border-white/5 pb-2">Dealer & Terms</span>

                  {/* Specification Note Attachment (Watermark) */}
                  {prefilledNotes && (
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between font-mono text-[8px] shadow-sm">
                      <div className="flex items-center space-x-2">
                        <FileText size={12} className="text-white" />
                        <div>
                          <span className="text-neutral-400 uppercase block text-[7px]">ATTACHED SPEC</span>
                          <span className="text-white uppercase font-bold tracking-wider">{prefilledNotes.substring(0, 30)}...</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Preferred Dealer */}
                  <div className="space-y-1.5">
                    <label className="font-display text-[9px] font-bold uppercase tracking-widest text-neutral-400 block" htmlFor="form-dealer">
                      Dealership Branch
                    </label>
                    <select
                      id="form-dealer"
                      required
                      value={formData.preferredDealer}
                      onChange={(e) => setFormData({ ...formData, preferredDealer: e.target.value })}
                      className="w-full liquid-glass-input rounded-xl px-3 py-2.5 text-xs text-white bg-black/40 focus:outline-none focus:border-white cursor-none"
                    >
                      <option value="" disabled className="text-neutral-400">Select dealer</option>
                      <option value="monaco" className="bg-neutral-900 text-white">Ferrari Monaco - Monte Carlo</option>
                      <option value="milano" className="bg-neutral-900 text-white">Ferrari Milano - Lombardia</option>
                      <option value="london" className="bg-neutral-900 text-white">Ferrari London - Mayfair</option>
                      <option value="beverly-hills" className="bg-neutral-900 text-white">Ferrari Beverly Hills - California</option>
                      <option value="tokyo" className="bg-neutral-900 text-white">Ferrari Tokyo - Minato-Ku</option>
                    </select>
                  </div>

                  {/* Confidentiality Accept Checkbox */}
                  <div className="pt-2 flex items-start space-x-2.5">
                    <input
                      id="form-confidentiality"
                      type="checkbox"
                      required
                      checked={formData.acceptConfidentiality}
                      onChange={(e) => setFormData({ ...formData, acceptConfidentiality: e.target.checked })}
                      className="mt-0.5 w-3.5 h-3.5 rounded border-white/20 accent-white bg-black focus:outline-none cursor-none"
                    />
                    <label htmlFor="form-confidentiality" className="font-sans text-[8px] text-neutral-400 leading-normal uppercase select-none">
                      I authorize Ferrari S.p.A. to process my credentials under complete privacy protocols.
                    </label>
                  </div>

                  {/* Submit gold button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 bg-white hover:bg-neutral-100 text-black disabled:bg-white/5 disabled:text-neutral-500 disabled:border-white/5 rounded-xl font-semibold text-[10px] tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2 cursor-none shadow-md"
                  >
                    {isLoading ? (
                      <span className="font-mono text-[8px] tracking-widest uppercase animate-pulse">TRANSMITTING...</span>
                    ) : (
                      <>
                        <Send size={10} />
                        <span>TRANSMIT ALLOCATION</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            /* VIP Receipt Card when successfully submitted */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Left Column: Symmetrical Status Success */}
              <div className="col-span-1 lg:col-span-3 p-8 liquid-glass-intense border border-white/10 rounded-3xl text-center space-y-4 shadow-xl select-none">
                <div className="w-12 h-12 liquid-glass rounded-full flex items-center justify-center mx-auto border border-white/15">
                  <Check size={20} className="text-white" />
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-[8px] text-white font-semibold uppercase tracking-[0.2em] block">MARANELLO VIP DECREE</span>
                  <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-tight">ALLOCATION SECURED</h3>
                  <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                    {successData.message}
                  </p>
                </div>
              </div>

              {/* Middle 50% Area completely empty */}
              <div className="hidden lg:block lg:col-span-6 h-full pointer-events-none" />

              {/* Right Column: Symmetrical Certificate details & Register another */}
              <div className="col-span-1 lg:col-span-3 space-y-4">
                {/* VIP Token Certificate box */}
                <div className="p-5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 font-mono text-[9px] text-left space-y-2 shadow-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">CERTIFICATE NO</span>
                    <span className="text-white font-bold tracking-widest">{successData.token}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">CLIENT</span>
                    <span className="text-white uppercase font-bold">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">PREFERRED DEALER</span>
                    <span className="text-white uppercase font-bold">{formData.preferredDealer} Ferrari Branch</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">PRIVACY PROTOCOL</span>
                    <span className="text-emerald-600 uppercase font-bold flex items-center space-x-1">
                      <Shield size={10} className="mr-1 inline-block" /> ACTIVE SECURE
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSuccessData(null)}
                  className="w-full py-3 border border-white/10 hover:border-white rounded-xl text-[9px] font-display tracking-widest uppercase text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-none shadow-sm"
                >
                  Register Another Intent
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
