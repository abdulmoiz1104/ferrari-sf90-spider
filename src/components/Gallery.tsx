import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../data";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { RecoloredCarImage } from "./RecoloredCarImage";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages = [
    { src: IMAGES.heroSide, title: "SF90 Spider Side-Profile", desc: "Aerodynamic chassis silhouette in matte black studio" },
    { src: IMAGES.front34, title: "Sleek Matrix Headlamps", desc: "Front 3/4 layout and matrix LED laser headlights" },
    { src: IMAGES.rear, title: "Active Gurney Spoiler", desc: "Rear spoiler profile, high-up dual exhausts, and carbon diffusers" },
    { src: IMAGES.interior, title: "Nero Cockpit Layout", desc: "Full-grain sports cockpit and 16-inch curved haptic display" },
  ];

  // Keyboard controls for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, galleryImages.length]);

  return (
    <section id="gallery" className="py-24 bg-matte-black relative select-none border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="space-y-4 mb-16">
          <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">CINEMATIC RETINA ARCHIVE</span>
          <div className="flex flex-col items-start -ml-0.5 my-2">
            <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
              SCAGLIETTI
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              Gallery
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-lg">
            High-fidelity photographic captures showcasing the design, texture, and engineering lines of the SF90 Spider.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[16/10] liquid-glass border border-white/5 rounded-3xl overflow-hidden cursor-none shadow-md hover:shadow-xl hover-glow"
            >
              <div className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                <RecoloredCarImage
                  src={img.src}
                  colorHex="#0D0D0D"
                  alt={img.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Hover Overlay detail reveal */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8 z-10">
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block mb-1">
                  {img.desc}
                </span>
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-bold text-lg text-white uppercase tracking-tight">
                    {img.title}
                  </h3>
                  <Maximize2 size={16} className="text-white/80" />
                </div>
              </div>

              {/* Symmetrical border line highlight */}
              <div className="absolute inset-0 border border-transparent group-hover:border-white/10 transition-colors pointer-events-none z-20 rounded-3xl" />
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[9990] flex flex-col justify-between p-6 select-none"
          >
            {/* Top Lightbox Bar */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">CAMERA SHOT {lightboxIndex + 1} OF 4</span>
                <span className="font-display font-bold text-sm text-white uppercase">{galleryImages[lightboxIndex].title}</span>
              </div>

              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 border border-white/5 hover:border-white/30 text-zinc-400 hover:text-white rounded-full transition-all cursor-none bg-white/[0.01] backdrop-blur-sm"
                aria-label="Close Lightbox"
              >
                <X size={16} />
              </button>
            </div>

            {/* Middle Section: Display Frame and Controls */}
            <div className="flex-grow flex items-center justify-between gap-4 max-h-[70vh]">
              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));
                }}
                className="p-3 border border-white/5 hover:border-white/30 text-zinc-400 hover:text-white rounded-full transition-all cursor-none flex-shrink-0 bg-white/[0.01] backdrop-blur-sm"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Main Image View */}
              <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-full max-h-full object-contain border border-neutral-850 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                >
                  <RecoloredCarImage
                    src={galleryImages[lightboxIndex].src}
                    colorHex="#0D0D0D"
                    alt={galleryImages[lightboxIndex].title}
                    className="max-w-full max-h-full object-contain"
                  />
                </motion.div>
              </div>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));
                }}
                className="p-3 border border-white/5 hover:border-white/30 text-zinc-400 hover:text-white rounded-full transition-all cursor-none flex-shrink-0 bg-white/[0.01] backdrop-blur-sm"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom bar specifications */}
            <div className="text-center font-mono text-[10px] text-zinc-500 uppercase py-4 border-t border-white/10">
              {galleryImages[lightboxIndex].desc} | MARANELLO SHOT ARCHIVE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
