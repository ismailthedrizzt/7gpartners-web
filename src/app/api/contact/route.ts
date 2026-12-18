import {createHmac} from "node:crypto";
import nodemailer from "nodemailer";
import {services} from "../../services";
import {nameFor} from "../../routes";

export const runtime="nodejs";
export const maxDuration=30;
const limit=12_288;
const windowSeconds=900;
const local=new Map<string,{until:number,count:number}>();

async function allow(key:string,max:number){
 const url=process.env.UPSTASH_REDIS_REST_URL;
 const token=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(url && token && url.startsWith("https://")){
   const script="local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
   const r=await fetch(url,{method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(3000),
     headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
     body:JSON.stringify(["EVAL",script,"1","7g:mail:"+key,String(windowSeconds)])});
   if(!r.ok)throw new Error();
   const {result}=await r.json();
   if(!Number.isInteger(result))throw new Error();
   return result<=max;
 }
 if(process.env.VERCEL || process.env.NODE_ENV==="production" && process.env.CONTACT_LOCAL_TEST!=="1") throw new Error();
 const now=Date.now();
 for(const [id,x] of local)if(x.until<now)local.delete(id);
 const item=local.get(key)??{until:now+windowSeconds*1000,count:0};
 local.set(key,item);
 return ++item.count<=max;
}

async function read(req:Request){
 const reader=req.body?.getReader();
 if(!reader)throw new Error();
 const chunks:Uint8Array[]=[];
 let size=0;
 for(;;){
   const {value,done}=await reader.read();
   if(done)break;
   size+=value.byteLength;
   if(size>limit){await reader.cancel();throw new Error()}
   chunks.push(value);
 }
 return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
const address=/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/;
export async function POST(req:Request){
 const respond=(status:number)=>Response.json({ok:status===200},{status,headers:{"Cache-Control":"no-store",...(status===429?{"Retry-After":String(windowSeconds)}:{})}});
 const origin=req.headers.get("origin");
 if(!origin||!["https://"+req.headers.get("host"),...(!process.env.VERCEL?["http://"+req.headers.get("host")]:[])].includes(origin))return respond(403);
 if(req.headers.get("content-type")?.split(";")[0]!=="application/json")return respond(415);
 if(Number(req.headers.get("content-length"))>limit)return respond(413);
 const body=await read(req).catch(()=>null);
 if(!body||typeof body!=="object"||body.website||!Number.isSafeInteger(body.started)||Date.now()-body.started<1500||Date.now()-body.started>86400000)return respond(400);
 const field=(key:string)=>typeof body[key]==="string"?body[key].trim():"";
 const name=field("name"),email=field("email"),message=field("message");
 const index=services.findIndex(s=>s.slug===body.topic);
 if((index<0&&body.topic!=="general")||name.length<2||name.length>100||/[\r\n\x00]/.test(name)||
    !address.test(email)||email.length>254||message.length<10||message.length>3000||message.includes("\x00")||typeof body.en!=="boolean")return respond(400);
 const {SMTP_HOST:host,SMTP_USER:user,SMTP_PASS:pass,CONTACT_FROM:from,CONTACT_TO:to,RATE_LIMIT_SECRET:secret}=process.env;
 const test=!process.env.VERCEL&&process.env.CONTACT_LOCAL_TEST==="1"&&host==="127.0.0.1";
 const port=Number(process.env.SMTP_PORT||587);
 if(!host||!from||!to||!address.test(from)||!address.test(to)||!secret||secret.length<32||(!test&&(!user||!pass||![465,587].includes(port))))return respond(503);
 const ip=process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim():"local";
 if(!ip)return respond(503);
 const digest=(value:string)=>createHmac("sha256",secret).update(value).digest("hex");
 try{
   if(!await allow(digest("ip:"+ip),5)||!await allow(digest("address:"+email.toLowerCase()),3)||!await allow("global",60))return respond(429);
   const topic=index<0?(body.en?"General enquiry":"Genel bilgi"):nameFor(index+4,body.en);
   const transport=nodemailer.createTransport({host,port,secure:port===465,requireTLS:!test,
     ...(test?{ignoreTLS:true}:{auth:{user,pass}}),connectionTimeout:5000,greetingTimeout:5000,socketTimeout:8000,
     disableFileAccess:true,disableUrlAccess:true});
   const result=await transport.sendMail({from,to,replyTo:{name:"",address:email},subject:"7G Partners | "+topic,
     text:[name,email,topic,body.en?"EN":"TR","",message].join("\n")});
   return respond(result.accepted.length?200:502);
 }catch{return respond(503)}
}
