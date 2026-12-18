import {Shell,Photo,Kicker,NextService} from "../../shared";
import {Arrow} from "../../../Site";
import s from "../../editorial.module.css";
export default function Digital({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.digital}>
      <div><Kicker en={en} index={1}/><h1>{en ? "Digital" : "Dijital"}<br/>{en ? "Transformation" : "Dönüşüm"}<span>.</span></h1>
      <p>{en ? "When an order comes in, how do sales, inventory and accounting records change?" : "Bir sipariş geldiğinde satış, stok ve muhasebe kayıtları nasıl güncelleniyor?"}</p>
      <a href="#entegrasyon">{en ? "See the workflow" : "İş akışını inceleyin"} <Arrow angle={90}/></a></div>
      <Photo id="scene-14" hero alt={en ? "Circuit board detail" : "Elektronik devre kartı ayrıntısı"}/>
    </section>
    <section id="entegrasyon" className={s.flow}>
      <small>{en ? "Example workflow" : "Örnek iş akışı"}</small>
      <h2>{en ? "From order to accounts" : "Siparişten muhasebeye"}</h2>
      <div><h3>{en ? "Sales" : "Satış"}</h3><Arrow angle={0}/><h3>{en ? "Inventory" : "Stok"}</h3><Arrow angle={0}/><h3>{en ? "Accounting" : "Muhasebe"}</h3></div>
      <Photo id="scene-6" alt={en ? "Stock moving through a warehouse" : "Depoda ürünlerin stok raflarına dağılımı"}/>
      <p>{en ? "Re-entering a sales order in the warehouse and accounts department takes time. We trace data between applications to find duplicated work." : "Satış ekibinin girdiği bir siparişi depoda ve muhasebede yeniden kaydetmek zaman alır. Uygulamalar arasındaki veri akışını inceleyip tekrar eden adımları belirliyoruz."}</p>
      <p>{en ? "We connect purchasing, customer management, e-commerce and project management applications. We also develop software to fit your existing systems." : "Satın alma, müşteri ilişkileri, e-ticaret ve proje yönetimi uygulamalarını bir araya getiriyor, ihtiyaç duyduğunuz yazılımları geliştirerek mevcut sistemlerinize bağlıyoruz."}</p>
    </section>
    <NextService en={en} index={1}/>
  </Shell>;
}
