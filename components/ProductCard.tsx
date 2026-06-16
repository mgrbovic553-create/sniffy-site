"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatCena, type Proizvod } from "@/lib/products";

export default function ProductCard({ proizvod }: { proizvod: Proizvod }) {
  const { dodaj } = useCart();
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
    setTimeout(() => setDodato(false), 1400);
  }

  return (
    <div className="group relative rounded-xl bg-card p-4 transition-colors hover:bg-card-soft">
      {/* Slika + hover izbor */}
      <Link
        href={`/proizvod/${proizvod.slug}`}
        className="relative block overflow-hidden rounded-lg bg-bg"
      >
        <div className="relative aspect-[3/4]">
          <Image
            src={proizvod.slika}
            alt={proizvod.naziv}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover"
          />
        </div>

        {/* Hover panel sa bojom i veličinom */}
        <div
          className="absolute inset-x-0 top-0 p-4 bg-gradient-to-b from-black/85 to-transparent opacity-0 translate-y-[-6px] transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
          onClick={(e) => e.preventDefault()}
        >
          <p className="text-[11px] font-bold tracking-wide text-white mb-1.5">
            BOJA: <span className="text-muted font-normal">{boja.naziv}</span>
          </p>
          <div className="flex gap-2 mb-3">
            {proizvod.boje.map((b, i) => (
              <button
                key={b.naziv}
                aria-label={b.naziv}
                onClick={() => setBojaIdx(i)}
                className={`h-6 w-6 rounded-md border transition-transform hover:scale-110 ${
                  i === bojaIdx ? "ring-2 ring-white border-white" : "border-line"
                }`}
                style={{ backgroundColor: b.hex }}
              />
            ))}
          </div>
          <p className="text-[11px] font-bold tracking-wide text-white mb-1.5">
            VELIČINA
          </p>
          <div className="flex gap-2">
            {proizvod.velicine.map((v) => (
              <button
                key={v}
                onClick={() => setVelicina(v)}
                className={`h-7 min-w-7 px-1.5 rounded-md text-xs font-semibold border transition-colors ${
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
      </Link>

      {/* Naziv + cena */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <Link
          href={`/proizvod/${proizvod.slug}`}
          className="text-sm font-semibold leading-snug hover:text-white"
        >
          {proizvod.naziv}
        </Link>
        <div className="text-right shrink-0">
          {proizvod.akcija && proizvod.staraCena && (
            <span className="block text-[11px] text-muted line-through">
              {formatCena(proizvod.staraCena)}
            </span>
          )}
          <span
            className={`text-sm font-semibold ${
              proizvod.akcija ? "text-brand-orange" : "text-foreground"
            }`}
          >
            {formatCena(proizvod.cena)}
          </span>
        </div>
      </div>

      {/* Donji red: oznaka + dugme korpa */}
      <div className="mt-1.5 flex items-end justify-between">
        <div className="text-[11px] text-muted leading-tight">
          <p className={proizvod.akcija ? "text-brand-orange font-semibold" : ""}>
            {proizvod.akcija ? "AKCIJA" : "Nova Kolekcija"}
          </p>
          <p>{proizvod.materijal}</p>
        </div>
        <button
          onClick={dodajUKorpu}
          aria-label="Dodaj u korpu"
          className={`flex items-center justify-center h-9 w-9 rounded-md transition-colors ${
            dodato
              ? "bg-brand-green text-bg"
              : "bg-card-soft text-brand-yellow hover:bg-brand-yellow hover:text-bg"
          }`}
        >
          {dodato ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l-1 12H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
