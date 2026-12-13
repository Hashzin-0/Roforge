import type {Metadata} from "next";
import "./globals.css";
import "./community.css";
export const metadata:Metadata={
 title:{default:"Roforge — Roblox UI Forge",template:"%s | Roforge"},
 description:"Editor visual Roblox e catálogo de Skills, agentes, servidores MCP, APIs, Vaults e Assets."
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body>{children}</body></html>;}