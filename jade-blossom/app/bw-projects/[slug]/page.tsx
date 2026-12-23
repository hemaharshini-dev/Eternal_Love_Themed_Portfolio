import {notFound} from "next/navigation";
import {ArrowRight,ArrowUpRight,Github} from "lucide-react";
import {projects} from "../../data";
import {Contact} from "../../components";
import styles from "./case.module.css";

export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.name+" | Hema Harshini Pydimarri",description:p.description}:{}}
export default async function MonochromeCaseStudy({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();
 return <div className={styles.page} id="top"><header className={styles.nav}><a className={styles.brand} href="/">hema<span>.</span></a><nav><a href="/#projects">All projects</a><a href="/blossom/">Blossom edition <ArrowUpRight size={14}/></a></nav></header><main>
  <section className={styles.hero}><div className={styles.wrap}><a className={styles.back} href="/#projects"><ArrowRight size={14}/> All projects</a><p className={styles.eyebrow}>{p.category} · {p.status}</p><h1>{p.name}<span>.</span></h1><p className={styles.subtitle}>{p.description}</p><div className={styles.tags}>{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className={styles.actions}><a className={styles.primary} href={p.repo} target="_blank" rel="noreferrer"><Github size={18}/> Source repository <ArrowUpRight size={15}/></a>{p.demo&&<a className={styles.secondary} href={p.demo} target="_blank" rel="noreferrer">{p.demoLabel} <ArrowUpRight size={15}/></a>}</div></div></section>
  <div className={styles.content}><aside className={styles.sidebar}><div className={styles.metric}><strong>{p.metric}</strong><span>{p.metricLabel}</span></div><a href="#problem">Problem</a><a href="#approach">Approach</a><a href="#architecture">Architecture</a><a href="#verification">Verification</a></aside><article className={styles.article}><section id="problem"><p className={styles.eyebrow}>01 / PROBLEM</p><h2>The problem</h2><p>{p.problem}</p></section><section id="approach"><p className={styles.eyebrow}>02 / APPROACH</p><h2>Engineering approach</h2><ol>{p.approach.map(a=><li key={a}>{a}</li>)}</ol></section><section id="architecture"><p className={styles.eyebrow}>03 / ARCHITECTURE</p><h2>System architecture</h2><div className={styles.architecture}>{p.architecture.map((s,i)=><div key={s} className={styles.archStep}>{i>0&&<ArrowRight size={16}/>}<span>{s}</span></div>)}</div></section><section id="verification"><p className={styles.eyebrow}>04 / VERIFICATION</p><h2>Results & verification</h2><p>{p.verification}</p></section><a className={styles.allProjects} href="/#projects">All projects <ArrowRight size={15}/></a></article></div>
  <Contact/>
 </main></div>
}
