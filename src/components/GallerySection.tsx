import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import {
  CATEGORY_FILTERS,
  GALLERY_PHOTOS,
  type CategoryKey,
} from "../data/catalog";

export function GallerySection() {
  const [filter, setFilter] = useState<CategoryKey>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos =
    filter === "todos"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, photos.length]);

  const activePhoto =
    lightboxIndex !== null ? photos[lightboxIndex] ?? null : null;

  return (
    <section
      id="galeria"
      className="border-b border-zinc-800/80 bg-[#101318] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              Galería del Taller
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Fotos reales de trabajos entregados y en proceso
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tocá cualquier imagen para ampliarla y ver los detalles de armado,
              soldadura y terminación.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const active = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setFilter(cat.key);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-orange-500 text-zinc-950"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 text-left focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition group-hover:opacity-95" />
              <div className="absolute top-2.5 right-2.5 rounded-lg bg-black/60 p-1.5 text-zinc-200 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute right-3 bottom-3 left-3">
                <p className="text-xs font-semibold text-white line-clamp-2 sm:text-sm">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#14171d] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute top-3 right-3 z-10 rounded-lg bg-black/70 p-2 text-zinc-200 transition hover:bg-orange-500 hover:text-zinc-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex max-h-[75vh] items-center justify-center bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + photos.length) % photos.length
                      )
                    }
                    className="absolute left-3 rounded-full bg-black/70 p-2.5 text-white transition hover:bg-orange-500 hover:text-zinc-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto siguiente"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % photos.length
                      )
                    }
                    className="absolute right-3 rounded-full bg-black/70 p-2.5 text-white transition hover:bg-orange-500 hover:text-zinc-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-zinc-800 px-5 py-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white uppercase">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-zinc-400">{activePhoto.subtitle}</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-zinc-500">
                {(lightboxIndex ?? 0) + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
