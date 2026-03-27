import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { properties } from "@/lib/data";
import { PropertiesExplorer } from "@/components/properties/properties-explorer";

export const metadata: Metadata = {
  title: "Propiedades y Servicios | La Secre immobiliària de Martorell",
  description:
    "Explora viviendas en Martorell con filtros avanzados y asesoramiento personalizado para compra, venta y alquiler."
};

export default function ServiciosPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-background pb-10 pt-20 md:pt-24">
        <section className="px-4 pb-12 pt-8 md:px-8">
          <div className="mx-auto w-[min(1200px,94vw)] rounded-[2.4rem] border border-brand-slate/12 bg-brand-paper px-6 py-10 md:px-10 md:py-12">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-brand-ink/66 transition hover:text-brand-slate">
              <ChevronLeft size={16} />
              Volver al inicio
            </Link>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-brand-ink/54">Inmobiliaria Martorell</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl text-brand-slate md:text-6xl">Comprar piso en Martorell, alquilar o invertir con criterio experto</h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-brand-ink/74 md:text-base">
              Filtro inteligente por tipo, precio, dormitorios y ubicación. Encontrar la propiedad adecuada debe sentirse claro y natural.
            </p>
          </div>
        </section>

        <PropertiesExplorer items={properties} />
      </main>
      <Footer />
    </>
  );
}
