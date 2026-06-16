import type { Metadata } from "next";
import { Inter, Archivo_Black, Saira_Condensed } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo-black",
});

const saira = Saira_Condensed({
  weight: ["700", "900"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-saira",
});

export const metadata: Metadata = {
  title: "Sniffy — Sense for good dressing",
  description:
    "Sniffy online prodavnica odeće. Majice za grad, sport, posao i svaki dan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${inter.variable} ${archivoBlack.variable} ${saira.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-foreground">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
