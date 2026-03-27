"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BedDouble, Bath, MapPin, Ruler, Search } from "lucide-react";
import type { PropertyItem, PropertyType } from "@/lib/data";

type SortOption = "destacadas" | "precio-asc" | "precio-desc" | "nuevas";

type Props = {
  items: PropertyItem[];
};

export function PropertiesExplorer({ items }: Props) {
  const [type, setType] = useState<PropertyType | "Todos">("Todos");
  const [operation, setOperation] = useState<"Todos" | "Comprar" | "Alquilar">("Todos");
  const [bedrooms, setBedrooms] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(900000);
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState<SortOption>("destacadas");

  const filtered = useMemo(() => {
    const refined = items.filter((item) => {
      const typeOk = type === "Todos" || item.type === type;
      const operationOk = operation === "Todos" || item.operation === operation;
      const bedroomsOk = bedrooms === 0 || item.bedrooms >= bedrooms;
      const priceOk = item.price <= maxPrice;
      const locationOk = location.length < 2 || item.location.toLowerCase().includes(location.toLowerCase());
      return typeOk && operationOk && bedroomsOk && priceOk && locationOk;
    });

    if (sort === "precio-asc") return [...refined].sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") return [...refined].sort((a, b) => b.price - a.price);
    if (sort === "nuevas") return [...refined].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return [...refined].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [bedrooms, items, location, maxPrice, operation, sort, type]);

  return (
    <section className="px-4 pb-24 md:px-8">
      <div className="mx-auto grid w-[min(1200px,94vw)] gap-5 lg:grid-cols-[300px_1fr]">
        <aside className="h-fit rounded-[2rem] border border-brand-slate/12 bg-brand-paper/84 p-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-3xl text-brand-slate">Filtros</h2>
          <div className="mt-6 space-y-5 text-sm text-brand-ink/78">
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em]">Tipo de propiedad</span>
              <select value={type} onChange={(e) => setType(e.target.value as PropertyType | "Todos")} className="field">
                <option>Todos</option>
                <option>Piso</option>
                <option>Casa</option>
                <option>Villa</option>
                <option>Terreno</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em]">Operación</span>
              <select value={operation} onChange={(e) => setOperation(e.target.value as "Todos" | "Comprar" | "Alquilar")} className="field">
                <option>Todos</option>
                <option>Comprar</option>
                <option>Alquilar</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em]">Dormitorios</span>
              <select value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} className="field">
                <option value={0}>Sin mínimo</option>
                <option value={1}>1+</option>
                <option value={2}>2+</option>
                <option value={3}>3+</option>
                <option value={4}>4+</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em]">Precio máximo</span>
              <input
                type="range"
                min={900}
                max={900000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#bfa37a]"
              />
              <p className="mt-2 text-xs text-brand-ink/62">Hasta {new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(maxPrice)}</p>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.15em]">Ubicación</span>
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/40" />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej. Centro"
                  className="field pl-10"
                />
              </div>
            </label>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-col gap-3 rounded-[1.6rem] border border-brand-slate/10 bg-white/74 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-brand-ink/68">
              {filtered.length} resultados disponibles
            </p>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)} className="field max-w-[230px]">
              <option value="destacadas">Destacadas</option>
              <option value="precio-asc">Precio ascendente</option>
              <option value="precio-desc">Precio descendente</option>
              <option value="nuevas">Más recientes</option>
            </select>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((item) => (
              <article key={item.slug} className="group overflow-hidden rounded-[1.8rem] border border-brand-slate/12 bg-white/90 shadow-soft transition duration-500 hover:-translate-y-1">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/48 to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-brand-paper/90 px-3 py-1 text-xs uppercase tracking-[0.13em] text-brand-slate">{item.type}</span>
                    {item.featured && <span className="rounded-full bg-brand-accent px-3 py-1 text-xs uppercase tracking-[0.13em] text-brand-slate">Destacada</span>}
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-2xl font-medium text-brand-slate">
                    {new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(item.price)}
                    <span className="ml-2 text-xs uppercase tracking-[0.14em] text-brand-ink/56">{item.operation}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-brand-slate">{item.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-brand-ink/70">
                    <MapPin size={15} />
                    {item.location}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-brand-ink/65">
                    <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 px-3 py-2">
                      <BedDouble size={14} /> {item.bedrooms || "-"}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 px-3 py-2">
                      <Bath size={14} /> {item.bathrooms || "-"}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-2xl border border-brand-slate/10 px-3 py-2">
                      <Ruler size={14} /> {item.meters}m²
                    </span>
                  </div>

                  <Link
                    href={`/propiedades/${item.slug}`}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-brand-slate/18 bg-brand-slate px-4 py-3 text-sm text-brand-paper transition hover:bg-[#22303c]"
                  >
                    Ver detalles
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
