import {pathFor,nameFor} from "../routes";
import Image from "next/image";
import {Arrow, Header, Footer, Policies} from "../Site";
import {services} from "../services";
import home from "../home.module.css";
import s from "./editorial.module.css";

export function Shell({children,en,contact=false}:{en:boolean;children:React.ReactNode;contact?:boolean}) {
  return <div id="baslangic" className={home.home}>
    <a className={home.skip} href="#icerik">{en?"Skip to content":"İçeriğe geç"}</a>
    <Header/>
    <main className={s.page} id="icerik">{children}</main>
    {contact ? <footer className={s.end}><Policies/><a href="#baslangic">{en?"Back to top":"Başa dön"} <Arrow angle={-90}/></a></footer> : <Footer compact/>}
  </div>;
}
export function Photo({id,alt="",hero=false}:{id:number|string;alt?:string;hero?:boolean}) {
  return <figure data-photo={id}><Image alt={alt} fill sizes={hero?"100vw":"(max-width: 800px) 100vw, 55vw"} fetchPriority={hero?"high":"auto"} priority={hero} src={id===7?"/previews/0.webp":"/editorial/"+id+".webp"}/></figure>;
}
export function Kicker({index,en}:{index:number;en:boolean}) {
  return <a className={s.kicker} href={pathFor(2,en)}><Arrow angle={180}/> {en?"Services":"Hizmetler"} <b>/</b> 0{index+1}</a>;
}
export function NextService({index,en}:{index:number;en:boolean}) {
  const next=services[(index+1)%services.length];
  return <aside className={s.next}>
    <a className={s.button} href={pathFor(3,en)+"?konu="+services[index].slug}>{en?"Request a meeting":"Görüşme talep edin"} <Arrow/></a>
    <a href={pathFor(4+(index+1)%4,en)}><span><small>{en?"Next service":"Sonraki hizmet"}</small>{en?nameFor(4+(index+1)%4,true):next.name}</span><Arrow angle={0}/></a>
  </aside>;
}
