import type { Metadata } from "next";
import Image from "next/image";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Kontakt — Sniffy",
};

export default function Page() {
  return (
    <section className="relative overflow-hidden">
      {/* Maskota (desno) */}
      <div className="pointer-events-none absolute right-0 bottom-0 hidden lg:block">
        <Image
          src="/kontakt-maskota.png"
          alt="Sniffy maskota"
          width={335}
          height={1210}
          priority
          className="h-[560px] w-auto"
        />
      </div>

      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-10 md:py-14">
        <h1 className="font-display text-4xl md:text-5xl uppercase text-white mb-6">
          Kontakt
        </h1>

        <div className="max-w-2xl">
          <p className="text-sm text-muted leading-relaxed mb-10">
            Dobrodošli na našu kontakt stranicu! Ako imate pitanja, komentare ili
            želite da nas kontaktirate, slobodno nam se obratite putem dole navedenih
            informacija. Naš tim je tu da vam pruži podršku i odgovori na sve vaše
            upite.
          </p>

          <h2 className="text-sm font-bold tracking-wide mb-4">
            KONTAKT INFORMACIJE:
          </h2>
          <ul className="space-y-3 text-sm mb-10">
            <li>
              <span className="text-muted">Kontakt telefon:</span>{" "}
              <a href="tel:0648601525" className="font-semibold hover:text-white">
                064/860-15-25
              </a>
            </li>
            <li>
              <span className="text-muted">EMAIL adresa:</span>{" "}
              <a
                href="mailto:srnavb@gmail.com"
                className="font-semibold hover:text-white"
              >
                srnavb@gmail.com
              </a>
            </li>
            <li>
              <span className="text-muted">Adresa:</span>{" "}
              <span className="font-semibold">
                Bulevar Oslobođenja 17, 32000 Čačak
              </span>
            </li>
          </ul>

          <p className="text-sm text-muted leading-relaxed mb-12">
            Otvoreni smo za saradnju, predloge i povratne informacije. Ako želite da
            sarađujete sa nama, pružite nam povratne informacije o našim proizvodima
            ili jednostavno želite da popričate, budite slobodni da nas kontaktirate.
            Naš prijateljski tim je ovde da vam pomogne.
          </p>

          <h2 className="font-display text-2xl uppercase text-white mb-2">
            Prijava na newsletter
          </h2>
          <p className="text-sm text-muted mb-5">
            Prijavom na Newsletter, dobijate naše aktuelne promocije, kao i vaučere za
            popust na naše artikle.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
