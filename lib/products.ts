export type Boja = {
  naziv: string;
  hex: string;
};

export type Proizvod = {
  slug: string;
  naziv: string;
  cena: number; // u RSD
  staraCena?: number; // ako je na akciji
  kategorija: KategorijaId;
  opis: string;
  materijal: string;
  boje: Boja[];
  velicine: string[];
  slika: string;
  galerija?: string[];
  novaKolekcija?: boolean;
  akcija?: boolean;
};

export type KategorijaId = "grad" | "sport" | "posao" | "svaki-dan";

export type Kategorija = {
  id: KategorijaId;
  naziv: string;
  boja: string; // brend boja kategorije
  opis: string;
};

export const kategorije: Kategorija[] = [
  {
    id: "grad",
    naziv: "GRAD",
    boja: "var(--color-brand-yellow)",
    opis:
      "Dopustite da naše majice iz kolekcije „Grad“ postanu deo vašeg svakodnevnog stila i iskažite svoju povezanost sa gradom koji vam je blizak.",
  },
  {
    id: "sport",
    naziv: "SPORT",
    boja: "var(--color-brand-blue)",
    opis:
      "Sportska kolekcija stvorena za pokret — lagani, prozračni materijali za svaki trening i aktivan dan.",
  },
  {
    id: "posao",
    naziv: "POSAO",
    boja: "#ededed",
    opis:
      "Elegantni komadi za poslovno okruženje — čist kroj i kvalitet koji ostavlja utisak.",
  },
  {
    id: "svaki-dan",
    naziv: "SVAKI DAN",
    boja: "var(--color-brand-green)",
    opis:
      "Udobne majice za svaki dan — bezvremenski komadi koji se uklapaju u svaku priliku.",
  },
];

const SIVA_OPIS =
  "Pamučna polo majica je klasičan komad odeće koji pruža udobnost, stil i svestranost. Izrađena od visokokvalitetnog pamučnog materijala, ova majica je mekana na dodir i prijatna za nošenje tokom celog dana.";

const STANDARD_BOJE: Boja[] = [
  { naziv: "Crna", hex: "#1c1c1c" },
  { naziv: "Svetlo plava", hex: "#2ca9e1" },
  { naziv: "Zelena", hex: "#74c948" },
];

const STANDARD_VELICINE = ["M", "L", "XL"];

function polo(
  i: number,
  kategorija: KategorijaId,
  naziv: string,
  opts: Partial<Proizvod> = {}
): Proizvod {
  return {
    slug: `${kategorija}-polo-majica-${i}`,
    naziv,
    cena: 2990,
    kategorija,
    opis: SIVA_OPIS,
    materijal: "100% Pamuk",
    boje: STANDARD_BOJE,
    velicine: STANDARD_VELICINE,
    slika: "/proizvodi/polo-siva.png",
    galerija: ["/proizvodi/polo-siva.png"],
    novaKolekcija: true,
    ...opts,
  };
}

export const proizvodi: Proizvod[] = [
  // GRAD
  polo(1, "grad", "Siva Polo Majica Za Grad"),
  polo(2, "grad", "Siva Polo Majica Za Grad"),
  polo(3, "grad", "Siva Polo Majica Za Grad", {
    akcija: true,
    staraCena: 3990,
    novaKolekcija: false,
  }),
  polo(4, "grad", "Siva Polo Majica Za Grad", {
    akcija: true,
    staraCena: 3990,
    novaKolekcija: false,
  }),
  polo(5, "grad", "Siva Polo Majica Za Grad"),
  polo(6, "grad", "Siva Polo Majica Za Grad"),
  // SPORT
  polo(1, "sport", "Sportska Polo Majica"),
  polo(2, "sport", "Sportska Polo Majica"),
  polo(3, "sport", "Sportska Polo Majica", {
    akcija: true,
    staraCena: 3490,
    novaKolekcija: false,
  }),
  // POSAO
  polo(1, "posao", "Poslovna Polo Majica"),
  polo(2, "posao", "Poslovna Polo Majica"),
  polo(3, "posao", "Poslovna Polo Majica"),
  // SVAKI DAN
  polo(1, "svaki-dan", "Polo Majica Za Svaki Dan"),
  polo(2, "svaki-dan", "Polo Majica Za Svaki Dan"),
  polo(3, "svaki-dan", "Polo Majica Za Svaki Dan", {
    akcija: true,
    staraCena: 3290,
    novaKolekcija: false,
  }),
];

export function getProizvod(slug: string): Proizvod | undefined {
  return proizvodi.find((p) => p.slug === slug);
}

export function getProizvodiPoKategoriji(kategorija: KategorijaId): Proizvod[] {
  return proizvodi.filter((p) => p.kategorija === kategorija);
}

export function getKategorija(id: KategorijaId): Kategorija | undefined {
  return kategorije.find((k) => k.id === id);
}

/** Formatira cenu u oblik "2.990,00 RSD" */
export function formatCena(rsd: number): string {
  return (
    rsd.toLocaleString("sr-RS", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " RSD"
  );
}
