import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {open && (
        <div className="w-64 rounded-2xl border border-zinc-800 bg-[#151920] p-3.5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <p className="text-xs font-bold tracking-wide text-zinc-200 uppercase">
              Elegí un WhatsApp
            </p>
            <button
              type="button"
              aria-label="Cerrar selector de WhatsApp"
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white"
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
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-emerald-500/60 hover:bg-emerald-500/10"
              >
                <span>{phone.display}</span>
                <MessageCircle className="h-4 w-4 text-emerald-400" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Contactar por WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 shadow-xl shadow-emerald-500/25 transition hover:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
