"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./home.module.css";

const turkish = [
  {
    title: "Satış ve İş Geliştirme",
    heading: ["Büyümeye", "yön verin"],
    intro: "Satış sürecinizdeki engelleri belirleyin. Yeni müşterilere ulaşmak için doğru kanalları seçin.",
    detail: "İlk görüşmeden sözleşmeye kadar tekliflerin nerede beklediğini inceliyoruz. Ekibinizle birlikte fiyatlandırmayı, satış kanallarını ve hedefleri ele alıp 90 günlük bir çalışma planı hazırlıyoruz.",
    hero: "/previews/7", photo: "0",
  },
  {
    title: "Dijital Dönüşüm",
    heading: ["Süreçleri", "birleştirin"],
    intro: "Satış, stok ve muhasebe ekipleriniz aynı verilerle çalışsın. Siparişin her aşamasını tek ekrandan izleyin.",
    detail: "İş akışlarınızı inceleyerek hangi uygulamaların birlikte çalışması gerektiğini belirliyoruz. Satın alma, e-ticaret ve müşteri yönetimi gibi alanlarda mevcut sistemlerinize yeni yazılımlar entegre ediyoruz.",
    hero: "/editorial/scene-14", photo: "scene-6",
  },
  {
    title: "Sigorta ve Risk",
    heading: ["Riskleri", "öngörün"],
    intro: "Mevcut poliçeleriniz hangi riskleri karşılıyor? Teminatlarınızdaki eksikleri birlikte inceleyelim.",
    detail: "Bireysel ve kurumsal sigorta ihtiyaçlarınızı mevcut poliçelerinizle karşılaştırıyoruz. Sağlıktan iş durmasına kadar farklı riskler için teminat kapsamını ve prim maliyetini birlikte değerlendiriyoruz.",
    hero: "/editorial/scene-3", photo: "5",
  },
  {
    title: "Gayrimenkul",
    heading: ["Değeri", "keşfedin"],
    intro: "Alım ve satım kararlarınızda bölgedeki benzer gayrimenkullerin gerçekleşen satış fiyatlarını karşılaştırın.",
    detail: "Alıcı ve satıcılara fiyat değerlendirmesinden devir işlemlerine kadar eşlik ediyoruz. Pazarlık, kredi ve tapu süreçlerini sizinle birlikte takip ediyoruz.",
    hero: "/previews/0", photo: "1",
  },
];
import {Header, Footer, Arrow, Orbit} from "./Site";
import {pathFor} from "./routes";
import {services} from "./services";

const english = [
  {...turkish[0],title:"Sales and Business Development",heading:["Give growth","direction"],intro:"Find out where sales slow down. Choose the right channels to reach new customers.",detail:"We trace proposals from the first conversation to the signed contract. Together with your team, we review pricing, sales channels and targets to build a 90-day action plan."},
  {...turkish[1],title:"Digital Transformation",heading:["Connect","your teams"],intro:"Give sales, inventory and accounting teams a shared view of each order.",detail:"We review your workflows to identify which applications need to work together. We integrate purchasing, e-commerce and customer management software with your existing systems."},
  {...turkish[2],title:"Insurance and Risk",heading:["Anticipate","risk"],intro:"What do your current policies cover? Let’s identify the gaps together.",detail:"We compare your policies with your personal and business needs, weighing cover against premiums for risks ranging from health to business interruption."},
  {...turkish[3],title:"Real Estate",heading:["Understand","value"],intro:"Compare completed sales of similar properties in your area before buying or selling.",detail:"We advise buyers and sellers on valuation, negotiation, financing and the transfer of title."},
];

function Hero({ select,en }: {en:boolean; select: (value: number) => void }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const areas=en?english:turkish;
  const scene = areas[index];
  function move(step: number) {
    setIndex(previous => (previous + step + areas.length) % areas.length);
  }
  return <section id="baslangic" className={s.hero} aria-label={en ? "Advisory services" : "Danışmanlık alanları"}
    onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}
    onPointerDown={e => { if (e.isPrimary && e.pointerType === "touch") start.current = e.clientX; }}
    onPointerCancel={() => { start.current = null; }}
    onPointerUp={e => {
      if (start.current !== null && Math.abs(e.clientX - start.current) > 64) move(e.clientX < start.current ? 1 : -1);
      start.current = null;
    }}>
    <div className={s.scenery} key={scene.hero}>
      <Image fill alt="" src={`${scene.hero}.webp`} priority fetchPriority="high" sizes="100vw" quality={75}/>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className={s.story} key={index}>
        <span className={s.label}><Orbit/>{scene.title}</span>
        <h1>{scene.heading[0]}<br/>{scene.heading[1]}<span>.</span></h1>
        <p>{scene.intro}</p>
        <a className={s.cta} href={(en?"/en/contact?konu=":"/contactus?konu=")+services[index].slug}>{en ? "Request a meeting" : "Görüşme talep edin"} <Arrow/></a>
      </div>
    </div>
    <div className={s.controls}>
      <button aria-label={en ? "Previous service" : "Önceki hizmet"} onClick={()=>move(-1)}><Arrow angle={180}/></button>
      <button aria-label={en ? "Next service" : "Sonraki hizmet"} onClick={()=>move(1)}><Arrow angle={0}/></button>
      <span>0{index+1}</span><div><i style={{transform:`scaleX(${(index+1)/areas.length})`}}/></div>0{areas.length}
      <a href="#hizmetler" onClick={()=>select(index)}>{en ? "Services" : "Hizmetlerimiz"} <Arrow angle={90}/></a>
    </div>
  </section>;
}

export default function Home({en}:{en:boolean}) {
  const [active, select] = useState(0);
  const areas=en?english:turkish;
  const area = areas[active];
  return <div className={s.home}>
    <a className={s.skip} href="#icerik">{en ? "Skip to content" : "İçeriğe geç"}</a>
    <Header/>
    <main id="icerik">
      <Hero en={en} select={select}/>
      <section id="hizmetler" className={s.services}>
        <div className={s.list}>
          <h2 className={s.label}>{en ? "Services" : "Hizmetlerimiz"}</h2>
          {areas.map((item, i) => <div className={s.row} key={item.title}>
            <h3><button onClick={()=>select(i)} aria-expanded={active===i} aria-disabled={active===i} aria-controls={"bilgi-"+i}>
              <small>0{i+1}</small>{item.title}<Arrow angle={active===i?90:0}/>
            </button></h3>
            <div id={"bilgi-"+i} hidden={active!==i}>
              <p>{item.detail}</p>
              <a href={pathFor(i+4,en)}>{en ? "Explore this service" : "Hizmeti inceleyin"} <Arrow/></a>
            </div>
          </div>)}
        </div>
        <figure key={area.photo}><Image src={`/editorial/${area.photo}.webp`} fill fetchPriority="low" sizes="(max-width: 800px) 90vw, 42vw" alt=""/></figure>
      </section>
      <section className={s.about} id="hakkimizda">
        <figure><Image src="/previews/0.webp" alt={en ? "Galata Tower and the Istanbul skyline" : "Galata Kulesi ve İstanbul silüeti"} fill fetchPriority="low" sizes="(max-width: 800px) 100vw, 45vw"/></figure>
        <div>
          <span className={s.label}>{en ? "About us" : "Hakkımızda"}</span>
          <h2>7G Partners</h2>
          <p>{en ? "Founded by Dr. Levent Gün, 7G Partners is a consultancy based in Istanbul." : "Dr. Levent Gün tarafından kurulan 7G Partners, İstanbul merkezli bir danışmanlık şirketidir."}</p>
          <p>{en ? "How does a new order affect your inventory? When does payment reach your account? We examine how sales, purchasing and finance work together." : "Satış ekibinizin aldığı bir sipariş stok kayıtlarına nasıl yansıyor? Tahsilat ne zaman nakit akışınıza giriyor? İşinizi değerlendirirken satın alma, satış ve finans süreçleri arasındaki bu bağlantıları inceliyoruz."}</p>
          <a href={en?"/en/about-us":"/about-us"}>{en ? "More about us" : "Hakkımızda daha fazla bilgi"} <Arrow/></a>
        </div>
      </section>
    </main>
    <Footer/>
  </div>;
}
