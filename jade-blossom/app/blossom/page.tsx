import {ArrowUpRight,ArrowDown} from "lucide-react";
import {Navigation,Socials,Work,Experience,Skills,Achievements,Contact} from "../components";
import {AmbientPetals} from "../petals";
export default function BlossomHome(){
 return <><Navigation blossom/><main id="top">
 <section className="hero">
  <div className="hero-image hero-day" aria-hidden="true"/><div className="hero-image hero-night" aria-hidden="true"/>
  <div className="hero-veil hero-veil-day" aria-hidden="true"/><div className="hero-veil hero-veil-night" aria-hidden="true"/>
  <AmbientPetals/>
  <div className="hero-content wrap"><div className="hero-text">
    <p className="hero-kicker"><span/> Software · AI · Systems</p>
    <h1>Hema Harshini <em>Pydimarri.</em></h1>
    <p className="hero-description">Computer science undergraduate building intelligent systems, reliable software and useful products.</p>
    <p className="hero-context">Hyderabad, India <span>·</span> Class of 2027</p>
    <div className="hero-buttons"><a href="#projects" className="primary-button">Explore my work <ArrowDown size={17}/></a><a className="secondary-button" href="/Hema_Harshini_Resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={17}/></a></div>
    <Socials/>
  </div></div>
 </section>
 <div className="wrap stats-wrap"><div className="stats" aria-label="Profile highlights">
  <a href="#experience"><strong>4</strong><p>Professional internships</p><ArrowUpRight className="stat-arrow" size={16}/></a>
  <a href="#projects"><strong>10</strong><p>Engineering projects</p><ArrowUpRight className="stat-arrow" size={16}/></a>
  <a href="https://leetcode.com/u/Hema_Harshini_Pydimarri/" target="_blank" rel="noreferrer"><strong>480<span>+</span></strong><p>LeetCode problems</p><div className="stat-details"><span>Rating <b>1678</b></span><span>Top <b>16.13%</b></span></div><ArrowUpRight className="stat-arrow" size={16}/></a>
  <a href="#education"><strong>9.04<span>/10</span></strong><p>CGPA</p><ArrowUpRight className="stat-arrow" size={16}/></a>
 </div></div>
 <Experience/><Work/><Skills/><Achievements/><Contact/>
 </main></>
}
