import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Reklamacije — Sniffy",
};

export default function Page() {
  return (
    <LegalPage
      naslov="Reklamacije"
      azurirano="16.06.2026."
      uvod="U Sniffy-ju želimo da budete u potpunosti zadovoljni svojom kupovinom. Ukoliko niste, u nastavku su uputstva za reklamaciju, zamenu i povraćaj artikala."
      sekcije={[
        {
          naslov: "1. Pravo na odustanak",
          paragrafi: [
            "U skladu sa Zakonom o zaštiti potrošača, imate pravo da odustanete od kupovine u roku od 14 dana od dana prijema robe, bez navođenja razloga.",
            "Artikal mora biti nekorišćen, neoštećen i u originalnoj ambalaži, sa priloženim računom.",
          ],
        },
        {
          naslov: "2. Postupak reklamacije",
          paragrafi: [
            "Reklamaciju možete prijaviti slanjem e-maila na srnavb@gmail.com sa brojem porudžbine i opisom problema, ili pozivom na 064/860-15-25.",
          ],
          lista: [
            "Navedite broj porudžbine i naziv artikla",
            "Opišite razlog reklamacije (oštećenje, pogrešan artikal, veličina i sl.)",
            "Po mogućstvu priložite fotografiju artikla",
          ],
        },
        {
          naslov: "3. Rok za odgovor",
          paragrafi: [
            "Na svaku reklamaciju odgovaramo u roku od 8 dana od prijema. Rok za rešavanje opravdane reklamacije je najviše 15 dana od dana prijema.",
          ],
        },
        {
          naslov: "4. Zamena i povraćaj sredstava",
          paragrafi: [
            "U slučaju opravdane reklamacije, omogućavamo zamenu artikla ili povraćaj uplaćenih sredstava na račun kupca.",
            "Povraćaj sredstava vršimo istim sredstvom plaćanja koje je korišćeno prilikom kupovine, osim ako se ne dogovorimo drugačije.",
          ],
        },
        {
          naslov: "5. Troškovi vraćanja",
          paragrafi: [
            "Ukoliko je reklamacija opravdana (greška prodavca), trošak vraćanja snosi Sniffy. U slučaju odustanka bez razloga, trošak vraćanja snosi kupac.",
          ],
        },
      ]}
    />
  );
}
