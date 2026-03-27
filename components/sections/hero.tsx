import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pb-16 pt-28">
      <Image
        src="https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=2200&q=80"
        alt="Interior elegante y luminoso"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(17,21,25,0.66)_8%,rgba(25,31,38,0.32)_45%,rgba(255,255,255,0.10)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(191,163,122,0.30),transparent_40%),radial-gradient(circle_at_88%_85%,rgba(247,245,240,0.20),transparent_42%)]" />

      <div className="relative mx-auto flex w-[min(1120px,92vw)] flex-col justify-end pt-40 md:pt-52">
        <Reveal className="max-w-3xl">
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-brand-paper/80">La Secre immobiliaria de Martorell</p>
          <h1 className="font-serif text-4xl leading-tight text-brand-paper drop-shadow-sm sm:text-5xl md:text-7xl md:leading-[1.05]">
            Encuentra tu hogar con total confianza
          </h1>
        </Reveal>

        <Reveal delay={160} className="mt-7 max-w-2xl">
          <p className="rounded-2xl border border-white/20 bg-black/20 px-4 py-3 text-base leading-relaxed text-brand-paper/95 backdrop-blur-[2px] md:text-xl">
            Servicios inmobiliarios boutique en Martorell, construidos sobre cercanía, discreción y visión local.
          </p>
        </Reveal>

        <Reveal delay={260} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/servicios"
            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-7 py-3 text-sm font-medium text-brand-slate transition hover:-translate-y-0.5 hover:bg-[#c9ad82]"
          >
            Ver propiedades disponibles
          </Link>
          <Link
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full border border-brand-paper/50 bg-white/10 px-7 py-3 text-sm font-medium text-brand-paper transition hover:-translate-y-0.5 hover:bg-white/20"
          >
            Solicitar asesoramiento
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
