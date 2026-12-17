"use client";
import {useEffect,useState} from "react";
import {defaultPreferences,readVisualPreferences,saveVisualPreferences} from "@/lib/visual-preferences";
export function VisualSettings(){
 const [prefs,setPrefs]=useState(defaultPreferences);
 useEffect(()=>{setPrefs(readVisualPreferences());},[]);
 function update(next:typeof prefs){setPrefs(next);saveVisualPreferences(next);}
 return <section><h2>Interface e feedback</h2>
  <p>Preferências salvas neste navegador.</p>
  <label className="flex items-center gap-3 my-4"><input type="checkbox" checked={prefs.motion} onChange={e=>update({...prefs,motion:e.target.checked})}/> Animações da interface</label>
  <label className="flex flex-col gap-2">Volume de feedback · {Math.round(prefs.feedbackVolume*100)}%
   <input type="range" min="0" max="1" step=".05" value={prefs.feedbackVolume} onChange={e=>update({...prefs,feedbackVolume:Number(e.target.value)})}/>
  </label>
 </section>;
}
