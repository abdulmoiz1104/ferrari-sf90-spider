import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TECHNICAL_SPEC_GROUPS } from "../data";

export default function SpecTable() {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);

  const activeGroup = TECHNICAL_SPEC_GROUPS[activeGroupIndex];

  return (
    <section className="py-24 bg-matte-black relative select-none border-b border-border-gray/30">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="space-y-4 mb-16 text-center">
          <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">MARANELLO TECHNICAL REGISTRY</span>
          <div className="flex flex-col items-center my-2">
            <h2 className="text-[50px] md:text-[80px] font-bold leading-none tracking-tighter mix-blend-difference mb-[-12px] md:mb-[-22px] text-white uppercase">
              TECHNICAL
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              Dossier
            </h2>
          </div>
          <p className="font-sans text-xs text-zinc-500 max-w-md mx-auto">
            Review detailed physical, mechanical, and power configurations recorded directly inside official engineering blueprints.
          </p>
        </div>

        {/* Spec Group Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TECHNICAL_SPEC_GROUPS.map((group, index) => {
            const isActive = index === activeGroupIndex;
            return (
              <button
                key={group.title}
                onClick={() => setActiveGroupIndex(index)}
                className={`px-5 py-3 rounded-2xl border font-display text-[9px] tracking-widest uppercase transition-all duration-300 cursor-none ${
                  isActive
                    ? "bg-white text-black font-semibold border-white shadow-md"
                    : "bg-white/[0.01] border-white/5 text-zinc-400 hover:text-white backdrop-blur-sm"
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Animated Specs Table Grid */}
        <div className="liquid-glass rounded-3xl overflow-hidden p-6 md:p-10 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center border-b border-border-gray/60 pb-3 mb-6">
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">SPECIFICATION PARAMETER</span>
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">OFFICIAL MARANELLO RECORD</span>
              </div>

              <div className="divide-y divide-border-gray/40">
                {activeGroup.specs.map((spec) => (
                  <div key={spec.name} className="py-4 flex justify-between items-center gap-4 text-xs font-sans">
                    <span className="font-medium text-zinc-400 uppercase tracking-wider">{spec.name}</span>
                    <span className="text-right text-white font-semibold tracking-wide">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
