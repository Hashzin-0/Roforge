import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roforge — Roblox UI Forge",
  description: "Editor visual, catálogo de componentes e Skills open source para Roblox Studio."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
