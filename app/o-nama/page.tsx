import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "O nama — Sniffy",
};

const sekcije = [
  {
    naslov: "Naša priča",
    tekst:
      "Sniffy je nastao iz ljubavi prema kvalitetnoj odeći i želje da svakome omogućimo da se oblači sa stilom, bez obzira na priliku. Počeli smo kao mali tim entuzijasta, a danas sa ponosom oblačimo kupce širom regiona.",
  },
  {
    naslov: "Naša filozofija",
    tekst:
      "Verujemo da dobra odeća spaja udobnost, kvalitet i pristupačnu cenu. Svaki komad pažljivo biramo kako bismo bili sigurni da dobijate vrednost koju zaslužujete, sezonu za sezonom.",
  },
  {
    naslov: "Zadovoljstvo kupaca",
    tekst:
      "Vaše zadovoljstvo nam je na prvom mestu. Trudimo se da svaka porudžbina stigne brzo i bezbedno, a naš tim je uvek tu da odgovori na sva vaša pitanja i pomogne pri izboru.",
  },
  {
    naslov: "Pridružite se našoj zajednici",
    tekst:
      "Pratite nas na društvenim mrežama i budite prvi koji će saznati za nove kolekcije, akcije i popuste. Postanite deo Sniffy porodice i delite svoj stil sa nama!",
  },
];

export default function Page() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-8">
        O nama
      </h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14">
        {/* Tekst */}
        <div>
          <h2 className="font-display text-2xl uppercase text-white mb-3">
            Dobrodošli na Sniffy
          </h2>
          <p className="text-sm text-muted leading-relaxed mb-10 max-w-2xl">
            Osnovana od strane Srne i Maksa, naša onlajn prodavnica ima za cilj da vam
            pruži bezbedno iskustvo kupovine, uz širok spektar stilskih i pristupačnih
            komada odeće.
          </p>

          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {sekcije.map((s) => (
              <div key={s.naslov}>
                <h3 className="text-sm font-bold tracking-wide text-white mb-2">
                  {s.naslov}:
                </h3>
                <p className="text-sm text-muted leading-relaxed">{s.tekst}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted leading-relaxed mt-12 mb-10 max-w-3xl">
            Hvala Vam što ste baš nas izabrali — bilo da je u pitanju sport, posao ili
            svakodnevni stil. Radujemo se da budemo deo vaše destinacije za dobro
            oblačenje, danas i u budućnosti.
          </p>

          <p className="font-display text-3xl md:text-5xl uppercase text-white">
            Srećan šoping
          </p>
        </div>

        {/* Slike tima */}
        <aside className="space-y-5">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/tim-1.png"
              alt="Darko Srnić"
              width={444}
              height={884}
              className="w-full h-auto"
            />
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/tim-2.png"
              alt="Uroš Maksić"
              width={444}
              height={688}
              className="w-full h-auto"
            />
          </div>
          <p className="text-center text-sm text-muted">Darko Srnić &amp; Uroš Maksić</p>
        </aside>
      </div>
    </section>
  );
}
