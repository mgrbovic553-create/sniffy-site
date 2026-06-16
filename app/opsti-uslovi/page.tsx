import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Opšti uslovi — Sniffy",
};

export default function Page() {
  return (
    <LegalPage
      naslov="Opšti uslovi"
      azurirano="16.06.2026."
      uvod="Korišćenjem internet prodavnice Sniffy prihvatate ove Opšte uslove korišćenja. Molimo Vas da ih pažljivo pročitate pre kupovine. Sniffy zadržava pravo izmene uslova u bilo kom trenutku, uz objavu na ovoj stranici."
      sekcije={[
        {
          naslov: "1. Opšte odredbe",
          paragrafi: [
            "Sniffy je internet prodavnica odeće sa sedištem u Čačku. Ovi uslovi regulišu odnos između prodavca i kupca prilikom kupovine putem sajta.",
            "Kupac je svako fizičko ili pravno lice koje poruči artikle putem našeg sajta.",
          ],
        },
        {
          naslov: "2. Poručivanje i cene",
          paragrafi: [
            "Sve cene su izražene u dinarima (RSD) i sadrže PDV. Cena važeća u trenutku poručivanja je cena koja se primenjuje na porudžbinu.",
            "Porudžbina se smatra prihvaćenom kada kupac dobije potvrdu na e-mail adresu navedenu prilikom kupovine.",
          ],
        },
        {
          naslov: "3. Plaćanje",
          paragrafi: [
            "Plaćanje je moguće pouzećem (gotovinom kuriru prilikom isporuke) ili platnom karticom putem sigurne bankarske stranice.",
            "Sniffy ne čuva podatke o platnim karticama — transakcije karticom obrađuje ovlašćeni procesor plaćanja.",
          ],
        },
        {
          naslov: "4. Isporuka",
          paragrafi: [
            "Isporuka se vrši putem kurirske službe na adresu navedenu u porudžbini, najčešće u roku od 3 do 5 radnih dana.",
            "Trošak isporuke iznosi 200,00 RSD, a besplatan je za porudžbine preko 10.000,00 RSD.",
          ],
        },
        {
          naslov: "5. Pravo na odustanak i reklamacije",
          paragrafi: [
            "Kupac ima pravo da odustane od kupovine i vrati artikal u zakonskom roku, u skladu sa Zakonom o zaštiti potrošača. Detalje pogledajte na stranici Reklamacija.",
          ],
        },
        {
          naslov: "6. Zaštita podataka",
          paragrafi: [
            "Lične podatke kupaca koristimo isključivo za obradu porudžbina i komunikaciju, u skladu sa važećim propisima o zaštiti podataka o ličnosti.",
          ],
        },
        {
          naslov: "7. Kontakt",
          paragrafi: [
            "Za sva pitanja u vezi sa ovim uslovima možete nas kontaktirati na srnavb@gmail.com ili telefonom 064/860-15-25.",
          ],
        },
      ]}
    />
  );
}
