"use client";
import {useState} from "react";
import {ArrowRight,ArrowUpRight,GitBranch,Github} from "lucide-react";
import {projects} from "./data";
const categories=["All","AI & Retrieval","Agentic AI","Systems & Security","Full Stack"];
const artTypes=["retrieval","stream","agent","validate","commerce","verify","standards","community","security","extension"];
function ProjectArt({type}:{type:string}){return <div className={`project-art ${type}`} aria-hidden="true"><div className="art-grid"/><div className="art-orbit a"/><div className="art-orbit b"/><div className="art-orbit c"/><div className="art-center"><GitBranch size={27} strokeWidth={1.25}/></div><span className="art-dot d1"/><span className="art-dot d2"/><span className="art-dot d3"/></div>}
export function MonochromeWork(){
 const [filter,setFilter]=useState("All");
 const selected=projects.filter(p=>filter==="All"||p.category===filter);
 return <section id="projects" className="section wrap"><div className="section-top"><div><p className="eyebrow">Selected work</p><h2>Things I’ve built<span>.</span></h2></div><p className="section-description">Explore the systems, decisions and results behind my projects.</p></div><div className="filters" role="group" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={filter===c} className={filter===c?"selected":""} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="project-grid">{selected.map(p=><article className="project-card" key={p.slug}><a href={`/bw-projects/${p.slug}/`} className="project-visual" aria-label={"View "+p.name+" case study"}><ProjectArt type={artTypes[projects.indexOf(p)]}/><div className="project-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div></a><div className="project-body"><div className="project-meta"><span>{p.category}</span><span>{p.status}</span></div><h3><a href={`/bw-projects/${p.slug}/`}>{p.name}</a></h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><a href={`/bw-projects/${p.slug}/`}>Case study <ArrowRight size={15}/></a><a href={p.repo} aria-label={p.name+" source code"} target="_blank" rel="noreferrer"><Github size={17}/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer" aria-label={p.name+" "+p.demoLabel}><ArrowUpRight size={17}/></a>}</div></div></article>)}</div></section>
}
