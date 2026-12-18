"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import s from "./preview.module.css";

const services = [
  ["Dijital Dönüşüm", "Satış, stok ve muhasebe süreçlerinizi inceliyor, ihtiyaç duyduğunuz uygulamaları mevcut sistemlerinizle birleştiriyoruz.", 4, "Yörüngeden gece ışıkları"],
  ["Satış ve İş Geliştirme", "İlk temastan sözleşmeye kadar satış sürecinizi inceliyor, tekliflerin hangi aşamada beklediğini belirleyip ekibinizle bir eylem planı hazırlıyoruz.", 6, "Toplantıda görüş alışverişi"],
  ["Sigorta ve Risk", "Mevcut poliçelerinizi bireysel veya kurumsal risklerinizle karşılaştırıyor, eksik teminatları ve gereksiz maliyetleri belirliyoruz.", 3, "Cam bölmeli toplantı odası"],
  ["Gayrimenkul", "Gerçekleşen satışları karşılaştırıyor, alım ve satım sürecinde pazarlık, kredi ve tapu işlemlerinde size eşlik ediyoruz.", 2, "Modern ofis binaları"],
] as const;
const scenes = [
  [7, "Büyümeye", "yön verin.", "Satış sürecinizdeki engelleri belirleyin. Yeni müşterilere ulaşmak için doğru kanalları seçin.", 1],
  [1, "Değişimi", "yönetin.", "Birbirinden kopuk çalışan ekipleri ortak bir dijital iş akışında buluşturun.", 0],
  [0, "Değeri", "keşfedin.", "Gayrimenkul kararlarınızı gerçekleşen satışlara ve piyasa verilerine dayandırın.", 3],
] as const;
const contact = "info@7gpartners.com";
function Arrow({angle=0}:{angle?:number}) {
  return <svg aria-hidden="true" style={{transform:'rotate('+angle+'deg)'}} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>;
}
function Photo({id,alt="",hero=false}:{id:number;alt?:string;hero?:boolean}) {
  return <Image fill unoptimized priority={hero} src={'/previews/'+id+'.webp'} alt={alt}/>;
}
function Link({to="iletisim",children}:{to?:string;children:React.ReactNode}) {
  return <a className={s.action} href={'#'+to}>{children}<Arrow angle={to==="iletisim"?-45:90}/></a>;
}
function Cinema(){
  const [index, set] = useState(0);
  const [photo,first,second,body,service] = scenes[index];
  return <section className={s.cinema} aria-label="Öne çıkan hizmetler">
    <div key={photo} className={s.film}><Photo id={photo} hero/></div>
    <div className={s.frame} aria-live="polite">
      <span className={s.label}>{services[service][0]}</span>
      <h1>{first}<br/>{second}</h1><p>{body}</p>
      <Link>Görüşme talep edin</Link>
    </div>
    <div className={s.controls}>
      <button aria-label="Önceki" onClick={()=>set((index+2)%3)}><Arrow angle={180}/></button>
      <button aria-label="Sonraki" onClick={()=>set((index+1)%3)}><Arrow/></button>
      <span>0{index+1}</span><div><i style={{width:((index+1)/3*100)+'%'}}/></div>03
      <a href="#hizmetler">Hizmetlerimiz <Arrow angle={90}/></a>
    </div>
  </section>;
}
function Prestige(){
  return <section className={s.prestige}>
    <div className={s.tower}><Photo id={0} hero alt="Galata Kulesi ve İstanbul silüeti"/></div>
    <svg className={s.lines} aria-hidden="true" viewBox="0 0 600 360" fill="none" stroke="currentColor" strokeWidth=".65">
      {Array.from({length:32},(_,i)=><path key={i} d={`M 0 ${358+i*2} Q ${300+i*8} ${320-i*6} 600 ${10+i*10}`}/>)}
    </svg>
    <div className={s.frame}>
      <span className={s.label}>Yönetim danışmanlığı</span>
      <h1>Stratejiden<br/><em>uygulamaya.</em></h1>
      <p>İş süreçlerinizi sadeleştiriyor, risklerinizi değerlendiriyor ve satışlarınızı büyütmek için sizinle birlikte çalışıyoruz.</p>
      <Link>Görüşme talep edin</Link>
    </div>
  </section>;
}
function Editorial(){
  return <section className={s.editorial}>
    <div><h1>İşiniz nerede<br/><em>yavaşlıyor?</em></h1>
    <div><p>Satışta, operasyonlarda ve dijital süreçlerde işinizi yavaşlatan adımları birlikte belirleyelim.</p><Link to="hizmetler">Hizmetlerimizi inceleyin</Link></div></div>
    <figure><Photo id={1} hero alt="Gökyüzüne doğru yükselen cam cepheler"/></figure>
  </section>;
}
function Services({theme}:{theme:string}){
  const [active,set] = useState(0);
  const [title,body,image,alt] = services[active];
  return <section id="hizmetler" className={s.services}>
    <h2>{theme==="a"?"Uzmanlık alanlarımız":theme==="b"?"Nasıl yardımcı olabiliriz?":"Hizmetlerimiz"}</h2>
    <div className={s.catalog}>
      <div className={s.index}>
        {services.map(([name],i)=><button key={name} aria-pressed={active===i} onClick={()=>set(i)}>
          <small>0{i+1}</small>{name}<Arrow angle={active===i?0:-45}/>
        </button>)}
      </div>
      <article aria-live="polite">
        <figure key={image}><Photo id={image} alt={alt}/></figure>
        <div><h3>{title}</h3><p>{body}</p>
        <a href={'mailto:'+contact+'?subject='+encodeURIComponent(title)}>Bilgi isteyin <Arrow angle={-45}/></a></div>
      </article>
    </div>
  </section>;
}
export default function Preview({theme,serif}:{theme:"a"|"b"|"c";serif?:string}){
  const [open,toggle] = useState(false);
  return <div lang="tr" id="baslangic" className={s.root+' '+s[theme]} style={{"--serif":serif} as CSSProperties} onKeyDown={e=>{if(e.key==="Escape")toggle(false)}}>
    <a className={s.skip} href="#icerik">İçeriğe geç</a>
    <header onClick={e=>{if((e.target as Element).closest("a"))toggle(false)}}>
      <a href="#baslangic"><Image src="/previews/logo.webp" unoptimized priority alt="7G Partners" width={134} height={67}/></a>
      <nav id="menu" aria-label="Ana menü" data-open={open}>
        <a href="#baslangic">Ana Sayfa</a><a href="#hizmetler">Hizmetlerimiz</a><a href="#hakkimizda">Hakkımızda</a>
      </nav>
      <a href="#iletisim">İletişim <Arrow angle={-45}/></a>
      <button aria-expanded={open} aria-controls="menu" aria-label={open?"Menüyü kapat":"Menüyü aç"} onClick={()=>toggle(!open)}><i/><i/></button>
    </header>
    <main id="icerik">
      {theme==="a"?<Prestige/>:theme==="b"?<Editorial/>:<Cinema/>}
      <Services theme={theme}/>
      <section id="hakkimizda" className={s.about}>
        <figure><Photo id={theme==="b"?0:5} alt={theme==="b"?"Galata Kulesi":"Aydınlık bir toplantı alanı"}/></figure>
        <div><span className={s.label}>Hakkımızda</span>
        <h2>7G Partners</h2>
        <p>Dr. Levent Gün tarafından kurulan 7G Partners, İstanbul merkezli bir danışmanlık şirketidir.</p>
        <p>Satın almadan satışa, finansmandan risk yönetimine kadar işinizin farklı alanlarını birlikte değerlendiriyoruz. Önceliğimiz maliyetlerinizi düşürmek ve verimliliğinizi artırmak.</p>
        <Link>Bize ulaşın</Link></div>
      </section>
    </main>
    <footer id="iletisim">
      <span className={s.label}>İletişim</span>
      <h2>Birlikte konuşalım.</h2>
      <div><div><a href={'mailto:'+contact}>{contact} <Arrow angle={-45}/></a><a href="tel:+905054461248">+90 505 446 12 48</a></div>
      <address>Reşitpaşa Mah. Posta Yolu Cad. No. 17A<br/>34467 Emirgan, Sarıyer / İstanbul</address></div>
      <div><small>© 7G Partners</small><a href="#baslangic">Başa dön <Arrow angle={-90}/></a></div>
    </footer>
  </div>;
}
