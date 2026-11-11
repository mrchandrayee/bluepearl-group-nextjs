 "use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [{label:"About",href:"#about"},{label:"Approach",href:"#approach"},{label:"Services",href:"#services"},{label:"Projects",href:"#projects"}];
export default function SiteHeader(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="header-inner page-width">
  <a className="brand" href="#home" aria-label="BluePearl Group home"><span className="brand-blue">BLUE</span><span>PEARL</span><small>G R O U P</small></a>
  <nav className={open?"navigation open":"navigation"}>{links.map(link=><a key={link.label} href={link.href} onClick={()=>setOpen(false)}>{link.label}</a>)}</nav>
  <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
 </div></header>;
}
