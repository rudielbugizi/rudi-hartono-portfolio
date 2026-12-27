"use client";
import {useEffect,useState} from "react";
import {ArrowUpRight,RefreshCw} from "lucide-react";
type Item={title:string;link:string;date:string;excerpt:string;source:string};
export default function OpinionsFeed(){const [items,setItems]=useState<Item[]>([]),[loading,setLoading]=useState(true);
const load=()=>{setLoading(true);fetch("/api/opinions").then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>setItems(d.items||[])).catch(()=>setItems([])).finally(()=>setLoading(false))};
useEffect(()=>{load()},[]);
return <><div className="feed-head"><h2>Tulisan & opini terbaru</h2><button className="tool" onClick={load}><RefreshCw size={14}/> Muat ulang</button></div>{loading?<p className="empty">Memuat tulisan terbaru…</p>:items.length?<div className="cards">{items.map(x=><a className="card opinion" key={x.link} href={x.link} target="_blank" rel="noreferrer"><small>{x.source}</small><h3>{x.title}</h3><p>{x.excerpt}</p><span>{x.date}<ArrowUpRight size={15}/></span></a>)}</div>:<p className="empty">Tulisan belum dapat dimuat. Silakan kunjungi Blogspot atau WordPress secara langsung.</p>}</>}
