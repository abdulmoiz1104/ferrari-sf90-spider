import { useState, useEffect, useRef } from "react";
import Loader from "./components/Loader";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Performance from "./components/Performance";
import TechGraph from "./components/TechGraph";
import Configurator from "./components/Configurator";
import Gallery from "./components/Gallery";
import SpecTable from "./components/SpecTable";
import AIConcierge from "./components/AIConcierge";
import ReserveForm from "./components/ReserveForm";
import CustomCursor from "./components/CustomCursor";
import ScrollBackground from "./components/ScrollBackground";
import { Mail, Instagram, Twitter, Youtube, Compass } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("overview");
  const [lockedConfigSummary, setLockedConfigSummary] = useState("");

  // Refs for smooth viewport scroll targeting
  const overviewRef = useRef<HTMLDivElement>(null);
  const performanceRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const configuratorRef = useRef<HTMLDivElement>(null);
  const conciergeRef = useRef<HTMLDivElement>(null);
  const reserveRef = useRef<HTMLDivElement>(null);

  // Monitor viewport scroll to highlight active navigation link automatically
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      const offsets = [
        { id: "overview", top: overviewRef.current?.offsetTop || 0 },
        { id: "performance", top: performanceRef.current?.offsetTop || 0 },
        { id: "gallery", top: galleryRef.current?.offsetTop || 0 },
        { id: "configurator", top: configuratorRef.current?.offsetTop || 0 },
        { id: "concierge", top: conciergeRef.current?.offsetTop || 0 },
        { id: "reserve", top: reserveRef.current?.offsetTop || 0 },
      ];

      // Find the currently viewed section
      let current = "overview";
      for (let i = 0; i < offsets.length; i++) {
        if (scrollPosition >= offsets[i].top) {
          current = offsets[i].id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  // Reveal each section smoothly as it scrolls into view
  useEffect(() => {
    if (isLoading) return;
    const targets = [
      overviewRef.current,
      performanceRef.current,
      galleryRef.current,
      configuratorRef.current,
      conciergeRef.current,
      reserveRef.current,
    ].filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [isLoading]);

  // Navigate to section
  const handleNavigate = (sectionId: string) => {
    let targetRef;
    switch (sectionId) {
      case "overview":
        targetRef = overviewRef;
        break;
      case "performance":
        targetRef = performanceRef;
        break;
      case "gallery":
        targetRef = galleryRef;
        break;
      case "configurator":
        targetRef = configuratorRef;
        break;
      case "concierge":
        targetRef = conciergeRef;
        break;
      case "reserve":
        targetRef = reserveRef;
        break;
      default:
        targetRef = overviewRef;
    }

    if (targetRef?.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // Handles configuration locked to pre-fill reservation form
  const handleLockConfig = (summary: string) => {
    setLockedConfigSummary(summary);
    // Smooth scroll straight down to registration
    if (reserveRef.current) {
      reserveRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading) {
    return <Loader onComplete={() => setIsLoading(false)} />;
  }

  return (
    <>
      <ScrollBackground />
      <div className="relative z-10 min-h-screen w-full text-white overflow-x-hidden selection:bg-white selection:text-black">
        {/* 1. Interactive dot cursor */}
        <CustomCursor />

      {/* 2. fixed transparent glass navbar */}
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />

      {/* 3. Main cinematic layout flow */}
      <main className="w-full">
        {/* HERO SECTION */}
        <div ref={overviewRef} className="reveal-section">
          <Hero
            onExplore={() => handleNavigate("performance")}
            onWatchFilm={() => handleNavigate("concierge")}
          />
        </div>

        {/* PERFORMANCE SECTION */}
        <div ref={performanceRef} className="reveal-section">
          <Performance />
          <TechGraph />
        </div>

        {/* GALLERY SECTION */}
        <div ref={galleryRef} className="reveal-section">
          <Gallery />
        </div>

        {/* CUSTOM TAILOR CONFIGURATOR */}
        <div ref={configuratorRef} className="reveal-section">
          <Configurator onLockConfig={handleLockConfig} />
          <SpecTable />
        </div>

        {/* AI ENGINEER CONCIERGE CHAT */}
        <div ref={conciergeRef} className="reveal-section">
          <AIConcierge />
        </div>

        {/* VIP ALLOCATION REGISTRATION */}
        <div ref={reserveRef} className="reveal-section">
          <ReserveForm prefilledNotes={lockedConfigSummary} />
        </div>
      </main>

      {/* 4. Elegant Minimal Footer */}
      <footer className="bg-matte-black border-t border-border-gray/30 py-16 px-6 md:px-12 select-none">
        <div className="max-w-7xl mx-auto flex flex-col space-y-12">
          {/* Top Brand Block */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-12 gap-8">
            <div className="space-y-2">
              <span className="font-display font-extrabold text-3xl tracking-[0.5em] text-white block">FERRARI</span>
              <span className="font-mono text-[9px] text-neutral-400 tracking-[0.3em] uppercase block">
                Official Digital Experience | Maranello
              </span>
            </div>

            {/* Newsletter input */}
            <div className="space-y-3 w-full max-w-sm">
              <span className="font-display font-bold text-[9px] tracking-widest text-neutral-400 uppercase block">MARANELLO INSIDER LIST</span>
              <div className="flex space-x-2 w-full">
                <input
                  type="email"
                  placeholder="Enter email to receive VIP updates..."
                  className="flex-grow px-4 py-2 text-xs rounded-2xl focus:outline-none cursor-none placeholder-neutral-500 liquid-glass-input"
                />
                <button className="px-5 py-2 rounded-2xl font-display text-[9px] tracking-widest uppercase transition-all duration-300 cursor-none liquid-glass-button">
                  JOIN
                </button>
              </div>
            </div>
          </div>

          {/* Nav & Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-display text-xs tracking-wider text-neutral-400">
            {/* Column 1: Core Models */}
            <div className="space-y-4">
              <span className="font-bold text-white text-[9px] tracking-widest uppercase block">Vehicles</span>
              <ul className="space-y-2 text-[11px]">
                <li><a href="#overview" onClick={() => handleNavigate("overview")} className="hover:text-white transition-colors cursor-none">SF90 Stradale</a></li>
                <li><a href="#overview" onClick={() => handleNavigate("overview")} className="hover:text-white transition-colors cursor-none">SF90 Spider</a></li>
                <li><a href="#overview" onClick={() => handleNavigate("overview")} className="hover:text-white transition-colors cursor-none">812 Competizione</a></li>
                <li><a href="#overview" onClick={() => handleNavigate("overview")} className="hover:text-white transition-colors cursor-none">Daytona SP3</a></li>
              </ul>
            </div>

            {/* Column 2: Client services */}
            <div className="space-y-4">
              <span className="font-bold text-white text-[9px] tracking-widest uppercase block">Services</span>
              <ul className="space-y-2 text-[11px]">
                <li><a href="#configurator" onClick={() => handleNavigate("configurator")} className="hover:text-white transition-colors cursor-none">Tailor-Made program</a></li>
                <li><a href="#reserve" onClick={() => handleNavigate("reserve")} className="hover:text-white transition-colors cursor-none">Pre-owned certification</a></li>
                <li><a href="#reserve" onClick={() => handleNavigate("reserve")} className="hover:text-white transition-colors cursor-none">Financial services</a></li>
                <li><a href="#reserve" onClick={() => handleNavigate("reserve")} className="hover:text-white transition-colors cursor-none">Ferrari Genuine</a></li>
              </ul>
            </div>

            {/* Column 3: Corporate */}
            <div className="space-y-4">
              <span className="font-bold text-white text-[9px] tracking-widest uppercase block">Corporate</span>
              <ul className="space-y-2 text-[11px]">
                <li><span className="cursor-none text-neutral-400">Company history</span></li>
                <li><span className="cursor-none text-neutral-400">Investor relations</span></li>
                <li><span className="cursor-none text-neutral-400">Sustainability</span></li>
                <li><span className="cursor-none text-neutral-400">Media centre</span></li>
              </ul>
            </div>

            {/* Column 4: Racing */}
            <div className="space-y-4">
              <span className="font-bold text-white text-[9px] tracking-widest uppercase block">Scuderia</span>
              <ul className="space-y-2 text-[11px]">
                <li><span className="cursor-none text-neutral-400">F1 Championship</span></li>
                <li><span className="cursor-none text-neutral-400">Ferrari Challenge</span></li>
                <li><span className="cursor-none text-neutral-400">Competizioni GT</span></li>
                <li><span className="cursor-none text-neutral-400">Esports team</span></li>
              </ul>
            </div>
          </div>

          {/* Social Icons & Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4 font-mono text-[9px] text-neutral-400">
            <span>© {new Date().getFullYear()} Ferrari S.p.A. All rights reserved. Registered under complete confidentiality.</span>

            <div className="flex space-x-6 items-center">
              <a href="https://twitter.com/ferrari" target="_blank" rel="noreferrer" className="hover:text-white transition-colors cursor-none">
                <Twitter size={14} />
              </a>
              <a href="https://instagram.com/ferrari" target="_blank" rel="noreferrer" className="hover:text-white transition-colors cursor-none">
                <Instagram size={14} />
              </a>
              <a href="https://youtube.com/ferrari" target="_blank" rel="noreferrer" className="hover:text-white transition-colors cursor-none">
                <Youtube size={14} />
              </a>
              <a href="mailto:concierge@ferrari.com" className="hover:text-white transition-colors cursor-none">
                <Mail size={14} />
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
