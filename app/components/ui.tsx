import Link from "next/link";
import {ReactNode} from "react";
import {ArrowUpRight} from "lucide-react";
export function Intro({n,kicker,title,accent,desc}:{n:string;kicker:string;title:string;accent:string;desc:string}){return <section className="intro wrap"><p className="eyebrow">● {kicker}</p><div className="intro-grid"><div><small>RUANG {n} / 07</small><h1>{title} <em>{accent}</em></h1></div><p>{desc}</p></div></section>}
export function Heading({eyebrow,title,accent,desc}:{eyebrow:string;title:string;accent:string;desc?:string}){return <div className="heading"><div><small>{eyebrow}</small><h2>{title} <em>{accent}</em></h2></div>{desc&&<p>{desc}</p>}</div>}
export function Card({children}:{children:ReactNode}){return <article className="card">{children}</article>}
export function Tag({children}:{children:ReactNode}){return <span className="tag">{children}</span>}
export function CTA({href="/kontak",children="Hubungi saya"}:{href?:string;children?:ReactNode}){return <Link className="cta" href={href}>{children}<ArrowUpRight size={16}/></Link>}
export function EndBlock(){return <section className="end wrap"><div><small>NEXT / COLLABORATION</small><h2>Mari membangun sesuatu yang berarti.</h2><p>Terbuka untuk percakapan, pertukaran gagasan, dan kolaborasi.</p></div><CTA/></section>}
