"use client";
import {useSearchParams} from "next/navigation";
import {services} from "../../services";
import {nameFor} from "../../routes";
import {Arrow} from "../../Site";

export default function WhatsApp({en}:{en:boolean}) {
  const slug = useSearchParams().get("konu");
  const index = services.findIndex(service => service.slug === slug);
  const topic = index >= 0 ? nameFor(index + 4, en) : en ? "your services" : "hizmetleriniz";
  const message = en
    ? "Hello, I would like more information about " + topic + "."
    : "Merhaba, " + topic + " hakkında bilgi almak istiyorum.";
  return <a id="enquiry" href={"https://wa.me/905054461248?text=" + encodeURIComponent(message)}
    target="_blank" rel="noopener noreferrer">
    {en ? "Chat on WhatsApp" : "WhatsApp’tan yazın"} <Arrow/>
  </a>;
}
