"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import NewsletterForm from "@/components/NewsletterForm";
import { formatCena } from "@/lib/products";

const KUPONI: Record<string, number> = {
  SNIFFY10: 0.1,
  GRAD15: 0.15,
};

export default function CartView() {
  const { stavke, promeniKolicinu, ukloni, ukupno, spremno } = useCart();

  const [kod, setKod] = useState("");
  const [popust, setPopust] = useState(0);
  const [kuponPoruka, setKuponPoruka] = useState<string | null>(null);

  const iznosPopusta = Math.round(ukupno * popust);
  const zaPlatiti = ukupno - iznosPopusta;

  function primeniKupon() {
    const procenat = KUPONI[kod.trim().toUpperCase()];
    if (procenat) {
      setPopust(procenat);
      setKuponPoruka(`Popust od ${procenat * 100}% je primenjen!`);
    } else {
      setPopust(0);
      setKuponPoruka("Nevažeći kod popusta.");
    }
  }

  if (!spremno) {
    return <div className="min-h-[40vh]" />;
  }

  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-8">
        Korpa
      </h1>

      {stavke.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-muted mb-6">Vaša korpa je trenutno prazna.</p>
          <Link
            href="/prodavnica"
            className="inline-block rounded-md bg-brand-yellow text-bg font-bold uppercase text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          >
            Nastavi kupovinu
          </Link>
        </div>
      ) : (
        <>
          {/* Tabela */}
          <div className="rounded-xl border border-line overflow-hidden">
            {/* Zaglavlje (desktop) */}
            <div className="hidden md:grid grid-cols-[1fr_140px_160px_140px] gap-4 px-6 py-4 border-b border-line text-xs font-bold tracking-wide text-muted">
              <span>PROIZVOD</span>
              <span>CENA</span>
              <span>KOLIČINA</span>
              <span className="text-right">UKUPNO</span>
            </div>

            {stavke.map((s) => {
              const kljuc = `${s.slug}-${s.boja}-${s.velicina}`;
              return (
                <div
                  key={kljuc}
                  className="grid grid-cols-1 md:grid-cols-[1fr_140px_160px_140px] gap-4 md:items-center px-5 md:px-6 py-5 border-b border-line last:border-b-0"
                >
                  {/* Proizvod */}
                  <div className="flex gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="relative h-24 w-20 shrink-0 rounded-md overflow-hidden bg-bg">
                        <Image
                          src={s.slika}
                          alt={s.naziv}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/proizvod/${s.slug}`}
                          aria-label="Izmeni artikal"
                          className="flex items-center justify-center h-8 w-8 rounded-md border border-line text-muted hover:text-white hover:border-white transition-colors"
                        >
                          <PencilIcon />
                        </Link>
                        <button
                          onClick={() => ukloni(s.slug, s.boja, s.velicina)}
                          aria-label="Ukloni artikal"
                          className="flex items-center justify-center h-8 w-8 rounded-md border border-line text-muted hover:text-brand-red hover:border-brand-red transition-colors"
                        >
                          <XIcon />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm">
                      <p className="font-semibold mb-1">{s.naziv}</p>
                      <p className="text-muted text-xs">
                        <span className="font-bold text-foreground">BOJA:</span>{" "}
                        {s.boja}
                      </p>
                      <p className="text-muted text-xs">
                        <span className="font-bold text-foreground">VELIČINA:</span>{" "}
                        {s.velicina}
                      </p>
                    </div>
                  </div>

                  {/* Cena */}
                  <div className="text-sm">
                    <span className="md:hidden text-muted text-xs mr-2">Cena:</span>
                    {formatCena(s.cena)}
                  </div>

                  {/* Količina */}
                  <div className="flex items-center gap-3">
                    <span className="md:hidden text-muted text-xs mr-1">Količina:</span>
                    <button
                      onClick={() => promeniKolicinu(s.slug, s.boja, s.velicina, -1)}
                      aria-label="Smanji"
                      className="h-8 w-8 rounded-md border border-line text-foreground hover:border-white transition-colors text-lg leading-none"
                    >
                      −
                    </button>
                    <span className="min-w-9 h-8 px-2 inline-flex items-center justify-center rounded-md border border-line text-sm font-semibold">
                      {s.kolicina}
                    </span>
                    <button
                      onClick={() => promeniKolicinu(s.slug, s.boja, s.velicina, 1)}
                      aria-label="Povećaj"
                      className="h-8 w-8 rounded-md border border-line text-foreground hover:border-white transition-colors text-lg leading-none"
                    >
                      +
                    </button>
                  </div>

                  {/* Ukupno po stavci */}
                  <div className="text-sm font-semibold md:text-right">
                    <span className="md:hidden text-muted text-xs mr-2">Ukupno:</span>
                    {formatCena(s.cena * s.kolicina)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ukupno + plaćanje */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-6">
            <div>
              <div className="inline-flex items-center gap-4 rounded-lg border border-line px-5 py-3">
                <span className="text-xs font-bold tracking-wide text-muted">
                  UKUPNO
                </span>
                <span className="text-lg font-bold">{formatCena(zaPlatiti)}</span>
              </div>
              {popust > 0 && (
                <p className="text-xs text-brand-green mt-2">
                  Popust: −{formatCena(iznosPopusta)} (umesto {formatCena(ukupno)})
                </p>
              )}
              <p className="text-xs text-muted mt-2">Cena je izražena sa PDV-om</p>
            </div>
            <Link
              href="/placanje"
              className="text-center rounded-md bg-card-soft text-white font-bold uppercase text-sm px-8 py-4 hover:bg-white hover:text-bg transition-colors"
            >
              Nastavite na plaćanje
            </Link>
          </div>

          {/* Kupon za popust */}
          <div className="mx-auto max-w-md mt-14 text-center">
            <h2 className="text-sm font-bold tracking-wide text-muted mb-4">
              KUPON ZA POPUST
            </h2>
            <div className="flex gap-3">
              <input
                value={kod}
                onChange={(e) => setKod(e.target.value)}
                placeholder="Unesite kod popusta"
                className="flex-1 rounded-md bg-bg-soft border border-line px-4 py-3 text-sm outline-none focus:border-white transition-colors"
              />
              <button
                onClick={primeniKupon}
                className="rounded-md bg-card-soft text-white font-semibold uppercase text-xs px-5 hover:bg-white hover:text-bg transition-colors"
              >
                Iskoristite popust
              </button>
            </div>
            {kuponPoruka && (
              <p
                className={`text-xs mt-3 ${
                  popust > 0 ? "text-brand-green" : "text-brand-red"
                }`}
              >
                {kuponPoruka}
              </p>
            )}
          </div>
        </>
      )}

      {/* Newsletter */}
      <div className="mt-16 border-t border-line pt-10">
        <h2 className="font-display text-2xl uppercase text-white mb-2">
          Prijava na newsletter
        </h2>
        <p className="text-sm text-muted mb-5 max-w-2xl">
          Prijavom na Newsletter, dobijate naše aktuelne promocije, kao i vaučere za
          popust na naše artikle.
        </p>
        <NewsletterForm />
      </div>
    </section>
  );
}

function PencilIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
