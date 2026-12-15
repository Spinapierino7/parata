import { useState } from "react";
import { Eye, MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  type CategoryKey,
  type ProductWork,
} from "../data/catalog";

function ProductCard({ product }: { product: ProductWork }) {
  const [showSecondary, setShowSecondary] = useState(false);

  const activeImage =
    showSecondary && product.secondaryImage
      ? product.secondaryImage
      : product.image;

  const waUrl = buildWhatsAppUrl(
    BRAND.phones[0].whatsappDigits,
    `Hola M.K! Quería pedir presupuesto sin cargo por ${product.whatsappTopic}.`
  );

  return (
    <article className="flex flex-col border-2 border-[var(--bg-carbon)] bg-[var(--bg-cemento)]">
      <div className="flex items-center justify-between border-b border-[var(--bg-carbon)] bg-[var(--bg-carbon)] px-4 py-2 text-xs">
        <span className="font-mono font-bold text-[var(--naranja-sobre-oscuro)]">
          {product.code}
        </span>
        <span className="font-semibold tracking-wider text-[var(--texto-plata)] uppercase">
          {product.badge}
        </span>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--bg-carbon)] bg-[var(--bg-carbon)]">
        <img
          src={activeImage}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {product.secondaryImage && (
          <button
            type="button"
            onClick={() => setShowSecondary((prev) => !prev)}
            className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[var(--acero)] bg-[var(--bg-carbon)] px-3 py-1.5 text-xs font-semibold text-[var(--texto-claro)] transition-colors hover:border-[var(--naranja-sobre-oscuro)] hover:text-[var(--naranja-sobre-oscuro)]"
          >
            <Eye className="h-3.5 w-3.5" />
            {showSecondary
              ? "Ver foto principal"
              : product.secondaryLabel ?? "Ver otra vista"}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-bold tracking-wider text-[var(--texto-grafito)] uppercase">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-[var(--texto-carbon)] uppercase">
            {product.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--texto-grafito)]">
            {product.description}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-[var(--bg-cemento-borde)] pt-4">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-2.5 text-xs font-medium text-[var(--texto-carbon)] sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--naranja-forja)]"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 border-2 border-[var(--bg-carbon)] bg-[var(--naranja-forja)] px-4 py-2.5 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
        >
          <MessageCircle className="h-4 w-4" />
          Cotizar este trabajo
        </a>
      </div>
    </article>
  );
}

export function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("todos");

  const filteredProducts =
    selectedCategory === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="trabajos"
      className="surface-cemento-suave border-b-2 border-[var(--bg-carbon)] py-16 text-[var(--texto-carbon)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--bg-cemento-borde)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-block h-0.5 w-8 bg-[var(--naranja-forja)]" />
              <p className="text-xs font-bold tracking-widest text-[var(--texto-grafito)] uppercase">
                Catálogo por rubro
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--texto-carbon)] uppercase sm:text-5xl">
              Qué fabricamos y cómo se arma cada trabajo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--texto-grafito)] sm:text-base">
              Elegí una categoría para ver materiales, terminaciones y pedir
              presupuesto directo por WhatsApp con las medidas que necesitás.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar catálogo por categoría"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const active = selectedCategory === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(filter.key)}
                  className={`border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? "border-[var(--bg-carbon)] bg-[var(--bg-carbon)] text-[var(--texto-claro)]"
                      : "border-[var(--bg-cemento-borde)] bg-[var(--bg-cemento)] text-[var(--texto-carbon)] hover:border-[var(--bg-carbon)]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
