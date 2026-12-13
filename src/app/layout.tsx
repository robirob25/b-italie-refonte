import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "B. Italie Travel | La Dolce Vita... au rythme de vos envies !",
  description:
    "Voyages sur-mesure en Italie imaginés par Sandrine Ferri. Expériences rares, adresses confidentielles et art de vivre au cœur du Bel Paese.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FBF7F0] text-[#162F33] selection:bg-[#E86F5A] selection:text-[#FBF7F0]">
        {children}
      </body>
    </html>
  );
}
