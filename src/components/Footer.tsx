import { Facebook, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

export function Footer() {
  return (
    <footer className="surface-carbon border-t-2 border-t-[var(--naranja-forja)] pt-12 pb-20 text-[var(--texto-plata)] sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <img
            src={BRAND_IMAGES.logo}
            alt={BRAND.name}
            className="h-20 w-20 shrink-0 border border-[var(--acero)]/60 object-cover"
          />
          <div>
            <p className="font-display text-2xl font-extrabold tracking-wide text-[var(--texto-claro)] uppercase">
              {BRAND.name}
            </p>
            <p className="text-sm text-[var(--acero-claro)]">
              {BRAND.subtitle} · Agro y Ciudad
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--texto-plata)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--naranja-sobre-oscuro)]" />
              {BRAND.address}, {BRAND.city}, {BRAND.country}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-3.5 py-2 text-xs font-semibold text-[var(--texto-claro)] transition-colors hover:border-[var(--naranja-sobre-oscuro)]"
          >
            <Facebook className="h-4 w-4 text-[var(--naranja-sobre-oscuro)]" />
            Facebook
          </a>

          {BRAND.phones.map((phone) => (
            <a
              key={phone.id}
              href={buildWhatsAppUrl(
                phone.whatsappDigits,
                "Hola M.K, quería consultar por un presupuesto sin cargo."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-3.5 py-2 text-xs font-semibold text-[var(--texto-claro)] transition-colors hover:border-[var(--naranja-sobre-oscuro)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--naranja-sobre-oscuro)]" />
              {phone.display}
            </a>
          ))}

          <a
            href={BRAND.phones[0].telHref}
            className="inline-flex items-center gap-2 border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-3.5 py-2 text-xs font-semibold text-[var(--texto-claro)] transition-colors hover:border-[var(--naranja-sobre-oscuro)]"
          >
            <Phone className="h-4 w-4 text-[var(--naranja-sobre-oscuro)]" />
            Llamar
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-[var(--borde-carbon)] px-4 pt-6 text-xs text-[var(--acero)] sm:px-6">
        © {new Date().getFullYear()} {BRAND.name} — {BRAND.address},{" "}
        {BRAND.city}.
      </div>
    </footer>
  );
}
