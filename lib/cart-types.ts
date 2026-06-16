export type StavkaKorpe = {
  slug: string;
  naziv: string;
  cena: number;
  boja: string;
  velicina: string;
  kolicina: number;
  slika: string;
};

export type Podaci = {
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  grad: string;
  postanskiBroj: string;
  ulica: string;
  brojUlice: string;
  sprat: string;
  brojStana: string;
  interfon: string;
};

export type Porudzbina = {
  broj: string;
  datum: string;
  stavke: StavkaKorpe[];
  ukupno: number;
  dostava: string;
  placanje: string;
  napomena: string;
  podaci: Podaci;
};

export const PORUDZBINA_KEY = "sniffy-porudzbina";

export { formatCena } from "./products";
