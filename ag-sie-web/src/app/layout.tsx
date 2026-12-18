import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import UiProvider from "@/components/UiProvider";
import "./globals.css";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"] });
const barlowCondensed = Barlow_Condensed({ variable: "--font-barlow-condensed", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: "AG-SIE · Sistema Integral de Engorda",
  description:
    "Sistema Integral de Engorda con asesoría operativa para corrales de engorda en México: recepción, báscula, planta, comederos, salud e inventario en un solo hilo.",
  openGraph: {
    title: "AG-SIE · Sistema Integral de Engorda",
    description: "Controla tu engorda kilo por kilo: lo que comen, lo que ganan y lo que te cuesta.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0c1410", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}>
      <body>
        <UiProvider>{children}</UiProvider>
      </body>
    </html>
  );
}
