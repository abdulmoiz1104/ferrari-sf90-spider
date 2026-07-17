import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { IMAGES } from "../data";
import { Play, ArrowDown, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { RecoloredCarImage } from "./RecoloredCarImage";

interface HeroProps {
  onExplore: () => void;
  onWatchFilm: () => void;
}

export default function Hero({ onExplore, onWatchFilm }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);
  const yContent = useTransform(scrollY, [0, 800], [0, -100]);

  // Track cursor coordinates for visual parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="relative min-h-screen w-full overflow-hidden select-none flex flex-col justify-center pt-24 pb-12 font-sans text-white"
      >
        {/* Soft Ambient Glow representing hyper-focused performance lighting */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute top-[20%] left-[30%] w-[40%] h-[40%] bg-[#FFD000]/10 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Main Porsche-style Editorial Content Column */}
        <motion.div
          style={{ opacity: opacityText, y: yContent }}
          className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 md:px-12 py-12"
        >
          {/* Giant Background Wordmark (Porsche-Style Wide Tracking) */}
          <div className="text-center w-full z-0 pointer-events-none select-none px-4 overflow-hidden mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="text-[8vw] md:text-[9vw] font-black tracking-[0.3em] md:tracking-[0.5em] leading-none text-white uppercase font-display mr-[-0.3em] md:mr-[-0.5em]"
            >
              FERRARI
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-neutral-400 mt-4 font-mono"
            >
              SF90 SPIDER • THE DIALECT OF PURE PHYSICS
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Symmetrical Minimalist Technical Footer (Porsche Inspired) */}
      <div className="relative z-20 w-full bg-matte-black border-t border-b border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-6">
          
          {/* Horizontal Divider Line */}
          <div className="w-full h-[1.5px] bg-white/10" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 w-full">
            
            {/* Left Block: Scuderia Ferrari Shield and Custom Specs Grid */}
            <div className="flex items-center space-x-10 flex-wrap gap-y-4">
              
              {/* High-Fidelity Scuderia Ferrari Yellow Shield */}
              <div className="flex items-center space-x-6 flex-shrink-0">
                <div className="relative w-11 h-14 bg-[#FFD000] border border-black rounded-b-full shadow-md flex flex-col items-center justify-center overflow-hidden">
                  {/* Italian Flag stripes at top */}
                  <div className="absolute top-0 inset-x-0 h-[3.5px] flex">
                    <div className="w-1/3 h-full bg-[#008C45]" />
                    <div className="w-1/3 h-full bg-[#F4F5F0]" />
                    <div className="w-1/3 h-full bg-[#CD212A]" />
                  </div>
                  {/* SF text at the bottom */}
                  <div className="absolute bottom-1 inset-x-0 flex justify-between px-1 text-[8px] font-black text-black tracking-tighter">
                    <span>S</span>
                    <span>F</span>
                  </div>
                  {/* Minimalist Horse logo path */}
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-black fill-current mt-0.5" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.5,6 C13.5,6 12.8,6.8 12.4,8 C12,9.2 12.5,10.8 12.5,10.8 C12.5,10.8 11.5,9.7 11.1,10 C10.7,10.3 10.8,11.4 10.5,11.6 C10.2,11.8 9.5,11.2 9.1,11.6 C8.7,12 8.4,13.2 8.2,14 C8,14.8 8.3,15.4 8.2,16 C8,16.6 7.3,16.9 6.8,17.2 C7.3,17.2 8,16.8 8.3,16.2 C8.6,15.6 8.5,14.6 8.8,14 C9.1,13.4 9.7,13.1 10.1,12.9 C10.5,12.7 11,13.2 11.3,12.8 C11.6,12.4 11.3,11.8 11.9,11.6 C12.5,11.4 13.3,12.4 13.9,12 C14.5,11.6 14.1,10.8 14.5,10 C14.9,9.2 15.7,8.6 15.7,8 C15.7,7.4 15.1,7 14.8,6.2 Z" />
                  </svg>
                </div>
                <div className="h-12 w-[1.5px] bg-white/10 hidden sm:block" />
              </div>

              {/* Structured Specifications Grid */}
              <div className="flex space-x-10 md:space-x-12 text-[10px] md:text-[11px] font-sans">
                <div className="space-y-1.5">
                  <div className="flex justify-between w-28 md:w-32">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">Engine</span>
                    <span className="text-white font-mono text-right">3.9L V8</span>
                  </div>
                  <div className="flex justify-between w-28 md:w-32">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">Power</span>
                    <span className="text-white font-mono text-right">986 HP</span>
                  </div>
                  <div className="flex justify-between w-28 md:w-32">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">Weight</span>
                    <span className="text-white font-mono text-right">1670 Kg</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between w-32 md:w-36">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">0-100 km/h</span>
                    <span className="text-white font-mono text-right">2.5s</span>
                  </div>
                  <div className="flex justify-between w-32 md:w-36">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">Top speed</span>
                    <span className="text-white font-mono text-right">340 km/h</span>
                  </div>
                  <div className="flex justify-between w-32 md:w-36">
                    <span className="font-bold uppercase tracking-wider text-neutral-400">Year</span>
                    <span className="text-white font-mono text-right">2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Block: Editorial Poetic Block & Minimal CTAs */}
            <div className="max-w-md text-left md:text-right flex flex-col space-y-3">
              <p className="font-sans text-[10px] md:text-[11px] text-neutral-400 leading-relaxed">
                They called it a car. Maranello saw that as a charming oversimplification. Its true language was physics, a dialect of hybrid propulsion and telepathic steering. Its poetry was the aerodynamic flow of the perfect line. And its arguments? Decisive declarations, punctuated by the overwhelming scream of a twin-turbo V8.
              </p>
              
              {/* Elegant Minimalist Call To Actions */}
              <div className="flex items-center space-x-6 pt-1 md:justify-end">
                <button 
                  onClick={onExplore} 
                  className="text-[9px] tracking-[0.25em] uppercase font-bold text-white border-b border-white hover:border-white/50 transition-all cursor-none pb-0.5"
                >
                  EXPLORE SPEC
                </button>
                <button 
                  onClick={onWatchFilm} 
                  className="flex items-center space-x-1.5 text-[9px] tracking-[0.25em] uppercase font-bold text-neutral-400 hover:text-white transition-all cursor-none"
                >
                  <Play size={8} className="fill-current" />
                  <span>PLAY FILM</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
