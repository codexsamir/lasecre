import { Reveal } from "@/components/ui/reveal";

export function NewsletterSection() {
  return (
    <section className="px-4 pb-20 pt-8 md:px-8">
      <Reveal className="mx-auto w-[min(1120px,92vw)] rounded-[2rem] border border-brand-slate/10 bg-[linear-gradient(160deg,#f6f2ea_0%,#f7f7f7_100%)] px-6 py-10 md:px-12 md:py-12">
        <h2 className="font-serif text-4xl text-brand-slate md:text-5xl">Descubre nuevas propiedades antes que nadie</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-ink/75 md:text-base">
          Recibe alertas de nuevas viviendas y claves del mercado local de Martorell en un formato breve y útil.
        </p>
        <form className="mt-8 flex flex-col gap-3 md:flex-row" id="contacto">
          <input
            type="email"
            required
            placeholder="Tu correo electrónico"
            className="w-full rounded-full border border-brand-slate/16 bg-white px-6 py-3 text-sm text-brand-ink outline-none transition placeholder:text-brand-ink/44 focus:border-brand-accent"
          />
          <button
            type="submit"
            className="rounded-full bg-brand-slate px-7 py-3 text-sm font-medium text-brand-paper transition hover:-translate-y-0.5 hover:bg-[#25333f]"
          >
            Suscribirme
          </button>
        </form>
      </Reveal>
    </section>
  );
}
