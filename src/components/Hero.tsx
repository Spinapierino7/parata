import { ArrowDownRight, MapPin, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

export function Hero() {
  const heroWhatsApp = buildWhatsAppUrl(
    BRAND.phones[0].whatsappDigits,
    "Hola M.K, vi su página y quiero pedir un presupuesto sin cargo."
  );

  return (
    <section
      id="inicio"
      className="industrial-grid relative overflow-hidden border-b border-zinc-800/80"
    >
      {/* Subtle welding ember glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-amber-600/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1.5 text-xs font-medium text-orange-300">
            <MapPin className="h-3.5 w-3.5 text-orange-400" />
            <span>
              {BRAND.address} · {BRAND.region}
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl lg:leading-[1.03]">
            Herrería y metalurgia{" "}
            <span className="text-orange-500">hecha para durar</span> en el agro y
            la ciudad
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Somos <strong className="text-white">M.K Taller Metalúrgico</strong>.
            Fabricamos a medida chulengos, frentes de parrilla, tráilers playos,
            portones artesanales y cestos reforzados, además de realizar{" "}
            <strong className="text-zinc-100">mantenimiento de tambos</strong> y
            reparaciones rurales.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-orange-500/25 transition hover:bg-orange-400"
            >
              <MessageCircle className="h-5 w-5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#trabajos"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-orange-500/60 hover:text-orange-400"
            >
              Ver trabajos realizados
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-zinc-800/80 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <ShieldCheck className="h-5 w-5 shrink-0 text-orange-500" />
              <span>Presupuestos sin cargo</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <Wrench className="h-5 w-5 shrink-0 text-orange-500" />
              <span>A medida y en cantidad</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <MapPin className="h-5 w-5 shrink-0 text-orange-500" />
              <span>{BRAND.city} y alrededores</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#151920] p-2.5 shadow-2xl">
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={BRAND_IMAGES.hero}
                alt="Chulengos MK fabricados en M.K Taller Metalúrgico"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded bg-orange-500 px-2 py-0.5 text-[11px] font-bold tracking-wide text-zinc-950 uppercase">
                    Trabajo destacado
                  </span>
                  <p className="mt-1 font-display text-xl font-bold text-white uppercase">
                    Chulengos MK con fogonero lateral
                  </p>
                </div>
                <img
                  src={BRAND_IMAGES.logo}
                  alt="Emblema M.K"
                  className="h-14 w-14 shrink-0 rounded-xl border border-zinc-600/80 object-cover shadow-lg"
                />
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 rounded-xl bg-zinc-900/90 p-3 text-xs text-zinc-300">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-500">
                  Teléfono / WhatsApp 1
                </span>
                <a
                  href={buildWhatsAppUrl(
                    BRAND.phones[0].whatsappDigits,
                    "Hola M.K, quería consultar por un trabajo."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-orange-400"
                >
                  {BRAND.phones[0].display}
                </a>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-500">
                  Teléfono / WhatsApp 2
                </span>
                <a
                  href={buildWhatsAppUrl(
                    BRAND.phones[1].whatsappDigits,
                    "Hola M.K, quería consultar por un trabajo."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-orange-400"
                >
                  {BRAND.phones[1].display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
