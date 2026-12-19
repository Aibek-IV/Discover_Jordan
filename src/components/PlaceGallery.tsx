"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  images: string[];
  name: string;
};

export default function PlaceGallery({ images, name }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () =>
      setIndex((i) =>
        i === null ? i : (i - 1 + images.length) % images.length
      ),
    [images.length]
  );

  // لوحة المفاتيح + منع سكرول الصفحة وقت فتح الصورة
  useEffect(() => {
    if (index === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [index, close, next, prev]);

  // السحب بالإصبع
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prev();
    if (diff < -50) next();
    touchStartX.current = null;
  };

  return (
    <>
      {/* شبكة الصور المصغّرة */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setIndex(i)}
            className="group overflow-hidden rounded-xl"
            aria-label={`Open image ${i + 1} of ${name}`}
          >
            <img
              src={src}
              alt={`${name} ${i + 1}`}
              className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* الـ Lightbox */}
      {index !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          role="dialog"
          aria-modal="true"
        >
          {/* العدّاد */}
          <div className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
            {index + 1} / {images.length}
          </div>

          {/* زر الإغلاق */}
          <button
            onClick={close}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            aria-label="Close"
          >
            ×
          </button>

          {/* السهم السابق */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/20"
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          {/* الصورة الكبيرة */}
          <img
            key={images[index]}
            src={images[index]}
            alt={`${name} ${index + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[75vh] max-w-full rounded-lg object-contain"
          />

          {/* السهم التالي */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white hover:bg-white/20"
              aria-label="Next image"
            >
              ›
            </button>
          )}

          {/* شريط الصور المصغّرة */}
          <div
            className="mt-4 flex max-w-full gap-2 overflow-x-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setIndex(i)}
                className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition ${
                  i === index
                    ? "border-orange-400 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
                aria-label={`Go to image ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}