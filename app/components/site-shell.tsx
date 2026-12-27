"use client";
import {ReactNode,useEffect,useState} from "react";
import Link from "next/link";
import {Menu,Moon,Sun,X,ArrowUpRight} from "lucide-react";
import {usePathname} from "next/navigation";
const nav=[["Beranda","/"],["Tentang","/tentang"],["Kepemimpinan","/kepemimpinan"],["Entrepreneurship","/entrepreneurship"],["Teknologi & Proyek","/proyek"],["Opini","/opini"],["Kontak","/kontak"]];
type FontSize="normal"|"large"|"xlarge";
export default function SiteShell({children}:{children:ReactNode}) {
 const path=usePathname(); const [open,setOpen]=useState(false);
 const [theme,setTheme]=useState<"dark"|"light">("dark"); const [font,setFont]=useState<FontSize>("normal");
 useEffect(()=>{const t=localStorage.getItem("rh-theme"),f=localStorage.getItem("rh-font-size");if(t==="dark"||t==="light")setTheme(t);if(f==="normal"||f==="large"||f==="xlarge")setFont(f)},[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("rh-theme",theme)},[theme]);
 useEffect(()=>{document.documentElement.dataset.fontSize=font;localStorage.setItem("rh-font-size",font)},[font]);
 useEffect(()=>setOpen(false),[path]);
 return <><div className="ambient a"/><div className="ambient b"/><div className="grid-bg"/>
 <header className="header"><Link href="/" className="brand"><img src="/logo-RH.png" alt="" /><span>RUDI HARTONO<small>PERSONAL WEBSITE</small></span></Link>
 <div className="right"><nav className={open?"nav nav-open":"nav"}>{nav.map(([n,h])=><Link key={h} href={h} className={path===h?"active":""}>{n}</Link>)}</nav>
 <div className="tools"><button onClick={()=>setTheme(theme==="dark"?"light":"dark")} className="tool theme">{theme==="dark"?<Sun size={14}/>:<Moon size={14}/>}<span>{theme==="dark"?"Terang":"Gelap"}</span></button><button className="tool" aria-pressed={font==="normal"} onClick={()=>setFont("normal")}>Normal</button><button className="tool" onClick={()=>setFont(v=>v==="normal"?"large":"xlarge")}>+</button><button className="tool" onClick={()=>setFont(v=>v==="xlarge"?"large":"normal")}>−</button></div>
 <button className="hamb" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button></div></header>
 <main>{children}</main>
 <footer className="footer"><Link href="/" className="brand"><img src="/logo-RH.png" alt=""/><span>RUDI HARTONO<small>PERSONAL WEBSITE</small></span></Link><p>© {new Date().getFullYear()} Rudi Hartono. Dibangun dengan gagasan dan tujuan.</p><Link href="/kontak">Mari terhubung <ArrowUpRight size={14}/></Link></footer></>;
}
