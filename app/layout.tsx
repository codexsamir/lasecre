import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

export const metadata: Metadata = {
  title: "La Secre immobiliària de Martorell | Inmobiliaria Boutique",
  description:
    "Inmobiliaria Martorell especializada en compra, venta, alquiler y asesoramiento premium con atención personalizada.",
  keywords: [
    "Inmobiliaria Martorell",
    "Comprar piso Martorell",
    "Alquiler Martorell",
    "La Secre immobiliària"
  ],
  openGraph: {
    title: "La Secre immobiliària de Martorell",
    description:
      "Una forma más personal de comprar, vender y alquilar en Martorell.",
    type: "website",
    locale: "es_ES"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
