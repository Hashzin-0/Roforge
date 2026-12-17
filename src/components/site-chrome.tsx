"use client";
import {usePathname} from "next/navigation";
import {SiteHeader} from "@/components/site-header";
import {RoforgeVoiceAgent} from "@/components/voice/roforge-voice-agent";
import {useEffect,useState,type ReactNode} from "react";
import {createPortal} from "react-dom";

/**
 * Composição global única: o cabeçalho pertence à aplicação, não às páginas.
 * Editor, administração e fluxos de autenticação mantêm seus layouts próprios.
 */
export function SiteChrome({children}:{children:ReactNode}) {
 const pathname = usePathname() ?? "/";
 const [portalReady,setPortalReady]=useState(false);
 useEffect(()=>{setPortalReady(true);},[]);
 const isolated = pathname === "/engines" || ["/admin","/auth","/oauth"].some(
  base => pathname === base || pathname.startsWith(base + "/")
 );
 return <>
  {!isolated && <div className="site-shell site-layout-header"><SiteHeader/></div>}
  {children}
  {!["/admin","/auth","/oauth"].some(base=>pathname===base||pathname.startsWith(base+"/")) && portalReady && createPortal(<RoforgeVoiceAgent/>,document.body)}
 </>;
}
