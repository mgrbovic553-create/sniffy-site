"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import OrderTable from "@/components/OrderTable";
import { PORUDZBINA_KEY, type Porudzbina } from "@/lib/cart-types";

export default function StatusView() {
  const [porudzbina, setPorudzbina] = useState<Porudzbina | null>(null);
  const [ucitano, setUcitano] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PORUDZBINA_KEY);
      if (raw) setPorudzbina(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setUcitano(true);
  }, []);

  if (!ucitano) return <div className="min-h-[40vh]" />;

  if (!porudzbina) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 text-center">
        <h1 className="font-display text-4xl uppercase text-white mb-4">
          Status porudžbine
        </h1>
        <p className="text-muted mb-6">Nema aktivne porudžbine.</p>
        <Link
          href="/prodavnica"
          className="inline-block rounded-md bg-brand-yellow text-bg font-bold uppercase text-sm px-6 py-3"
        >
          Idi u prodavnicu
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-6">
        Status porudžbine
      </h1>

      <div className="text-center mb-10">
        <p className="font-display text-2xl md:text-3xl uppercase text-white mb-4">
          Hvala vam na ukazanom poverenju!
        </p>
        <p className="text-sm text-muted max-w-2xl mx-auto">
          Nakon utvrđivanja dostupnosti artikla, na vašu e-mail adresu dobićete
          obaveštenje o statusu porudžbine. Za više informacija pošaljite nam upit na
          e-mail sa{" "}
          <Link href="/kontakt" className="text-brand-yellow hover:underline">
            kontakt stranice
          </Link>
          .
        </p>
        <p className="text-xs text-muted mt-4">
          Broj porudžbine: <span className="text-foreground font-semibold">{porudzbina.broj}</span>
        </p>
      </div>

      <OrderTable stavke={porudzbina.stavke} />

      <div className="flex justify-center mt-10">
        <Link
          href="/prodavnica"
          className="rounded-md bg-card-soft text-white font-bold uppercase text-sm px-10 py-4 hover:bg-white hover:text-bg transition-colors"
        >
          Nastavite sa kupovinom
        </Link>
      </div>
    </section>
  );
}
