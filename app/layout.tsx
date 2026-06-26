import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bendita Fragancia",
    template: "%s | Bendita Fragancia",
  },
  description:
    "Perfumería, maquillaje, gafas y productos de bienestar en Tuluá.",
  icons: {
    icon: "/logo-bendita.png",
    shortcut: "/logo-bendita.png",
    apple: "/logo-bendita.png",
  },
  openGraph: {
    title: "Bendita Fragancia",
    description: "Perfumería, maquillaje, gafas y productos de bienestar.",
    images: ["/logo-bendita.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}