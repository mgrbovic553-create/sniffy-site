"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { StavkaKorpe } from "@/lib/cart-types";

export type { StavkaKorpe };

type CartContextType = {
  stavke: StavkaKorpe[];
  dodaj: (stavka: StavkaKorpe) => void;
  promeniKolicinu: (slug: string, boja: string, velicina: string, delta: number) => void;
  ukloni: (slug: string, boja: string, velicina: string) => void;
  isprazni: () => void;
  ukupno: number;
  brojKomada: number;
  spremno: boolean;
};

const PRAZNO: CartContextType = {
  stavke: [],
  dodaj: () => {},
  promeniKolicinu: () => {},
  ukloni: () => {},
  isprazni: () => {},
  ukupno: 0,
  brojKomada: 0,
  spremno: false,
};

const CartContext = createContext<CartContextType>(PRAZNO);

const STORAGE_KEY = "sniffy-korpa";

function istaStavka(a: StavkaKorpe, slug: string, boja: string, velicina: string) {
  return a.slug === slug && a.boja === boja && a.velicina === velicina;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [stavke, setStavke] = useState<StavkaKorpe[]>([]);
  const [spremno, setSpremno] = useState(false);

  // Učitaj iz localStorage na mount-u
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setStavke(JSON.parse(raw));
    } catch {
      // ignorišemo neispravan sadržaj
    }
    setSpremno(true);
  }, []);

  // Sačuvaj kad se promeni
  useEffect(() => {
    if (!spremno) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stavke));
    } catch {
      // ignorišemo
    }
  }, [stavke, spremno]);

  function dodaj(nova: StavkaKorpe) {
    setStavke((prev) => {
      const postoji = prev.find((s) =>
        istaStavka(s, nova.slug, nova.boja, nova.velicina)
      );
      if (postoji) {
        return prev.map((s) =>
          istaStavka(s, nova.slug, nova.boja, nova.velicina)
            ? { ...s, kolicina: s.kolicina + nova.kolicina }
            : s
        );
      }
      return [...prev, nova];
    });
  }

  function promeniKolicinu(
    slug: string,
    boja: string,
    velicina: string,
    delta: number
  ) {
    setStavke((prev) =>
      prev
        .map((s) =>
          istaStavka(s, slug, boja, velicina)
            ? { ...s, kolicina: s.kolicina + delta }
            : s
        )
        .filter((s) => s.kolicina > 0)
    );
  }

  function ukloni(slug: string, boja: string, velicina: string) {
    setStavke((prev) =>
      prev.filter((s) => !istaStavka(s, slug, boja, velicina))
    );
  }

  function isprazni() {
    setStavke([]);
  }

  const ukupno = useMemo(
    () => stavke.reduce((zbir, s) => zbir + s.cena * s.kolicina, 0),
    [stavke]
  );

  const brojKomada = useMemo(
    () => stavke.reduce((zbir, s) => zbir + s.kolicina, 0),
    [stavke]
  );

  return (
    <CartContext.Provider
      value={{
        stavke,
        dodaj,
        promeniKolicinu,
        ukloni,
        isprazni,
        ukupno,
        brojKomada,
        spremno,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
