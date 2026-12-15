"use client";
import type { VoiceState } from "@/lib/voice/live-config";

export function RobotHead({state,muted=false}:{state:VoiceState;muted?:boolean}) {
  const active=state==="listening"||state==="thinking"||state==="speaking";
  return <svg viewBox="0 0 108 118" className={"roforge-robot-svg state-"+state+(muted?" is-muted":"")}
    role="img" aria-label={"Robô Roforge: "+state}>
    <defs>
      <linearGradient id="rbot-shell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d3dfdf"/><stop offset=".48" stopColor="#8da6b7"/><stop offset="1" stopColor="#4d6d73"/>
      </linearGradient>
      <linearGradient id="rbot-screen" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#17392a"/><stop offset="1" stopColor="#0b1b16"/>
      </linearGradient>
      <filter id="rbot-glow"><feGaussianBlur stdDeviation="2.6"/></filter>
    </defs>
    <ellipse cx="54" cy="110" rx="29" ry="4" fill="#071108" opacity=".3" />
    <path d="M54 24 V15" stroke="#8da6b7" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="54" cy="12" r="6" fill={active?"#8cea82":"#64786d"} className="roforge-robot-antenna"/>
    <rect x="12" y="28" width="84" height="72" rx="21" fill="url(#rbot-shell)" stroke="#d3dfdf" strokeWidth="2.5"/>
    <rect x="19" y="35" width="70" height="56" rx="15" fill="url(#rbot-screen)" stroke="#355b4a" strokeWidth="2"/>
    <path d="M25 48 Q54 29 81 45" fill="none" stroke="#dceee9" opacity=".12" strokeWidth="3"/>
    <g className="roforge-robot-eyes" fill={state==="error"?"#ff897a":"#a9f1a7"}>
      <rect x="34" y="52" width="11" height={state==="thinking"?5:13} rx="5.5"/>
      <rect x="63" y="52" width="11" height={state==="thinking"?5:13} rx="5.5"/>
    </g>
    {state==="speaking"?<g fill="#a9f1a7" className="roforge-robot-mouth-speak">
      <rect x="43" y="75" width="5" height="7" rx="2.5"/>
      <rect x="51" y="70" width="5" height="16" rx="2.5"/>
      <rect x="59" y="75" width="5" height="7" rx="2.5"/>
    </g>:<path d={state==="error"?"M43 81 Q54 72 65 81":state==="idle"?"M46 78 H62":"M41 75 Q54 85 67 75"}
      fill="none" stroke="#a9f1a7" strokeWidth="3" strokeLinecap="round"/>}
    <circle cx="14" cy="65" r="5" fill="#6f9389"/><circle cx="94" cy="65" r="5" fill="#6f9389"/>
    <circle cx="54" cy="12" r="8" fill={active?"#86e5a0":"transparent"} opacity=".45" filter="url(#rbot-glow)"/>
  </svg>;
}
