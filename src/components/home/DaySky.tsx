import type { CSSProperties } from "react";

/**
 * Light-mode hero sky: soft radiant sunbeams, drifting clouds and sunlit
 * sand motes. (The shared Wadi Rum desert horizon is mounted in HeroSection.)
 * Pure CSS/SVG (Server Component). Hidden in dark mode.
 */

const CLOUDS = [
  { top: "12%", width: 230, opacity: 0.95, duration: 110, delay: -30, xStatic: "8vw" },
  { top: "30%", width: 160, opacity: 0.8, duration: 140, delay: -95, xStatic: "40vw" },
  { top: "7%", width: 120, opacity: 0.65, duration: 165, delay: -60, xStatic: "62vw" },
  { top: "40%", width: 270, opacity: 0.85, duration: 125, delay: -10, xStatic: "20vw" },
  { top: "20%", width: 140, opacity: 0.7, duration: 150, delay: -120, xStatic: "82vw" },
];

const SAND_MOTES = [
  { left: "18%", bottom: "7%", size: 2.5, duration: 8.5, delay: 0.5 },
  { left: "34%", bottom: "9.5%", size: 2, duration: 10, delay: 3.2 },
  { left: "49%", bottom: "6.5%", size: 2.5, duration: 9, delay: 1.8 },
  { left: "63%", bottom: "10%", size: 3, duration: 7.5, delay: 4.6 },
  { left: "75%", bottom: "8%", size: 2.5, duration: 9.5, delay: 2.4 },
  { left: "86%", bottom: "7%", size: 2, duration: 8, delay: 5.5 },
];

export function DaySky() {
  return (
    <div aria-hidden="true" className="day-sky dark:hidden">
      {/* Sun: seamless atmospheric glow, soft blurred sunbeams & radiant core */}
      <div className="sun">
        <div className="sun__halo" />
        <div className="sun__rays" />
        <div className="sun__rays sun__rays--inner" />
        <div className="sun__core" />
      </div>

      {/* Drifting clouds (light mode only) */}
      {CLOUDS.map((cloud, index) => (
        <div
          key={index}
          className="cloud"
          style={
            {
              "--top": cloud.top,
              "--width": `${cloud.width}px`,
              "--opacity": cloud.opacity,
              "--duration": `${cloud.duration}s`,
              "--delay": `${cloud.delay}s`,
              "--x-static": cloud.xStatic,
            } as CSSProperties
          }
        >
          <CloudShape variant={index % 2} />
        </div>
      ))}

      {/* Subtle sunlit sand shimmer just above the dunes */}
      {SAND_MOTES.map((mote, index) => (
        <span
          key={index}
          className="sand-mote"
          style={
            {
              "--left": mote.left,
              "--bottom": mote.bottom,
              "--size": `${mote.size}px`,
              "--duration": `${mote.duration}s`,
              "--delay": `${mote.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function CloudShape({ variant }: { variant: number }) {
  return variant === 0 ? (
    <svg viewBox="0 0 200 80">
      <ellipse cx="100" cy="60" rx="92" ry="18" />
      <circle cx="66" cy="48" r="24" />
      <circle cx="106" cy="36" r="32" />
      <circle cx="144" cy="50" r="20" />
    </svg>
  ) : (
    <svg viewBox="0 0 200 80">
      <ellipse cx="100" cy="62" rx="88" ry="16" />
      <circle cx="58" cy="52" r="18" />
      <circle cx="88" cy="40" r="26" />
      <circle cx="126" cy="38" r="22" />
      <circle cx="154" cy="52" r="16" />
    </svg>
  );
}
