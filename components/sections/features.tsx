import Image from "next/image";
import { featureItems } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

const toneClass = {
  slate: "bg-brand-slate text-brand-paper border-brand-slate/30",
  sand: "bg-brand-accent/20 text-brand-slate border-brand-accent/40",
  light: "bg-brand-paper text-brand-slate border-brand-slate/10"
};

export function FeaturesSection() {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto grid w-[min(1120px,92vw)] gap-4 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {featureItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className={`rounded-[2rem] border p-7 ${toneClass[item.tone]}`}>
                <h3 className="font-serif text-3xl leading-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed opacity-85">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180} className="lg:col-span-5">
          <article className="relative h-full min-h-[460px] overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80"
              alt="Salón acogedor con luz natural"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 max-w-xs rounded-3xl border border-white/30 bg-white/16 p-6 text-brand-paper backdrop-blur-sm">
              <p className="font-serif text-3xl leading-snug">Inmobiliaria, hecha de otra manera</p>
              <p className="mt-3 text-sm leading-relaxed text-brand-paper/86">
                Una experiencia más personal, transparente y orientada a relaciones duraderas.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
