export type Sekcija = {
  naslov?: string;
  paragrafi: string[];
  lista?: string[];
};

export default function LegalPage({
  naslov,
  uvod,
  sekcije,
  azurirano,
}: {
  naslov: string;
  uvod?: string;
  sekcije: Sekcija[];
  azurirano?: string;
}) {
  return (
    <section className="mx-auto max-w-[900px] px-5 md:px-8 py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-4">
        {naslov}
      </h1>
      {azurirano && (
        <p className="text-xs text-muted mb-6">Poslednje ažuriranje: {azurirano}</p>
      )}
      {uvod && (
        <p className="text-sm text-muted leading-relaxed mb-8">{uvod}</p>
      )}

      <div className="space-y-8">
        {sekcije.map((s, i) => (
          <div key={i}>
            {s.naslov && (
              <h2 className="text-base font-bold tracking-wide text-white mb-3">
                {s.naslov}
              </h2>
            )}
            {s.paragrafi.map((p, j) => (
              <p key={j} className="text-sm text-muted leading-relaxed mb-3">
                {p}
              </p>
            ))}
            {s.lista && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted">
                {s.lista.map((stavka, k) => (
                  <li key={k}>{stavka}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-muted/70 mt-12 border-t border-line pt-6 italic">
        Napomena: ovaj tekst je opšti predložak. Pre objavljivanja preporučujemo da ga
        prilagodite poslovanju i uskladite sa važećim propisima (po potrebi uz pravnu
        proveru).
      </p>
    </section>
  );
}
