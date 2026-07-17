import React, { useRef, useEffect, useState } from "react";

interface RecoloredCarImageProps {
  src: string;
  colorHex: string;
  alt: string;
  className?: string;
  shouldRecolor?: boolean;
}

export const RecoloredCarImage: React.FC<RecoloredCarImageProps> = ({
  src,
  colorHex,
  alt,
  className = "",
  shouldRecolor = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (!isMounted) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Draw original image first
      ctx.drawImage(img, 0, 0);

      if (!shouldRecolor) {
        setLoading(false);
        return;
      }

      // Get image pixels for selective recoloring
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Convert target hex to RGB
      const targetColorHex = colorHex || "#0D0D0D";
      const hex = targetColorHex.replace("#", "");
      const tr = parseInt(hex.substring(0, 2), 16);
      const tg = parseInt(hex.substring(2, 4), 16);
      const tb = parseInt(hex.substring(4, 6), 16);

      // Convert target RGB to HSL
      const [tH, tS, tL] = rgbToHsl(tr, tg, tb);

      const ratio = tL / 50; // Rosso Corsa base lightness is ~50%

      // RGB to HSL helper
      function rgbToHsl(r: number, g: number, b: number) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h = 0;
        let s = 0;
        const l = (max + min) / 2;

        if (max !== min) {
          const d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          if (max === r) {
            h = (g - b) / d + (g < b ? 6 : 0);
          } else if (max === g) {
            h = (b - r) / d + 2;
          } else {
            h = (r - g) / d + 4;
          }
          h /= 6;
        }
        return [h * 360, s * 100, l * 100];
      }

      // HSL to RGB helper
      function hslToRgb(h: number, s: number, l: number) {
        h /= 360; s /= 100; l /= 100;
        let r = l;
        let g = l;
        let b = l;

        if (s !== 0) {
          const hue2rgb = (p: number, q: number, t: number) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
          };
          const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
          const p = 2 * l - q;
          r = hue2rgb(p, q, h + 1 / 3);
          g = hue2rgb(p, q, h);
          b = hue2rgb(p, q, h - 1 / 3);
        }
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
      }

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Fast-path color check for Ferrari Rosso Corsa paint
        if (r > 45 && r > g * 1.15 && r > b * 1.15) {
          const [oH, oS, oL] = rgbToHsl(r, g, b);

          // Hue ranges around red: [0, 18] and [342, 360]
          if ((oH < 18 || oH > 342) && oS > 25 && oL > 8 && oL < 98) {
            // Compute smooth blending strength to prevent jagged edges
            const hueDist = oH < 18 ? oH : 360 - oH;
            const hueStrength = Math.min(1, (18 - hueDist) / 4);
            const satStrength = Math.min(1, (oS - 25) / 10);
            const rStrength = Math.min(1, (r - 45) / 15);
            const strength = hueStrength * satStrength * rStrength;

            if (strength > 0) {
              // Advanced automotive lighting curves
              let newL = oL * ratio;
              if (tL < 20) {
                // Dark glossy paint highlights boost
                if (oL > 40) {
                  newL += (oL - 40) * 0.28;
                }
              }
              // Keep bounds safe
              newL = Math.min(98, Math.max(2, newL));

              // Compute target RGB
              const [nr, ng, nb] = hslToRgb(tH, tS, newL);

              // Linear interpolation based on redness strength
              data[i] = Math.round(r + (nr - r) * strength);
              data[i + 1] = Math.round(g + (ng - g) * strength);
              data[i + 2] = Math.round(b + (nb - b) * strength);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setLoading(false);
    };

    img.onerror = () => {
      setLoading(false);
    };

    return () => {
      isMounted = false;
    };
  }, [src, colorHex, shouldRecolor]);

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover rounded-none"
        style={{ display: loading ? "none" : "block" }}
        aria-label={alt}
      />
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary-black">
          <div className="font-mono text-[9px] text-[#FFD000] tracking-[0.3em] uppercase animate-pulse">
            CALIBRATING OPTICAL SPECTRA...
          </div>
        </div>
      )}
    </div>
  );
};
