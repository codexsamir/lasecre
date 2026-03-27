import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

const rolling = [...testimonials, ...testimonials];

export function TestimonialsSection() {
  return (
    <section id="opiniones" className="overflow-hidden px-4 py-24 md:px-8">
      <div className="mx-auto w-[min(1120px,92vw)]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/60">Confianza</p>
          <h2 className="mt-3 font-serif text-4xl text-brand-slate md:text-5xl">Lo que cuentan nuestros clientes</h2>
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-brand-slate/12 bg-brand-paper/80 p-4">
          <div className="marquee-track flex gap-4">
            {rolling.map((item, index) => (
              <article
                key={`${item.name}-${index}`}
                className="w-[280px] shrink-0 rounded-3xl border border-brand-slate/12 bg-white/90 p-5 shadow-[0_14px_35px_rgba(34,44,57,0.08)]"
              >
                <p className="text-sm leading-relaxed text-brand-ink/82">“{item.quote}”</p>
                <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-brand-ink/58">
                  <span>
                    {item.name} · {item.city}
                  </span>
                  <span>★★★★★</span>
                </div>
                <p className="mt-2 text-xs text-brand-slate/70">Servicio: {item.service}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
