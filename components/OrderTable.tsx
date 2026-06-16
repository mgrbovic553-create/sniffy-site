import Image from "next/image";
import { formatCena, type StavkaKorpe } from "@/lib/cart-types";

export default function OrderTable({ stavke }: { stavke: StavkaKorpe[] }) {
  const ukupno = stavke.reduce((z, s) => z + s.cena * s.kolicina, 0);

  return (
    <div>
      <div className="rounded-xl border border-line overflow-hidden">
        {/* Zaglavlje */}
        <div className="hidden md:grid grid-cols-[1fr_140px_120px_140px] gap-4 px-6 py-4 border-b border-line text-xs font-bold tracking-wide text-muted">
          <span>PROIZVOD</span>
          <span>CENA</span>
          <span>KOLIČINA</span>
          <span className="text-right">UKUPNO</span>
        </div>

        {stavke.map((s) => (
          <div
            key={`${s.slug}-${s.boja}-${s.velicina}`}
            className="grid grid-cols-1 md:grid-cols-[1fr_140px_120px_140px] gap-3 md:items-center px-5 md:px-6 py-5 border-b border-line last:border-b-0"
          >
            <div className="flex gap-4">
              <div className="relative h-24 w-20 shrink-0 rounded-md overflow-hidden bg-bg">
                <Image src={s.slika} alt={s.naziv} fill sizes="80px" className="object-cover" />
              </div>
              <div className="text-sm">
                <p className="font-semibold mb-1">{s.naziv}</p>
                <p className="text-muted text-xs">
                  <span className="font-bold text-foreground">BOJA:</span> {s.boja}
                </p>
                <p className="text-muted text-xs">
                  <span className="font-bold text-foreground">VELIČINA:</span> {s.velicina}
                </p>
              </div>
            </div>

            <div className="text-sm">
              <span className="md:hidden text-muted text-xs mr-2">Cena:</span>
              {formatCena(s.cena)}
            </div>

            <div className="text-sm">
              <span className="md:hidden text-muted text-xs mr-2">Količina:</span>
              <span className="inline-flex items-center justify-center min-w-9 h-8 px-2 rounded-md border border-line font-semibold">
                {s.kolicina}
              </span>
            </div>

            <div className="text-sm font-semibold md:text-right">
              <span className="md:hidden text-muted text-xs mr-2">Ukupno:</span>
              {formatCena(s.cena * s.kolicina)}
            </div>
          </div>
        ))}
      </div>

      {/* Ukupno */}
      <div className="mt-5">
        <div className="inline-flex items-center gap-4 rounded-lg border border-line px-5 py-3">
          <span className="text-xs font-bold tracking-wide text-muted">UKUPNO</span>
          <span className="text-lg font-bold">{formatCena(ukupno)}</span>
        </div>
        <p className="text-xs text-muted mt-2">Cena je izražena sa PDV-om</p>
      </div>
    </div>
  );
}
