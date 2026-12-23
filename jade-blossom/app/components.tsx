"use client";
import {useEffect,useState} from "react";
import {ArrowUpRight,ArrowRight,ArrowLeft,Sun,Moon,Menu,X,GitBranch,Mail,Linkedin,Github,Download,Code2,Flower2} from "lucide-react";
import {projects,featuredProjectSlugs,experiences,skillGroups,achievements} from "./data";
import {PetalTrail} from "./petals";
import {CredentialButton,experienceCredentials,achievementCredentials,OpenSource} from "./credentials";
export function Navigation({detail=false,blossom=false}:{detail?:boolean;blossom?:boolean}){
 const [dark,setDark]=useState(false),[open,setOpen]=useState(false),[petals,setPetals]=useState(true);
 useEffect(()=>{
  const d=localStorage.getItem("jade-theme")==="dark";
  const p=localStorage.getItem("jade-petals")!=="off";
  setDark(d);setPetals(p);
  document.documentElement.dataset.theme=d?"dark":"light";
  document.documentElement.dataset.petals=p?"on":"off";
 },[]);
 function toggle(){const d=!dark;setDark(d);document.documentElement.dataset.theme=d?"dark":"light";localStorage.setItem("jade-theme",d?"dark":"light")}
 function togglePetals(){const p=!petals;setPetals(p);document.documentElement.dataset.petals=p?"on":"off";localStorage.setItem("jade-petals",p?"on":"off")}
 return <><header className="header"><div className="nav wrap">
 <a className="brand" href={blossom||detail?"/blossom/":"/"} aria-label="Home">hema<span>.</span></a>
 <SectionNavigation className={"navlinks "+(open?"open":"")} ariaLabel="Main navigation" basePath={detail?"/blossom/":""} onNavigate={()=>setOpen(false)}/>
 <div className="navend">
 <a className="edition-switch" href="/" aria-label="Switch to B&W edition">B&W edition <ArrowUpRight size={13}/></a>
 <button className="icon-button petal-toggle" onClick={togglePetals} aria-pressed={petals} aria-label={petals?"Disable petal animations":"Enable petal animations"} title={petals?"Disable petal animations":"Enable petal animations"}><Flower2 size={18}/></button>
 <button className="icon-button" onClick={toggle} aria-label={dark?"Switch to light mode":"Switch to dark mode"} title={dark?"Spring Dawn (light)":"Moonlit Blossom (dark)"}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
 <a className="nav-resume" href="/Hema_Harshini_Resume.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={15}/></a>
 <button className="icon-button mobile-toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div></header><PetalTrail enabled={petals}/></>
}
const sectionLinks=[["Experience","experience"],["Projects","projects"],["Skills","skills"],["Achievements","achievements"],["Contact","contact"]];
export function SectionNavigation({className,ariaLabel,basePath="",onNavigate}:{className?:string;ariaLabel:string;basePath?:string;onNavigate?:()=>void}){
 const [active,setActive]=useState("");
 useEffect(()=>{
  if(basePath)return;
  const sections=sectionLinks.map(([,id])=>document.getElementById(id)).filter((section):section is HTMLElement=>section!==null);
  if(!sections.length)return;
  let frame=0;
  const update=()=>{
   if(frame)cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const marker=window.innerHeight*.28;
    const current=sections.filter(section=>section.getBoundingClientRect().top<=marker).at(-1);
    setActive(current?.id??"");
   });
  };
  update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
  return ()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update)};
 },[basePath]);
 return <nav className={className} aria-label={ariaLabel}>{sectionLinks.map(([label,id])=><a key={id} href={basePath+"#"+id} className={active===id?"active":undefined} aria-current={active===id?"location":undefined} onClick={onNavigate}>{label}</a>)}</nav>;
}
export function Socials(){return <div className="socials"><a href="https://github.com/hemaharshini-dev" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/hema-harshini-pydimarri/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href="https://leetcode.com/u/Hema_Harshini_Pydimarri/" target="_blank" rel="noreferrer"><Code2 size={17}/> LeetCode <ArrowUpRight size={13}/></a></div>}
const categories=["All","AI & Retrieval","Agentic AI","Systems & Security","Full Stack"];
const artTypes=["retrieval","stream","agent","validate","commerce","verify","standards","community","security","extension"];
function ProjectArt({type}:{type:string}){return <div className={"project-art "+type} aria-hidden="true"><div className="art-grid"/><div className="art-orbit a"/><div className="art-orbit b"/><div className="art-orbit c"/><div className="art-center"><GitBranch size={27} strokeWidth={1.25}/></div><span className="art-dot d1"/><span className="art-dot d2"/><span className="art-dot d3"/></div>}
export function Work(){const [filter,setFilter]=useState("All"),[showAll,setShowAll]=useState(false);const selected=projects.filter(p=>(filter==="All"||p.category===filter)&&(showAll||filter!=="All"||featuredProjectSlugs.includes(p.slug)));return <section id="projects" className="section wrap"><div className="section-top"><div><p className="eyebrow">Selected work</p><h2>Things I’ve built<span>.</span></h2></div><p className="section-description">Explore the systems, decisions and results behind my projects.</p></div><div className="filters" role="group" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={filter===c} className={filter===c?"selected":""} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="project-grid">{selected.map(p=><article className="project-card" key={p.slug}><a href={"/projects/"+p.slug+"/"} className="project-visual" aria-label={"View "+p.name+" case study"}><ProjectArt type={artTypes[projects.indexOf(p)]}/><div className="project-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div></a><div className="project-body"><div className="project-meta"><span>{p.category}</span><span>{p.status}</span></div><h3><a href={"/projects/"+p.slug+"/"}>{p.name}</a></h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><a href={"/projects/"+p.slug+"/"}>Case study <ArrowRight size={15}/></a><a href={p.repo} aria-label={p.name+" source code"} target="_blank" rel="noreferrer"><Github size={17}/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer" aria-label={p.name+" "+p.demoLabel}><ArrowUpRight size={17}/></a>}</div></div></article>)}</div>{filter==="All"&&<button className="text-button" aria-expanded={showAll} onClick={()=>setShowAll(!showAll)}>{showAll?"Show featured projects":`View all ${projects.length} projects`} <ArrowRight size={16}/></button>}</section>}
export function Experience(){return <section id="experience" className="section experience-section"><div className="wrap"><div className="section-top"><div><p className="eyebrow">Professional journey</p><h2>Experience<span>.</span></h2></div><p className="section-description">Building, learning and collaborating across AI, product and software engineering.</p></div><div className="timeline">{experiences.map(e=><article className="experience-row" key={e.company}><div className="experience-date">{e.date}</div><div className="experience-info"><h3>{e.company}</h3><p className="role">{e.role}</p><ul>{e.points.map(p=><li key={p}>{p}</li>)}</ul><div className="tags">{e.stack.map(s=><span key={s}>{s}</span>)}</div>{experienceCredentials[e.company]&&<div className="evidence-actions"><CredentialButton credential={experienceCredentials[e.company]}/>{e.company.includes("IIT Ropar")&&<a className="evidence-link" href="https://github.com/vicharanashala/pybe/pull/177" target="_blank" rel="noreferrer">View pull request <ArrowUpRight size={14}/></a>}</div>}</div></article>)}</div></div></section>}
export function Skills({projectBasePath="/projects"}:{projectBasePath?:string}){return <section id="skills" className="section wrap"><div className="section-top"><div><p className="eyebrow">Engineering toolkit</p><h2>Skills & systems<span>.</span></h2></div><p className="section-description">Technologies I use, with links to the work that demonstrates them.</p></div><div className="skill-grid">{skillGroups.map(g=><article className="skill-card" key={g.title}><h3>{g.title}</h3><div className="tags">{g.skills.map(s=><span key={s}>{s}</span>)}</div>{g.evidence.length>0&&<div className="skill-evidence"><span>Project evidence</span>{g.evidence.map(slug=>{const p=projects.find(p=>p.slug===slug)!; return <a key={slug} href={projectBasePath+"/"+slug+"/"}>{p.name} <ArrowUpRight size={12}/></a>})}</div>}</article>)}</div></section>}
export function Achievements(){
 const [all,setAll]=useState(false);
 const items=achievements.filter(([title])=>title!=="Open source");
 return <section id="achievements" className="section achievements-section"><div className="wrap">
 <div className="section-top"><div><p className="eyebrow">Recognition & contributions</p><h2>Beyond the build<span>.</span></h2></div><p className="section-description">Hackathons, competitive programming, open source and community contributions.</p></div>
 <div className="achievement-grid">{items.slice(0,all?items.length:6).map(([title,desc])=><article key={title}>
 <h3>{title}</h3><p>{desc}</p>
 {achievementCredentials[title]&&<div className="evidence-actions"><CredentialButton credential={achievementCredentials[title]}/></div>}
 {title==="LeetCode"&&<div className="evidence-actions"><a className="evidence-link" href="https://leetcode.com/u/Hema_Harshini_Pydimarri/" target="_blank" rel="noreferrer"><Code2 size={16}/>View LeetCode profile <ArrowUpRight size={14}/></a></div>}
 </article>)}</div>
 <button className="text-button" aria-expanded={all} onClick={()=>setAll(!all)}>{all?"Show fewer":"View all achievements & contributions"} <ArrowRight size={16}/></button>
 <OpenSource/>
 <div id="education" className="education"><div><p className="eyebrow">Education</p><h3>BVRIT Hyderabad College of Engineering for Women</h3><p>B.Tech, Computer Science & Engineering · Aug 2023 – Jun 2027</p></div><div className="education-score"><strong>9.04</strong><span>/ 10 CGPA</span></div></div>
 </div></section>
}
export function Contact(){return <footer id="contact" className="contact"><div className="wrap"><div className="contact-main"><div><p className="eyebrow">Let’s connect</p><h2>Let’s build something<br/>worth building<span>.</span></h2><p>Open to software, AI engineering and technical collaboration opportunities.</p></div><div className="contact-actions"><a className="primary-button" href="mailto:hemapydimarri@gmail.com"><Mail size={18}/> Email me <ArrowUpRight size={17}/></a><a className="secondary-button" href="/Hema_Harshini_Resume.pdf" download><Download size={18}/> Download résumé</a></div></div><Socials/><div className="footer-end"><span>© 2026 Hema Harshini Pydimarri</span><a href="#top">Back to top ↑</a></div></div></footer>}
export function BackLink(){return <a className="backlink" href="/#projects"><ArrowLeft size={15}/> All projects</a>}

