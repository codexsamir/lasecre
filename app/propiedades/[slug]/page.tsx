import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, CalendarDays, ChevronLeft, MapPin, Ruler } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { properties } from "@/lib/data";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = properties.find((item) => item.slug === params.slug);

  if (!property) {
    return { title: "Propiedad no encontrada" };
  }

  return {
    title: `${property.title} | La Secre immobiliària de Martorell`,
    description: `${property.location}. ${property.bedrooms} habitaciones, ${property.bathrooms} baños y ${property.meters}m².`
  };
}

export default function PropertyDetailPage({ params }: Props) {
  const property = properties.find((item) => item.slug === params.slug);

  if (!property) {
    notFound();
  }

  const allImages = [property.image, ...property.gallery];

  return (
    <>
      <Navbar />
      <main className="bg-brand-background px-4 pb-20 pt-20 md:px-8 md:pt-24">
        <div className="mx-auto w-[min(1120px,92vw)]">
          <Link href="/servicios" className="inline-flex items-center gap-2 text-sm text-brand-ink/66 transition hover:text-brand-slate">
            <ChevronLeft size={16} />
            Volver a propiedades
          </Link>

          <div className="mt-6 rounded-[2rem] border border-brand-slate/12 bg-brand-paper p-5 md:p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/56">{property.operation} · {property.type}</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-brand-slate md:text-5xl">{property.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-brand-ink/72">
              <MapPin size={16} />
              {property.location}
            </p>
            <p className="mt-6 text-3xl font-medium text-brand-slate">
              {new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(property.price)}
            </p>

            <div className="mt-6 grid gap-2 sm:grid-cols-4">
              <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 bg-white px-4 py-3 text-sm text-brand-ink/76">
                <BedDouble size={16} /> {property.bedrooms || "-"} hab.
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 bg-white px-4 py-3 text-sm text-brand-ink/76">
                <Bath size={16} /> {property.bathrooms || "-"} baños
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 bg-white px-4 py-3 text-sm text-brand-ink/76">
                <Ruler size={16} /> {property.meters}m²
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 bg-white px-4 py-3 text-sm text-brand-ink/76">
                <CalendarDays size={16} /> Publicado {property.createdAt}
              </span>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-12">
              {allImages.map((img, index) => (
                <figure
                  key={`${img}-${index}`}
                  className={`relative overflow-hidden rounded-3xl ${index === 0 ? "h-[360px] md:col-span-8" : "h-[170px] md:col-span-4 md:h-auto"}`}
                >
                  <Image src={img} alt={`${property.title} ${index + 1}`} fill className="object-cover" />
                </figure>
              ))}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <article>
                <h2 className="font-serif text-3xl text-brand-slate">Descripción</h2>
                <p className="mt-4 leading-relaxed text-brand-ink/78">{property.description}</p>

                <h3 className="mt-8 font-serif text-2xl text-brand-slate">Puntos clave</h3>
                <ul className="mt-4 space-y-3">
                  {property.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-2xl border border-brand-slate/10 bg-white px-4 py-3 text-sm text-brand-ink/78">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>

              <aside className="space-y-4">
                <div className="overflow-hidden rounded-3xl border border-brand-slate/12 bg-white">
                  <iframe
                    title="Mapa de la propiedad"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(property.mapQuery)}&output=embed`}
                    className="h-64 w-full"
                    loading="lazy"
                  />
                </div>

                <form className="rounded-3xl border border-brand-slate/12 bg-white p-5">
                  <h3 className="font-serif text-2xl text-brand-slate">Programar visita</h3>
                  <p className="mt-2 text-sm text-brand-ink/68">Te respondemos en menos de 24 horas.</p>
                  <input placeholder="Nombre" className="field mt-4" />
                  <input type="email" placeholder="Correo" className="field mt-3" />
                  <textarea placeholder="Mensaje" rows={4} className="field mt-3 resize-none" />
                  <button type="submit" className="mt-4 w-full rounded-full bg-brand-slate px-5 py-3 text-sm text-brand-paper transition hover:bg-[#23303c]">
                    Agendar visita
                  </button>
                </form>
              </aside>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
