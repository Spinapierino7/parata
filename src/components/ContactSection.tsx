import { useState, type FormEvent } from "react";
import {
  ExternalLink,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";
import { QUOTE_TOPICS } from "../data/catalog";

export function ContactSection() {
  const [topic, setTopic] = useState(QUOTE_TOPICS[0]);
  const [selectedLineId, setSelectedLineId] = useState(BRAND.phones[0].id);
  const [details, setDetails] = useState("");

  const activePhone =
    BRAND.phones.find((p) => p.id === selectedLineId) ?? BRAND.phones[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = details.trim();
    const message = trimmed
      ? `Hola M.K! Quería pedir presupuesto sin cargo por: ${topic}. Detalles: ${trimmed}`
      : `Hola M.K! Quería pedir presupuesto sin cargo por: ${topic}.`;

    const url = buildWhatsAppUrl(activePhone.whatsappDigits, message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contacto"
      className="surface-cemento py-16 text-[var(--texto-carbon)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Columna izquierda: datos directos del taller */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-block h-0.5 w-8 bg-[var(--naranja-forja)]" />
              <p className="text-xs font-bold tracking-widest text-[var(--texto-grafito)] uppercase">
                Contacto Directo
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--texto-carbon)] uppercase sm:text-5xl">
              Pedí tu presupuesto sin cargo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--texto-grafito)] sm:text-base">
              Escribinos por WhatsApp, llamanos o pasá por el taller en{" "}
              <strong className="font-semibold text-[var(--texto-carbon)]">
                {BRAND.region}
              </strong>
              .
            </p>

            <div className="mt-8 space-y-4">
              {/* Dirección */}
              <div className="border-2 border-[var(--bg-carbon)] bg-[var(--bg-cemento-suave)] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="border border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-2.5 text-[var(--naranja-sobre-oscuro)]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[var(--texto-grafito)] uppercase">
                      Dirección del taller
                    </p>
                    <p className="mt-0.5 text-base font-bold text-[var(--texto-carbon)]">
                      {BRAND.address}
                    </p>
                    <p className="text-sm text-[var(--texto-grafito)]">
                      {BRAND.city}, {BRAND.country}
                    </p>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 border-b border-[var(--bg-carbon)] pb-0.5 text-xs font-bold text-[var(--texto-carbon)] transition-colors hover:border-[var(--naranja-forja)]"
                    >
                      Ver en Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Teléfonos y WhatsApp */}
              <div className="border-2 border-[var(--bg-carbon)] bg-[var(--bg-cemento-suave)] p-5">
                <p className="text-xs font-bold tracking-wider text-[var(--texto-grafito)] uppercase">
                  Teléfonos y WhatsApp
                </p>
                <div className="mt-3 space-y-3">
                  {BRAND.phones.map((phone) => (
                    <div
                      key={phone.id}
                      className="flex flex-wrap items-center justify-between gap-3 border border-[var(--bg-cemento-borde)] bg-[var(--bg-cemento)] px-3.5 py-2.5"
                    >
                      <div>
                        <span className="block text-[11px] font-semibold text-[var(--texto-grafito)] uppercase">
                          {phone.label}
                        </span>
                        <span className="text-sm font-bold text-[var(--texto-carbon)]">
                          {phone.display}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={phone.telHref}
                          className="inline-flex items-center gap-1.5 border border-[var(--bg-carbon)] bg-[var(--bg-cemento-suave)] px-3 py-1.5 text-xs font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--bg-carbon)] hover:text-[var(--texto-claro)]"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Llamar
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            phone.whatsappDigits,
                            "Hola M.K, quería consultar por un presupuesto sin cargo."
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--bg-carbon)] bg-[var(--naranja-forja)] px-3 py-1.5 text-xs font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facebook */}
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-2 border-[var(--bg-carbon)] bg-[var(--bg-cemento-suave)] p-5 transition-colors hover:bg-[var(--bg-carbon)] hover:text-[var(--texto-claro)] group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="border border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-2.5 text-[var(--naranja-sobre-oscuro)]">
                    <Facebook className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[var(--texto-grafito)] uppercase group-hover:text-[var(--acero-claro)]">
                      Facebook Oficial
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--texto-carbon)] group-hover:text-[var(--texto-claro)]">
                      MKherreriaYmetalurgia
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Columna derecha: armador de consulta por WhatsApp */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rivet-plate border-2 border-[var(--bg-carbon)] bg-[var(--bg-carbon)] p-6 text-[var(--texto-claro)] sm:p-8"
            >
              <span className="rivet-dot absolute top-2.5 left-2.5" />
              <span className="rivet-dot absolute top-2.5 right-2.5" />
              <span className="rivet-dot absolute bottom-2.5 left-2.5" />
              <span className="rivet-dot absolute right-2.5 bottom-2.5" />

              <div className="border-b border-[var(--borde-carbon)] pb-5">
                <p className="font-mono text-xs font-bold tracking-wider text-[var(--naranja-sobre-oscuro)] uppercase">
                  Consulta directa
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[var(--texto-claro)] uppercase sm:text-3xl">
                  Armá tu mensaje por WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-[var(--texto-plata)]">
                  Elegí el trabajo, contanos medidas o cantidad y se abre el
                  chat listo para enviar.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="quote-topic"
                    className="block text-xs font-bold tracking-wider text-[var(--acero-claro)] uppercase"
                  >
                    ¿Qué trabajo querés cotizar?
                  </label>
                  <select
                    id="quote-topic"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                    className="mt-2 w-full border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-4 py-3 text-sm text-[var(--texto-claro)] focus:border-[var(--naranja-forja)] focus:outline-none"
                  >
                    {QUOTE_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-bold tracking-wider text-[var(--acero-claro)] uppercase">
                    Elegí a qué WhatsApp escribir
                  </span>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {BRAND.phones.map((phone) => {
                      const active = phone.id === selectedLineId;
                      return (
                        <button
                          key={phone.id}
                          type="button"
                          onClick={() => setSelectedLineId(phone.id)}
                          className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                            active
                              ? "border-[var(--naranja-sobre-oscuro)] bg-[var(--bg-carbon-2)] text-[var(--texto-claro)]"
                              : "border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)]/60 text-[var(--acero-claro)] hover:border-[var(--acero)]"
                          }`}
                        >
                          <div>
                            <span className="block text-[11px] uppercase tracking-wider opacity-75">
                              {phone.label}
                            </span>
                            <span className="text-sm font-bold">
                              {phone.display}
                            </span>
                          </div>
                          <MessageCircle
                            className={`h-5 w-5 ${
                              active
                                ? "text-[var(--naranja-sobre-oscuro)]"
                                : "text-[var(--acero)]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-bold tracking-wider text-[var(--acero-claro)] uppercase"
                  >
                    Medidas, cantidad o detalles (opcional)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="Ej: Frente de parrilla de 1,40 m de ancho, o 10 cestos reforzados para vereda, o mantenimiento en tambo..."
                    className="mt-2 w-full border border-[var(--borde-carbon)] bg-[var(--bg-carbon-2)] px-4 py-3 text-sm text-[var(--texto-claro)] placeholder:text-[var(--acero)] focus:border-[var(--naranja-forja)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[var(--naranja-forja)] px-6 py-4 text-sm font-bold text-[var(--texto-carbon)] transition-colors hover:bg-[var(--naranja-forja-hover)]"
                >
                  <Send className="h-4 w-4" />
                  Enviar consulta por WhatsApp ({activePhone.display})
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
