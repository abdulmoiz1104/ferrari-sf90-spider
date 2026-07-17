import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../data";
import { RecoloredCarImage } from "./RecoloredCarImage";

interface DetailItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export default function Design() {
  const [activeTab, setActiveTab] = useState("aero");

  const details: DetailItem[] = [
    {
      id: "aero",
      title: "Active Aerodynamics",
      subtitle: "THE SHUT-OFF GURNEY SYSTEM",
      description: "A patented active device located at the rear of the car regulates the air flow over the upper body, reducing drag at high speeds with low downforce requirements and increasing downforce in corners, under braking and during changes of direction.",
      image: IMAGES.rear,
    },
    {
      id: "carbon",
      title: "Carbon Fiber Mastery",
      subtitle: "STRENGTH AND ABSOLUTE LIGHTNESS",
      description: "Extensive use of high-performance carbon fiber for structural elements, the engine bay, rear diffuser, and interior panels reduces overall dry weight to just 1670 kg, ensuring an unmatched power-to-weight ratio.",
      image: IMAGES.heroSide,
    },
    {
      id: "headlights",
      title: "Piercing LED Headlamps",
      subtitle: "MINIMALIST EYE DESIGN WITH INTENSITY",
      description: "Sleek horizontal matrix LED lights give the car an intense, focused gaze. Air ducts are integrated directly surrounding the headlamps to channel cold air directly into the front brake calipers.",
      image: IMAGES.front34,
    },
    {
      id: "body",
      title: "Sculpted Body Design",
      subtitle: "FORM FOLLOWS INTEGRATED PHYSICS",
      description: "The SF90 Spider preserves the iconic mid-engine silhouette of Maranello while raising the rear screen and lowering the roofline. The result is a compact, muscle-bound stance that channels high-speed airflow cleanly around the cockpit.",
      image: IMAGES.front34,
    },
    {
      id: "intakes",
      title: "Optimized Air Intakes",
      subtitle: "HIGH PERFORMANCE COOLING DUCTS",
      description: "Massive side-pod air intakes feed the twin intercoolers for the dry-sump twin-turbo V8. Air is compressed and temperature-regulated with zero delay, ensuring peak performance under relentless track sessions.",
      image: IMAGES.rear,
    },
    {
      id: "diffuser",
      title: "Structural Rear Diffuser",
      subtitle: "VORTEX GENERATION AND GROUND VACUUM",
      description: "An aggressive rear aerodynamic diffuser channels underbody air velocity, creating low pressure zones beneath the chassis. This draws the vehicle down to the asphalt, keeping the rear axle stable at 300+ km/h.",
      image: IMAGES.rear,
    },
  ];

  const currentDetail = details.find((d) => d.id === activeTab) || details[0];

  return (
    <section id="design" className="py-24 md:py-32 bg-matte-black relative select-none border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="space-y-4 mb-16">
          <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">SCULPTING MASS AND FLOW</span>
          <div className="flex flex-col items-start -ml-0.5 my-2">
            <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
              DESIGN &
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              Dynamics
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-lg">
            Every millimeter of the SF90 Spider body has been refined inside the Maranello wind tunnels. Form follows physics with absolute precision.
          </p>
        </div>

        {/* Interactive design layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Navigation Details Column */}
          <div className="lg:col-span-4 flex flex-col space-y-2">
            {details.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left p-5 border rounded-2xl transition-all duration-500 cursor-none relative overflow-hidden group ${
                    isActive
                      ? "liquid-glass border-white/15 text-white active-glow font-medium"
                      : "bg-white/5 border-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-xs tracking-widest uppercase">
                      {item.title}
                    </span>
                    <span className="font-mono text-[9px] text-white/40">
                      {isActive ? "ACTIVE" : "SELECT"}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeDesignIndicator"
                      className="absolute left-0 top-1/4 h-1/2 w-[3px] bg-white rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Presentation Showcase Card */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="w-full aspect-[16/10] liquid-glass border border-white/5 rounded-3xl overflow-hidden relative shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDetail.id}
                  initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.98, filter: "blur(5px)" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 flex flex-col justify-end p-6 md:p-10"
                >
                  {/* Backdrop shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />

                  {/* Enforced Black Car Showcase Image */}
                  <div className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 hover:scale-105">
                    <RecoloredCarImage
                      src={currentDetail.image}
                      colorHex="#0D0D0D"
                      alt={currentDetail.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content Overlaid on bottom of image */}
                  <div className="relative z-20 space-y-3">
                    <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">
                      {currentDetail.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-xl md:text-3xl text-white uppercase tracking-tight">
                      {currentDetail.title}
                    </h3>
                    <p className="font-sans text-xs text-neutral-300 leading-relaxed max-w-2xl">
                      {currentDetail.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
