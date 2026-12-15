import {PrivacyConsentBanner,AccountRestrictionOverlay,SiteLegalFooter,TermsAcceptanceBanner} from "@/components/security/privacy-banner";
import type {Metadata} from "next";
import {SiteChrome} from "@/components/site-chrome";
import "./globals.css";
import "./page-transitions.css";
import "./community.css";
import "./mcp-consent.css";
import "./admin.css";
import "./adaptive-catalog.css";
export const metadata:Metadata={
 title:{default:"Roforge — Roblox UI Forge",template:"%s | Roforge"},
 description:"Editor visual Roblox e catálogo de Skills, agentes, servidores MCP, APIs, Vaults e Assets."
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body><SiteChrome>{children}</SiteChrome><SiteLegalFooter/><PrivacyConsentBanner/><TermsAcceptanceBanner/><AccountRestrictionOverlay/></body></html>;}