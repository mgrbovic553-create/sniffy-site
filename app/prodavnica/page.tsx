import Link from "next/link";
import {
  proizvodi,
  kategorije,
  getKategorija,
  type KategorijaId,
} from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const validne: KategorijaId[] = ["grad", "sport", "posao", "svaki-dan"];

export default async function Page({ searchParams }: PageProps<"/prodavnica">) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.kategorija) ? sp.kategorija[0] : sp.kategorija;
  const kat = validne.includes(raw as KategorijaId)
    ? (raw as KategorijaId)
    : null;
  const kategorija = kat ? getKategorija(kat) : null;
  const lista = kat ? proizvodi.filter((p) => p.kategorija === kat) : proizvodi;

  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-10 md:py-14">
      {/* Naslov + opis */}
      <h1
        className="font-display text-4xl md:text-5xl uppercase mb-3"
        style={{ color: kategorija ? kategorija.boja : "var(--color-brand-yellow)" }}
      >
        {kategorija ? kategorija.naziv : "Prodavnica"}
      </h1>
      <p className="text-sm text-muted max-w-2xl mb-8">
        {kategorija
          ? kategorija.opis
          : "Pogledajte celokupnu ponudu Sniffy kolekcija — za grad, sport, posao i svaki dan."}
      </p>

      {/* Filter kategorija */}
      <div className="flex flex-wrap gap-2 mb-10">
        <FilterLink href="/prodavnica" aktivan={!kat} boja="var(--color-brand-yellow)">
          Sve
        </FilterLink>
        {kategorije.map((k) => (
          <FilterLink
            key={k.id}
            href={`/prodavnica?kategorija=${k.id}`}
            aktivan={kat === k.id}
            boja={k.boja}
          >
            {k.naziv}
          </FilterLink>
        ))}
      </div>

      {/* Mreža proizvoda */}
      {lista.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {lista.map((p) => (
            <ProductCard key={p.slug} proizvod={p} />
          ))}
        </div>
      ) : (
        <p className="text-muted py-16 text-center">
          Trenutno nema artikala u ovoj kategoriji. Uskoro stiže novo!
        </p>
      )}
    </section>
  );
}

function FilterLink({
  href,
  aktivan,
  boja,
  children,
}: {
  href: string;
  aktivan: boolean;
  boja: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide border transition-colors ${
        aktivan
          ? "text-bg border-transparent"
          : "text-muted border-line hover:text-white hover:border-white"
      }`}
      style={aktivan ? { backgroundColor: boja } : undefined}
    >
      {children}
    </Link>
  );
}
