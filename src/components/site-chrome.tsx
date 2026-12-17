"use client";
import {usePathname} from "next/navigation";
import {VisualPreferences} from "@/components/visual-preferences";
import {SiteHeader} from "@/components/site-header";
import {RoforgeVoiceAgent} from "@/components/voice/roforge-voice-agent";
import {type ReactNode} from "react";

/** Shared header and voice dock mounted at their visual seam. */
export function SiteChrome({children}:{children:ReactNode}) {
 const pathname=usePathname()??"/";
 const excluded=["/admin","/auth","/oauth"].some(base=>pathname===base||pathname.startsWith(base+"/"));
 const isolated=pathname==="/engines"||excluded;
 return <>
  <VisualPreferences/>
  {!isolated&&<div className="site-shell site-layout-header"><SiteHeader/></div>}
  {!excluded&&<RoforgeVoiceAgent/>}
  {children}
 </>;
}
