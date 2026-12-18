const {SMTPServer}=require('smtp-server'),{chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict');
const messages=[];
const smtp=new SMTPServer({disabledCommands:['AUTH','STARTTLS'],onData(stream,session,done){
 let data="";stream.on("data",c=>data+=c);stream.on("end",()=>{messages.push(data);done()})
}});
const base='http://127.0.0.1:3012';
(async()=>{
 await new Promise(resolve=>smtp.listen(25251,'127.0.0.1',resolve));
 const app=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','3012'],{windowsHide:true,env:{...process.env,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:'',SMTP_HOST:'127.0.0.1',SMTP_PORT:'25251',CONTACT_LOCAL_TEST:'1',CONTACT_FROM:'site@example.invalid',CONTACT_TO:'sink@example.invalid',RATE_LIMIT_SECRET:require('crypto').randomBytes(32).toString('hex')}});
 let b;
 try{
  for(let i=0;i<90;i++){if(await fetch(base).then(r=>r.ok).catch(()=>false))break;await new Promise(res=>setTimeout(res,1000))}
  b=await chromium.launch({channel:'chrome'});let p=await b.newPage();p.setDefaultTimeout(35000);
  for(let [i,path] of ['/contactus','/en/contact'].entries()){
   await p.goto(base+path+'?konu=sigorta');await p.waitForSelector('select');assert.equal(await p.locator('select').inputValue(),'sigorta');
   assert(!await p.locator('form').evaluate(f=>f.checkValidity()));
   await p.fill('[name=name]','Local Test');await p.fill('[name=email]','example'+i+'@example.invalid');await p.fill('textarea','Local verification only');await p.waitForTimeout(1800);
   const response=p.waitForResponse(r=>r.url().endsWith('/api/contact'));
   await p.locator('button[type=submit]').click();let res=await response;console.log(path,res.status());assert.equal(res.status(),200);
   await p.locator('form [role=status]').filter({hasText:/sent|gönderildi/}).waitFor();
  }
  assert(messages.length===2&&messages.every(m=>m.includes('Local verification only')&&m.includes('Reply-To:')));
  let data={name:"Test User",email:"test@example.invalid",topic:"general",message:"Local verification only",started:Date.now()-5000,en:true};
  let post=async (extra={},origin=base)=> (await fetch(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({...data,...extra})})).status;
  for(const extra of [{email:"x"},{email:"x@example.invalid\r\nBcc:a@b.test"},{topic:'other'},{started:0},{website:'spam'},{message:'short'}])assert.equal(await post(extra),400);
  assert.equal(await post({},'https://example.invalid'),403);
  assert.equal(await post({message:'a'.repeat(13000)}),413);
  for(let i=0;i<3;i++)assert.equal(await post(),200);
  assert.equal(await post(),429);assert.equal(messages.length,5);
  console.log('PASS two forms, five loopback deliveries, validation, origin, bot, size and throttle');
 }finally{if(b)await b.close();app.kill();smtp.close()}
})().catch(e=>{console.log(e.message);process.exitCode=1})
