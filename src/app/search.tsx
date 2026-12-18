import type { Metadata } from "next";
import {pages,pathFor,nameFor,origin} from "./routes";
export function meta(i:number,en:boolean):Metadata{
  const row=pages[i], name=nameFor(i,en), description=row[en?5:4];
  const title=name+" | 7G Partners", url=pathFor(i,en),images=["/"+row[6]+".webp"];
  return {metadataBase:new URL(origin),title,description,
    alternates:{canonical:url,languages:{tr:row[0],en:row[1],"x-default":row[0]}},
    openGraph:{type:"website",title,description,images,url,locale:en?"en_GB":"tr_TR",siteName:"7G Partners"},
    twitter:{card:"summary_large_image",title,description,images}};
}
export function Schema({i,en}:{i:number;en:boolean}){
 const url=origin+pathFor(i,en),org={"@id":origin+"/#organization"};
 const graph=[{"@type":"Organization",...org,name:"7G Partners",url:origin,logo:origin+"/previews/logo.webp",email:"info@7gpartners.com",telephone:"+905054461248",address:{"@type":"PostalAddress",streetAddress:"Reşitpaşa Mah. Posta Yolu Cad. No. 17A",postalCode:"34467",addressLocality:"Sarıyer",addressRegion:"İstanbul",addressCountry:"TR"}},
 {"@type":i===1?"AboutPage":i===3?"ContactPage":"WebPage",url,name:nameFor(i,en),inLanguage:en?"en":"tr",publisher:org,...(i>=4&&i<=7?{mainEntity:{"@type":"Service",name:nameFor(i,en),provider:org,url}}:{})}];
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
