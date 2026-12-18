"use client";
import {useState} from "react";
import Image from "next/image";
import {pathFor,nameFor} from "../../routes";
import {services} from "../../services";
import {Arrow} from "../../Site";
import s from "../editorial.module.css";

const captions = ["Satış kanalları, fiyatlandırma ve teklif süreci","İş uygulamaları ve sistem entegrasyonu","Bireysel ve kurumsal teminat analizi","Alım, satım ve devir işlemleri"];
export default function Directory({en}:{en:boolean}){
  const english=["Sales channels, pricing and proposals","Business applications and systems integration","Personal and corporate insurance reviews","Buying, selling and transferring property"];
  const [selected,select] = useState(0);
  return <div className={s.index}>
    {services.map(({slug,name,image},i)=>
      <a key={slug} href={pathFor(4+i,en)} data-current={selected===i}
        onFocus={()=>select(i)} onMouseEnter={()=>select(i)}>
        <small>0{i+1}</small>
        <figure><Image src={"/editorial/"+image+".webp"} fill alt="" priority={i===0} sizes="(max-width: 800px) 90vw, 40vw"/></figure>
        <div><h2>{en?nameFor(4+i,true):name}</h2><p>{en?english[i]:captions[i]}</p></div><Arrow/>
      </a>)}
  </div>;
}
