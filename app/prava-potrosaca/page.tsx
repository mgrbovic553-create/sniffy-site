import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Prava i obaveze potrošača — Sniffy",
};

export default function Page() {
  return (
    <LegalPage
      naslov="Prava i obaveze potrošača"
      azurirano="16.06.2026."
      uvod="Ovo obaveštenje sadrži pregled osnovnih prava i obaveza potrošača prilikom kupovine putem Sniffy internet prodavnice, u skladu sa Zakonom o zaštiti potrošača."
      sekcije={[
        {
          naslov: "1. Pravo na obaveštenost",
          paragrafi: [
            "Pre kupovine, potrošač ima pravo na jasne informacije o proizvodu, ceni sa uračunatim PDV-om, troškovima isporuke, načinu plaćanja i roku isporuke.",
          ],
        },
        {
          naslov: "2. Pravo na odustanak od ugovora",
          paragrafi: [
            "Potrošač ima pravo da, bez navođenja razloga, odustane od ugovora zaključenog na daljinu u roku od 14 dana od dana prijema robe.",
            "Izjavu o odustanku potrošač može poslati na e-mail srnavb@gmail.com.",
          ],
        },
        {
          naslov: "3. Saobraznost robe",
          paragrafi: [
            "Prodavac odgovara za nesaobraznost robe ugovoru u zakonskom roku. U slučaju nesaobraznosti, potrošač ima pravo na opravku, zamenu, umanjenje cene ili raskid ugovora.",
          ],
        },
        {
          naslov: "4. Obaveze potrošača",
          paragrafi: ["Prilikom kupovine, potrošač se obavezuje da:"],
          lista: [
            "unese tačne i potpune podatke za isporuku,",
            "preuzme porudžbinu i izvrši plaćanje u skladu sa izabranim načinom,",
            "robu koju vraća čuva u nekorišćenom stanju do okončanja postupka.",
          ],
        },
        {
          naslov: "5. Rešavanje sporova",
          paragrafi: [
            "Eventualne sporove nastojimo da rešimo sporazumno. Potrošač ima pravo da podnese prigovor i da se obrati nadležnim telima za zaštitu potrošača.",
          ],
        },
        {
          naslov: "6. Kontakt",
          paragrafi: [
            "Sniffy, Bulevar Oslobođenja 17, 32000 Čačak — e-mail: srnavb@gmail.com, telefon: 064/860-15-25.",
          ],
        },
      ]}
    />
  );
}
