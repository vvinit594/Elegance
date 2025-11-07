import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Élegance - Luxury Fashion Redefined",
  description: "Where artistry meets couture. Discover our exclusive collection of handcrafted designs that celebrate the feminine spirit.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
