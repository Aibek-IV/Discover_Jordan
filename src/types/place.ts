/**
 * Governorates that host the destinations featured in the app.
 */
export type Governorate =
  | "Ma'an"
  | "Jerash"
  | "Aqaba"
  | "Balqa & Madaba"
  | "Ajloun"
  | "Irbid"
  | "Balqa"
  | "Amman";

export interface Coordinates {
  lat: number;
  lng: number;
}

/**
 * A tourist destination in Jordan.
 *
 * Fields marked "later phase" are optional placeholders so the detail page,
 * gallery, audio reader, video embeds and SVG map can plug in without
 * changing this contract.
 */
export interface Place {
  /** URL-safe identifier, used for `/places/[slug]` */
  slug: string;
  name: string;
  governorate: Governorate;
  /** Concise ~2-line teaser shown on cards */
  shortDescription: string;
  /**
   * Cover image: a path relative to NEXT_PUBLIC_MEDIA_URL
   * (e.g. "places/petra/cover.jpg") or an absolute URL.
   * Leave empty to render the styled fallback.
   */
  coverImage?: string;
  /** Accessible alt text for the cover image */
  coverImageAlt?: string;
  /** Geographic position, for the animated map (later phase) */
  coordinates?: Coordinates;

  // ---- Later phase ---------------------------------------------------
  /** Long-form article for the detail page & text-to-speech reader */
  description?: string;
  /** Gallery image paths for the lightbox */
  gallery?: string[];
  /** YouTube video ID for the embedded video */
  youtubeId?: string;
}
