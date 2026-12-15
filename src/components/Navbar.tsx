import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const primaryWaUrl = buildWhatsAppUrl(
    BRAND.phones[0].whatsappDigits,
    "Hola M.K, quería consultar por un presupuesto sin cargo."
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0d0f12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src={BRAND_IMAGES.logo}
            alt={BRAND.name}
            className="h-11 w-11 rounded-lg border border-zinc-700/80 object-cover transition group-hover:border-orange-500/80"
          />
          <div>
            <p className="font-display text-lg font-extrabold tracking-wide text-white uppercase leading-none whitespace-nowrap sm:text-xl">
              M.K{" "}
              <span className="text-orange-500">Taller Metalúrgico</span>
            </p>
            <p className="text-xs text-zinc-400 whitespace-nowrap">
              Herrería · Agro · {BRAND.city}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-zinc-300 transition hover:text-orange-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={primaryWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
          >
            <MessageCircle className="h-4 w-4" />
            Presupuesto sin cargo
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 transition hover:border-zinc-700 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-zinc-800 bg-[#12151a] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800/70 hover:text-orange-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-zinc-950"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir presupuesto por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
