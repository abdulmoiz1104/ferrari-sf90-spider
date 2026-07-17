import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShieldAlert } from "lucide-react";

interface NavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navigation({ activeSection, onNavigate }: NavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "overview", label: "Overview" },
    { id: "performance", label: "Performance" },
    { id: "gallery", label: "Gallery" },
    { id: "configurator", label: "Configure" },
    { id: "concierge", label: "AI Concierge" },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const isLightHero = false;
  const textColorClass = isLightHero ? "text-black" : "text-white";
  const textMutedColorClass = isLightHero ? "text-black/60 hover:text-black" : "text-white/50 hover:text-white";
  const activeColorClass = isLightHero ? "text-black font-black" : "text-white font-bold";
  const borderAndBgClass = isLightHero 
    ? "border-black hover:bg-black hover:text-[#7A8B96] text-black" 
    : "border-white hover:bg-white hover:text-black text-white";
  const indicatorColorClass = isLightHero ? "bg-black" : "bg-white";

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "liquid-glass border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo / Wordmark matching Devialet typography */}
          <button
            onClick={() => handleLinkClick("overview")}
            className="flex items-center focus:outline-none cursor-none group"
          >
            <span className={`text-sm tracking-[0.4em] font-black uppercase transition-colors ${textColorClass}`}>
              FERRARI
            </span>
          </button>
 
          {/* Center Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-10 text-[9px] tracking-[0.25em] font-medium uppercase text-neutral-300">
            {navLinks.map((link) => {
               const isActive = activeSection === link.id;
               return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-1.5 transition-all duration-300 cursor-none uppercase tracking-[0.2em] text-[10px] ${
                    isActive ? activeColorClass : textMutedColorClass
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute bottom-0 left-0 w-full h-[1.5px] ${indicatorColorClass}`}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
               );
            })}
          </div>
 
          {/* Right Action buttons (Matching Devialet BUY Pill style) */}
          <div className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => handleLinkClick("configurator")}
              className={`text-[10px] tracking-[0.2em] uppercase cursor-none transition-all duration-300 font-bold ${textMutedColorClass}`}
            >
              TAILOR
            </button>
            <button
              onClick={() => handleLinkClick("reserve")}
              className={`px-6 py-2 border transition-all duration-300 cursor-none rounded-full font-bold bg-transparent text-[10px] tracking-[0.2em] ${borderAndBgClass}`}
            >
              BUY
            </button>
          </div>

          {/* Hamburger Icon (Mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1 transition-colors focus:outline-none ${textColorClass}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Full Screen Overlay Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-10%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-10%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-neutral-950 flex flex-col justify-between p-8 pt-24"
          >
            {/* Mobile Nav Link List */}
            <div className="flex flex-col space-y-6 text-center font-display text-lg tracking-widest uppercase font-semibold">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`py-2 border-b border-white/5 hover:text-white transition-colors ${
                      isActive ? "text-white font-extrabold" : "text-neutral-400"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile CTAs */}
            <div className="flex flex-col space-y-4 w-full">
              <button
                onClick={() => handleLinkClick("configurator")}
                className="w-full py-3.5 border border-white/10 hover:border-white text-center font-display text-xs tracking-widest uppercase text-white hover:bg-white/5 transition-colors rounded-2xl"
              >
                Tailor-Made Configurator
              </button>
              <button
                onClick={() => handleLinkClick("reserve")}
                className="w-full py-3.5 bg-white text-black font-semibold text-center font-display text-xs tracking-widest uppercase shadow-sm rounded-2xl"
              >
                Reserve Your SF90
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
