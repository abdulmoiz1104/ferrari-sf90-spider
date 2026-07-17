import { useState, useEffect } from "react";
import { motion } from "motion/react";

type TabId = "speedometer" | "powerCurve" | "timeline";

export default function TechGraph() {
  const [activeTab, setActiveTab] = useState<TabId>("speedometer");
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [hoveredPoint, setHoveredPoint] = useState<{ rpm: number; hp: number; torque: number } | null>(null);

  // Speedometer dynamic ticker simulation
  useEffect(() => {
    if (activeTab !== "speedometer") return;

    const interval = setInterval(() => {
      setCurrentSpeed((prev) => {
        if (prev >= 340) {
          return 0; // reset
        }
        // Accelerates fast, then slower as it reaches top speed
        const accel = prev < 100 ? 15 : prev < 240 ? 8 : 4;
        return Math.min(prev + accel, 340);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Curve data points for Horsepower & Torque (RPM from 1000 to 8000)
  const powerCurveData = [
    { rpm: 1000, hp: 120, torque: 400 },
    { rpm: 2000, hp: 280, torque: 680 },
    { rpm: 3000, hp: 450, torque: 800 },
    { rpm: 4000, hp: 600, torque: 800 },
    { rpm: 5000, hp: 720, torque: 800 },
    { rpm: 6000, hp: 780, torque: 800 },
    { rpm: 7500, hp: 986, torque: 750 }, // Total combined peak with electric motors
    { rpm: 8000, hp: 950, torque: 700 },
  ];

  // Map curve points to SVG coordinates
  const getSvgCoordinates = (metric: "hp" | "torque") => {
    const width = 500;
    const height = 240;
    const padding = 40;

    return powerCurveData
      .map((d, index) => {
        const x = padding + (index * (width - padding * 2)) / (powerCurveData.length - 1);
        const val = metric === "hp" ? d.hp : d.torque;
        const maxVal = metric === "hp" ? 1000 : 900;
        const y = height - padding - (val / maxVal) * (height - padding * 2);
        return `${x},${y}`;
      })
      .join(" ");
  };

  return (
    <section className="py-20 md:py-28 bg-matte-black border-t border-b border-white/5 relative select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase flex items-center space-x-2">
              <span className="w-4 h-[1px] bg-white" />
              <span>Real-time telemetry and curves</span>
            </div>
            <div className="flex flex-col items-start -ml-0.5 my-2">
              <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
                TELEMETRY
              </h2>
              <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
                Analytics
              </h2>
            </div>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex space-x-1 p-1 bg-neutral-900 border border-white/5 rounded-2xl">
            {(["speedometer", "powerCurve", "timeline"] as TabId[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] tracking-widest uppercase font-display rounded-xl transition-all duration-300 cursor-none ${
                  activeTab === tab
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab === "speedometer" && "Speedometer"}
                {tab === "powerCurve" && "Engine Curve"}
                {tab === "timeline" && "Drag Timeline"}
              </button>
            ))}
          </div>
        </div>

        {/* Graph Display Area */}
        <div className="w-full liquid-glass border border-white/5 p-6 md:p-10 rounded-3xl min-h-[380px] flex items-center justify-center relative shadow-sm">
          {/* Layout Background grid lines */}
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 pointer-events-none opacity-[0.02]">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-white" />
            ))}
          </div>

          {/* TAB 1: Animated Speedometer */}
          {activeTab === "speedometer" && (
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 w-full max-w-4xl z-10">
              {/* Dial Container */}
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Dial Arc Background */}
                <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                  <circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="#1f1f1f"
                    strokeWidth="8"
                    strokeDasharray="400 534"
                    strokeLinecap="round"
                  />
                  {/* Dynamic Speed Highlight Arc */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="8"
                    strokeDasharray={`${(currentSpeed / 340) * 400} 534`}
                    strokeLinecap="round"
                    transition={{ type: "tween", ease: "linear" }}
                  />
                </svg>

                {/* Dial Center Needle */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-75"
                  style={{
                    transform: `rotate(${-135 + (currentSpeed / 340) * 270}deg)`,
                  }}
                >
                  <div className="w-1 h-24 bg-white rounded-none origin-bottom -translate-y-10" />
                  <div className="w-4 h-4 bg-neutral-950 border-2 border-white rounded-full absolute" />
                </div>

                {/* Value display */}
                <div className="absolute bottom-12 flex flex-col items-center">
                  <span className="font-display text-4xl md:text-5xl font-extrabold text-white tracking-tighter">
                    {currentSpeed}
                  </span>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase">km/h</span>
                </div>
              </div>

              {/* Stats Breakdown Card */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="font-display font-bold text-sm tracking-wider uppercase text-neutral-200">ACTIVE TELEMETRY PLAYBACK</h3>
                  <p className="text-xs text-neutral-400 font-sans mt-1">
                    Simulating the full-throttle launch sequence from a standing stop. Active electronic torque vectoring coordinates combined e4WD grip.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-neutral-950 border border-white/5 rounded-2xl">
                    <span className="text-[9px] font-mono text-neutral-400 block uppercase tracking-wider">ACTIVE GEAR</span>
                    <span className="text-xl font-display font-bold text-white uppercase">
                      {currentSpeed < 60 ? "F1 - 1" : currentSpeed < 130 ? "F1 - 2" : currentSpeed < 200 ? "F1 - 3" : currentSpeed < 280 ? "F1 - 4" : "F1 - 5"}
                    </span>
                  </div>
                  <div className="p-4 bg-neutral-950 border border-white/5 rounded-2xl">
                    <span className="text-[9px] font-mono text-neutral-400 block uppercase tracking-wider">ENGINE RPM</span>
                    <span className="text-xl font-display font-bold text-white">
                      {Math.floor(1000 + (currentSpeed / 340) * 7000)} RPM
                    </span>
                  </div>
                  <div className="p-4 bg-neutral-950 border border-white/5 rounded-2xl">
                    <span className="text-[9px] font-mono text-neutral-400 block uppercase tracking-wider">HYBRID SYSTEM</span>
                    <span className="text-xl font-display font-bold text-white uppercase">BOOST MAX</span>
                  </div>
                  <div className="p-4 bg-neutral-950 border border-white/5 rounded-2xl">
                    <span className="text-[9px] font-mono text-neutral-400 block uppercase tracking-wider">G-FORCE (LATERAL)</span>
                    <span className="text-xl font-display font-bold text-white">
                      {(1.1 + (currentSpeed / 340) * 1.4).toFixed(2)} G
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Dynamic Engine Curve (Horsepower & Torque Graph) */}
          {activeTab === "powerCurve" && (
            <div className="w-full max-w-4xl flex flex-col space-y-6 z-10">
              <div className="flex justify-between items-center px-2">
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-white rounded-full" />
                    <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">HORSEPOWER (HP)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-neutral-600 rounded-full" />
                    <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">TORQUE (NM)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider block">PEAK OUTPUT</span>
                  <span className="font-display text-xs font-bold text-white">986 HP @ 7,500 RPM</span>
                </div>
              </div>

              {/* SVG Canvas for Charts */}
              <div className="relative w-full overflow-x-auto no-scrollbar">
                <svg viewBox="0 0 500 240" className="w-full min-w-[500px] h-60 bg-neutral-950 border border-white/5 rounded-2xl">
                  {/* Grid background markers */}
                  <line x1="40" y1="40" x2="460" y2="40" stroke="rgba(255,255,255,0.03)" />
                  <line x1="40" y1="100" x2="460" y2="100" stroke="rgba(255,255,255,0.03)" />
                  <line x1="40" y1="160" x2="460" y2="160" stroke="rgba(255,255,255,0.03)" />
                  <line x1="40" y1="200" x2="460" y2="200" stroke="rgba(255,255,255,0.03)" />

                  {/* Graph Curves */}
                  {/* Torque Curve */}
                  <polyline
                    fill="none"
                    stroke="#6b7280"
                    strokeWidth="2"
                    points={getSvgCoordinates("torque")}
                  />
                  {/* HP Curve */}
                  <polyline
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                    points={getSvgCoordinates("hp")}
                  />

                  {/* Hotspot data hover trigger dots */}
                  {powerCurveData.map((d, index) => {
                    const x = 40 + (index * 420) / (powerCurveData.length - 1);
                    const yHp = 240 - 40 - (d.hp / 1000) * 160;
                    return (
                      <g key={d.rpm} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(d)} onMouseLeave={() => setHoveredPoint(null)}>
                        <circle cx={x} cy={yHp} r="5" fill="#000000" stroke="#ffffff" strokeWidth="2.5" className="hover:r-7 transition-all duration-200" />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Tooltip detail block */}
              <div className="h-12 bg-neutral-950 border border-white/5 p-3 rounded-2xl flex items-center justify-between font-mono text-[10px] text-neutral-400">
                {hoveredPoint ? (
                  <>
                    <span>REVOLUTIONS VALUE: <strong className="text-white font-semibold">{hoveredPoint.rpm} RPM</strong></span>
                    <span>COMBINED HORSEPOWER: <strong className="text-white font-semibold">{hoveredPoint.hp} HP</strong></span>
                    <span>ENGINE TORQUE: <strong className="text-neutral-200 font-semibold">{hoveredPoint.torque} NM</strong></span>
                  </>
                ) : (
                  <span className="italic uppercase mx-auto text-center tracking-widest text-neutral-500">
                    Hover the markers on the curve chart to review real-time dynamometer readings.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Drag Timeline */}
          {activeTab === "timeline" && (
            <div className="w-full max-w-4xl flex flex-col space-y-8 z-10 p-4">
              <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-neutral-400">LAUNCH TIMELINE SEQUENCE</h3>

              <div className="relative pt-10 pb-6">
                {/* Horizontal ruler timeline */}
                <div className="absolute top-14 left-0 w-full h-[1px] bg-neutral-800" />

                {/* Timeline key milestones */}
                <div className="grid grid-cols-4 gap-4 relative">
                  {/* Milestones data */}
                  {[
                    { time: "0.0s", title: "Ignition", detail: "Launch Control active, V8 + e-motors deploy 986 HP instantly." },
                    { time: "2.5s", title: "0-100 km/h", detail: "e4WD coordinates vectoring. Instant electrical torque traction." },
                    { time: "7.3s", title: "0-200 km/h", detail: "Aerodynamic active spoilers optimize downforce. Rapid dual-clutch shifts." },
                    { time: "9.3s", title: "400m Quarter Mile", detail: "Exits the drag strip at over 245 km/h. Absolute physics supremacy." },
                  ].map((milestone, idx) => (
                    <div key={milestone.title} className="flex flex-col items-center text-center">
                      {/* Interactive Milestone Indicator */}
                      <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-mono text-[9px] font-bold z-10 mb-4">
                        {idx + 1}
                      </div>
                      <div className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">{milestone.time}</div>
                      <h4 className="font-display font-bold text-xs text-white uppercase mt-1 tracking-wider">{milestone.title}</h4>
                      <p className="font-sans text-[10px] text-neutral-400 leading-relaxed mt-2 max-w-[180px] mx-auto">
                        {milestone.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
