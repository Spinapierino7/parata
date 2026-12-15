import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { SERVICE_PILLARS } from "../data/catalog";

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="surface-carbon border-b-2 border-[var(--borde-carbon)] py-16 text-[var(--texto-claro)] sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Columna izquierda: ficha del taller */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-0.5 w-8 bg-[var(--naranja-sobre-oscuro)]" />
            <p className="text-xs font-bold tracking-widest text-[var(--naranja-sobre-oscuro)] uppercase">
              El Taller
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--texto-claro)] uppercase sm:text-5xl">
            Cómo trabajamos en M.K
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--texto-plata)] sm:text-base">
            Trabajamos hierro estructural, chapa negra reforzada, chapa semilla
            de melón y malla desplegada. Tomamos el pedido, pasamos presupuesto
            sin cargo y entregamos listo para usar o instalado en obra.
          </p>

          <div className="rivet-plate mt-8 border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] p-5">
            <span className="rivet-dot absolute top-2 left-2" />
            <span className="rivet-dot absolute top-2 right-2" />
            <span className="rivet-dot absolute bottom-2 left-2" />
            <span className="rivet-dot absolute right-2 bottom-2" />

            <p className="font-mono text-xs font-bold tracking-wider text-[var(--naranja-sobre-oscuro)] uppercase">
              Zona de trabajo
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[var(--texto-claro)]">
              {BRAND.address} — {BRAND.region}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--acero-claro)]">
              Si ya tenés medidas o un boceto, mandalo por WhatsApp y te
              pasamos el presupuesto sin compromiso.
            </p>
            <a
              href={buildWhatsAppUrl(
                BRAND.phones[0].whatsappDigits,
                "Hola M.K, tengo medidas para pasarles y pedir un presupuesto."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block border-b-2 border-[var(--naranja-sobre-oscuro)] pb-0.5 text-xs font-bold tracking-wider text-[var(--naranja-sobre-oscuro)] uppercase transition-colors hover:text-[var(--texto-claro)]"
            >
              Pasar medidas por WhatsApp →
            </a>
          </div>
        </div>

        {/* Columna derecha: listado técnico asimétrico, sin tarjetas idénticas con íconos */}
        <div className="divide-y divide-[var(--borde-carbon)] border-t border-b border-[var(--borde-carbon)] lg:col-span-7">
          {SERVICE_PILLARS.map((pillar) => (
            <article key={pillar.id} className="py-7 first:pt-2 last:pb-2">
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-2">
                  <span className="font-display text-4xl font-extrabold text-[var(--naranja-sobre-oscuro)]">
                    {pillar.code}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-2xl font-bold text-[var(--texto-claro)] uppercase sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--texto-plata)]">
                    {pillar.description}
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[var(--acero-claro)] sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--naranja-sobre-oscuro)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
