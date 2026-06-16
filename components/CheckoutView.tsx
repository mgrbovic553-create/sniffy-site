"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import OrderTable from "@/components/OrderTable";
import {
  formatCena,
  PORUDZBINA_KEY,
  type Podaci,
  type Porudzbina,
} from "@/lib/cart-types";

const DOSTAVA_CENA = 200;
const BESPLATNO_PREKO = 10000;

type PoljaKljuc = keyof Podaci;

const obaveznaPolja: PoljaKljuc[] = [
  "ime",
  "prezime",
  "email",
  "telefon",
  "grad",
  "postanskiBroj",
  "ulica",
  "brojUlice",
];

const prazniPodaci: Podaci = {
  ime: "",
  prezime: "",
  email: "",
  telefon: "",
  grad: "",
  postanskiBroj: "",
  ulica: "",
  brojUlice: "",
  sprat: "",
  brojStana: "",
  interfon: "",
};

const inputKlasa =
  "w-full rounded-md bg-bg-soft border px-4 py-3 text-sm outline-none transition-colors focus:border-white";

export default function CheckoutView() {
  const router = useRouter();
  const { stavke, ukupno, isprazni, spremno } = useCart();

  const [podaci, setPodaci] = useState<Podaci>(prazniPodaci);
  const [dostava] = useState("Regularna isporuka");
  const [placanje, setPlacanje] = useState("Gotovina");
  const [kartica, setKartica] = useState({ broj: "", datum: "", cvv: "", ime: "" });
  const [napomena, setNapomena] = useState("");
  const [saglasnost, setSaglasnost] = useState(false);
  const [greske, setGreske] = useState<Record<string, string>>({});

  const besplatnaDostava = ukupno >= BESPLATNO_PREKO;

  function postavi(polje: PoljaKljuc, vrednost: string) {
    setPodaci((p) => ({ ...p, [polje]: vrednost }));
    if (greske[polje]) setGreske((g) => ({ ...g, [polje]: "" }));
  }

  function ocistiGresku(kljuc: string) {
    if (greske[kljuc]) setGreske((g) => ({ ...g, [kljuc]: "" }));
  }

  function postaviBroj(v: string) {
    const cifre = v.replace(/\D/g, "").slice(0, 16);
    const grupe = cifre.match(/.{1,4}/g)?.join(" ") ?? "";
    setKartica((k) => ({ ...k, broj: grupe }));
    ocistiGresku("kartBroj");
  }

  function postaviDatum(v: string) {
    const cifre = v.replace(/\D/g, "").slice(0, 4);
    const formatirano =
      cifre.length > 2 ? cifre.slice(0, 2) + "/" + cifre.slice(2) : cifre;
    setKartica((k) => ({ ...k, datum: formatirano }));
    ocistiGresku("kartDatum");
  }

  function postaviCvv(v: string) {
    setKartica((k) => ({ ...k, cvv: v.replace(/\D/g, "").slice(0, 4) }));
    ocistiGresku("kartCvv");
  }

  function posalji(e: React.FormEvent) {
    e.preventDefault();
    const novi: Record<string, string> = {};

    for (const polje of obaveznaPolja) {
      if (!podaci[polje].trim()) novi[polje] = "Obavezno polje";
    }
    if (podaci.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(podaci.email)) {
      novi.email = "Unesite ispravan email";
    }

    if (placanje === "Platna kartica") {
      if (kartica.broj.replace(/\s/g, "").length < 16)
        novi.kartBroj = "Unesite 16 cifara";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(kartica.datum))
        novi.kartDatum = "Format MM/GG";
      if (!/^\d{3,4}$/.test(kartica.cvv)) novi.kartCvv = "3–4 cifre";
      if (!kartica.ime.trim()) novi.kartIme = "Obavezno polje";
    }

    if (!saglasnost) novi.saglasnost = "Morate prihvatiti uslove.";

    if (Object.keys(novi).length > 0) {
      setGreske(novi);
      return;
    }

    const porudzbina: Porudzbina = {
      broj: "SNF-" + Date.now().toString().slice(-6),
      datum: new Date().toISOString(),
      stavke,
      ukupno,
      dostava,
      placanje,
      napomena,
      podaci,
    };
    localStorage.setItem(PORUDZBINA_KEY, JSON.stringify(porudzbina));
    isprazni();
    router.push("/status-porudzbine");
  }

  if (!spremno) return <div className="min-h-[40vh]" />;

  if (stavke.length === 0) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 text-center">
        <h1 className="font-display text-4xl uppercase text-white mb-4">Plaćanje</h1>
        <p className="text-muted mb-6">
          Vaša korpa je prazna — dodajte artikle pre plaćanja.
        </p>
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
      <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-8">
        Plaćanje
      </h1>

      {/* Pregled porudžbine */}
      <OrderTable stavke={stavke} />

      <form onSubmit={posalji}>
        {/* Dostava + plaćanje */}
        <div className="grid md:grid-cols-2 gap-10 mt-14">
          {/* Način dostave */}
          <div>
            <h2 className="font-display text-2xl uppercase text-white mb-5">
              Način dostave
            </h2>
            <label className="flex items-center justify-between gap-3 rounded-lg border border-brand-yellow bg-bg-soft px-4 py-3 cursor-pointer">
              <span className="flex items-center gap-3 text-sm font-semibold">
                <span className="h-4 w-4 rounded-full border-2 border-brand-yellow flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-brand-yellow" />
                </span>
                Regularna isporuka
              </span>
              <span className="text-sm text-muted">
                {besplatnaDostava ? "Besplatno" : formatCena(DOSTAVA_CENA)}
              </span>
            </label>
            <div className="text-xs text-muted mt-4 space-y-1.5">
              <p>Kurir će vam dostaviti porudžbinu na naznačenu adresu.</p>
              <p className="text-brand-green">
                Besplatno za porudžbine preko {formatCena(BESPLATNO_PREKO)}
              </p>
              <p>3–5 radnih dana</p>
              <p className="pt-2">
                Ukoliko imate posebnu napomenu radi lakše isporuke, unesite je u polje
                ispod.
              </p>
            </div>
            <textarea
              value={napomena}
              onChange={(e) => setNapomena(e.target.value)}
              placeholder="Napomena..."
              rows={4}
              className={`${inputKlasa} border-line mt-3 resize-none`}
            />
          </div>

          {/* Način plaćanja */}
          <div>
            <h2 className="font-display text-2xl uppercase text-white mb-5">
              Način plaćanja
            </h2>
            <div className="space-y-3">
              <PlacanjeOpcija
                naziv="Platna kartica"
                izabran={placanje === "Platna kartica"}
                onClick={() => setPlacanje("Platna kartica")}
                opis="Platite online sigurno i lako koristeći Visa, Mastercard ili Maestro karticu. Plaćanje je zaštićeno 3D Secure protokolom."
              />
              <PlacanjeOpcija
                naziv="Gotovina"
                izabran={placanje === "Gotovina"}
                onClick={() => setPlacanje("Gotovina")}
                opis="Platite kuriru tokom isporuke. Ukoliko ste u mogućnosti, pripremite tačnu sumu."
              />
            </div>

            {/* Demo forma za karticu */}
            {placanje === "Platna kartica" && (
              <div className="mt-5 rounded-lg border border-line bg-bg-soft p-5">
                <p className="text-[11px] text-brand-orange mb-4 leading-relaxed">
                  ⚠️ Demo forma — ovo NIJE pravo plaćanje. Ne unosite stvarne podatke
                  kartice. Prava naplata se kasnije dodaje preko banke (WSPay / 3D
                  Secure).
                </p>
                <div className="space-y-4">
                  <Polje label="Ime i prezime na kartici" obavezno greska={greske.kartIme}>
                    <input
                      className={`${inputKlasa} ${greske.kartIme ? "border-brand-red" : "border-line"}`}
                      value={kartica.ime}
                      onChange={(e) => {
                        setKartica((k) => ({ ...k, ime: e.target.value }));
                        ocistiGresku("kartIme");
                      }}
                      placeholder="PETAR PETROVIĆ"
                    />
                  </Polje>
                  <Polje label="Broj kartice" obavezno greska={greske.kartBroj}>
                    <input
                      className={`${inputKlasa} ${greske.kartBroj ? "border-brand-red" : "border-line"}`}
                      value={kartica.broj}
                      onChange={(e) => postaviBroj(e.target.value)}
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
                    />
                  </Polje>
                  <div className="grid grid-cols-2 gap-4">
                    <Polje label="Datum isteka" obavezno greska={greske.kartDatum}>
                      <input
                        className={`${inputKlasa} ${greske.kartDatum ? "border-brand-red" : "border-line"}`}
                        value={kartica.datum}
                        onChange={(e) => postaviDatum(e.target.value)}
                        inputMode="numeric"
                        placeholder="MM/GG"
                      />
                    </Polje>
                    <Polje label="CVV" obavezno greska={greske.kartCvv}>
                      <input
                        className={`${inputKlasa} ${greske.kartCvv ? "border-brand-red" : "border-line"}`}
                        value={kartica.cvv}
                        onChange={(e) => postaviCvv(e.target.value)}
                        inputMode="numeric"
                        placeholder="123"
                      />
                    </Polje>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Moji podaci */}
        <h2 className="font-display text-3xl uppercase text-white text-center mt-16 mb-8">
          Moji podaci
        </h2>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-5 max-w-4xl mx-auto">
          <Polje label="Ime" obavezno greska={greske.ime}>
            <input className={`${inputKlasa} ${greske.ime ? "border-brand-red" : "border-line"}`} value={podaci.ime} onChange={(e) => postavi("ime", e.target.value)} />
          </Polje>
          <Polje label="Prezime" obavezno greska={greske.prezime}>
            <input className={`${inputKlasa} ${greske.prezime ? "border-brand-red" : "border-line"}`} value={podaci.prezime} onChange={(e) => postavi("prezime", e.target.value)} />
          </Polje>
          <Polje label="Email" obavezno greska={greske.email}>
            <input type="email" className={`${inputKlasa} ${greske.email ? "border-brand-red" : "border-line"}`} value={podaci.email} onChange={(e) => postavi("email", e.target.value)} />
          </Polje>
          <Polje label="Telefon" obavezno greska={greske.telefon}>
            <input className={`${inputKlasa} ${greske.telefon ? "border-brand-red" : "border-line"}`} value={podaci.telefon} onChange={(e) => postavi("telefon", e.target.value)} />
          </Polje>
          <Polje label="Grad" obavezno greska={greske.grad}>
            <input className={`${inputKlasa} ${greske.grad ? "border-brand-red" : "border-line"}`} value={podaci.grad} onChange={(e) => postavi("grad", e.target.value)} />
          </Polje>
          <Polje label="Poštanski broj" obavezno greska={greske.postanskiBroj}>
            <input className={`${inputKlasa} ${greske.postanskiBroj ? "border-brand-red" : "border-line"}`} value={podaci.postanskiBroj} onChange={(e) => postavi("postanskiBroj", e.target.value)} />
          </Polje>
          <Polje label="Ulica" obavezno greska={greske.ulica}>
            <input className={`${inputKlasa} ${greske.ulica ? "border-brand-red" : "border-line"}`} value={podaci.ulica} onChange={(e) => postavi("ulica", e.target.value)} />
          </Polje>
          <Polje label="Broj ulice" obavezno greska={greske.brojUlice}>
            <input className={`${inputKlasa} ${greske.brojUlice ? "border-brand-red" : "border-line"}`} value={podaci.brojUlice} onChange={(e) => postavi("brojUlice", e.target.value)} />
          </Polje>

          {/* Sprat / Broj stana / Interfon */}
          <div className="md:col-span-2 grid grid-cols-3 gap-4">
            <Polje label="Sprat">
              <input className={`${inputKlasa} border-line`} value={podaci.sprat} onChange={(e) => postavi("sprat", e.target.value)} />
            </Polje>
            <Polje label="Broj stana">
              <input className={`${inputKlasa} border-line`} value={podaci.brojStana} onChange={(e) => postavi("brojStana", e.target.value)} />
            </Polje>
            <Polje label="Interfon">
              <input className={`${inputKlasa} border-line`} value={podaci.interfon} onChange={(e) => postavi("interfon", e.target.value)} />
            </Polje>
          </div>
        </div>

        <p className="text-xs text-muted text-center mt-4">
          *Polja označena zvezdicom su obavezna
        </p>

        {/* Saglasnost + potvrdi */}
        <div className="max-w-4xl mx-auto mt-10 flex flex-col items-center gap-4">
          <label className="flex items-start gap-2 text-xs text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={saglasnost}
              onChange={(e) => {
                setSaglasnost(e.target.checked);
                if (e.target.checked) setGreske((g) => ({ ...g, saglasnost: "" }));
              }}
              className="mt-0.5 accent-brand-yellow"
            />
            <span>
              Klikom na dugme, slažeš se sa{" "}
              <Link href="/opsti-uslovi" className="text-brand-yellow hover:underline">
                Uslovima korišćenja
              </Link>{" "}
              prodaje i pravilima privatnosti.
            </span>
          </label>
          {greske.saglasnost && (
            <p className="text-xs text-brand-red">{greske.saglasnost}</p>
          )}
          <button
            type="submit"
            className="w-full sm:w-auto sm:min-w-[280px] rounded-md bg-card-soft text-white font-bold uppercase text-sm px-10 py-4 hover:bg-white hover:text-bg transition-colors"
          >
            Potvrdi
          </button>
        </div>
      </form>
    </section>
  );
}

function Polje({
  label,
  obavezno,
  greska,
  children,
}: {
  label: string;
  obavezno?: boolean;
  greska?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5">
        {obavezno && <span className="text-brand-red">*</span>}
        {label}
      </label>
      {children}
      {greska && <p className="text-[11px] text-brand-red mt-1">{greska}</p>}
    </div>
  );
}

function PlacanjeOpcija({
  naziv,
  opis,
  izabran,
  onClick,
}: {
  naziv: string;
  opis: string;
  izabran: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-lg border px-4 py-3 transition-colors ${
        izabran ? "border-brand-yellow bg-bg-soft" : "border-line hover:border-muted"
      }`}
    >
      <span className="flex items-center gap-3 text-sm font-semibold">
        <span
          className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
            izabran ? "border-brand-yellow" : "border-muted"
          }`}
        >
          {izabran && <span className="h-2 w-2 rounded-full bg-brand-yellow" />}
        </span>
        {naziv}
      </span>
      <p className="text-xs text-muted mt-2 leading-relaxed">{opis}</p>
    </button>
  );
}
