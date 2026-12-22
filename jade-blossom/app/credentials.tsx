"use client";
import {useId,useRef} from "react";
import {ArrowUpRight,FileCheck,GitPullRequest,GitCommitHorizontal,X} from "lucide-react";
type Credential={title:string;file:string;preview:string;note?:string};
const base="/credentials/";
export const experienceCredentials:Record<string,Credential>={
 "Vicharanashala · IIT Ropar":{title:"IIT Ropar · Internship certificate",file:"iit-ropar.pdf",preview:"iit-ropar.jpg",note:"Public certificate page; signing and credential identifiers omitted."},
 "S&P Global":{title:"S&P Global · Internship certificate",file:"sp-global.pdf",preview:"sp-global.jpg",note:"Public copy; employee identifier redacted."},
 "Infosys Springboard":{title:"Infosys Springboard · Certificate of completion",file:"infosys.pdf",preview:"infosys.jpg"},
 "AptPath":{title:"AptPath · Internship certificate",file:"aptpath.pdf",preview:"aptpath.jpg"}
};
export const achievementCredentials:Record<string,Credential>={
 "Smart India Hackathon 2024":{title:"Smart India Hackathon 2024 · Grand Finale participation",file:"sih.pdf",preview:"sih.jpg",note:"The certificate documents participation in the Grand Finale."},
 "Code Cubicle 5.0":{title:"Code Cubicle 5.0 · Finalist certificate",file:"code-cubicle.webp",preview:"code-cubicle.webp",note:"The certificate documents finalist qualification; the special prize is listed separately in the résumé."},
 "NeuroHack · IIT Madras":{title:"NeuroHack · National finalist certificate",file:"neurohack.pdf",preview:"neurohack.jpg"}
};
export function CredentialButton({credential,label="View certificate"}:{credential:Credential;label?:string}){
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),titleId=useId();
 return <>
 <button type="button" ref={trigger} className="evidence-link" onClick={()=>dialog.current?.showModal()}><FileCheck size={16}/>{label}<ArrowUpRight size={13}/></button>
 <dialog ref={dialog} className="credential-dialog" aria-labelledby={titleId} onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
  <div className="credential-panel">
   <div className="credential-header"><h2 id={titleId}>{credential.title}</h2><button className="icon-button" aria-label="Close certificate preview" onClick={()=>dialog.current?.close()} autoFocus><X size={20}/></button></div>
   <div className="credential-image"><img src={base+credential.preview} alt={credential.title} loading="lazy"/></div>
   {credential.note&&<p className="credential-note">{credential.note}</p>}
   <div className="credential-footer"><a className="secondary-button" href={base+credential.file} target="_blank" rel="noreferrer">{credential.file.endsWith(".pdf")?"Open public PDF":"Open certificate photo"} <ArrowUpRight size={16}/></a></div>
  </div>
 </dialog></>
}
export function OpenSource(){
 return <section className="open-source" id="open-source" aria-labelledby="open-source-heading">
  <h3 id="open-source-heading">Open-source contributions</h3>
  <div className="contribution-grid">
   <article className="contribution"><div className="contribution-icon"><GitPullRequest size={21}/></div><div><h4>Pybe · Vicharanashala, IIT Ropar</h4><p>Python secrets module case study for secure random token generation.</p><a className="evidence-link" href="https://github.com/vicharanashala/pybe/pull/177" target="_blank" rel="noreferrer">View pull request #177 <ArrowUpRight size={14}/></a></div></article>
   <article className="contribution"><div className="contribution-icon"><GitCommitHorizontal size={21}/></div><div><h4>The Algorithms — Python</h4><p>Code contribution recorded in my Python repository fork.</p><a className="evidence-link" href="https://github.com/hemaharshini-dev/Python/commit/544f48ff34492eba4cf452fca3eba7bdff1cda5c" target="_blank" rel="noreferrer">View commit <ArrowUpRight size={14}/></a></div></article>
  </div>
  <p className="contribution-extra">Also a GirlScript Summer of Code contributor.</p>
 </section>
}
