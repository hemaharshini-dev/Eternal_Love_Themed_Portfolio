import {ArrowUpRight,ArrowDown} from "lucide-react";
import {Socials,Experience,Skills,Achievements,Contact} from "./components";
import {MonochromeWork} from "./mono-work";
import styles from "./monochrome.module.css";

export default function Home(){
 return <div className={styles.page} id="top">
  <header className={styles.nav}><a className={styles.brand} href="#top">hema<span>.</span></a><nav aria-label="Main navigation"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#contact">Contact</a></nav><div className={styles.navEnd}><details className={styles.mobileNav}><summary><span>MENU</span><i/></summary><nav aria-label="Mobile navigation"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#achievements">Achievements</a><a href="#contact">Contact</a></nav></details><a className={styles.edition} href="/blossom/">Blossom edition <ArrowUpRight size={14}/></a></div></header>
  <main>
   <section className={styles.hero}>
    <div className={styles.heroCopy}><p className={styles.kicker}><span/> Software · AI · Systems</p><h1>Hema Harshini <em>Pydimarri.</em></h1><p className={styles.description}>Computer science undergraduate building intelligent systems, reliable software and useful products.</p><p className={styles.context}>Hyderabad, India <span>·</span> Class of 2027</p><div className={styles.actions}><a className={styles.primary} href="#projects">Explore my work <ArrowDown size={16}/></a><a className={styles.resume} href="/Hema_Harshini_Resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15}/></a></div><Socials/></div>
    <figure className={styles.portrait}><div className={styles.photoFrame}><img src="/hema-portrait.png" alt="Hema Harshini Pydimarri"/><span className={styles.cornerTop}/><span className={styles.cornerBottom}/><span className={styles.scanlines}/></div><figcaption><span>PORTRAIT / 01</span><span>HYDERABAD · IN</span></figcaption></figure>
    <span className={styles.heroIndex}>01 — PROFILE</span>
   </section>
   <div className={styles.statsWrap}><div className="stats" aria-label="Profile highlights">
    <a href="#experience"><strong>4</strong><p>Professional internships</p><ArrowUpRight className="stat-arrow" size={16}/></a>
    <a href="#projects"><strong>10</strong><p>Engineering projects</p><ArrowUpRight className="stat-arrow" size={16}/></a>
    <a href="https://leetcode.com/u/Hema_Harshini_Pydimarri/" target="_blank" rel="noreferrer"><strong>480<span>+</span></strong><p>LeetCode problems</p><div className="stat-details"><span>Rating <b>1678</b></span><span>Top <b>16.13%</b></span></div><ArrowUpRight className="stat-arrow" size={16}/></a>
    <a href="#education"><strong>9.04<span>/10</span></strong><p>CGPA</p><ArrowUpRight className="stat-arrow" size={16}/></a>
   </div></div>
   <Experience/><MonochromeWork/><Skills projectBasePath="/bw-projects"/><Achievements/><Contact/>
  </main>
 </div>
}

