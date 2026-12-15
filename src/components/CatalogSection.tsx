import { useState } from "react";
import { Check, Eye, MessageCircle } from "lucide-react";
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
    `Hola M.K! Me interesa consultar y pedir presupuesto por ${product.whatsappTopic}.`
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#151920] transition hover:border-zinc-700">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
        <img
          src={activeImage}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded-md bg-zinc-950/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-orange-400 uppercase backdrop-blur-sm">
            {product.badge}
          </span>
        </div>

        {product.secondaryImage && (
          <button
            type="button"
            onClick={() => setShowSecondary((prev) => !prev)}
            className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-950/85 px-2.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-sm transition hover:border-orange-500 hover:text-orange-400"
          >
            <Eye className="h-3.5 w-3.5" />
            {showSecondary ? "Ver foto principal" : product.secondaryLabel ?? "Ver otra vista"}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-orange-500 uppercase">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-white uppercase">
            {product.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {product.description}
          </p>

          <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-2 text-xs text-zinc-300 sm:text-sm"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-sm font-semibold text-orange-300 transition hover:bg-orange-500 hover:text-zinc-950"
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
      className="border-b border-zinc-800/80 bg-[#0d0f12] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              Catálogo y Trabajos
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Fabricación propia con terminación reforzada
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Elegí un rubro para ver las características de cada producto y
              pedí tu presupuesto sin cargo con tus medidas.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar trabajos por categoría"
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
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-orange-500 text-zinc-950 shadow-md shadow-orange-500/20"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white"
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
