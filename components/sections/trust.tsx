import { trustItems } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function TrustSection() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto grid w-[min(1120px,92vw)] gap-4 md:grid-cols-2 xl:grid-cols-4">
        {trustItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={index * 90}>
              <article className="group h-full rounded-3xl border border-brand-slate/10 bg-brand-paper px-6 py-7 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_58px_rgba(46,58,70,0.14)]">
                <span className="mb-5 inline-flex rounded-2xl border border-brand-accent/50 bg-brand-accent/10 p-3 text-brand-slate">
                  <Icon size={20} />
                </span>
                <h3 className="font-serif text-2xl text-brand-slate">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/74">{item.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
