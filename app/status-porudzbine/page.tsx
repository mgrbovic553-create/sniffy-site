import type { Metadata } from "next";
import StatusView from "@/components/StatusView";

export const metadata: Metadata = {
  title: "Status porudžbine — Sniffy",
};

export default function Page() {
  return <StatusView />;
}
