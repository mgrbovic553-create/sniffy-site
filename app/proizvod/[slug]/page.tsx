import { notFound } from "next/navigation";
import { getProizvod, proizvodi } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return proizvodi.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proizvod/[slug]">) {
  const { slug } = await params;
  const proizvod = getProizvod(slug);
  return {
    title: proizvod ? `${proizvod.naziv} — Sniffy` : "Proizvod — Sniffy",
  };
}

export default async function Page({ params }: PageProps<"/proizvod/[slug]">) {
  const { slug } = await params;
  const proizvod = getProizvod(slug);
  if (!proizvod) notFound();
  return <ProductDetail proizvod={proizvod} />;
}
