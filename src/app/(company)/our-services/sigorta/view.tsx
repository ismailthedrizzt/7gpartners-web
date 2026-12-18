import {Shell,Photo,Kicker,NextService} from "../../shared";
import {Arrow} from "../../../Site";
import s from "../../editorial.module.css";
export default function Risk({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.risk}>
      <Kicker en={en} index={2}/><h1>{en ? "Insurance and" : "Sigorta ve"}<br/>{en ? "Risk Management" : "Risk Yönetimi"}<span>.</span></h1>
      <p>{en ? "Which risks do your policies cover? We compare premiums with cover to identify gaps and unnecessary costs." : "Mevcut poliçeleriniz hangi riskleri karşılıyor? Teminatları ve primleri birlikte inceleyerek eksikleri ve gereksiz maliyetleri belirliyoruz."}</p>
      <Photo id={5} hero alt={en ? "Technician working with industrial equipment" : "Üretim ekipmanıyla çalışan bir uzman"}/>
    </section>
    <section className={s.cover}>
      <h2>{en ? "Your risk profile" : "Risk haritanız"}<span>.</span></h2>
      <div>
        <details open><summary>{en ? "Personal risks" : "Bireysel riskler"} <Arrow angle={90}/></summary><p>{en ? "We review health, life and supplementary health policies alongside home, motor and personal accident cover. We also consider the effect of lost income on your family." : "Sağlık, hayat ve tamamlayıcı sağlık sigortalarıyla birlikte konut, araç ve ferdi kaza teminatlarını inceliyoruz. Gelir kaybının aileniz üzerindeki etkisini de değerlendiriyoruz."}</p></details>
        <details><summary>{en ? "Business risks" : "Kurumsal riskler"} <Arrow angle={90}/></summary><p>{en ? "We review cover for fire, earthquake, equipment breakdown and business interruption. Our assessment also covers liability, employee health, cyber risks and data security." : "Yangın, deprem, makine kırılması ve iş durması risklerine karşı mevcut teminatları inceliyoruz. Sorumluluk, çalışan sağlığı, siber riskler ve veri güvenliği de değerlendirme kapsamında."}</p></details>
      </div>
    </section>
    <NextService en={en} index={2}/>
  </Shell>;
}
