import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { BRAND_IMAGES } from "../data/catalog";

export function Hero() {
  const heroWhatsApp = buildWhatsAppUrl(
    BRAND.phones[0].whatsappDigits,
    "Hola M.K, vi su página y quería pedir un presupuesto sin cargo."
  );

  return (
    <section
      id="inicio"
      className="surface-cemento border-b-2 border-[var(--bg-carbon)] text-[var(--texto-carbon)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          {/* Placa de identidad con logo original a tamaño real */}
          <div className="mb-7 flex flex-wrap items-center gap-4">
            <div className="border-2 border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-1">
              <img
                src={BRAND_IMAGES.logo}
                alt="Logo oficial M.K Taller Metalúrgico"
                className="h-24 w-24 object-cover sm:h-28 sm:w-28"
              />
            </div>

            <div className="rivet-plate border border-[var(--bg-carbon)] bg-[var(--bg-cemento-suave)] px-4 py-3">
              <span className="rivet-dot absolute top-1.5 left-1.5" />
              <span className="rivet-dot absolute top-1.5 right-1.5" />
              <span className="rivet-dot absolute bottom-1.5 left-1.5" />
              <span className="rivet-dot absolute right-1.5 bottom-1.5" />
              <p className="font-display text-sm font-bold tracking-widest text-[var(--texto-grafito)] uppercase">
                Herrería y Metalurgia
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--texto-carbon)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--naranja-forja)]" />
                {BRAND.address} · {BRAND.city}
              </p>
            </div>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--texto-carbon)] uppercase sm:text-5xl lg:text-[3.5rem] lg:leading-[0.98]">
            Trabajos metalúrgicos para el agro y la ciudad
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--texto-grafito)] sm:text-lg">
            Fabricamos a medida chulengos, frentes de parrilla guillotina,
            tráilers playos, portones artesanales y cestos reforzados. También
            hacemos{" "}
            <strong className="font-semibold text-[var(--texto-carbon)]">
              mantenimiento de tambos
            </strong>{" "}
            y reparaciones rurales en Mayor Buratovich y la zona.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border-2 border-[var(--bg-carbon)] bg-[var(--naranja-forja)] px-6 py-3.5 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir presupuesto por WhatsApp
            </a>

            <a
              href="#galeria"
              className="inline-flex items-center gap-1.5 border-b-2 border-[var(--bg-carbon)] pb-0.5 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:border-[var(--naranja-forja)]"
            >
              Ver trabajos realizados
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Línea de cota y teléfonos directos */}
          <div className="mt-9">
            <div className="cota-line text-[var(--texto-carbon)]" />
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              {BRAND.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.telHref}
                  className="inline-flex items-center gap-2 font-semibold text-[var(--texto-carbon)] transition-colors hover:text-[var(--naranja-forja-hover)]"
                >
                  <Phone className="h-4 w-4 text-[var(--naranja-forja)]" />
                  {phone.display}
                </a>
              ))}
              <span className="text-xs font-semibold tracking-wider text-[var(--texto-grafito)] uppercase">
                Presupuestos sin cargo
              </span>
            </div>
          </div>
        </div>

        {/* Foto real limpia, sin gradiente ni tarjeta flotante encima */}
        <div className="lg:col-span-6">
          <figure className="border-2 border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-2">
            <img
              src={BRAND_IMAGES.hero}
              alt="Chulengos MK fabricados en el taller de Mayor Buratovich"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-carbon)] px-2 pt-2.5 pb-1 text-xs text-[var(--texto-plata)]">
              <span className="font-semibold text-[var(--texto-claro)]">
                Chulengos MK — Fabricación propia
              </span>
              <span className="font-mono text-[11px] text-[var(--naranja-sobre-oscuro)] uppercase">
                Tambor reforzado · Fogonero lateral
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
