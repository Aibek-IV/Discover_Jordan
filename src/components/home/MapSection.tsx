import { MapPinned } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Reserved slot for the Animated Cartoon SVG Map (later phase).
 * Replace the placeholder panel with `<JordanMap places={places} />`.
 */
export function MapSection() {
  return (
    <section
      id="map"
      aria-labelledby="map-title"
      className="border-t border-border bg-surface/50"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          id="map-title"
          eyebrow="Interactive Map"
          title="Find Your Way Across Jordan"
          description="From Umm Qais in the north to Wadi Rum in the south — see where every destination sits on the map."
        />

        {/* ---- Map mount point ---------------------------------------- */}
        <div className="mt-14 flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border bg-background p-8 text-center sm:aspect-[16/10] lg:aspect-[16/7]">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <MapPinned className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-xl font-bold text-text">
              Illustrated map coming soon
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              An animated, hand-drawn map of Jordan with all eight destinations
              will appear here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
