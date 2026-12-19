/**
 * Desert camel illustrations living inside `DesertHorizon`'s `2400 × 135` SVG:
 * - Light mode: an Arabian dromedary camel strolling slowly across the dunes.
 * - Dark mode: the same camel curled up fast asleep on the sand with floating "z z z".
 */

/** Smooth foreground dune path (`#near-dune-shape` offset +1.3 into the sand). */
const CAMEL_WALK_PATH =
  "M -40 81.5 L 0 81.3 C 90 79.3, 165 61.3, 250 61.3 C 365 61.3, 470 93.3, 590 93.3 C 715 93.3, 825 65.3, 935 65.3 C 1045 65.3, 1150 95.3, 1265 95.3 C 1380 95.3, 1475 59.3, 1585 59.3 C 1700 59.3, 1800 91.3, 1915 91.3 C 2030 91.3, 2130 63.3, 2230 63.3 C 2300 63.3, 2355 73.3, 2400 77.3 L 2440 79.3";

const ZZZ_LETTERS = [
  { delay: "0s", size: 7.5 },
  { delay: "-1.2s", size: 9 },
  { delay: "-2.4s", size: 10.5 },
  { delay: "-3.6s", size: 12 },
];

export function DesertCamels() {
  return (
    <>
      <defs>
        <linearGradient id="camel-coat" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--camel-coat-top)" }} />
          <stop
            offset="100%"
            style={{ stopColor: "var(--camel-coat-bottom)" }}
          />
        </linearGradient>
      </defs>

      {/* Light mode — slowly walking across the desert ridges */}
      <g className="dark:hidden">
        <g className="camel-motion">
          <animateMotion
            dur="115s"
            begin="-45s"
            repeatCount="indefinite"
            rotate="auto"
            path={CAMEL_WALK_PATH}
          />
          <WalkingCamel />
        </g>

        {/* Stationary fallback when prefers-reduced-motion is enabled */}
        <g className="camel-static" transform="translate(945, 65.3)">
          <WalkingCamel />
        </g>
      </g>

      {/* Dark mode — curled up sleeping on the moonlit dune with floating zzz */}
      <g
        className="hidden dark:inline"
        transform="translate(958, 65.8) rotate(3)"
      >
        <SleepingCamel />
      </g>
    </>
  );
}

/** Articulated dromedary camel (local `(0, 0)` = ground beneath hooves, facing +x). */
function WalkingCamel() {
  return (
    <g>
      {/* Soft shadow on the sand */}
      <ellipse
        cx="-1"
        cy="0.4"
        rx="13"
        ry="1.6"
        fill="#7a4322"
        opacity="0.22"
      />

      {/* Far-side legs (shaded deeper for 3D depth) */}
      <g transform="translate(-9.8, -14.5)">
        <g className="camel__leg camel__leg--bl">
          <path
            d="M -1.8 0 C -2.1 4.2, -1.2 8.2, -0.8 11.5 L -0.5 14.1 C -0.5 14.7, 1.8 14.9, 2.2 14.3 C 2.2 13.6, 1.0 13.3, 0.8 11.4 C 1.0 7.5, 1.7 3.6, 1.7 0 Z"
            style={{ fill: "var(--camel-far)" }}
          />
        </g>
      </g>
      <g transform="translate(5.4, -14.2)">
        <g className="camel__leg camel__leg--fl">
          <path
            d="M -1.6 0 C -1.8 4.2, -1.0 8.2, -0.7 11.3 L -0.4 13.8 C -0.4 14.4, 1.8 14.6, 2.2 14.0 C 2.2 13.3, 1.0 13.0, 0.8 11.1 C 1.0 7.2, 1.6 3.5, 1.6 0 Z"
            style={{ fill: "var(--camel-far)" }}
          />
        </g>
      </g>

      {/* Gently swaying tufted tail */}
      <g transform="translate(-12.1, -18.6)">
        <g className="camel__tail">
          <path
            d="M 0 0 Q -2.3 3.2 -2.5 7.0"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
            style={{ stroke: "var(--camel-coat-bottom)" }}
          />
          <ellipse
            cx="-2.6"
            cy="7.6"
            rx="0.85"
            ry="1.45"
            style={{ fill: "var(--camel-far)" }}
          />
        </g>
      </g>

      {/* Torso & single rounded dromedary hump */}
      <path
        d="M 7.6 -13.5 C 9.6 -15, 10 -18, 8.8 -20.5 C 7.2 -20.5, 6.2 -20.8, 5.2 -21.8 C 3.4 -26, 0.6 -28.8, -2.6 -28.8 C -6.4 -28.8, -9.4 -24.8, -11.4 -20.2 C -13.2 -18, -13 -15.2, -11.2 -13.6 C -8 -14.4, -5 -15.2, -1.2 -14 C 2.4 -12.9, 5.6 -12.8, 7.6 -13.5 Z"
        fill="url(#camel-coat)"
      />
      {/* Sunlit rim along the hump */}
      <path
        d="M -9.6 -22.6 C -7.6 -26.5, -5.0 -28.3, -2.4 -28.3 C 0.3 -28.3, 2.7 -26.1, 4.4 -22.6"
        fill="none"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.6"
        style={{ stroke: "var(--camel-highlight)" }}
      />

      {/* S-curved neck & head with subtle walking bob */}
      <g transform="translate(8, -18)">
        <g className="camel__neck">
          <path
            d="M -2.2 -2.4 C 3.2 -3.4, 5.8 -8.8, 6.8 -13.8 C 7.1 -15.5, 8.4 -15.8, 9.0 -14.1 C 10.6 -14.2, 11.6 -13.1, 13.0 -12.8 C 14.8 -12.4, 15.8 -11.3, 15.2 -10.1 C 14.6 -9.0, 12.2 -8.7, 9.6 -9.1 C 8.4 -3.2, 5.4 2.8, 0.8 4.2 C -1.2 4.6, -2.6 1.5, -2.2 -2.4 Z"
            fill="url(#camel-coat)"
          />
          <circle cx="10.6" cy="-12.5" r="0.65" fill="#361a0c" />
        </g>
      </g>

      {/* Near-side legs */}
      <g transform="translate(-8.6, -14.3)">
        <g className="camel__leg camel__leg--br">
          <path
            d="M -1.9 0 C -2.1 4.2, -1.2 8.2, -0.8 11.5 L -0.5 14.0 C -0.5 14.6, 1.9 14.8, 2.3 14.2 C 2.3 13.5, 1.0 13.2, 0.8 11.3 C 1.1 7.4, 1.8 3.6, 1.8 0 Z"
            fill="url(#camel-coat)"
          />
        </g>
      </g>
      <g transform="translate(6.6, -14.0)">
        <g className="camel__leg camel__leg--fr">
          <path
            d="M -1.7 0 C -1.8 4.2, -1.0 8.2, -0.7 11.3 L -0.4 13.7 C -0.4 14.3, 1.9 14.5, 2.3 13.9 C 2.3 13.2, 1.0 12.9, 0.8 11.0 C 1.0 7.2, 1.6 3.5, 1.6 0 Z"
            fill="url(#camel-coat)"
          />
        </g>
      </g>
    </g>
  );
}

/** Sleeping camel tucked into the sand at night with floating "z z z". */
function SleepingCamel() {
  return (
    <g>
      {/* Gentle breathing body & tucked legs */}
      <g className="camel-sleep__breath">
        {/* Resting tail */}
        <path
          d="M -12.4 -4.2 Q -14.8 -2.2 -15.4 0.2"
          fill="none"
          strokeWidth="1.2"
          strokeLinecap="round"
          style={{ stroke: "var(--camel-far)" }}
        />

        {/* Rounded hump & resting torso */}
        <path
          d="M -12.8 -1.2 C -13.8 -4.5, -12.4 -8.8, -9.8 -10.8 C -7.6 -13.8, -5.0 -15.6, -2.0 -15.6 C 1.2 -15.6, 3.8 -13.2, 5.6 -9.6 C 7.6 -9.0, 9.2 -7.2, 9.5 -4.6 C 9.8 -1.8, 8.2 0.3, 5.2 0.5 L -10.2 0.5 C -11.8 0.5, -12.5 -0.2, -12.8 -1.2 Z"
          fill="url(#camel-coat)"
        />

        {/* Neck & head resting peacefully forward on the sand */}
        <path
          d="M 7.0 -7.2 C 9.8 -6.6, 11.6 -4.8, 13.4 -4.6 C 14.0 -6.4, 15.3 -6.6, 15.7 -5.0 C 17.3 -5.2, 18.7 -4.3, 20.3 -3.8 C 21.9 -3.3, 22.7 -2.1, 22.3 -0.9 C 21.9 0.1, 19.8 0.5, 17.0 0.4 C 13.6 0.3, 10.2 0.5, 7.2 -0.3 Z"
          fill="url(#camel-coat)"
        />

        {/* Folded hind thigh & foreleg knee tucked underneath */}
        <path
          d="M -13.2 -1.0 C -13.6 -3.5, -11.0 -5.0, -8.0 -3.9 C -5.6 -3.1, -4.6 -1.2, -5.4 0.5 L -11.8 0.5 C -12.8 0.5, -13.1 -0.2, -13.2 -1.0 Z M 4.2 -2.6 C 6.6 -3.6, 9.8 -3.2, 11.3 -1.4 C 11.9 -0.4, 11.0 0.5, 9.2 0.5 L 3.6 0.5 Z"
          style={{ fill: "var(--camel-far)" }}
        />

        {/* Moonlit highlight along the sleeping camel's hump & snout */}
        <path
          d="M -9.2 -11.0 C -7.2 -13.8, -4.8 -15.2, -2.0 -15.2 C 0.8 -15.2, 3.2 -13.3, 5.0 -10.2 M 16.0 -4.8 C 17.8 -4.8, 19.6 -4.0, 21.4 -3.1"
          fill="none"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.55"
          style={{ stroke: "var(--camel-highlight)" }}
        />

        {/* Closed sleeping eye */}
        <path
          d="M 16.8 -3.1 Q 17.7 -2.1 18.7 -3.1"
          fill="none"
          stroke="#1e1518"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </g>

      {/* Soft sand cradle hugging the resting base */}
      <path
        d="M -15.8 0.4 Q -6 -1.1 4 0.2 T 23.2 0.3 L 23.2 2.2 L -15.8 2.2 Z"
        style={{ fill: "var(--desert-near-sun-1)" }}
      />

      {/* Floating "z z z z" drifting up from the sleeping camel's head */}
      <g transform="translate(21, -7.2) rotate(-3)">
        {ZZZ_LETTERS.map((item, index) => (
          <text
            key={index}
            x="0"
            y="0"
            className="camel-zzz"
            style={
              {
                fontSize: `${item.size}px`,
                "--zzz-delay": item.delay,
              } as React.CSSProperties
            }
          >
            z
          </text>
        ))}
      </g>
    </g>
  );
}
