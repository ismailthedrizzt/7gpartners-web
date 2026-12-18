import {Shell} from "../shared";
import Directory from "./Directory";
import s from "../editorial.module.css";
export default function Services({en}:{en:boolean}){
  return <Shell en={en}>
    <section className={s.directory}>
      <h1>{en ? "Services" : "Hizmetler"}<span>.</span></h1>
      <Directory en={en}/>
    </section>
  </Shell>;
}
