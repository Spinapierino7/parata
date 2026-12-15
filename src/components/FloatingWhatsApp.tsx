import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {open && (
        <div className="w-64 border-2 border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-3.5 text-[var(--texto-claro)]">
          <div className="flex items-center justify-between border-b border-[var(--borde-carbon)] pb-2">
            <p className="text-xs font-bold tracking-wide text-[var(--texto-claro)] uppercase">
              Elegí un WhatsApp
            </p>
            <button
              type="button"
              aria-label="Cerrar selector de WhatsApp"
              onClick={() => setOpen(false)}
              className="text-[var(--acero-claro)] hover:text-[var(--texto-claro)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2.5 space-y-2">
            {BRAND.phones.map((phone) => (
              <a
                key={phone.id}
                href={buildWhatsAppUrl(
                  phone.whatsappDigits,
                  "Hola M.K! Te escribo desde la página web para pedir un presupuesto."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-3 py-2.5 text-xs font-semibold text-[var(--texto-claro)] transition-colors hover:border-[var(--naranja-sobre-oscuro)]"
              >
                <span>{phone.display}</span>
                <MessageCircle className="h-4 w-4 text-[var(--naranja-sobre-oscuro)]" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Contactar por WhatsApp"
        className="inline-flex items-center gap-2 border-2 border-[var(--bg-carbon)] bg-[var(--naranja-forja)] px-4 py-3 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
