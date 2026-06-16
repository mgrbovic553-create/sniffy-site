import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Korpa — Sniffy",
};

export default function Page() {
  return <CartView />;
}
