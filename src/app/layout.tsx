import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.competenzefuturebari.it"
  ),
  title: {
    default: "Consulente Estetica Certificata a Bari | Competenze Future Bari",
    template: "%s | Competenze Future Bari",
  },
  description:
    "Diventa Consulente Estetica Certificata con Competenze Future Bari: formazione professionale, certificazione finale, esperienza pratica e presentazione ad aziende del territorio. Candidature aperte per la prossima classe di Bari.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-50 text-ink-900">
        {children}
      </body>
    </html>
  );
}
