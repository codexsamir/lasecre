import Link from "next/link";

const columns = [
  {
    title: "Propiedades",
    links: [
      { label: "Comprar", href: "/servicios" },
      { label: "Alquilar", href: "/servicios" },
      { label: "Destacadas", href: "/servicios" },
      { label: "Inversión", href: "/servicios" }
    ]
  },
  {
    title: "Nosotros",
    links: [
      { label: "Sobre La Secre", href: "/" },
      { label: "Opiniones", href: "/#opiniones" },
      { label: "Blog", href: "/" }
    ]
  },
  {
    title: "Soporte",
    links: [
      { label: "Contacto", href: "/#contacto" },
      { label: "FAQ", href: "/" },
      { label: "Legal", href: "/" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-brand-slate/10 bg-brand-slate px-4 py-14 text-brand-paper md:px-8">
      <div className="mx-auto grid w-[min(1120px,92vw)] gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-serif text-4xl leading-tight">Una forma más personal de comprar y vender.</p>
          <p className="mt-4 max-w-md text-sm text-brand-paper/70">
            Inmobiliaria boutique en Martorell con enfoque discreto, acompañamiento real y visión local experta.
          </p>
          <div className="mt-8 flex gap-3 text-xs uppercase tracking-[0.13em] text-brand-paper/80">
            <Link href="https://instagram.com" className="rounded-full border border-white/28 px-4 py-2 transition hover:bg-white/10">Instagram</Link>
            <Link href="https://facebook.com" className="rounded-full border border-white/28 px-4 py-2 transition hover:bg-white/10">Facebook</Link>
            <Link href="https://linkedin.com" className="rounded-full border border-white/28 px-4 py-2 transition hover:bg-white/10">LinkedIn</Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-xs uppercase tracking-[0.16em] text-brand-paper/58">{column.title}</p>
              <ul className="mt-4 space-y-3 text-sm text-brand-paper/84">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition hover:text-brand-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
