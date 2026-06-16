import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politika kolačića — Sniffy",
};

export default function Page() {
  return (
    <LegalPage
      naslov="Politika kolačića"
      azurirano="16.06.2026."
      uvod="Ova Politika kolačića objašnjava šta su kolačići (cookies), kako ih Sniffy koristi i kako možete da upravljate njima."
      sekcije={[
        {
          naslov: "1. Šta su kolačići?",
          paragrafi: [
            "Kolačići su male tekstualne datoteke koje se čuvaju na vašem uređaju prilikom posete sajtu. Omogućavaju da sajt zapamti vaše radnje i podešavanja tokom određenog perioda.",
          ],
        },
        {
          naslov: "2. Koje kolačiće koristimo?",
          paragrafi: ["Na našem sajtu koristimo sledeće vrste kolačića:"],
          lista: [
            "Neophodni kolačići — omogućavaju osnovne funkcije sajta, kao što je čuvanje sadržaja korpe.",
            "Funkcionalni kolačići — pamte vaša podešavanja radi boljeg iskustva.",
            "Analitički kolačići — pomažu nam da razumemo kako se sajt koristi, kako bismo ga unapredili.",
          ],
        },
        {
          naslov: "3. Korpa i lokalno čuvanje",
          paragrafi: [
            "Sadržaj vaše korpe čuvamo lokalno u vašem pregledaču (local storage) kako bismo zadržali izabrane artikle dok ne završite kupovinu. Ovi podaci ostaju na vašem uređaju.",
          ],
        },
        {
          naslov: "4. Upravljanje kolačićima",
          paragrafi: [
            "Kolačiće možete u svakom trenutku obrisati ili blokirati kroz podešavanja vašeg pregledača. Imajte u vidu da onemogućavanje pojedinih kolačića može uticati na funkcionalnost sajta.",
          ],
        },
        {
          naslov: "5. Kontakt",
          paragrafi: [
            "Za pitanja u vezi sa ovom politikom obratite nam se na srnavb@gmail.com.",
          ],
        },
      ]}
    />
  );
}
