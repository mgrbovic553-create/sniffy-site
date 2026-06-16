import Link from "next/link";
import Image from "next/image";
import { kategorije, type KategorijaId } from "@/lib/products";

export default function Home() {
  return (
    <div className="relative overflow-hidden md:min-h-[calc(100vh-68px)] flex flex-col">
      {/* Maskota (desno, puna visina, bleeduje van ekrana kao u dizajnu) */}
      <div className="pointer-events-none absolute right-0 bottom-0 top-0 hidden md:block">
        <Image
          src="/mascot.png"
          alt="Sniffy maskota"
          width={410}
          height={1878}
          priority
          className="h-full w-auto"
        />
      </div>

      <section className="mx-auto w-full max-w-[1280px] px-5 md:px-8 relative flex-1 flex flex-col justify-between">
        {/* Hero naslov */}
        <div className="pt-16 md:pt-24 max-w-[640px] md:max-w-[760px] xl:max-w-[940px]">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl leading-[0.92] uppercase text-white">
            Sense for good dressing
          </h1>
        </div>

        {/* Maskota (mobilni) */}
        <div className="md:hidden flex justify-center my-8">
          <Image
            src="/mascot.png"
            alt="Sniffy maskota"
            width={220}
            height={1008}
            className="h-72 w-auto"
          />
        </div>

        {/* Kategorije */}
        <div className="pb-14 md:pb-20 md:pr-24 lg:pr-32">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6">
            {kategorije.map((k) => (
              <Link
                key={k.id}
                href={`/prodavnica?kategorija=${k.id}`}
                className="group flex flex-col items-center gap-5"
              >
                <span
                  className="flex items-center justify-center h-28 w-28 md:h-32 md:w-32 rounded-full border-2 transition-transform group-hover:scale-105"
                  style={{ borderColor: k.boja }}
                >
                  <TeeIkonica id={k.id} boja={k.boja} />
                </span>
                <span className="font-display text-xl md:text-2xl uppercase text-white">
                  {k.naziv}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function TeeIkonica({ id, boja }: { id: KategorijaId; boja: string }) {
  const common = {
    width: 60,
    height: 60,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: boja,
    strokeWidth: 2,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  // Zajednička silueta majice sa rukavima (otvoren izrez na vratu)
  const tee =
    "M17 12 L11 16 L8 22 L12 25 L16 23 L16 39 L32 39 L32 23 L36 25 L40 22 L37 16 L31 12";

  if (id === "sport") {
    // Dres bez rukava sa brojem 1
    return (
      <svg {...common}>
        <path d="M16 13 H21 C22 17 26 17 27 13 H32 L33 19 V36 Q33 38 31 38 H17 Q15 38 15 36 V19 Z" />
        <path d="M24 25 V33 M24 25 L21.5 27" />
      </svg>
    );
  }

  if (id === "posao") {
    // Polo sa kragnom
    return (
      <svg {...common}>
        <path d={tee} />
        <path d="M17 12 L22 17 L24 14 L26 17 L31 12" />
        <path d="M24 14 V19" />
      </svg>
    );
  }

  if (id === "svaki-dan") {
    // Klasična majica (crew)
    return (
      <svg {...common}>
        <path d={tee} />
        <path d="M17 12 Q24 17 31 12" />
      </svg>
    );
  }

  // grad — henley majica (V izrez + 2 dugmeta + detalj na rukavima)
  return (
    <svg {...common}>
      <path d={tee} />
      <path d="M17 12 L21 13 L24 16 L27 13 L31 12" />
      <path d="M10.5 18.5 L13.5 20.5 M37.5 18.5 L34.5 20.5" />
      <circle cx="24" cy="20" r="0.9" fill={boja} stroke="none" />
      <circle cx="24" cy="23.5" r="0.9" fill={boja} stroke="none" />
    </svg>
  );
}
