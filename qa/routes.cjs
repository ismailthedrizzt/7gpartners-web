const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const routes=[["/","/en"],["/about-us","/en/about-us"],["/our-services","/en/services"],["/contactus","/en/contact"],["/our-services/satis-ve-is-gelistirme","/en/services/sales-and-business-development"],["/our-services/dijital-donusum","/en/services/digital-transformation"],["/our-services/sigorta","/en/services/insurance"],["/our-services/gayrimenkul","/en/services/real-estate"],["/kvkk","/en/kvkk"],["/privacy","/en/privacy"],["/cookies","/en/cookies"]];
const base=process.argv[2]||'http://127.0.0.1:3000';
const err=[];
(async()=>{
 const b=await chromium.launch({channel:"chrome",args:['--disable-gpu']});
 try{
 const page=await b.newPage({reducedMotion:'reduce',hasTouch:true});
 page.setDefaultTimeout(30000);
 page.on('pageerror',e=>err.push(e.message.slice(0,120)));
 page.on('response',r=>{if(r.status()>=400&&r.request().resourceType()==='image')err.push(['image',new URL(r.url()).pathname])});
 const titles=new Set();
 for(const route of routes.flat()){
   const en=route==='/en'||route.startsWith('/en/');
   await page.setViewportSize({width:1440,height:900});
   const res=await page.goto(base+route,{waitUntil:"load",timeout:90000});
   if(res.status()!==200)throw Error('page '+route+' '+res.status());
   await page.waitForSelector('h1');
   await page.evaluate(async()=>{await document.fonts.ready;scrollTo(0,document.body.scrollHeight)});
   await page.waitForTimeout(250);
   await page.evaluate(()=>scrollTo(0,0));
   const data=await page.evaluate(()=>({title:document.title,lang:document.documentElement.lang,h1:document.querySelectorAll('h1').length,links:[...document.links].map(a=>a.getAttribute("href")),meta:document.querySelector('meta[name=description]')?.content,canonical:document.querySelector('link[rel=canonical]')?.href,alternates:[...document.querySelectorAll('link[hreflang]')].map(a=>a.hreflang),schema:JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].length,og:document.querySelector('meta[property="og:image"]')?.content}));
   if(!data.title||titles.has(data.title)||data.lang!==(en?'en':'tr')||data.h1!==1||!data.meta||!data.schema||!data.og||data.alternates.length<3||data.canonical!=='https://www.7gpartners.com'+route)err.push(['metadata',route,data.title,data.canonical,data.alternates]);
   titles.add(data.title);
   for(const href of data.links){
     const u=new URL(href,base+route);
     if(href.startsWith("mailto:")||u.origin===base&&!routes.flat().includes(u.pathname))err.push(['link',route,href]);
     if(href.startsWith('#')&&!await page.locator(href).count())err.push(['anchor',route,href])
   }
   for(const width of [1440,1024,820,768,390,360,320]){
    await page.setViewportSize({width,height:width>800?900:844});
    const over=await page.evaluate(()=>Math.max(document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('h1,h2,header')].map(el=>el.scrollWidth-el.clientWidth)));
    if(over>2)err.push(['overflow',route,width,over]);
   }

   // Production CSP blocks inline test scripts. Evaluate through the test driver.
   if(!await page.evaluate(()=>!!window.axe))await page.evaluate(require('node:fs').readFileSync(require.resolve('axe-core/axe.min.js'),'utf8'));
   for(const viewport of [1440,390]){await page.setViewportSize({width:viewport,height:844});let report=await page.evaluate(async()=>{const a=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return a.violations.map(v=>[v.id,v.nodes[0]?.target])});
   if(report.length)err.push(['axe',route,viewport,report]);}
   await page.locator('header button').tap();await page.locator('header nav').waitFor();await page.keyboard.press('Escape');
   assert.equal(await page.locator('header button').getAttribute('aria-expanded'),'false');
   if(routes.slice(4,8).flat().includes(route)){
     await page.locator('aside a').first().click();await page.waitForSelector('select');const sel=await page.locator('select').inputValue();assert.equal(sel,new URL(page.url()).searchParams.get("konu"));
     await page.locator('header [hreflang]').click();await page.waitForSelector('select');assert.equal(await page.locator('select').inputValue(),sel);
   }
   console.log(route,'checked',err.length);
 }
 for(const path of ['/sitemap.xml','/robots.txt','/favicon.ico']){let r=await page.request.get(base+path);assert.equal(r.status(),200);if(path==='/sitemap.xml'){const xml=await r.text();assert.equal((xml.match(/<loc>/g)||[]).length,22);assert(!xml.includes("concept-"))}}
 for(const p of ['a','b','c'])assert.equal((await page.request.get(base+'/concept-'+p)).status(),404);
 for(const path of ['/iletisim','/hakkimizda','/hizmetler','/gizlilik-politikasi','/en/contactus','/tr/about-us'])assert.equal((await page.request.get(base+path,{maxRedirects:0})).status(),308);
 let bad=await page.request.post(base+'/api/contact',{headers:{Origin:base},data:{}});assert.equal(bad.status(),400);
 console.log('issues',JSON.stringify(err));assert.equal(err.length,0);console.log("PASS");
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1});
