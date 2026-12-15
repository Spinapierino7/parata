import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

const NAV_LINKS = [
  { href: "#galeria", label: "Trabajos" },
  { href: "#trabajos", label: "Catálogo" },
  { href: "#servicios", label: "El Taller" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const primaryWaUrl = buildWhatsAppUrl(
    BRAND.phones[0].whatsappDigits,
    "Hola M.K, quería consultar por un presupuesto sin cargo."
  );

  return (
    <header className="sticky top-0 z-40 border-t-2 border-t-[var(--naranja-forja)] border-b border-b-[var(--borde-carbon)] bg-[var(--bg-carbon)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#inicio" className="group flex items-center gap-3">
          <img
            src={BRAND_IMAGES.logo}
            alt={BRAND.name}
            className="h-12 w-12 shrink-0 border border-[var(--acero)]/50 object-cover"
          />
          <div>
            <p className="font-display text-xl font-extrabold tracking-wide text-[var(--texto-claro)] uppercase leading-none whitespace-nowrap">
              M.K{" "}
              <span className="text-[var(--naranja-sobre-oscuro)]">
                Taller Metalúrgico
              </span>
            </p>
            <p className="mt-0.5 text-xs text-[var(--acero-claro)] whitespace-nowrap">
              Herrería y Metalurgia · {BRAND.city}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--texto-plata)] transition-colors hover:text-[var(--naranja-sobre-oscuro)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={primaryWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap bg-[var(--naranja-forja)] px-4 py-2 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex items-center justify-center border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] p-2 text-[var(--texto-claro)] transition-colors hover:border-[var(--acero)] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--borde-carbon)]/60 px-2 py-2.5 text-sm font-medium text-[var(--texto-claro)] transition-colors hover:text-[var(--naranja-sobre-oscuro)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[var(--naranja-forja)] px-4 py-3 text-sm font-bold text-[var(--texto-carbon)]"
            >
              <MessageCircle className="h-4 w-4" />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
