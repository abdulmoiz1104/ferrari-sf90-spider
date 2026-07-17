import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PERFORMANCE_SPECS, IMAGES } from "../data";
import { SpecItem } from "../types";
import { Zap, Gauge, Flame, Navigation } from "lucide-react";
import { RecoloredCarImage } from "./RecoloredCarImage";

export default function Performance() {
  const [activeSpec, setActiveSpec] = useState<SpecItem | null>(null);

  // Return icons based on spec ID
  const getIcon = (id: string) => {
    switch (id) {
      case "power":
        return <Zap size={16} className="text-white" />;
      case "engine":
        return <Flame size={16} className="text-white" />;
      case "acceleration":
        return <Gauge size={16} className="text-white" />;
      case "drive":
        return <Navigation size={16} className="text-white animate-pulse" />;
      case "speed":
        return <Gauge size={16} className="text-white" />;
      default:
        return <Zap size={16} className="text-white" />;
    }
  };

  return (
    <section id="performance" className="py-24 md:py-32 bg-matte-black border-t border-white/5 relative select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Dynamic Section Header */}
        <div className="space-y-4 mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase flex items-center space-x-2">
            <span className="w-4 h-1 bg-white rounded-full" />
            <span>Power Dynamics & Hybrid Physics</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl uppercase tracking-tight text-white">
            Power Beyond Imagination
          </h2>
          <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-xl">
            A radical synthesis of thermal thrust and silent electrical power. Move your cursor over each engineering specification to observe how its active zones engage.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Spec List */}
          <div className="lg:col-span-5 space-y-4 z-10">
            {PERFORMANCE_SPECS.map((spec) => {
              const isHovered = activeSpec?.id === spec.id;
              return (
                <div
                  key={spec.id}
                  onMouseEnter={() => setActiveSpec(spec)}
                  onMouseLeave={() => setActiveSpec(null)}
                  className={`p-6 border transition-all duration-300 rounded-2xl cursor-none flex flex-col justify-between ${
                    isHovered
                      ? "bg-neutral-900 border-white/10 shadow-[0_15px_45px_rgba(0,0,0,0.5)] translate-x-2"
                      : "bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${isHovered ? "bg-white/10" : "bg-neutral-900"}`}>
                        {getIcon(spec.id)}
                      </div>
                      <span className="font-display font-semibold text-sm tracking-wide text-neutral-100 uppercase">
                        {spec.label}
                      </span>
                    </div>
                    <span className={`font-display text-lg md:text-2xl font-bold tracking-tight ${isHovered ? "text-white" : "text-neutral-400"}`}>
                       {spec.value}
                    </span>
                  </div>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-xs text-neutral-400 mt-4 leading-relaxed font-sans"
                      >
                        {spec.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Immersive Interactive Glowing Hotspot overlay */}
          <div className="lg:col-span-7 relative flex justify-center items-center">
            {/* Matte Studio reflective border wrapper */}
            <div className="relative w-full max-w-2xl aspect-[16/10] bg-neutral-950 border border-white/5 rounded-3xl overflow-hidden p-4 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              {/* Overlay Grid lines for HUD/Tech aesthetic */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-[0.03]">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border-[0.5px] border-white" />
                ))}
              </div>

              {/* Side Car Base Image (Enforced Black Car) */}
              <div 
                className="w-full h-full transition-all duration-500 rounded-2xl overflow-hidden"
                style={{
                  filter: activeSpec ? "brightness(0.6) saturate(0.8)" : "brightness(0.95) saturate(1)",
                }}
              >
                <RecoloredCarImage 
                  src={IMAGES.heroSide} 
                  colorHex="#0D0D0D" 
                  alt="Ferrari side glowing view" 
                  className="w-full h-full object-contain" 
                />
              </div>

              {/* Hotspots glows and overlays */}
              <AnimatePresence>
                {activeSpec && (
                  <>
                    {/* Glowing Engine Zone */}
                    {activeSpec.glowSelector === "engine" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute w-[24%] h-[35%] bg-gradient-to-br from-red-600/30 via-red-950/15 to-transparent rounded-full filter blur-xl border border-red-500/20"
                        style={{ top: "35%", left: "48%" }}
                      />
                    )}

                    {/* Glowing Wheels Zone */}
                    {activeSpec.glowSelector === "wheels" && (
                      <>
                        {/* Front Wheel glow */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0.3, 0.8, 0.3] }}
                          exit={{ opacity: 0 }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="absolute w-[18%] h-[28%] rounded-full filter blur-lg bg-red-500/10 border-2 border-red-500/30"
                          style={{ bottom: "16%", left: "14%" }}
                        />
                        {/* Rear Wheel glow */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0.3, 0.8, 0.3] }}
                          exit={{ opacity: 0 }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="absolute w-[18%] h-[28%] rounded-full filter blur-lg bg-red-500/10 border-2 border-red-500/30"
                          style={{ bottom: "16%", left: "71%" }}
                        />
                      </>
                    )}

                    {/* Glowing Active Aerodynamics (Shut-off Gurney spoiler & rear diffuser) */}
                    {activeSpec.glowSelector === "aerodynamics" && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="absolute w-[16%] h-[25%] bg-red-500/10 border-l border-b border-red-500/20 rounded filter blur-md"
                        style={{ top: "30%", right: "8%" }}
                      />
                    )}
                  </>
                )}
              </AnimatePresence>

              {/* HUD Hotspot Labels floating */}
              <AnimatePresence>
                {activeSpec && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-6 left-6 right-6 p-4 bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-2xl z-10 flex items-center justify-between font-mono shadow-sm"
                  >
                    <div>
                      <span className="text-neutral-400 text-[9px] uppercase tracking-wider block">ACTIVE TELEMETRY ZONE</span>
                      <span className="text-white text-xs font-semibold tracking-widest uppercase">{activeSpec.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-white text-sm font-bold">{activeSpec.value}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
