"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowDown,ArrowUpRight,Box,Layers3,MousePointer2,PanelTop,Play,Scan,SlidersHorizontal,Volume2,VolumeX} from "lucide-react";

const scenes=[
  {name:"Canvas 2D",icon:PanelTop,caption:"Interfaces editáveis",code:"UI / 01"},
  {name:"Cena 3D",icon:Box,caption:"Perspectiva espacial",code:"SPACE / 02"},
  {name:"Camadas",icon:Layers3,caption:"Controle de composição",code:"LAYERS / 03"},
] as const;

export function HomeCinema(){
 const [scene,setScene]=useState(0);
 const [playing,setPlaying]=useState(true);
 const [sound,setSound]=useState(false);
 const audio=useRef<AudioContext|null>(null);
 useEffect(()=>()=>{void audio.current?.close().catch(()=>{});audio.current=null},[]);
 function cue(){
  try {
   const context=audio.current??new AudioContext();
   audio.current=context;
   if(context.state==="suspended")void context.resume().catch(()=>{});
   const tone=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
   tone.type="sine";tone.frequency.setValueAtTime(440,now);tone.frequency.exponentialRampToValueAtTime(660,now+.08);
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.035,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.12);
   tone.connect(gain);gain.connect(context.destination);tone.onended=()=>{tone.disconnect();gain.disconnect()};tone.start(now);tone.stop(now+.13);
  } catch { /* Audio is optional on browsers without Web Audio. */ }
 }
 const current=scenes[scene];
 return <section className="cinema-hero" aria-labelledby="cinema-title" data-playing={playing}>
   <div className="cinema-atmosphere" aria-hidden="true"/>
   <div className="cinema-stage" aria-hidden="true">
    <div className="cinema-orbit orbit-one"/><div className="cinema-orbit orbit-two"/>
    <div className="cinema-window" data-scene={scene}>
     <div className="cinema-window-bar"><span className="cinema-lights"><i/><i/><i/></span><span>ROFORGE / UI CANVAS</span><Scan size={13}/></div>
     <div className="cinema-window-body">
      <div className="cinema-rail"><Layers3 size={15}/><PanelTop size={15}/><Box size={15}/><SlidersHorizontal size={15}/></div>
      <div className="cinema-canvas">
       <div className="cinema-artboard">
        <div className="cinema-art-head"><i/><i/><i/></div>
        <div className="cinema-art-content"><div className="cinema-art-emblem"><Box size={34} strokeWidth={1.2}/></div><div className="cinema-art-lines"><i/><i/><i/></div></div>
        <div className="cinema-art-button"/>
       </div>
       <span className="cinema-pointer"><MousePointer2 size={19} fill="currentColor"/></span>
      </div>
      <div className="cinema-inspector"><b/><i/><i/><b/><i/><i/><i/></div>
     </div>
    </div>
    <div className="cinema-stage-label"><span/> {current.code}</div>
   </div>
   <div className="cinema-copy">
    <div className="cinema-kicker"><span/> ESTÚDIO DE CRIAÇÃO ROBLOX</div>
    <h1 id="cinema-title">Crie interfaces.<br/><em>Forje experiências.</em></h1>
    <p>Projete interfaces 2D e 3D para Roblox, explore recursos da comunidade e leve suas criações ao Studio.</p>
    <div className="cinema-actions">
      <Link className="cinema-primary" href="/engines?tab=interfaces">Abrir editor <ArrowUpRight size={18}/></Link>
      <Link className="cinema-secondary" href="/catalogo">Explorar catálogo <ArrowUpRight size={17}/></Link>
    </div>
   </div>
   <div className="cinema-controls">
    <div className="cinema-tabs" aria-label="Demonstração visual">
     {scenes.map(({name,icon:Icon},i)=><button key={name} type="button" aria-pressed={scene===i} onClick={()=>{setScene(i);if(sound)cue()}}><Icon size={15}/><span>{name}</span></button>)}
    </div>
    <button type="button" className="cinema-play" aria-label={sound?"Desativar sons":"Ativar sons"} aria-pressed={sound} onClick={()=>{if(!sound)cue();setSound(!sound)}}>{sound?<Volume2 size={15}/>:<VolumeX size={15}/>}</button>
    <button type="button" className="cinema-play" aria-label={playing?"Pausar animação decorativa":"Ativar animação decorativa"} aria-pressed={!playing} onClick={()=>setPlaying(!playing)}>{playing?<span className="cinema-pause-icon"/>:<Play size={15}/>}</button>
   </div>
   <a className="cinema-scroll" href="#plataforma"><ArrowDown size={15}/> Explorar a plataforma</a>
 </section>;
}
