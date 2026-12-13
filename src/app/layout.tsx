import {PrivacyConsentBanner,AccountRestrictionOverlay,SiteLegalFooter,TermsAcceptanceBanner} from "@/components/security/privacy-banner";
import type {Metadata} from "next";
import "./globals.css";
import "./community.css";
import "./admin.css";
export const metadata:Metadata={
 title:{default:"Roforge — Roblox UI Forge",template:"%s | Roforge"},
 description:"Editor visual Roblox e catálogo de Skills, agentes, servidores MCP, APIs, Vaults e Assets."
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body>{children}<SiteLegalFooter/><PrivacyConsentBanner/><TermsAcceptanceBanner/><AccountRestrictionOverlay/></body></html>;}