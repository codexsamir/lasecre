import Link from "next/link";
import { House, Handshake, LineChart } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const values = [
  { icon: House, label: "Encuentra el hogar adecuado" },
  { icon: LineChart, label: "Asesoramiento local experto" },
  { icon: Handshake, label: "Acompañamiento personal" }
];

export function CTASection() {
  return (
    <section className="px-4 py-16 md:px-8">
      <Reveal className="mx-auto w-[min(1120px,92vw)] rounded-[2.4rem] border border-brand-slate/10 bg-brand-slate px-7 py-12 text-brand-paper md:px-12 md:py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-paper/64">Da el siguiente paso</p>
        <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-5xl">Empieza hoy tu próximo movimiento inmobiliario</h2>
          <Link
            href="#contacto"
            className="inline-flex w-fit items-center justify-center rounded-full bg-brand-accent px-7 py-3 text-sm font-medium text-brand-slate transition hover:-translate-y-0.5 hover:bg-[#ccb28a]"
          >
            Contactar
          </Link>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {values.map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-2xl border border-white/20 bg-white/6 p-4">
              <Icon size={18} />
              <p className="mt-3 text-sm text-brand-paper/84">{label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
