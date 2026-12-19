import { DesertCamels } from "./DesertCamels";

/**
 * Shared Wadi Rum desert horizon peeking subtly along the bottom of the hero
 * in BOTH light mode (golden morning sun) and dark mode (moonlit sandstone).
 *
 * Colors come from `--desert-*` CSS custom properties in `globals.css` so the
 * exact same landscape shifts seamlessly between day and night.
 */
export function DesertHorizon() {
  return (
    <svg
      aria-hidden="true"
      className="desert"
      viewBox="0 0 2400 135"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        {/* Warm sun / moonlight glow on the eastern horizon */}
        <radialGradient id="desert-horizon-glow" cx="76%" cy="55%" r="48%">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-glow)" }}
            stopOpacity="1"
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-glow)" }}
            stopOpacity="0"
          />
        </radialGradient>

        {/* Distant Wadi Rum sandstone jebels (shaded vs lit faces) */}
        <linearGradient id="jebel-shade" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-jebel-shade-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-jebel-shade-bottom)" }}
          />
        </linearGradient>
        <linearGradient id="jebel-sun" x1="1" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-jebel-sun-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-jebel-sun-bottom)" }}
          />
        </linearGradient>
        <linearGradient id="jebel-far-shade" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-jebel-far-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-jebel-far-bottom)" }}
          />
        </linearGradient>

        {/* Atmospheric mist at the base of the distant jebels */}
        <linearGradient id="valley-mist" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-mist)" }}
            stopOpacity="0"
          />
          <stop
            offset="65%"
            style={{ stopColor: "var(--desert-mist)" }}
            stopOpacity="0.58"
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-mist)" }}
            stopOpacity="0.82"
          />
        </linearGradient>

        {/* Mid-ground dune gradients (lit slopes vs leeward shadows) */}
        <linearGradient id="mid-dune-sun" x1="0.75" y1="0" x2="0.25" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-mid-sun-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-mid-sun-bottom)" }}
          />
        </linearGradient>
        <linearGradient id="mid-dune-shadow" x1="0" y1="0" x2="0.8" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-mid-shadow-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-mid-shadow-bottom)" }}
          />
        </linearGradient>

        {/* Foreground dune gradients */}
        <linearGradient id="near-dune-sun" x1="0.8" y1="0" x2="0.2" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--desert-near-sun-1)" }} />
          <stop
            offset="55%"
            style={{ stopColor: "var(--desert-near-sun-2)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-near-sun-3)" }}
          />
        </linearGradient>
        <linearGradient id="near-dune-shadow" x1="0" y1="0" x2="0.85" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-near-shadow-top)" }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-near-shadow-bottom)" }}
          />
        </linearGradient>

        {/* Low foreground sand swell */}
        <linearGradient id="apron-dune" x1="0.6" y1="0" x2="0.4" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--desert-apron-top)" }} />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-apron-bottom)" }}
          />
        </linearGradient>

        {/* Rim-light along each windward slope (per-path bounding box) */}
        <linearGradient id="sun-rim" x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-rim-bright)" }}
            stopOpacity="1"
          />
          <stop
            offset="55%"
            style={{ stopColor: "var(--desert-rim-mid)" }}
            stopOpacity="0.48"
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-rim-mid)" }}
            stopOpacity="0"
          />
        </linearGradient>

        {/* Vertical highlight fading down each S-curve wind crest */}
        <linearGradient id="ridge-rim" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            style={{ stopColor: "var(--desert-rim-bright)" }}
            stopOpacity="0.88"
          />
          <stop
            offset="50%"
            style={{ stopColor: "var(--desert-rim-mid)" }}
            stopOpacity="0.34"
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--desert-rim-mid)" }}
            stopOpacity="0"
          />
        </linearGradient>

        {/* Seamless feather into the page background (#FAF7F2 light / #111622 dark) */}
        <linearGradient id="bottom-dissolve" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopOpacity="0"
            style={{ stopColor: "var(--background)" }}
          />
          <stop
            offset="55%"
            stopOpacity="0.48"
            style={{ stopColor: "var(--background)" }}
          />
          <stop
            offset="100%"
            stopOpacity="1"
            style={{ stopColor: "var(--background)" }}
          />
        </linearGradient>

        {/* Base dune silhouettes reused for crisp shadow clipping */}
        <path
          id="mid-dune-shape"
          d="M 0 78 C 140 74, 270 52, 390 52 C 520 52, 650 78, 790 78 C 940 78, 1090 50, 1220 50 C 1360 50, 1500 76, 1650 76 C 1800 76, 1950 46, 2080 46 C 2195 46, 2300 68, 2400 72 L 2400 135 L 0 135 Z"
        />
        <clipPath id="mid-dune-clip">
          <use href="#mid-dune-shape" />
        </clipPath>

        <path
          id="near-dune-shape"
          d="M 0 80 C 90 78, 165 60, 250 60 C 365 60, 470 92, 590 92 C 715 92, 825 64, 935 64 C 1045 64, 1150 94, 1265 94 C 1380 94, 1475 58, 1585 58 C 1700 58, 1800 90, 1915 90 C 2030 90, 2130 62, 2230 62 C 2300 62, 2355 72, 2400 76 L 2400 135 L 0 135 Z"
        />
        <clipPath id="near-dune-clip">
          <use href="#near-dune-shape" />
        </clipPath>
      </defs>

      {/* 0. Warm sun / moonlight horizon glow */}
      <rect
        width="2400"
        height="135"
        fill="url(#desert-horizon-glow)"
        className="desert__glow"
      />

      {/* 1. Distant Wadi Rum sandstone jebels & rock bridge */}
      <g>
        {/* Formation A (left wing stepped mesa) */}
        <path
          d="M 310 86 Q 345 76 364 58 L 382 55 Q 398 38 412 26 Q 450 21 490 24 Q 505 25 514 30 L 530 46 L 552 41 Q 566 40 576 45 Q 596 66 626 86 Z"
          fill="url(#jebel-shade)"
        />
        <path
          d="M 468 23 Q 490 24 514 30 L 530 46 L 502 86 L 452 86 Q 464 56 468 23 Z M 558 41 Q 568 41 576 45 Q 596 66 626 86 L 548 86 Q 554 62 558 41 Z"
          fill="url(#jebel-sun)"
        />

        {/* Formation B (center-left Seven-Pillars massif) */}
        <path
          d="M 885 86 Q 904 72 918 59 Q 928 56 938 59 L 946 64 Q 958 44 968 30 Q 992 23 1018 27 Q 1026 29 1034 43 L 1048 38 Q 1062 36 1072 42 L 1086 56 Q 1096 54 1104 58 Q 1120 73 1142 86 Z"
          fill="url(#jebel-shade)"
        />
        <path
          d="M 928 57 Q 934 57 938 59 L 946 64 L 938 86 L 922 86 Z M 996 25 Q 1012 26 1018 27 Q 1026 29 1034 43 L 1022 86 L 986 86 Q 994 54 996 25 Z M 1056 37 Q 1065 37 1072 42 L 1086 56 L 1072 86 L 1046 86 Q 1053 60 1056 37 Z M 1096 55 Q 1101 56 1104 58 Q 1120 73 1142 86 L 1088 86 Z"
          fill="url(#jebel-sun)"
        />

        {/* Formation C (center-right distant mesa with natural rock arch) */}
        <path
          fillRule="evenodd"
          d="M 1480 86 Q 1505 64 1524 46 Q 1556 41 1588 45 Q 1602 50 1614 61 Q 1644 58 1672 61 Q 1692 72 1715 86 Z M 1624 80 Q 1644 66 1664 80 Z"
          fill="url(#jebel-far-shade)"
        />
        <path
          d="M 1560 43 Q 1576 43 1588 45 Q 1602 50 1614 61 L 1596 86 L 1550 86 Z"
          fill="url(#jebel-sun)"
          opacity="0.85"
        />

        {/* Formation D (far-right hazed bluff) */}
        <path
          d="M 1950 86 Q 1982 62 2008 42 Q 2052 37 2096 41 L 2118 56 Q 2145 53 2168 57 Q 2202 71 2240 86 Z"
          fill="url(#jebel-sun)"
          opacity="0.55"
        />
      </g>

      {/* Atmospheric valley mist softening mountain bases */}
      <rect x="0" y="52" width="2400" height="40" fill="url(#valley-mist)" />

      {/* 2. Mid-ground rolling dunes + S-curve leeward shadows */}
      <use href="#mid-dune-shape" fill="url(#mid-dune-sun)" />
      <g clipPath="url(#mid-dune-clip)">
        <path
          d="M 0 78 C 140 74, 270 52, 390 52 C 428 66, 364 84, 432 110 L 0 110 Z"
          fill="url(#mid-dune-shadow)"
        />
        <path
          d="M 790 78 C 940 78, 1090 50, 1220 50 C 1264 64, 1192 84, 1268 112 L 790 112 Z"
          fill="url(#mid-dune-shadow)"
        />
        <path
          d="M 1650 76 C 1800 76, 1950 46, 2080 46 C 2124 61, 2054 82, 2128 110 L 1650 110 Z"
          fill="url(#mid-dune-shadow)"
        />
      </g>
      <g
        className="desert__rim"
        fill="none"
        stroke="url(#sun-rim)"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <path d="M 390 52 C 455 52, 530 62, 610 70" />
        <path d="M 1220 50 C 1290 50, 1370 60, 1455 69" />
        <path d="M 2080 46 C 2150 46, 2225 56, 2310 66" />
      </g>

      {/* 3. Foreground sculpted dunes + S-curve wind ridges */}
      <use href="#near-dune-shape" fill="url(#near-dune-sun)" />
      <g clipPath="url(#near-dune-clip)">
        <path
          d="M 0 80 C 90 78, 165 60, 250 60 C 296 75, 224 98, 304 135 L 0 135 Z"
          fill="url(#near-dune-shadow)"
        />
        <path
          d="M 590 92 C 715 92, 825 64, 935 64 C 984 79, 908 102, 992 135 L 590 135 Z"
          fill="url(#near-dune-shadow)"
        />
        <path
          d="M 1265 94 C 1380 94, 1475 58, 1585 58 C 1636 74, 1554 100, 1642 135 L 1265 135 Z"
          fill="url(#near-dune-shadow)"
        />
        <path
          d="M 1915 90 C 2030 90, 2130 62, 2230 62 C 2278 77, 2202 102, 2285 135 L 1915 135 Z"
          fill="url(#near-dune-shadow)"
        />
      </g>
      <g
        className="desert__rim"
        fill="none"
        stroke="url(#sun-rim)"
        strokeWidth="1.3"
        strokeLinecap="round"
      >
        <path d="M 250 60 C 320 60, 390 72, 465 83" />
        <path d="M 935 64 C 1005 64, 1075 76, 1150 86" />
        <path d="M 1585 58 C 1660 58, 1735 72, 1815 83" />
        <path d="M 2230 62 C 2285 62, 2345 69, 2400 76" />
      </g>
      <g
        className="desert__rim"
        fill="none"
        stroke="url(#ridge-rim)"
        strokeWidth="1.15"
        strokeLinecap="round"
      >
        <path d="M 250 60 C 296 75, 224 98, 300 130" />
        <path d="M 935 64 C 984 79, 908 102, 988 130" />
        <path d="M 1585 58 C 1636 74, 1554 100, 1638 130" />
        <path d="M 2230 62 C 2278 77, 2202 102, 2280 130" />
      </g>

      {/* Camel: walking slowly by day, sleeping with floating zzz by night */}
      <DesertCamels />

      {/* 4. Low foreground sand swell + seamless dissolve into --background */}
      <path
        d="M 0 108 C 190 108, 380 96, 575 96 C 770 96, 980 110, 1225 100 C 1450 91, 1680 108, 1905 97 C 2090 88, 2260 104, 2400 106 L 2400 135 L 0 135 Z"
        fill="url(#apron-dune)"
        opacity="0.72"
      />
      <rect x="0" y="102" width="2400" height="33" fill="url(#bottom-dissolve)" />
    </svg>
  );
}
