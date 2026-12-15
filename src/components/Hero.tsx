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
      className="surface-carbon relative overflow-hidden border-b-2 border-[var(--bg-carbon)]"
    >
      {/* Foto panorámica de entrada: en móvil arriba; en desktop ocupa el lado derecho completo junto a la placa */}
      <div className="relative h-64 w-full sm:h-80 lg:absolute lg:top-0 lg:right-0 lg:bottom-0 lg:left-[42%] lg:h-full lg:w-auto">
        <img
          src={BRAND_IMAGES.hero}
          alt="Chulengos MK fabricados en el taller de Mayor Buratovich"
          className="h-full w-full object-cover object-[85%_45%] lg:object-[88%_center]"
        />
      </div>

      {/* Placa lateral sólida cemento al costado del chulengo, sin transparencia ni blur */}
      <div className="relative z-10 mx-auto max-w-6xl px-0 lg:px-6 lg:py-10">
        <div className="rivet-plate border-t-2 border-[var(--bg-carbon)] bg-[var(--bg-cemento)] px-4 py-8 text-[var(--texto-carbon)] sm:px-8 sm:py-10 lg:w-[48%] lg:border-2 lg:p-8">
          <span className="rivet-dot absolute top-2.5 left-2.5 hidden lg:block" />
          <span className="rivet-dot absolute top-2.5 right-2.5 hidden lg:block" />
          <span className="rivet-dot absolute bottom-2.5 left-2.5 hidden lg:block" />
          <span className="rivet-dot absolute right-2.5 bottom-2.5 hidden lg:block" />

          <div className="mb-5 flex flex-wrap items-center gap-3.5">
            <div className="border-2 border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-0.5">
              <img
                src={BRAND_IMAGES.logo}
                alt="Logo oficial M.K Taller Metalúrgico"
                className="h-16 w-16 object-cover sm:h-20 sm:w-20"
              />
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-widest text-[var(--texto-grafito)] uppercase">
                Herrería y Metalurgia
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--texto-carbon)] sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--naranja-forja)]" />
                {BRAND.address} · {BRAND.city}
              </p>
            </div>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--texto-carbon)] uppercase sm:text-5xl lg:leading-[0.98]">
            Trabajos metalúrgicos para el agro y la ciudad
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[var(--texto-grafito)] sm:text-base">
            Fabricamos a medida chulengos, frentes de parrilla guillotina,
            tráilers playos, portones artesanales y cestos reforzados. También
            hacemos{" "}
            <strong className="font-semibold text-[var(--texto-carbon)]">
              mantenimiento de tambos
            </strong>{" "}
            y reparaciones rurales.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border-2 border-[var(--bg-carbon)] bg-[var(--naranja-forja)] px-5 py-3 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir presupuesto por WhatsApp
            </a>

            <a
              href="#galeria"
              className="inline-flex items-center gap-1.5 border-b-2 border-[var(--bg-carbon)] pb-0.5 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:border-[var(--naranja-forja)]"
            >
              Ver trabajos
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7">
            <div className="cota-line text-[var(--texto-carbon)]" />
            <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
              {BRAND.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.telHref}
                  className="inline-flex items-center gap-1.5 font-bold text-[var(--texto-carbon)] transition-colors hover:text-[var(--naranja-forja-hover)]"
                >
                  <Phone className="h-4 w-4 text-[var(--naranja-forja)]" />
                  {phone.display}
                </a>
              ))}
              <span className="text-xs font-semibold tracking-wider text-[var(--texto-grafito)] uppercase">
                Presupuesto sin cargo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
