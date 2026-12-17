import {PrivacyConsentBanner,AccountRestrictionOverlay,SiteLegalFooter,TermsAcceptanceBanner} from "@/components/security/privacy-banner";
import type {Metadata,Viewport} from "next";
import {SiteChrome} from "@/components/site-chrome";
import {PwaRegistration} from "@/components/pwa-registration";
import "./globals.css";
import "./catalog-studio.css";
import "./cinema.css";
import "./export-dialog.css";
import "./page-transitions.css";
import "./community.css";
import "./mcp-consent.css";
import "./admin.css";
import "./adaptive-catalog.css";
import "./voice-agent.css";
export const metadata:Metadata={
 title:{default:"Roforge — Roblox UI Forge",template:"%s | Roforge"},
 description:"Editor de interfaces Roblox 2D e 3D, integração Roblox Studio, comunidade e catálogo de Skills, agentes, MCPs, APIs, Vaults e Assets.",
 applicationName:"Roforge",
 manifest:"/manifest.webmanifest",
 icons:{icon:[{url:"/icon.svg",type:"image/svg+xml"},{url:"/favicon.ico",sizes:"any",type:"image/x-icon"}],apple:"/apple-touch-icon.png"},
 appleWebApp:{capable:true,title:"Roforge",statusBarStyle:"black-translucent"}
};
export const viewport:Viewport={themeColor:"#101910",width:"device-width",initialScale:1};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="pt-BR"><body><PwaRegistration/><SiteChrome>{children}</SiteChrome><SiteLegalFooter/><PrivacyConsentBanner/><TermsAcceptanceBanner/><AccountRestrictionOverlay/></body></html>;}
