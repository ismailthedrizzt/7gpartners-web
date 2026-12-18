"use client";
import Image from "next/image";
import {pages,pathFor,nameFor} from "./routes";
import {usePathname} from "next/navigation";
import {useRef,useState} from "react";
import s from "./home.module.css";


const email = "info@7gpartners.com";

export function Arrow({ angle = -45 }: { angle?: number }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path transform={`rotate(${angle} 12 12)`} d="M3 12h18m-8-8 8 8-8 8"/>
  </svg>;
}

// Seven points following the curve of the original mark.
export function Orbit() {
  return <svg aria-hidden="true" className={s.orbit} viewBox="0 0 88 38" fill="currentColor">
    {[[-1,27],[10,17],[23,10],[37,7],[51,9],[64,15],[75,25]].map(([x,y],i)=>
      <path key={i} transform={`translate(${x+7} ${y}) scale(${i===3?1.1:.74})`}
        d="M0-6 1.45-1.9 5.7-1.9 2.3.8 3.5 5 0 2.4-3.5 5-2.3.8-5.7-1.9-1.45-1.9Z"/>)}
  </svg>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const current = usePathname();
  const en=current==="/en" || current.startsWith("/en/");
  const counterpart=pathFor(Math.max(0,pages.findIndex(row=>row[en?1:0]===current)),!en);
  const links=[[pathFor(0,en),en?"Home":"Ana Sayfa"],[pathFor(2,en),en?"Services":"Hizmetlerimiz"],[pathFor(1,en),en?"About us":"Hakkımızda"]];
  return <header className={s.header}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (event.key === "Escape" && open) { setOpen(false); menu.current?.focus(); }
    }}
    onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}>
    <a href={pathFor(0,en)}><Image src="/previews/logo.webp" alt="7G Partners" width={118} height={59} priority/></a>
    <button ref={menu} className={s.menu} aria-label={en?(open?"Close menu":"Open menu"):(open?"Menüyü kapat":"Menüyü aç")}
      aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}><i/><i/></button>
    <nav id="nav" aria-label={en?"Main navigation":"Ana menü"} data-open={open}>
      {links.map(([id, label]) => <a key={id} href={id} aria-current={current === id ? "page" : id !== pathFor(0,en) && current.startsWith(id+"/") ? "location" : undefined}>{label}</a>)}
    </nav>
    <div className={s.tools}>
      <a className={s.language} href={counterpart} hrefLang={en?"tr":"en"} lang={en?"tr":"en"} aria-label={en?"TR – Türkçe":"EN – English"}
        onClick={event=>{const url=new URL(counterpart,location.origin);const topic=new URLSearchParams(location.search).get("konu");if(topic)url.searchParams.set("konu",topic);event.currentTarget.href=url.href;}}>{en?"TR":"EN"}</a>
      <a className={s.cta} href={pathFor(3,en)} aria-current={current===pathFor(3,en)?"page":undefined}>{en?"Contact":"İletişim"} <Arrow/></a>
    </div>
  </header>;
}


export function Policies(){
  const en=usePathname().startsWith("/en");
  return <div className={s.policies}>{[8,9,10].map(i=><a key={i} href={pathFor(i,en)}>{i===8?"KVKK":nameFor(i,en)}</a>)}</div>;
}

export function Footer({compact=false}:{compact?:boolean}) {
  const en=usePathname().startsWith("/en");
  return <footer id="iletisim" className={compact ? s.footer+" "+s.compact : s.footer}>
      <a href={pathFor(3,en)} className={s.label}><Orbit/> {en?"Contact":"İletişim"} <Arrow/></a>
      <h2>{en?"Let’s talk":"Birlikte konuşalım"}<span>.</span></h2>
      <div className={s.contact}>
        <div><a href={"mailto:"+email}>{email} <Arrow/></a><a href="tel:+905054461248">+90 505 446 12 48 <Arrow/></a><a href="https://wa.me/905054461248" target="_blank" rel="noopener noreferrer">WhatsApp <Arrow/></a></div>
        <address>Reşitpaşa Mah. Posta Yolu Cad. No. 17A<br/>34467 Emirgan, Sarıyer / İstanbul</address>
      </div>
      <div className={s.bottom}>© 7G Partners<Policies/><a href="#baslangic">{en?"Back to top":"Başa dön"} <Arrow angle={-90}/></a></div>
    </footer>;
}
