import {Shell,Photo} from "../shared";
import {Arrow,Orbit} from "../../Site";
import {Suspense} from "react";
import Enquiry from "./Enquiry";
import s from "../editorial.module.css";
export default function Contact({en}:{en:boolean}){
  return <Shell contact en={en}>
    <section className={s.contact}>
      <div><small><Orbit/>{en ? "Contact" : "İletişim"}</small><h1>{en ? "Let’s" : "Birlikte"}<br/>{en ? "talk" : "konuşalım"}<span>.</span></h1>
        <a href="tel:+905054461248">+90 505 446 12 48 <Arrow/></a>
        <a href="#enquiry">info@7gpartners.com <Arrow/></a>
        <Suspense fallback={null}><Enquiry en={en}/></Suspense>
      </div>
      <div><Photo id={4} hero alt={en ? "Istanbul at dusk" : "Akşam ışığında İstanbul"}/>
        <address>Reşitpaşa Mah. Posta Yolu Cad. No. 17A<br/>34467 Emirgan, Sarıyer / İstanbul</address>
        <a href="https://www.google.com/maps/search/?api=1&query=Re%C5%9Fitpa%C5%9Fa+Mah.+Posta+Yolu+Cad.+No.+17A+Sar%C4%B1yer+%C4%B0stanbul">{en ? "Find on the map" : "Haritada ara"} <Arrow/></a>
      </div>
    </section>
  </Shell>;
}
