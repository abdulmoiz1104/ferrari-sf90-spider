import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../data";

interface InteriorFeature {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
}

export default function Interior() {
  const [activeFeature, setActiveFeature] = useState("manettino");
  const containerRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Track cursor for interior depth parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setParallax({ x: x * 20, y: y * 20 }); // depth strength
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features: InteriorFeature[] = [
    {
      id: "manettino",
      name: "E-Manettino Switch",
      subtitle: "HYBRID PERFORMANCE CONTROLS",
      desc: "Mounted directly on the carbon-fiber F1 steering wheel, the eManettino lets the pilot toggle instantly between 4 power modes: eDrive (all-electric silent city driving), Hybrid (automatic motor coordination), Performance (combustion engine always on, charges battery), and Qualify (maximum 986 hp output from all sources).",
    },
    {
      id: "cockpit",
      name: "16\" Curved Screen",
      subtitle: "FUTURISTIC DIGITAL COCKPIT DISPLAY",
      desc: "The instrument cluster features a massive 16-inch curved HD digital display. Fully configurable from the haptic steering buttons, it features virtual high-contrast analog tachometers, navigation maps, and detailed real-time hybrid drive telemetry.",
    },
    {
      id: "steering",
      name: "Carbon Haptic Wheel",
      subtitle: "F1 ERGONOMICS WITH ZERO DISTRACTIONS",
      desc: "Adhering to the 'eyes on the road, hands on the wheel' philosophy, the carbon-fiber wheel incorporates capacitive touchpads. Engage navigation, activate turn signals, flash headlamps, and manage drive profiles without ever lifting a hand.",
    },
    {
      id: "roof",
      name: "Retractable Hard Top",
      subtitle: "OPEN AIR SENSATION IN 14 SECONDS",
      desc: "An advanced, ultra-lightweight Retractable Hard Top (RHT) retracts or deploys in just 14 seconds, even while moving up to 45 km/h. Its compact layout preserves the thermal venting channels over the mid-rear V8 engine.",
    },
  ];

  const currentFeat = features.find((f) => f.id === activeFeature) || features[0];

  return (
    <section id="interior" ref={containerRef} className="py-24 md:py-32 bg-matte-black border-b border-white/5 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Detailed Parallax Image Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full aspect-[16/10] liquid-glass border border-white/5 rounded-3xl overflow-hidden shadow-lg">
              {/* Glassmorphic border layer */}
              <div className="absolute inset-0 border border-white/5 pointer-events-none z-10 rounded-3xl" />

              {/* Dynamic mouse depth parallax */}
              <motion.div
                className="absolute inset-[-20px] pointer-events-none z-0"
                style={{
                  x: parallax.x,
                  y: parallax.y,
                }}
              >
                <img
                  src={IMAGES.interior}
                  alt="Ferrari SF90 Cockpit layout"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-95 saturate-100"
                />
              </motion.div>

              {/* Hover highlight overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-10 pointer-events-none" />

              <div className="absolute bottom-6 left-6 z-20">
                <span className="font-mono text-[9px] text-neutral-400 tracking-widest block">INTERIOR DETAIL</span>
                <span className="font-display font-semibold text-xs text-white uppercase tracking-wider">MARANELLO TAILOR-MADE COCKPIT</span>
              </div>
            </div>
          </div>

          {/* Right: Feature selectors */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">THE PILOT CENTRIC CABIN</span>
              <div className="flex flex-col items-start -ml-0.5 my-2">
                <h2 className="text-[50px] md:text-[65px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-18px] text-white uppercase">
                  NERO COCKPIT
                </h2>
                <h2 className="text-[50px] md:text-[65px] font-light leading-none tracking-tighter text-neutral-400 italic">
                  Experience
                </h2>
              </div>
              <p className="font-sans text-xs text-neutral-400">
                A clean cockpit interface inspired by F1 racing aerodynamics. Fully wrapped in Nero black full-grain leather, carbon fiber weaves, and custom stitching.
              </p>
            </div>

            {/* Interactive Grid Options */}
            <div className="grid grid-cols-2 gap-3">
              {features.map((feat) => {
                const isActive = feat.id === activeFeature;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveFeature(feat.id)}
                    className={`p-4 text-left border rounded-2xl transition-all duration-300 cursor-none ${
                      isActive
                        ? "liquid-glass border-white/10 text-white active-glow font-medium"
                        : "bg-white/5 border-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="font-display font-bold text-[11px] tracking-widest uppercase block">
                      {feat.name}
                    </span>
                    <span className="font-mono text-[8px] text-neutral-400 mt-1 block">
                      {isActive ? "ACTIVE SELECTION" : "TAP TO EXPLORE"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feature Description Card */}
            <div className="p-6 liquid-glass-intense border border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] rounded-3xl min-h-[160px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFeat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">
                    {currentFeat.subtitle}
                  </span>
                  <h4 className="font-display font-bold text-sm text-white uppercase">
                    {currentFeat.name}
                  </h4>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {currentFeat.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
