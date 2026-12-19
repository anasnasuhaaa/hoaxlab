import type { Metadata } from "next";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "HoaxLab | Simulasi Penyebaran Hoaks",
  description:
    "Jelajahi penyebaran hoaks dan dampak intervensi dengan model pohon interaktif. Struktur Diskrit, IPB University.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
