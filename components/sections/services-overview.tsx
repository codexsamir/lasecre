import { serviceIcons, serviceItems } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function ServicesOverview() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto w-[min(1120px,92vw)]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/60">Servicios</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl text-brand-slate md:text-5xl">Operaciones inmobiliarias diseñadas con precisión</h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {serviceItems.slice(0, 9).map((service, index) => {
            const Icon = serviceIcons[service.category];
            return (
              <Reveal key={service.name} delay={index * 50}>
                <article className="group h-full rounded-3xl border border-brand-slate/12 bg-white/86 p-6 shadow-soft transition duration-500 hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-2xl bg-brand-slate/8 p-2.5 text-brand-slate">
                      <Icon size={18} />
                    </span>
                    {service.badge && (
                      <span className="rounded-full border border-brand-accent/40 bg-brand-accent/16 px-3 py-1 text-xs uppercase tracking-[0.14em] text-brand-slate">
                        {service.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-brand-slate">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink/76">{service.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-brand-slate/12 pt-4 text-sm text-brand-ink/72">
                    <span>{service.category}</span>
                    <span className="font-medium text-brand-slate">{service.price}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
