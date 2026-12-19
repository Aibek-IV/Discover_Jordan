import { notFound } from "next/navigation";
import { getPlaceBySlug } from "@/data/places";
import PlaceGallery from "@/components/PlaceGallery";
export default async function PlacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) notFound();

  return (
    <main style={{ padding: "100px 40px", maxWidth: 900, margin: "0 auto" }}>
      <p>{place.governorate}</p>
      <h1 style={{ fontSize: 48, fontWeight: "bold" }}>{place.name}</h1>

      {place.coverImage && (
        <img
          src={place.coverImage}
          alt={place.coverImageAlt ?? place.name}
          style={{ width: "100%", borderRadius: 16, margin: "24px 0" }}
        />
      )}

      <p>{place.description ?? place.shortDescription}</p>

          {place.gallery && place.gallery.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Gallery</h2>
          <PlaceGallery images={place.gallery} name={place.name} />
        </section>
      )}

      {place.youtubeId && (
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Video</h2>
          <iframe
            src={`https://www.youtube.com/embed/${place.youtubeId}`}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: 12,
              border: 0,
            }}
            allowFullScreen
          />
        </section>
      )}
    </main>
  );
}