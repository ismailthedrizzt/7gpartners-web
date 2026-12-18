"use client";
import {useSearchParams} from "next/navigation";
import {useState,useEffect,useRef, type FormEvent} from "react";
import {services} from "../../services";
import {nameFor,pathFor} from "../../routes";
import {Arrow} from "../../Site";
import s from "../editorial.module.css";

export default function Enquiry({en}:{en:boolean}){
 const params=useSearchParams();
 const [topic,setTopic]=useState(()=>services.find(a=>a.slug===params.get("konu"))?.slug ?? "general");
 const [status,setStatus]=useState("idle");
 const start=useRef(0);
 useEffect(()=>{start.current=Date.now()},[]);
 const text=(tr:string,english:string)=>en?english:tr;
 const pending=status==="sending";
 async function submit(event:FormEvent<HTMLFormElement>){
   event.preventDefault();
   if(pending)return;
   const form=event.currentTarget;
   const data=Object.fromEntries(new FormData(form));
   setStatus("sending");
   try{
     const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({...data,topic,en,started:start.current}),signal:AbortSignal.timeout(25000)});
     if(res.ok && (await res.json()).ok){form.reset();setStatus("sent");start.current=Date.now()}
     else setStatus(res.status===429?"slow":res.status===400?"invalid":"failed");
   }catch{setStatus("failed")}
 }
 const feedback:Record<string,string>={
   sent:text("Mesajınız gönderildi. Teşekkür ederiz.","Your enquiry has been sent. Thank you."),
   slow:text("Gönderim sınırına ulaştınız. Lütfen 15 dakika sonra tekrar deneyin.","Too many attempts. Please try again in 15 minutes."),
   invalid:text("Lütfen alanları kontrol edin ve birkaç saniye sonra tekrar deneyin.","Check your details and try again in a few seconds."),
   failed:text("Gönderim doğrulanamadı. Lütfen +90 505 446 12 48 numarasını arayın veya info@7gpartners.com adresine yazın.","We could not confirm delivery. Please call +90 505 446 12 48 or email info@7gpartners.com.")
 };
 return <form id="enquiry" className={s.enquiry} onSubmit={submit} onChange={()=>{if(!pending)setStatus("idle")}}>
   <fieldset disabled={pending}>
   <label>{text("Görüşme konusu","Enquiry topic")}
    <select name="topic" value={topic} onChange={e=>{
      const value=e.target.value;setTopic(value);const url=new URL(location.href);
      url.searchParams.set("konu",value);window.history.replaceState(null,"",url);
    }}>
    <option value="general">{text("Genel bilgi","General enquiry")}</option>
    {services.map((a,i)=><option key={a.slug} value={a.slug}>{nameFor(i+4,en)}</option>)}
    </select>
   </label>
   <label>{text("Adınız ve soyadınız","Full name")}<input name="name" required minLength={2} maxLength={100} autoComplete="name"/></label>
   <label>{text("E-posta adresiniz","Email address")}<input type="email" name="email" required maxLength={254} autoComplete="email"/></label>
   <label>{text("Mesajınız","Message")}<textarea name="message" required rows={4} minLength={10} maxLength={3000}/></label>
   <div hidden><label>Website<input name="website" autoComplete="off" tabIndex={-1}/></label></div>
   <p>{text("Tüm alanlar zorunludur. Lütfen hassas bilgi paylaşmayın.","All fields are required. Please omit sensitive information.")} <a href={pathFor(8,en)}>{nameFor(8,en)}</a></p>
   <button type="submit" className={s.button}>{pending?text("Gönderiliyor…","Sending…"):text("Mesajı gönder","Send enquiry")} <Arrow/></button>
   </fieldset>
   <p role="status" aria-live="polite">{feedback[status]}</p>
 </form>;
}
