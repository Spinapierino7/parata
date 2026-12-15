import { Check, Flame, Layers, Tractor } from "lucide-react";
import { SERVICE_PILLARS } from "../data/catalog";

const PILLAR_ICONS = {
  agro: Tractor,
  ciudad: Flame,
  serie: Layers,
} as const;

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="border-b border-zinc-800/80 bg-[#101318] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-orange-500 uppercase">
            Qué hacemos
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Soluciones metalúrgicas reales para cada necesidad
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Trabajamos hierro, chapa negra reforzada y estructuras a medida en
            Mayor Buratovich y alrededores, tanto para establecimientos rurales
            como para proyectos particulares y espacios públicos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Tractor;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#161a21] p-6 transition hover:border-orange-500/40"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-zinc-800/80 pt-5">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
