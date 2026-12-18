import { Source_Serif_4 } from "next/font/google";
import {Shell,Photo,Kicker,NextService} from "../../shared";

import s from "../../editorial.module.css";
const serif = Source_Serif_4({variable:"--property-serif",subsets:["latin","latin-ext"],style:"italic",weight:"400"});
export default function Property({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.estate+" "+serif.variable}>
      <Kicker en={en} index={3}/>
      <h1>{en ? "Real Estate" : "Gayrimenkul"}<br/><em>{en ? "Advisory" : "Danışmanlığı"}</em><span>.</span></h1>
      <Photo id={1} hero alt={en ? "Daylit home with an open staircase" : "Doğal ışık alan, iç merdivenli konut"}/>
    </section>
    <section className={s.property}>
      <Photo id={6} alt={en ? "Exterior of a contemporary home" : "Modern bir konutun dış cephesi"}/>
      <div><small>{en ? "Buying and selling" : "Alım ve satım"}</small>
        <h2>{en ? "What determines the sale price?" : "Satış fiyatı nasıl belirlenir?"}</h2>
        <p>{en ? "An asking price can differ from the final sale price. We compare completed transactions involving similar properties." : "İlan fiyatı ile satışın tamamlandığı tutar farklı olabilir. Fiyatı değerlendirirken benzer gayrimenkullerin gerçekleşen satışlarını karşılaştırıyoruz."}</p>
        <p>{en ? "We work with buyers and sellers from negotiation through to transfer of title, following up on financing and registration." : "Alıcı ve satıcılarla pazarlık aşamasından tapu devrine kadar çalışıyor, kredi ve devir işlemlerini takip ediyoruz."}</p>
      </div>
    </section>
    <NextService en={en} index={3}/>
  </Shell>;
}
