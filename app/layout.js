import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mercado Gastos PWA",
  description: "Cartera digital offline con alertas de presupuesto",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#007eb5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" data-tema="noche">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}