"use client";
import {useEffect,useRef} from "react";
import type {CSSProperties} from "react";

/** Sparse cursor decoration; never intercepts pointer or keyboard interaction. */
export function PetalTrail({enabled}:{enabled:boolean}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const container=root.current;
  if(!enabled||!container)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine=window.matchMedia("(hover: hover) and (pointer: fine)");
  let lastTime=0,lastX=-100,lastY=-100;
  const clear=()=>{container.replaceChildren()};
  const move=(e:PointerEvent)=>{
   if(reduce.matches||!fine.matches||e.pointerType!=="mouse")return;
   const t=performance.now();
   if(t-lastTime<65 || Math.hypot(e.clientX-lastX,e.clientY-lastY)<14)return;
   lastTime=t;lastX=e.clientX;lastY=e.clientY;
   // No more than 14 live particles, each automatically removed on completion.
   if(container.childElementCount>=14)container.firstElementChild?.remove();
   const petal=document.createElement("span");
   petal.className="cursor-petal petal-shape";
   petal.style.left=e.clientX+"px";
   petal.style.top=e.clientY+"px";
   petal.style.setProperty("--drift",((Math.random()-.5)*54)+"px");
   petal.style.setProperty("--rotation",(Math.random()*180)+"deg");
   petal.style.setProperty("--scale",(.7+Math.random()*.45).toFixed(2));
   petal.addEventListener("animationend",()=>petal.remove(),{once:true});
   container.appendChild(petal);
  };
  window.addEventListener("pointermove",move,{passive:true});
  reduce.addEventListener("change",clear);
  fine.addEventListener("change",clear);
  window.addEventListener("blur",clear);
  return ()=>{window.removeEventListener("pointermove",move);reduce.removeEventListener("change",clear);fine.removeEventListener("change",clear);window.removeEventListener("blur",clear);clear()};
 },[enabled]);
 return <div ref={root} className="petal-trail" aria-hidden="true"/>;
}
const ambient=[
 {left:"57%",delay:"-5s",duration:"16s",size:"9px",drift:"-36px"},
 {left:"71%",delay:"-12s",duration:"19s",size:"10px",drift:"-65px"},
 {left:"84%",delay:"-3s",duration:"20s",size:"13px",drift:"-50px"},
 {left:"93%",delay:"-9s",duration:"21s",size:"8px",drift:"-46px"},
 {left:"47%",delay:"-16s",duration:"23s",size:"7px",drift:"-28px"},
];
export function AmbientPetals(){
 return <div className="ambient-petals" aria-hidden="true">{ambient.map((p,i)=><span key={i} className="ambient-petal petal-shape" style={{left:p.left,animationDelay:p.delay,animationDuration:p.duration,"--petal-size":p.size,"--ambient-drift":p.drift} as CSSProperties}/>)}</div>
}
