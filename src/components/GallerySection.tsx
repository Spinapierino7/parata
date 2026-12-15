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
      className="surface-carbon border-b-2 border-[var(--borde-carbon)] py-16 text-[var(--texto-claro)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--borde-carbon)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-block h-0.5 w-8 bg-[var(--naranja-sobre-oscuro)]" />
              <p className="text-xs font-bold tracking-widest text-[var(--naranja-sobre-oscuro)] uppercase">
                Trabajos del Taller
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--texto-claro)] uppercase sm:text-5xl">
              Fotos reales de trabajos terminados y en banco
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--texto-plata)] sm:text-base">
              Todo lo que ves en esta galería se fabricó e instaló desde nuestro
              taller. Tocá cualquier foto para verla ampliada.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galería por rubro"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat.key);
                    setLightboxIndex(null);
                  }}
                  className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[var(--naranja-forja)] bg-[var(--naranja-forja)] text-[var(--texto-carbon)]"
                      : "border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] text-[var(--texto-plata)] hover:border-[var(--acero)] hover:text-[var(--texto-claro)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => {
            const isLead = index === 0 && filter === "todos";
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group flex flex-col border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] text-left transition-colors hover:border-[var(--naranja-sobre-oscuro)] ${
                  isLead ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-black ${
                    isLead ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 items-end justify-between gap-3 border-t border-[var(--borde-carbon)] px-4 py-3">
                  <div>
                    <p className="font-display text-lg font-bold tracking-wide text-[var(--texto-claro)] uppercase">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--acero-claro)]">
                      {photo.subtitle}
                    </p>
                  </div>
                  <ZoomIn
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--acero-claro)] transition-colors group-hover:text-[var(--naranja-sobre-oscuro)]"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl border-2 border-[var(--acero)] bg-[var(--bg-carbon)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute top-3 right-3 z-10 border border-[var(--borde-carbon)] bg-[var(--bg-carbon)] p-2 text-[var(--texto-claro)] transition-colors hover:bg-[var(--naranja-forja)] hover:text-[var(--texto-carbon)]"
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
                    className="absolute left-3 border border-[var(--borde-carbon)] bg-[var(--bg-carbon)] p-2.5 text-[var(--texto-claro)] transition-colors hover:bg-[var(--naranja-forja)] hover:text-[var(--texto-carbon)]"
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
                    className="absolute right-3 border border-[var(--borde-carbon)] bg-[var(--bg-carbon)] p-2.5 text-[var(--texto-claro)] transition-colors hover:bg-[var(--naranja-forja)] hover:text-[var(--texto-carbon)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[var(--borde-carbon)] px-5 py-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--texto-claro)] uppercase">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[var(--acero-claro)]">
                  {activePhoto.subtitle}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-[var(--naranja-sobre-oscuro)]">
                {(lightboxIndex ?? 0) + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
