import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-bg-soft border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + kontakt */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Sniffy"
              width={445}
              height={120}
              className="h-7 w-auto"
            />
            <div className="flex items-center gap-3">
              <SocIkonica tip="instagram" />
              <SocIkonica tip="facebook" />
            </div>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <span>📍</span>
                <span>
                  Bulevar Oslobođenja 17
                  <br />
                  32000, Čačak
                </span>
              </li>
              <li className="flex gap-2">
                <span>✉️</span>
                <span>srnavb@gmail.com</span>
              </li>
              <li className="flex gap-2">
                <span>📞</span>
                <span>064/860-15-25</span>
              </li>
              <li className="flex gap-2">
                <span>🕗</span>
                <span>
                  Radnim danima od
                  <br />
                  08:00–17:00
                </span>
              </li>
            </ul>
          </div>

          {/* Informacije */}
          <div>
            <h3 className="text-sm font-bold tracking-wide mb-4">INFORMACIJE</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <Link href="/o-nama" className="hover:text-white transition-colors">
                  O nama
                </Link>
              </li>
              <li>
                <Link
                  href="/politika-kolacica"
                  className="hover:text-white transition-colors"
                >
                  Politika kolačića
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-white transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* O prodavnici */}
          <div>
            <h3 className="text-sm font-bold tracking-wide mb-4">O PRODAVNICI</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <Link
                  href="/opsti-uslovi"
                  className="hover:text-white transition-colors"
                >
                  Opšti uslovi
                </Link>
              </li>
              <li>
                <Link
                  href="/reklamacija"
                  className="hover:text-white transition-colors"
                >
                  Reklamacije
                </Link>
              </li>
              <li>
                <Link
                  href="/prava-potrosaca"
                  className="hover:text-white transition-colors"
                >
                  Obaveštenje o pravima i obavezama potrošača
                </Link>
              </li>
            </ul>
          </div>

          {/* Slogan */}
          <div className="flex md:justify-end items-start">
            <p className="font-cond italic font-black text-3xl md:text-4xl leading-[0.95] uppercase text-white">
              Sense for good
              <br />
              dressing
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} Sniffy. Sva prava zadržana.</span>
          <span>
            Website by{" "}
            <span className="text-foreground font-semibold">Mirko Grbović</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

function SocIkonica({ tip }: { tip: "instagram" | "facebook" }) {
  return (
    <span className="flex items-center justify-center h-8 w-8 rounded-full border border-line text-foreground">
      {tip === "instagram" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.2c3.2 0 3.6 0 4.8.07 1.2.06 1.8.25 2.2.42.6.2 1 .5 1.4 1 .5.4.8.8 1 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-1 1.4-.4.5-.8.8-1.4 1-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-1-.5-.4-.8-.8-1-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c0-1.2.2-1.8.4-2.2.2-.6.5-1 1-1.4.4-.5.8-.8 1.4-1 .4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-1.1.05-1.7.24-2.1.4-.5.2-.9.44-1.3.84-.4.4-.64.8-.84 1.3-.16.4-.35 1-.4 2.1C2.6 9.5 2.6 9.9 2.6 12s0 2.5.06 3.7c.05 1.1.24 1.7.4 2.1.2.5.44.9.84 1.3.4.4.8.64 1.3.84.4.16 1 .35 2.1.4 1.2.06 1.6.06 4.7.06s3.5 0 4.7-.06c1.1-.05 1.7-.24 2.1-.4.5-.2.9-.44 1.3-.84.4-.4.64-.8.84-1.3.16-.4.35-1 .4-2.1.06-1.2.06-1.6.06-3.7s0-2.5-.06-3.7c-.05-1.1-.24-1.7-.4-2.1-.2-.5-.44-.9-.84-1.3-.4-.4-.8-.64-1.3-.84-.4-.16-1-.35-2.1-.4C15.5 4 15.1 4 12 4Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.15A3.21 3.21 0 1 0 8.79 12 3.21 3.21 0 0 0 12 15.21Zm6.3-8.35a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.5-1.5h1.6V3.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.6V13h2.8v8h3.1Z" />
        </svg>
      )}
    </span>
  );
}
