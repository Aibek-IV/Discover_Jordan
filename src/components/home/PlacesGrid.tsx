import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Place } from "@/types/place";
import { PlaceCard } from "./PlaceCard";

interface PlacesGridProps {
  places: Place[];
}

/**
 * Responsive destinations grid (Server Component).
 * 1 column on mobile · 2 columns × 4 rows from tablet up through desktop.
 */
export function PlacesGrid({ places }: PlacesGridProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        as="h1"
        id="destinations-title"
        eyebrow="Destinations"
        title="Eight Iconic Places to Explore"
        description="Ancient cities, desert valleys, green forests and the lowest point on Earth — each destination tells its own chapter of Jordan's story."
      />

      <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
        {places.map((place, index) => (
          <li key={place.slug}>
            <PlaceCard place={place} priority={index < 2} />
          </li>
        ))}
      </ul>
    </section>
  );
}
