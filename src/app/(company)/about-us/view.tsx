import {Shell,Photo} from "../shared";
import {Arrow} from "../../Site";
import s from "../editorial.module.css";
export default function About({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.about}>
      <Photo id={7} hero alt={en ? "Galata Tower and the Istanbul skyline" : "Galata Kulesi ve İstanbul silüeti"}/>
      <div><small>{en ? "About us" : "Hakkımızda"}</small><h1>7G Partners<span>.</span></h1>
      <p>{en ? "Dr. Levent Gün founded 7G Partners in Istanbul." : "İstanbul merkezli danışmanlık şirketimiz, Dr. Levent Gün tarafından kuruldu."}</p></div>
    </section>
    <section className={s.profile}>
      <div><small>{en ? "Our approach" : "Yaklaşımımız"}</small><h2>{en ? "Seeing the whole picture" : "İşin bütününü görmek"}<span>.</span></h2></div>
      <div><p>{en ? "A sales decision affects purchasing plans and cash flow. We look at how these decisions travel through your business." : "Bir satış kararı, satın alma planını ve nakit akışını da etkiler. Bu yüzden iş süreçlerini birbirleriyle olan bağlantıları üzerinden değerlendiriyoruz."}</p>
      <p>{en ? "We advise companies on digital transformation, procurement, sales and business development, finance and investment, and strategic risk management. We also advise individuals on insurance and real estate." : "Dijital dönüşüm, satın alma, satış ve iş geliştirme, finans ve yatırım ile stratejik risk yönetimi alanlarında şirketlere danışmanlık veriyoruz. Sigorta ve gayrimenkul alanlarında bireylerle de çalışıyoruz."}</p>
      <a href={en?"/en/services":"/our-services"}>{en ? "Explore our services" : "Hizmetlerimizi inceleyin"} <Arrow/></a></div>
    </section>
    <div className={s.office}><Photo id="scene-2"/></div>
  </Shell>;
}
