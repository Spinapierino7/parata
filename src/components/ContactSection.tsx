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
      className="industrial-grid relative bg-[#0d0f12] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-orange-500 uppercase">
              Contacto Directo
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Pedí tu presupuesto sin cargo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Escribinos por WhatsApp, llamanos o acercate al taller. Atendemos
              pedidos a medida y en cantidad en{" "}
              <strong className="text-zinc-200">{BRAND.region}</strong>.
            </p>

            <div className="mt-8 space-y-4">
              {/* Address card */}
              <div className="rounded-2xl border border-zinc-800 bg-[#151920] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-2.5 text-orange-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Dirección del taller
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      {BRAND.address}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {BRAND.city}, {BRAND.country}
                    </p>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300"
                    >
                      Ver ubicación en Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Phones + WhatsApp */}
              <div className="rounded-2xl border border-zinc-800 bg-[#151920] p-5">
                <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  Teléfonos y WhatsApp
                </p>
                <div className="mt-3 space-y-3">
                  {BRAND.phones.map((phone) => (
                    <div
                      key={phone.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/70 px-3.5 py-2.5"
                    >
                      <div>
                        <span className="block text-[11px] text-zinc-500">
                          {phone.label}
                        </span>
                        <span className="text-sm font-bold text-white">
                          {phone.display}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={phone.telHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-600 hover:text-white"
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
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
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
                className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-[#151920] p-5 transition hover:border-blue-500/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-2.5 text-blue-400">
                    <Facebook className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                      Facebook Oficial
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      MKherreriaYmetalurgia
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive WhatsApp Quote Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-800 bg-[#151920] p-6 shadow-2xl sm:p-8"
            >
              <div className="border-b border-zinc-800 pb-5">
                <h3 className="font-display text-2xl font-bold text-white uppercase sm:text-3xl">
                  Armá tu consulta rápida por WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Elegí qué necesitás y abrí el chat directo con el mensaje ya
                  armado.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="quote-topic"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    ¿Qué trabajo querés cotizar?
                  </label>
                  <select
                    id="quote-topic"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                  >
                    {QUOTE_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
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
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                            active
                              ? "border-orange-500 bg-orange-500/10 text-white"
                              : "border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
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
                              active ? "text-orange-400" : "text-zinc-600"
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
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Medidas, cantidad o detalles (opcional)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="Ej: Frente de parrilla de 1,40 m de ancho, o 10 cestos reforzados para vereda, o mantenimiento en tambo..."
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-orange-500 px-6 py-4 text-sm font-bold text-zinc-950 shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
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
