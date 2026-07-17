import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 240;
const FADE_MS = 120;

const srcFor = (i: number) =>
  `/scroll/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;

export default function ScrollBackground() {
  const layerA = useRef<HTMLImageElement>(null);
  const layerB = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const a = layerA.current!;
    const b = layerB.current!;
    let loaded = 0;
    const startIfReady = () => {
      if (loaded === TOTAL_FRAMES) start();
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded++;
        startIfReady();
      };
      img.src = srcFor(i);
    }

    let started = false;
    function start() {
      if (started) return;
      started = true;

      let current = 1;
      let front = a;
      let back = b;

      front.style.transition = "none";
      front.style.opacity = "1";
      front.src = srcFor(current);

      let ticking = false;
      const update = () => {
        ticking = false;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
        let idx = Math.round(progress * (TOTAL_FRAMES - 1)) + 1;
        if (idx < 1) idx = 1;
        if (idx > TOTAL_FRAMES) idx = TOTAL_FRAMES;

        if (idx !== current) {
          current = idx;
          back.style.transition = "none";
          back.style.opacity = "1";
          back.src = srcFor(current);
          void back.offsetWidth;
          front.style.transition = `opacity ${FADE_MS}ms linear`;
          front.style.opacity = "0";
          const tmp = front;
          front = back;
          back = tmp;
        }
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      <img ref={layerA} alt="" draggable={false} className="scroll-bg-layer" />
      <img ref={layerB} alt="" draggable={false} className="scroll-bg-layer" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/50 pointer-events-none" />
    </div>
  );
}
