import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800); // Allow complete transition
          return 100;
        }
        // Slightly random increments for realistic loading
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-matte-black z-[9999] flex flex-col justify-between p-8 md:p-12 select-none">
      {/* Top Section: Branding */}
      <div className="flex justify-between items-start">
        <div className="font-display font-bold tracking-widest text-xs uppercase text-secondaryText">
          Maranello, Italy
        </div>
        <div className="font-mono text-[10px] text-zinc-500 tracking-wider">
          INIT_SYSTEM_IGNITION_OK
        </div>
      </div>

      {/* Middle Section: Logo and Car Silhouette */}
      <div className="flex flex-col items-center justify-center space-y-8 flex-grow">
        {/* Minimal Symmetrical Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-16 h-20"
        >
          {/* Symmetrical Ferrari-inspired shield placeholder using CSS/SVG */}
          <svg viewBox="0 0 100 120" className="w-full h-full text-gold fill-current">
            <path d="M50 10 L85 25 L85 80 Q50 115 15 80 L15 25 Z" fill="none" stroke="#FFD000" strokeWidth="2" />
            <polygon points="50,30 35,65 65,65" fill="#FFD000" />
            <rect x="47" y="70" width="6" height="15" fill="#FFD000" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>

        {/* Dynamic Stylized Car Drawing using SVG */}
        <div className="w-64 md:w-96 h-16 relative">
          <svg viewBox="0 0 400 100" className="w-full h-full text-zinc-700 stroke-current fill-none">
            {/* Outline of the aerodynamic sports car */}
            <motion.path
              d="M10 75 Q40 75 60 70 Q90 60 120 45 Q160 30 220 30 Q280 32 320 48 Q350 55 380 65 L390 75 L380 75 Q360 75 350 75 Q340 60 320 60 Q300 60 290 75 L110 75 Q100 60 80 60 Q60 60 50 75 Z"
              stroke="#A0A0A0"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress / 100 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
            />
            {/* Wheels details drawing */}
            <motion.circle cx="80" cy="75" r="15" stroke="#FFD000" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: progress / 100 }} />
            <motion.circle cx="320" cy="75" r="15" stroke="#FFD000" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: progress / 100 }} />
          </svg>
        </div>

        {/* Model Title */}
        <div className="text-center">
          <motion.h1
            initial={{ letterSpacing: "0.2em", opacity: 0.5 }}
            animate={{ letterSpacing: "0.5em", opacity: 1 }}
            className="font-display font-bold text-lg md:text-2xl text-white uppercase ml-2 tracking-widest text-glow"
          >
            SF90 SPIDER
          </motion.h1>
          <p className="font-sans text-[10px] uppercase text-zinc-500 tracking-[0.25em] mt-1">
            Maranello Performance Hybrid
          </p>
        </div>
      </div>

      {/* Bottom Section: Load Bar & Percentage */}
      <div className="space-y-4 max-w-md mx-auto w-full">
        <div className="flex justify-between items-end font-mono text-[10px] text-zinc-400">
          <span className="uppercase tracking-wider">HYBRID ENERGY CAPACITOR</span>
          <span className="text-gold tracking-widest">{progress}%</span>
        </div>
        {/* Loading bar */}
        <div className="w-full h-[1px] bg-zinc-900 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gold"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-center font-mono text-[9px] text-zinc-600 tracking-wide uppercase">
          Initializing 986 Horsepower Power-train unit
        </div>
      </div>
    </div>
  );
}
