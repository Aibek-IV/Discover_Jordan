import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, MapPin } from "lucide-react";
import { getPlaceHref } from "@/data/places";
import { getMediaUrl } from "@/lib/media";
import type { Place } from "@/types/place";

interface PlaceCardProps {
  place: Place;
  /** Prioritize loading for above-the-fold cards */
  priority?: boolean;
}

export function PlaceCard({ place, priority = false }: PlaceCardProps) {
  const imageUrl = getMediaUrl(place.coverImage);

  return (
    <Link
      href={getPlaceHref(place.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={place.coverImageAlt ?? place.name}
            fill
            priority={priority}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <CoverFallback name={place.name} />
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary/10 px-2.5 py-1 text-xs font-semibold text-secondary">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {place.governorate}
        </span>

        <h3 className="mt-3 font-display text-xl font-bold text-text transition-colors duration-200 group-hover:text-primary">
          {place.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {place.shortDescription}
        </p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
          Explore
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

/** Styled placeholder shown until a Cloudflare cover image is added. */
function CoverFallback({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={`${name} — photo coming soon`}
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/15 via-background to-secondary/15 transition-transform duration-500 group-hover:scale-105"
    >
      <span className="font-display text-5xl font-bold text-primary/30">
        {name.charAt(0)}
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
        <Camera className="h-3.5 w-3.5" aria-hidden="true" />
        Photo coming soon
      </span>
    </div>
  );
}
