import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sezer Pide Lahmacun Izgara | Sakarya'nın Lezzet Durağı",
  description:
    "Sakarya Adapazarı'nda taş fırın pide, közde lahmacun ve mangal ızgara lezzetleri. Sezer Pide Lahmacun Izgara'da sıcak, taze ve ustalıkla. Sipariş için: 0552 252 32 93.",
  openGraph: {
    title: "Sezer Pide Lahmacun Izgara | Sakarya'nın Lezzet Durağı",
    description:
      "Sakarya Adapazarı'nda taş fırın pide, közde lahmacun ve mangal ızgara lezzetleri.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-bg text-text">{children}</body>
    </html>
  );
}
