"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatCena } from "@/lib/products";

const navLinkovi = [
  { href: "/", label: "HOME" },
  { href: "/kontakt", label: "KONTAKT" },
  { href: "/o-nama", label: "O NAMA" },
];

export default function Header() {
  const pathname = usePathname();
  const { ukupno, brojKomada, spremno } = useCart();
  const [meniOtvoren, setMeniOtvoren] = useState(false);

  const aktivan = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 items-center h-[68px]">
          {/* Leva navigacija (desktop) */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinkovi.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-xs font-semibold tracking-wide transition-colors hover:text-white ${
                  aktivan(l.href) ? "text-white" : "text-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMeniOtvoren((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 w-8"
            aria-label="Meni"
          >
            <span className="h-0.5 w-6 bg-foreground" />
            <span className="h-0.5 w-6 bg-foreground" />
            <span className="h-0.5 w-6 bg-foreground" />
          </button>

          {/* Logo (centar) */}
          <div className="flex justify-center">
            <Link href="/" aria-label="Sniffy početna">
              <Image
                src="/logo.png"
                alt="Sniffy"
                width={445}
                height={120}
                priority
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Korpa (desno) */}
          <div className="flex justify-end items-center gap-3">
            <Link
              href="/korpa"
              className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
            >
              <span suppressHydrationWarning>
                {spremno ? formatCena(ukupno) : "0,00 RSD"}
              </span>
              <span className="relative">
                <CartIkonica />
                {spremno && brojKomada > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-yellow text-bg text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                    {brojKomada}
                  </span>
                )}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobilni meni */}
        {meniOtvoren && (
          <nav className="md:hidden flex flex-col gap-1 pb-4">
            {navLinkovi.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMeniOtvoren(false)}
                className={`py-2 text-sm font-semibold ${
                  aktivan(l.href) ? "text-white" : "text-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function CartIkonica() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 7h12l-1 12H7L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
