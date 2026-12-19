import type { CSSProperties } from "react";

/**
 * Dark-mode night sky: glowing crescent moon, twinkling stars & shooting stars
 * (no clouds). Paired with the shared Wadi Rum DesertHorizon in HeroSection.
 * Pure CSS/SVG (Server Component). Hidden in light mode.
 */

/** Small seeded PRNG so star positions are stable between renders/builds. */
function createRandom(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number) => Math.round(value * 100) / 100;

const random = createRandom(2026);

// Natural stellar magnitude mix: mostly fine pinpoint stars with a few brighter
// focal stars, keeping clear of the crescent moon disc (top: 21%, left: 82%).
const STARS = Array.from({ length: 175 }, (_, index) => {
  const tier = random();
  const size =
    tier > 0.93
      ? round(2.4 + random() * 0.6)
      : tier > 0.68
        ? round(1.7 + random() * 0.6)
        : round(0.9 + random() * 0.75);

  return {
    id: index,
    top: round(random() * 84),
    left: round(random() * 100),
    size,
    duration: round(2.4 + random() * 4.2),
    delay: round(random() * 6),
    peak: round(tier > 0.9 ? 0.92 : 0.58 + random() * 0.4),
    warm: random() < 0.13,
  };
}).filter(
  (star) => !(Math.abs(star.left - 82) < 5 && Math.abs(star.top - 21) < 6.5),
);

const SHOOTING_STARS = [
  { top: 5, left: 74, length: 155, travel: 540, angle: 145, duration: 9.5, delay: 0.8 },
  { top: 3, left: 46, length: 125, travel: 430, angle: 142, duration: 11, delay: 2.6 },
  { top: 26, left: 96, length: 170, travel: 580, angle: 148, duration: 10, delay: 4.4 },
  { top: 9, left: 62, length: 135, travel: 470, angle: 144, duration: 11.5, delay: 6.1 },
  { top: 16, left: 36, length: 115, travel: 380, angle: 140, duration: 12, delay: 7.8 },
  { top: 4, left: 89, length: 160, travel: 550, angle: 150, duration: 9, delay: 9.4 },
  { top: 34, left: 78, length: 130, travel: 440, angle: 146, duration: 10.5, delay: 11.2 },
];

export function StarField() {
  return (
    <div aria-hidden="true" className="night-sky hidden dark:block">
      {/* Crescent moon (replaces the sun at the exact same sky position) */}
      <div className="moon">
        <div className="moon__halo" />
        <svg className="moon__svg" viewBox="0 0 100 100">
          <defs>
            <linearGradient
              id="crescent-surface"
              x1="0.85"
              y1="0.75"
              x2="0.15"
              y2="0.2"
            >
              <stop offset="0%" stopColor="#fffef8" />
              <stop offset="55%" stopColor="#f8eed8" />
              <stop offset="100%" stopColor="#e7d4b3" />
            </linearGradient>
          </defs>
          <path
            d="M 55.13 16.39 A 34 34 0 1 1 19.17 64.33 A 30 30 0 0 0 55.13 16.39 Z"
            fill="url(#crescent-surface)"
          />
        </svg>
      </div>

      {/* Twinkling stars & shooting stars, softly fading toward the horizon */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_72%,transparent_93%)]">
        {STARS.map((star) => (
          <span
            key={star.id}
            className={star.warm ? "star star--warm" : "star"}
            style={
              {
                top: `${star.top}%`,
                left: `${star.left}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                "--duration": `${star.duration}s`,
                "--delay": `${star.delay}s`,
                "--peak": star.peak,
              } as CSSProperties
            }
          />
        ))}

        {SHOOTING_STARS.map((meteor, index) => (
          <span
            key={index}
            className="shooting-star"
            style={
              {
                top: `${meteor.top}%`,
                left: `${meteor.left}%`,
                "--length": `${meteor.length}px`,
                "--travel": `${meteor.travel}px`,
                "--angle": `${meteor.angle}deg`,
                "--duration": `${meteor.duration}s`,
                "--delay": `${meteor.delay}s`,
              } as CSSProperties
            }
          >
            <span className="shooting-star__trail" />
          </span>
        ))}
      </div>
    </div>
  );
}
