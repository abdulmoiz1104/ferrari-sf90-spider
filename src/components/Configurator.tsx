import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EXTERIOR_COLORS, WHEEL_OPTIONS, CALIPER_OPTIONS, INTERIOR_OPTIONS, IMAGES } from "../data";
import { Configuration } from "../types";
import { Check, Compass, RotateCcw } from "lucide-react";
import { RecoloredCarImage } from "./RecoloredCarImage";

interface ConfiguratorProps {
  onLockConfig: (summary: string) => void;
}

export default function Configurator({ onLockConfig }: ConfiguratorProps) {
  // Current Configuration State
  const [config, setConfig] = useState<Configuration>({
    color: EXTERIOR_COLORS[0], // Rosso Corsa (Black Enforced in renderer)
  // Wheels, calipers, interior
    wheels: WHEEL_OPTIONS[0],
    calipers: CALIPER_OPTIONS[0],
    interior: INTERIOR_OPTIONS[0],
  });

  // Current Camera Angle for 360 viewer
  const [angle, setAngle] = useState<"side" | "front" | "rear" | "interior">("side");

  const angles = [
    { id: "side", label: "Side View", img: IMAGES.heroSide },
    { id: "front", label: "Front 3/4", img: IMAGES.front34 },
    { id: "rear", label: "Rear View", img: IMAGES.rear },
    { id: "interior", label: "Cockpit", img: IMAGES.interior },
  ];

  const currentAngleImg = angles.find((a) => a.id === angle)?.img || IMAGES.heroSide;

  // Handle configuration lock
  const handleLock = () => {
    const summaryText = `SF90 Spider configured in premium Black shade, with ${config.wheels.name}, ${config.calipers.name}, and a tailored ${config.interior.name} cabin.`;
    onLockConfig(summaryText);
  };

  return (
    <section id="configurator" className="py-24 bg-matte-black relative select-none border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="space-y-4 mb-16 text-center">
          <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">MARANELLO TAILOR-MADE STUDIO</span>
          <div className="flex flex-col items-center my-2">
            <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
              SPECIFY YOUR
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              Spider
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-xl mx-auto">
            Design your exclusive masterpiece. Toggle views and select colors, alloys, and interiors. The preview instantly adapts to your aesthetic selections.
          </p>
        </div>

        {/* Dynamic Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive Vehicle Paint Canvas */}
          <div className="col-span-1 lg:col-span-3 flex flex-col space-y-6">
            <div className="w-full aspect-[16/10] liquid-glass border border-white/5 rounded-3xl relative overflow-hidden flex items-center justify-center p-4 shadow-md">
              {/* Dynamic HUD layout */}
              <div className="absolute top-4 left-4 font-mono text-[8px] text-neutral-400 tracking-wider flex items-center space-x-2">
                <Compass size={10} className="animate-spin text-white" />
                <span>DYNAMIC RENDERING FEED | OK</span>
              </div>

              {/* Reset to defaults button */}
              <button
                onClick={() => setConfig({
                  color: EXTERIOR_COLORS[0],
                  wheels: WHEEL_OPTIONS[0],
                  calipers: CALIPER_OPTIONS[0],
                  interior: INTERIOR_OPTIONS[0],
                })}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors p-1.5 rounded-xl border border-white/5 hover:border-white/20 bg-black/85 shadow-sm backdrop-blur-md cursor-none"
                title="Reset to default spec"
              >
                <RotateCcw size={12} />
              </button>

              {/* Dynamic Paint recolor canvas overlay */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${angle}-${config.color.id}`}
                  initial={{ opacity: 0, filter: "brightness(0.9)" }}
                  animate={{ opacity: 1, filter: "brightness(1)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full relative flex items-center justify-center"
                >
                  <RecoloredCarImage
                    src={currentAngleImg}
                    colorHex={config.color.hex}
                    alt="Ferrari configuration preview"
                    shouldRecolor={angle !== "interior"}
                    className="w-full h-full z-0"
                  />

                  {/* Soft vignetting over rendering canvas */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none rounded-none" />
                </motion.div>
              </AnimatePresence>

              {/* Dynamic interactive HUD watermark */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end font-mono text-[9px] text-neutral-400">
                <div>
                  <span className="text-neutral-400 block">SPECIFIED EXTERIOR</span>
                  <span className="text-white uppercase font-bold tracking-widest">{config.color.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-neutral-400 block">CARBON WHEELS</span>
                  <span className="text-white uppercase font-semibold tracking-wider">{config.wheels.name.split(" ")[2]}</span>
                </div>
              </div>
            </div>

            {/* Toggle Camera Angles control bar */}
            <div className="grid grid-cols-2 gap-2">
              {angles.map((ang) => {
                const isCurrent = ang.id === angle;
                return (
                  <button
                    key={ang.id}
                    onClick={() => setAngle(ang.id as any)}
                    className={`py-2 rounded-2xl border font-display text-[9px] tracking-widest uppercase transition-all duration-300 cursor-none ${
                      isCurrent
                        ? "liquid-glass-button-active font-semibold shadow-md border-white/20 text-white"
                        : "liquid-glass border-white/5 text-neutral-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {ang.label}
                  </button>
                );
              })}
            </div>

            {/* Visual Specs Sidebar Card */}
            <div className="p-5 liquid-glass-intense border border-white/10 rounded-3xl space-y-5 shadow-lg">
              {/* Option 1: Paint Selection */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase">1. Paint color</span>
                  <span className="font-mono text-[9px] text-neutral-400">{config.color.name}</span>
                </div>
                <div className="flex space-x-2">
                  {EXTERIOR_COLORS.map((c) => {
                    const isSelected = config.color.id === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setConfig({ ...config, color: c })}
                        className={`w-8 h-8 rounded-full relative cursor-none border transition-transform duration-200 hover:scale-110 flex items-center justify-center`}
                        style={{
                          backgroundColor: c.hex,
                          borderColor: isSelected ? "#FFFFFF" : "rgba(255,255,255,0.1)",
                          borderWidth: isSelected ? "3px" : "1px",
                        }}
                        title={c.name}
                      >
                        {isSelected && (
                          <Check size={12} className={c.id === "argento" || c.id === "giallo" ? "text-black" : "text-white"} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Option 3: Caliper Paint */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase">3. Brake Caliper Paint</span>
                  <span className="font-mono text-[9px] text-neutral-400">{config.calipers.name.split(" ")[0]}</span>
                </div>
                <div className="flex space-x-2">
                  {CALIPER_OPTIONS.map((cal) => {
                    const isSelected = config.calipers.id === cal.id;
                    return (
                      <button
                        key={cal.id}
                        onClick={() => setConfig({ ...config, calipers: cal })}
                        className="w-7 h-7 rounded-full border relative flex items-center justify-center cursor-none transition-transform duration-200 hover:scale-105"
                        style={{
                          backgroundColor: cal.hex,
                          borderColor: isSelected ? "#FFFFFF" : "rgba(255,255,255,0.1)",
                          borderWidth: isSelected ? "3px" : "1px",
                        }}
                        title={cal.name}
                      >
                        {isSelected && <Check size={10} className="text-white mix-blend-difference" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Middle 50% Area completely empty */}
          <div className="hidden lg:block lg:col-span-6 h-full pointer-events-none" />

          {/* Right Column: Tailor-Made Specification Controls */}
          <div className="col-span-1 lg:col-span-3 space-y-6">
            <div className="p-5 liquid-glass-intense border border-white/10 rounded-3xl space-y-5 shadow-lg">
              {/* Option 2: Wheel Styles */}
              <div className="space-y-3">
                <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase block">2. Wheel design</span>
                <div className="space-y-2">
                  {WHEEL_OPTIONS.map((w) => {
                    const isSelected = config.wheels.id === w.id;
                    return (
                      <button
                        key={w.id}
                        onClick={() => setConfig({ ...config, wheels: w })}
                        className={`w-full p-3 rounded-2xl border text-left flex justify-between items-center transition-all duration-300 cursor-none ${
                          isSelected
                            ? "bg-white/10 border-white/15 text-white shadow-md font-medium"
                            : "bg-white/5 border-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <span className="font-display font-semibold text-[11px] tracking-wide">{w.name}</span>
                        <span className={`font-mono text-[9px] ${isSelected ? "text-white font-semibold" : "text-neutral-400"}`}>
                          {w.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Option 4: Cabin Trim Leather */}
              <div className="space-y-3">
                <span className="font-display font-bold text-[10px] tracking-widest text-neutral-400 uppercase block">4. Tailor interior leather</span>
                <div className="space-y-2">
                  {INTERIOR_OPTIONS.map((int) => {
                    const isSelected = config.interior.id === int.id;
                    return (
                      <button
                        key={int.id}
                        onClick={() => setConfig({ ...config, interior: int })}
                        className={`w-full p-2.5 text-left rounded-2xl border flex justify-between items-center transition-all duration-300 cursor-none ${
                          isSelected
                            ? "bg-white/10 border-white/15 text-white shadow-md font-medium"
                            : "bg-white/5 border-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="w-3.5 h-3.5 rounded-full border border-white/10" style={{ backgroundColor: int.hex }} />
                          <span className="font-display text-[11px] tracking-wide">{int.name.split(" with ")[0]}</span>
                        </div>
                        <span className="font-mono text-[9px] text-neutral-400">Selected</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Configuration lock button */}
              <button
                onClick={handleLock}
                className="w-full py-4.5 bg-white hover:bg-neutral-100 text-black font-semibold text-xs tracking-widest uppercase rounded-2xl transition-all duration-300 cursor-none shadow-md hover:scale-[1.01]"
              >
                Lock Spec
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
