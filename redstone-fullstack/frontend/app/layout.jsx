import { Nunito, Press_Start_2P } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--font-nunito" });

export const metadata = { title: "Tutoriais de Redstone no Minecraft", icons: { icon: "/redstone.svg" } };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${pixel.variable} ${nunito.variable}`}>
      <body className="font-body bg-amarelo text-texto leading-relaxed">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
