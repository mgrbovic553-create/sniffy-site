"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatCena, type Proizvod } from "@/lib/products";

export default function ProductDetail({ proizvod }: { proizvod: Proizvod }) {
  const { dodaj } = useCart();
  const galerija =
    proizvod.galerija && proizvod.galerija.length > 0
      ? proizvod.galerija
      : [proizvod.slika];

  const [glavna, setGlavna] = useState(galerija[0]);
  const [bojaIdx, setBojaIdx] = useState(0);
  const [velicina, setVelicina] = useState<string | null>(null);
  const [dodato, setDodato] = useState(false);

  const boja = proizvod.boje[bojaIdx];

  function dodajUKorpu() {
    dodaj({
      slug: proizvod.slug,
      naziv: proizvod.naziv,
      cena: proizvod.cena,
      boja: boja.naziv,
      velicina: velicina ?? proizvod.velicine[0],
      kolicina: 1,
      slika: proizvod.slika,
    });
    setDodato(true);
    setTimeout(() => setDodato(false), 1800);
  }

  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-muted mb-6 flex gap-2">
        <Link href="/prodavnica" className="hover:text-white">
          Prodavnica
        </Link>
        <span>/</span>
        <Link
          href={`/prodavnica?kategorija=${proizvod.kategorija}`}
          className="hover:text-white uppercase"
        >
          {proizvod.kategorija.replace("-", " ")}
        </Link>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-14">
        {/* Galerija */}
        <div className="flex flex-col-reverse sm:flex-row gap-4">
          {galerija.length > 1 && (
            <div className="flex sm:flex-col gap-3">
              {galerija.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setGlavna(g)}
                  className={`relative h-20 w-20 rounded-lg overflow-hidden bg-bg border transition-colors ${
                    glavna === g ? "border-white" : "border-line hover:border-muted"
                  }`}
                >
                  <Image src={g} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative flex-1 aspect-[3/4] rounded-xl overflow-hidden bg-bg">
            <Image
              src={glavna}
              alt={proizvod.naziv}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Informacije */}
        <div className="md:pt-2">
          <h1 className="font-display text-3xl md:text-4xl uppercase text-white leading-tight">
            {proizvod.naziv}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            {proizvod.akcija && proizvod.staraCena && (
              <span className="text-base text-muted line-through">
                {formatCena(proizvod.staraCena)}
              </span>
            )}
            <span
              className={`text-2xl font-semibold ${
                proizvod.akcija ? "text-brand-orange" : "text-foreground"
              }`}
            >
              {formatCena(proizvod.cena)}
            </span>
          </div>
          <p className="text-xs text-muted mt-1">Cena je sa PDV-om</p>

          {/* Boja */}
          <div className="mt-8">
            <p className="text-sm font-bold tracking-wide mb-3">
              BOJA: <span className="font-normal text-muted">{boja.naziv}</span>
            </p>
            <div className="flex gap-3">
              {proizvod.boje.map((b, i) => (
                <button
                  key={b.naziv}
                  aria-label={b.naziv}
                  onClick={() => setBojaIdx(i)}
                  className={`h-10 w-10 rounded-md border-2 transition-transform hover:scale-105 ${
                    i === bojaIdx ? "ring-2 ring-white ring-offset-2 ring-offset-bg border-white" : "border-line"
                  }`}
                  style={{ backgroundColor: b.hex }}
                />
              ))}
            </div>
          </div>

          {/* Veličina */}
          <div className="mt-7">
            <p className="text-sm font-bold tracking-wide mb-3">
              VELIČINA:{" "}
              <span className="font-normal text-muted">{velicina ?? "izaberite"}</span>
            </p>
            <div className="flex gap-3">
              {proizvod.velicine.map((v) => (
                <button
                  key={v}
                  onClick={() => setVelicina(v)}
                  className={`h-11 min-w-11 px-3 rounded-md text-sm font-semibold border-2 transition-colors ${
                    velicina === v
                      ? "bg-brand-yellow text-bg border-brand-yellow"
                      : "border-line text-foreground hover:border-white"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Dodaj u korpu */}
          <button
            onClick={dodajUKorpu}
            className={`mt-9 w-full sm:w-auto sm:min-w-[280px] h-13 px-8 py-4 rounded-md font-bold tracking-wide uppercase text-sm transition-colors ${
              dodato
                ? "bg-brand-green text-bg"
                : "bg-card-soft text-white hover:bg-white hover:text-bg"
            }`}
          >
            {dodato ? "Dodato u korpu ✓" : "Dodaj u korpu"}
          </button>

          {/* Opis */}
          <div className="mt-10 border-t border-line pt-6">
            <p className="text-sm font-bold tracking-wide mb-3">OPIS:</p>
            <p className="text-sm text-muted leading-relaxed max-w-prose">
              {proizvod.opis}
            </p>
            <p className="text-sm text-muted mt-3">Materijal: {proizvod.materijal}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
