import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// A fonte é baixada no build e servida pelo próprio projeto (sem chamadas ao Google no navegador).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Central",
    template: "%s · Central",
  },
  description: "Plataforma de inteligência comercial com IA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas font-sans text-ink">{children}</body>
    </html>
  );
}
