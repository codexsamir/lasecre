import Link from "next/link";
import { navigation } from "@/lib/data";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex w-[min(1120px,92vw)] items-center justify-between rounded-full border border-white/50 bg-[rgba(247,245,240,0.72)] px-5 py-3 backdrop-blur-md md:px-7">
        <Link href="/" className="font-serif text-lg tracking-wide text-brand-ink">
          La Secre
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-brand-ink/80 transition hover:text-brand-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contacto"
          className="rounded-full border border-brand-ink/20 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.14em] text-brand-ink transition hover:-translate-y-0.5 hover:bg-white"
        >
          Hablar ahora
        </Link>
      </div>
    </header>
  );
}
