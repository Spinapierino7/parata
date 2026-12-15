import { Facebook, MapPin, MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#090a0d] pt-10 pb-20 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3.5">
          <img
            src={BRAND_IMAGES.logo}
            alt={BRAND.name}
            className="h-12 w-12 rounded-lg border border-zinc-800 object-cover"
          />
          <div>
            <p className="font-display text-lg font-extrabold text-white uppercase">
              {BRAND.name}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-orange-500" />
              {BRAND.address}, {BRAND.city}, {BRAND.country}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-blue-500/50 hover:text-white"
          >
            <Facebook className="h-4 w-4 text-blue-400" />
            Facebook
          </a>
          <a
            href={buildWhatsAppUrl(
              BRAND.phones[0].whatsappDigits,
              "Hola M.K, quería consultar por un presupuesto sin cargo."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-emerald-500/50 hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            {BRAND.phones[0].display}
          </a>
          <a
            href={buildWhatsAppUrl(
              BRAND.phones[1].whatsappDigits,
              "Hola M.K, quería consultar por un presupuesto sin cargo."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-emerald-500/50 hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            {BRAND.phones[1].display}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-zinc-900 px-4 pt-6 text-xs text-zinc-500 sm:px-6">
        © {new Date().getFullYear()} {BRAND.name} — {BRAND.subtitle}. Todos los
        derechos reservados.
      </div>
    </footer>
  );
}
