import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Square, Flame, Volume2, VolumeX } from "lucide-react";

export default function SoundSystem() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevving, setIsRevving] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Animation visual state bars
  const [audioBars, setAudioBars] = useState<number[]>(Array(16).fill(5));

  // Visualizer loop simulating audio reaction
  useEffect(() => {
    let frameId: number;

    const updateBars = () => {
      if (isPlaying) {
        setAudioBars((prev) =>
          prev.map(() => {
            const base = isRevving ? 60 : 25;
            const variance = isRevving ? 35 : 15;
            return Math.floor(Math.random() * variance + base);
          })
        );
      } else {
        setAudioBars(Array(16).fill(5));
      }
      frameId = requestAnimationFrame(updateBars);
    };

    updateBars();
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, isRevving]);

  // V8 Engine Synth: Initialize nodes and start oscillators
  const startEngine = () => {
    try {
      // Create audio context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain Node for volume control
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.4, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Deep resonant lowpass filter to replicate thick exhaust acoustics
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(140, ctx.currentTime); // Deep filter
      filter.Q.setValueAtTime(3.5, ctx.currentTime); // High resonance rumble
      filter.connect(masterGain);
      filterNodeRef.current = filter;

      // Synth cylinders using 3 oscillators for complex harmonic distortion
      const osc1 = ctx.createOscillator();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(38, ctx.currentTime); // Sub-bass rumble (38Hz)

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(76, ctx.currentTime); // Mid frequency

      const osc3 = ctx.createOscillator();
      osc3.type = "sawtooth";
      osc3.frequency.setValueAtTime(114, ctx.currentTime); // Exhaust whine

      // Connect cylinders to exhaust filter
      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);

      // Startup rev simulation (V8 flare on startup)
      const now = ctx.currentTime;
      osc1.frequency.exponentialRampToValueAtTime(120, now + 0.15);
      osc2.frequency.exponentialRampToValueAtTime(180, now + 0.15);
      osc3.frequency.exponentialRampToValueAtTime(240, now + 0.15);
      filter.frequency.exponentialRampToValueAtTime(600, now + 0.15);

      // Return to idle rumble
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.85);
      osc2.frequency.exponentialRampToValueAtTime(80, now + 0.85);
      osc3.frequency.exponentialRampToValueAtTime(120, now + 0.85);
      filter.frequency.exponentialRampToValueAtTime(150, now + 0.85);

      // Start oscillators
      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      oscillatorsRef.current = [osc1, osc2, osc3];
      setIsPlaying(true);
    } catch (err) {
      console.error("Failed to synthesize engine audio:", err);
    }
  };

  // V8 Engine Rev: Sweep pitches upward rapidly to simulate full throttle acceleration
  const revEngine = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || !filterNodeRef.current || oscillatorsRef.current.length < 3) return;

    setIsRevving(true);
    const now = ctx.currentTime;
    const oscs = oscillatorsRef.current;

    // Sweep cylinder frequencies high
    oscs[0].frequency.exponentialRampToValueAtTime(160, now + 0.25);
    oscs[1].frequency.exponentialRampToValueAtTime(280, now + 0.25);
    oscs[2].frequency.exponentialRampToValueAtTime(420, now + 0.25);
    filterNodeRef.current.frequency.exponentialRampToValueAtTime(800, now + 0.25);
    gainNodeRef.current?.gain.exponentialRampToValueAtTime(volume * 0.7, now + 0.15);
  };

  // V8 Engine Return to Idle
  const idleEngine = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || !filterNodeRef.current || oscillatorsRef.current.length < 3) return;

    setIsRevving(false);
    const now = ctx.currentTime;
    const oscs = oscillatorsRef.current;

    // Decay back down
    oscs[0].frequency.exponentialRampToValueAtTime(40, now + 0.65);
    oscs[1].frequency.exponentialRampToValueAtTime(80, now + 0.65);
    oscs[2].frequency.exponentialRampToValueAtTime(120, now + 0.65);
    filterNodeRef.current.frequency.exponentialRampToValueAtTime(150, now + 0.65);
    gainNodeRef.current?.gain.exponentialRampToValueAtTime(volume * 0.4, now + 0.45);
  };

  // Stop Engine
  const stopEngine = () => {
    try {
      oscillatorsRef.current.forEach((osc) => osc.stop());
      oscillatorsRef.current = [];
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsPlaying(false);
      setIsRevving(false);
    } catch (err) {
      setIsPlaying(false);
    }
  };

  // Handle master volume adjustments
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume * 0.4, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Safety cleanup on component unmount
  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch (e) {}
      });
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <section className="py-24 bg-matte-black relative select-none border-b border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-400 uppercase block">MARANELLO ACOUSTICS CHAMBER</span>
          <div className="flex flex-col items-center my-2">
            <h2 className="text-[50px] md:text-[80px] font-extrabold leading-none tracking-tighter mb-[-12px] md:mb-[-22px] text-white uppercase">
              ACOUSTIC
            </h2>
            <h2 className="text-[50px] md:text-[80px] font-light leading-none tracking-tighter text-neutral-400 italic">
              V8 Engine
            </h2>
          </div>
          <p className="font-sans text-xs text-neutral-400 max-w-lg mx-auto">
            Ignite the plug-in hybrid drivetrain. Turn up your speakers and click the pedal to experience the twin-turbo V8 exhaust roar, synthesized natively.
          </p>
        </div>

        {/* Engine Dashboard Shell */}
        <div className="p-8 md:p-12 liquid-glass-intense border border-white/10 rounded-3xl flex flex-col items-center justify-center space-y-8 relative overflow-hidden shadow-lg">
          {/* Subwoofer pulse visualizer glow */}
          <div
            className={`absolute w-72 h-72 border border-white/5 pointer-events-none filter blur-2xl transition-all duration-300 z-0 ${
              isRevving ? "bg-white/5 scale-125 border-white/10" : isPlaying ? "bg-white/[0.02] scale-100" : "opacity-0"
            }`}
          />

          {/* Symmetrical audio bars visualizer */}
          <div className="flex items-end justify-center space-x-1.5 h-16 w-full max-w-xs z-10">
            {audioBars.map((height, i) => (
              <motion.div
                key={i}
                className={`w-1 rounded-t-none transition-all duration-75 ${isRevving ? "bg-white" : "bg-neutral-600"}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          {/* Engine Ignition Controls */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 z-10 w-full">
            {/* Start / Stop Trigger */}
            {!isPlaying ? (
              <button
                onClick={startEngine}
                className="px-8 py-4 bg-white hover:bg-neutral-100 text-black rounded-2xl font-display font-bold text-xs tracking-widest uppercase cursor-none transition-all duration-300 flex items-center space-x-3 hover:scale-105 shadow-md"
              >
                <Play size={14} className="fill-current text-black" />
                <span>IGNITE ENGINE</span>
              </button>
            ) : (
              <button
                onClick={stopEngine}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-display font-bold text-xs tracking-widest uppercase cursor-none transition-all duration-300 flex items-center space-x-3 hover:scale-105 shadow-[0_10px_30px_rgba(220,38,38,0.15)]"
              >
                <Square size={14} className="fill-current text-white" />
                <span>SHUTDOWN ENGINE</span>
              </button>
            )}

            {/* Accelerator pedal (Rev Trigger) */}
            <button
              onMouseDown={revEngine}
              onMouseUp={idleEngine}
              onMouseLeave={idleEngine}
              onTouchStart={revEngine}
              onTouchEnd={idleEngine}
              disabled={!isPlaying}
              className={`px-8 py-4 border rounded-2xl font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center space-x-3 select-none ${
                isPlaying
                  ? "liquid-glass border-white/20 hover:border-white/40 text-white shadow-md cursor-none"
                  : "border-white/5 bg-neutral-900 text-neutral-500 cursor-not-allowed"
              }`}
            >
              <Flame size={14} className={isRevving ? "animate-bounce text-white" : ""} />
              <span>REV ENGINE PEDAL</span>
            </button>
          </div>

          {/* HUD Status indicators */}
          <div className="flex justify-between items-center w-full max-w-md border-t border-white/10 pt-6 font-mono text-[10px] text-neutral-400 z-10">
            <div className="flex items-center space-x-2">
              {isPlaying ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  <span className="text-white font-semibold">CYLINDERS ACTIVE: V8 HYBRID</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-neutral-800" />
                  <span>CYLINDERS OFFLINE</span>
                </>
              )}
            </div>

            {/* Volume slider */}
            <div className="flex items-center space-x-3">
              {volume === 0 ? <VolumeX size={12} className="text-neutral-400" /> : <Volume2 size={12} className="text-neutral-400" />}
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 accent-white bg-neutral-800 h-1 rounded cursor-none"
                aria-label="Volume setting"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
