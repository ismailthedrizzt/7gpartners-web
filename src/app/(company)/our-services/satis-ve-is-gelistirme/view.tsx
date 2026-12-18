import {Shell,Photo,Kicker,NextService} from "../../shared";

import s from "../../editorial.module.css";
export default function Sales({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.sales}>
      <Photo id={0} hero alt={en ? "Port cranes and a cargo ship" : "Liman vinçleri ve yük gemisi"}/>
      <div><Kicker en={en} index={0}/><h1>{en ? "Sales and" : "Satış ve"}<br/>{en ? "Business Development" : "İş Geliştirme"}<span>.</span></h1>
      <p>{en ? "Where do you lose potential customers between first contact and a confirmed order?" : "İlk temastan siparişe kadar müşteriyi hangi aşamada kaybediyorsunuz?"}</p><a href="#plan" className={s.jump}>{en ? "View the action plan ↓" : "Eylem planına geç ↓"}</a></div>
    </section>
    <section id="plan" className={s.plan}>
      <div><small>{en ? "Sales process" : "Satış süreci"}</small><h2>{en ? "90-day" : "90 günlük"} <br/>{en ? "action plan" : "eylem planı"}</h2></div>
      <ol>
        <li><h3>{en ? "Sales team and process review" : "Satış ekibi ve süreç analizi"}</h3><p>{en ? "We follow leads through to proposals and orders to identify where deals slow down." : "Potansiyel müşterilerin teklife, tekliflerin satışa dönüşme aşamalarını inceliyor ve sürecin nerede yavaşladığını belirliyoruz."}</p></li>
        <li><h3>{en ? "Channels and proposals" : "Kanal ve teklif stratejisi"}</h3><p>{en ? "We assess dealers, distributors and partnerships for reaching consumers and businesses. We review pricing alongside the way your team prepares proposals." : "Bireysel ve kurumsal müşterilere ulaşmak için bayi, distribütör ve iş ortaklığı seçeneklerini değerlendiriyoruz. Fiyatlandırmayı teklif süreciyle birlikte ele alıyoruz."}</p></li>
        <li><h3>{en ? "Targets and follow-up" : "Hedefler ve takip"}</h3><p>{en ? "We set targets for acquiring customers and growing revenue from existing accounts, then put the measures into a 90-day action plan." : "Yeni müşteri kazanımı ve mevcut müşterilerden elde edilen ciro için hedefler belirliyor, satış göstergelerini 90 günlük bir planda topluyoruz."}</p></li>
      </ol>
    </section>
    <NextService en={en} index={0}/>
  </Shell>;
}
