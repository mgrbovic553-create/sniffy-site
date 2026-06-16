import Link from "next/link";

export default function Placeholder({ naslov }: { naslov: string }) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 min-h-[50vh]">
      <h1 className="font-display text-4xl md:text-6xl uppercase text-white mb-6">
        {naslov}
      </h1>
      <p className="text-muted max-w-prose">
        Ova stranica je u izradi i biće dodata uskoro. Hvala na strpljenju!
      </p>
      <Link
        href="/"
        className="inline-block mt-8 text-sm font-semibold text-brand-yellow hover:underline"
      >
        ← Nazad na početnu
      </Link>
    </section>
  );
}
