import { DaySky } from "./DaySky";
import { DesertHorizon } from "./DesertHorizon";
import { StarField } from "./StarField";

/**
 * Opening hero: an intentionally text-free panoramic canvas.
 * - Light mode: sunny sky, drifting clouds & golden Wadi Rum desert
 * - Dark mode: crescent moon, twinkling/shooting stars & moonlit desert
 */
export function HeroSection() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden"
    >
      <DaySky />
      <StarField />
      <DesertHorizon />
    </section>
  );
}
