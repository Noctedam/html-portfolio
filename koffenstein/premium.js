
'use strict'
const mediaPath=file=>resources[file]||'media/'+file
const premiumNav=[
 ['tervezo','Fotós kaputervező','Színek, panelek és ablakok',0],
 ['valaszto','Kapunyitó-ajánló','Három csomag az Ön kapujához',1],
 ['kalkulator','Árkalkulátor','Tételes ajánlat letölthető PDF-ben',2]
]
function premiumLinks(){
 return premiumNav.map(([path,title,desc,i])=>link(path,`${i===2?'<svg width="40" height="42" viewBox="0 0 42 46" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="3" width="32" height="40" rx="3"/><path d="M11 9h20v7H11z"/><path stroke="#009ba9" stroke-width="3" d="M11 23h4m4 0h4m4 0h4M11 29h4m4 0h4m4 0h4M11 35h4m4 0h4m4 0h4"/></svg>':gate(i)}<span><b>${title}</b><small>${desc}</small></span>`,'row')).join('')
}
function toolPage(title,intro,body){
 return `<div class="page wrap pro"><div class="toolNav">${premiumNav.map(([key,s])=>link(key,s,current===key?'sel':'')).join('')}</div>
 <div class="proHeading"><h1>${title}</h1><p>${intro}</p></div>${body}</div>`
}
const options=(values)=>values.map((s,i)=>[i,s])
const patterns=['Sima panel','Vízszintes bordázat','Kazettás panel']
const glazing=['Ablak nélkül','Felső ablaksor','Oldalsó ablaksor']
const palette=['#393e44','#805032','#94999d','#edece5']
const sampleCorners=()=>[[.401,.354],[.953,.205],[.955,.865],[.401,.802]]
const photoCorners=()=>[[.18,.24],[.82,.24],[.82,.82],[.18,.82]]
const design={image:'',corners:sampleCorners(),pattern:0,glass:0,adjust:false,original:false}
const tiers=['Gazdaságos','Ajánlott','Prémium']
const ideal={type:1,len:4,weight:400,use:1,smart:0,count:8}
const deal={mode:'door',w:2500,h:2125,model:'wolf424',motor:'jim',extras:[],install:true,town:'Kecskemét',km:30,name:'',pack:'',note:''}
const features={
 remote:['További távirányító',9900],
 light:['Jelzőfény',16900],
 wifi:['Telefonos vezérlőmodul',25900],
 keypad:['Kültéri kódzár',34900],
 wall:['Fali nyomógomb',12900]
}
function doorSVG(){
 // Map panel coordinates onto the four corners, including the perspective of the opening.
 const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=design.corners
 const dx=x0-x1+x2-x3,dy=y0-y1+y2-y3
 const det=(x1-x2)*(y3-y2)-(x3-x2)*(y1-y2)
 const g=(dx*(y3-y2)-(x3-x2)*dy)/det, h=((x1-x2)*dy-dx*(y1-y2))/det
 const pt=(u,v)=>[x0+(x1-x0+g*x1)*u+(x3-x0+h*x3)*v,y0+(y1-y0+g*y1)*u+(y3-y0+h*y3)*v].map(c=>(1000*c/(1+g*u+h*v)).toFixed(2)).join(',')
 const shape=(pts,fill,op=1)=>`<polygon points="${pts.map(([u,v])=>pt(u,v)).join(' ')}" fill="${fill}" opacity="${op}"/>`
 const rect=(x,y,w,b,f,op=1)=>shape([[x,y],[x+w,y],[x+w,y+b],[x,y+b]],f,op)
 const black='#050b10',white='#ffffff'
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1000 1000" preserveAspectRatio="none"><defs>
 <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".32"/><stop offset=".2" stop-color="#121719" stop-opacity=".06"/><stop offset=".6" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
 <linearGradient id="shine" x2="1" y2=".5"><stop stop-color="#fff" stop-opacity=".15"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0d131d" stop-opacity=".12"/></linearGradient>
 <linearGradient id="glass" x2=".35" y2="1"><stop stop-color="#91acbc"/><stop offset=".52" stop-color="#526d7b"/><stop offset=".53" stop-color="#263d42"/><stop offset="1" stop-color="#182731"/></linearGradient></defs>`
 s+=rect(0,0,1,1,palette[color])
 const cols=Math.max(3,Math.min(7,Math.round(deal.w/800)))||3
 if(color===1)for(let i=0;i<200;i++)s+=rect(0,i/200,1,.0025,i%3?black:white,.035+.018*Math.sin(i*18))
 for(let i=0;i<5;i++){
  const y=i/5
  s+=rect(0,y,1,.2,'url(#shade)',.4)
  if(design.pattern===1)for(let j=1;j<=4;j++)s+=rect(0,y+j*.04,1,.004,black,.4)+rect(0,y+j*.04+.004,1,.003,white,.28)
  for(let j=0;j<cols;j++){
   const x=(j+.12)/cols,w=.76/cols
   if((design.glass===1&&i===0)||(design.glass===2&&j===cols-1&&i<4)){
    s+=rect(x-.006,y+.031,w+.012,.138,black,.75)+rect(x,y+.039,w,.122,'#b1b8bb')+rect(x+.006,y+.048,w-.012,.104,'url(#glass)')
    s+=shape([[x+.03,y+.048],[x+.07,y+.048],[x+.03,y+.152],[x+.006,y+.152]],white,.17)
   }else if(design.pattern===2){
    s+=rect(x-.01,y+.029,w+.02,.145,black,.3)+rect(x-.008,y+.034,w+.016,.14,white,.27)+rect(x,y+.046,w,.116,palette[color])+rect(x,y+.046,w,.116,'url(#shine)')
   }
  }
  s+=rect(0,y,1,.005,black,.72)+rect(0,y+.005,1,.003,white,.21)
 }
 s+=rect(0,0,1,1,'url(#shade)')+rect(0,0,1,1,'url(#shine)')+rect(0,0,1,.018,black,.44)+rect(0,0,.009,1,black,.5)+rect(.992,0,.008,1,black,.5)+rect(0,.989,1,.011,black,.75)
 return s+'</svg>'
}
const photoScene=(adjust=false)=>`<div class="studioPhoto"><img class="house" src="${design.image||mediaPath('hero.png')}" alt="A kiválasztott épület"><div class="overlay">${doorSVG()}</div>${adjust?`<div class="handles">${design.corners.map(([x,y],i)=>`<button type="button" class="corner" data-corner="${i}" style="left:${100*x}%;top:${100*y}%" aria-label="${['Bal felső','Jobb felső','Jobb alsó','Bal alsó'][i]} sarok, mozgassa a nyílbillentyűkkel"></button>`).join('')}</div>`:''}</div>`
function swatches(){
 return `<div class="stack compact"><div class="bar"><b>Kapuszín</b><span id="tone">${colors[color][0]}</span></div><div class="row paints">${colors.map(([s],i)=>`<button type="button" class="swatch" aria-label="${s}" aria-pressed="${color===i}" data-tone="${i}" title="${s}" style="background:${palette[i]}"></button>`).join('')}</div></div>`
}
function surfaceFields(){
 return `${swatches()}<label>Panelmintázat${select('pattern',options(patterns),design.pattern,'Panelmintázat')}</label>
 <label>Ablakok${select('glass',options(glazing),design.glass,'Ablakok')}</label>`
}
const dimensions=()=>`<div class="grid two sizes">${field('Szélesség (mm)','w','required type="number" step="1" min="1800" max="6000"',deal.w)}${field('Magasság (mm)','h','required type="number" step="1" min="1800" max="3200"',deal.h)}</div>`
function designPage(){
 design.original=false
 return toolPage('Garázskapu a saját házán','Próbálja ki a mintaképen, vagy válasszon saját fotót, és igazítsa a kaput a nyíláshoz.',`
 <div class="workbench"><div class="stack studio">
 <div class="bar flex"><label class="btn dark sm filePick">Saját fotó kiválasztása<input id="building" type="file" accept="image/jpeg,image/png,image/webp"></label>
 ${action('sample','Mintakép visszaállítása','link')}</div>
 <div id="scene">${photoScene(true)}</div>
 <div class="bar flex edits">${action('align','Sarkok igazítása','btn outline sm')}${action('before','Eredeti kép','btn outline sm')}${action('saveView','Kép mentése','link')}</div>
 <div id="alignInfo" class="info" hidden>Húzza a négy türkiz pontot a kapunyílás sarkaira. A nyílbillentyűkkel finomíthat az illesztésen. ${action('recenter','Pontok alaphelyzetbe','link')}</div>
 <small>A kép a böngészőben marad. JPG, PNG vagy WebP, legfeljebb 15 MB. A látványterv a színeket és a kialakítást szemlélteti, a méretet külön kell megadni.</small>
 </div><form id="designForm" class="panel stack pad">${tag('Egyedi garázskapu')}${surfaceFields()}${dimensions()}
 <div class="bar"><span>Kapulap és vasalat<br><small>Bruttó mintaár</small></span><b class="price" id="designTotal"></b></div>
 <button class="btn">Tételes ár és PDF-ajánlat</button></form></div>`)
}
function updateDoor(){
 document.querySelectorAll('.overlay').forEach(overlay=>overlay.innerHTML=doorSVG())
 if($('#tone'))$('#tone').textContent=colors[color][0]
 document.querySelectorAll('[data-tone]').forEach(n=>n.setAttribute('aria-pressed',String(+n.dataset.tone===color)))
 if($('#designTotal'))$('#designTotal').textContent=$('#designForm').checkValidity()?ft(sumLines(doorLines())):'–'
}
function handles(){
 if(!$('#scene'))return
 $('#scene').classList.toggle('adjust',design.adjust)
 $('#scene').classList.toggle('original',design.original)
 $('#alignInfo').hidden=!design.adjust
 $('[data-action=align]').textContent=design.adjust?'Illesztés kész':'Sarkok igazítása'
 $('[data-action=before]').textContent=design.original?'Tervezett kapu':'Eredeti kép'
}
function changeImage(image){
 if(design.image)URL.revokeObjectURL(design.image)
 design.image=image;design.adjust=!!image;design.original=false
 design.corners=image?photoCorners():sampleCorners()
 $('#scene').innerHTML=photoScene(true);handles()
}
function placeDot(dot,x,y){
 const points=design.corners.slice()
 points[+dot.dataset.corner]=[x,y].map(a=>Math.min(.995,Math.max(.005,a)))
 if(points.some(([a,b],i)=>{
  const [u,v]=points[(i+1)%4],[j,k]=points[(i+2)%4]
  return (u-a)*(k-b)-(v-b)*(j-a)<.004
 }))return
 design.corners=points
 const [u,v]=points[+dot.dataset.corner]
 dot.style.left=u*100+'%';dot.style.top=v*100+'%';updateDoor()
}
document.addEventListener('pointerdown',e=>{
 const dot=e.target.closest('.corner')
 if(!dot)return
 dot.setPointerCapture(e.pointerId)
 dot.onpointermove=event=>{
  if(!dot.hasPointerCapture(event.pointerId))return
  const r=dot.parentElement.getBoundingClientRect()
  placeDot(dot,(event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height)
 }
 dot.onlostpointercapture=()=>dot.onpointermove=null
})
document.addEventListener('keydown',e=>{
 if(!e.target.matches('.corner')||!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const [x,y]=design.corners[e.target.dataset.corner],d=e.shiftKey?.02:.003
 placeDot(e.target,x+(e.key==='ArrowRight'?d:e.key==='ArrowLeft'?-d:0),y+(e.key==='ArrowDown'?d:e.key==='ArrowUp'?-d:0))
})
async function loadPicture(src){
 const picture=new Image();picture.src=src;await picture.decode();return picture
}
async function composite(max,model){
 const image=await loadPicture(model?mediaPath(model.pic):design.image||mediaPath('hero.png'))
 const factor=Math.min(max/Math.max(image.naturalWidth,image.naturalHeight),1)
 const cv=document.createElement('canvas')
 cv.width=Math.max(1,Math.round(image.naturalWidth*factor));cv.height=Math.max(1,Math.round(image.naturalHeight*factor))
 const ctx=cv.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(image,0,0,cv.width,cv.height)
 if(!model){
  const front=await loadPicture('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(doorSVG()))
  ctx.drawImage(front,0,0,cv.width,cv.height)
 }
 return cv
}
function downloadFile(blob,file){
 const url=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}


function recommendPage(){
 return toolPage('Melyik kapunyitót válasszam?','Adja meg, milyen kaput használ. A mintakínálatból háromféle felszereltséget állítunk össze.',`
 <form id="finder" class="stack panel pad">
 <div class="grid">
 <label>Kapu típusa${select('type',[[1,'Toló- vagy úszókapu'],[2,'Kétszárnyú kapu'],[3,'Meglévő garázskapu'],[4,'Új garázskapu']],ideal.type,'Kapu típusa')}</label>
 <div id="finderDims" class="grid two sizes">${recommendDims()}</div>
 <label>Használat${select('use',[[1,'Családi ház'],[2,'Társasház vagy telephely']],ideal.use,'Használat')}</label>
 ${field('Nyitások naponta','count','min="1" max="2000" type="number" step="1"',ideal.count)}
 <label>Telefonos nyitás${select('smart',[[0,'Nem feltétel'],[1,'Szeretném']],ideal.smart,'Telefonos nyitás')}</label>
 <button class="btn">Csomagok összeállítása</button></div>
 <small>A mezőket mintaadatokkal töltöttük ki. Ha egy adatot nem ismer, törölje a mezőből. A végleges műszaki választáshoz szakember szükséges.</small></form>
 <div id="suggest" class="space" aria-live="polite"></div>`)
}
function recommendDims(){
 if(ideal.type===4)return link('tervezo','Új kapu tervezése','link')
 if(ideal.type===3)return '<small>A vasalat és a motor illeszkedését szakember ellenőrzi.</small>'
 return field(ideal.type===2?'Szárnyhossz (m)':'Hossz (m)','len','type="number" min=".1" step=".01"',ideal.len)+(ideal.type===1?field('Tömeg (kg)','weight','min="1" type="number" step="1"',ideal.weight):'')
}
let packages=[]
const addonPrice=extra=>extra.reduce((n,k)=>n+features[k][1],0)
function recommend(scroll=false){
 const f=$('#finder')
 if(!f)return
 const v=valuesOf(f)
 for(const key of Object.keys(ideal))ideal[key]=v[key]?+v[key]:0
 const {type,len,weight,count:daily,use,smart}=ideal
 const out=$('#suggest')
 packages=[]
 if(type===4){out.innerHTML=link('tervezo','Garázskapu tervezése és árazása');return}
 if(!f.checkValidity()){out.innerHTML='<p>Ellenőrizze a megadott számokat.</p>';return}
 const eligible=items.filter(p=>p.cat===type&&!p.groups.includes(16)&&(!len||p.m>=len)&&(!weight||p.kg>=weight)).sort((a,b)=>a.price-b.price)
 const uncertain=use===2||daily>25||!daily||(type<3&&(!len||type===1&&!weight))
 const caution=uncertain?'Az intenzitás vagy a hiányzó adatok miatt műszaki egyeztetés szükséges. A csomagok csak árpéldák.':'A pontos terhelhetőség, a rögzítés és a tartozékok kompatibilitása telepítés előtt ellenőrizendő.'
 if(!eligible.length){
  out.innerHTML=`<div class="info stack"><h3>A megadott mérethez egyeztetés szükséges</h3><span>A mintakínálatban nincs igazolt mérethatárú szett. Ellenőrizze az adatokat, vagy kérjen helyszíni felmérést.</span>${link('ajanlat/kert','Szakértői segítséget kérek','link')}</div>`;return
 }
 const measures=[type===2?'Szárnyanként '+(len?len+' m':'ismeretlen méret'):len?len+' m':'',weight?weight+' kg':'',daily?daily+' nyitás/nap':'',use===1?'családi ház':'közös használat'].filter(Boolean).join(' · ')
 packages=tiers.map((title,i)=>{
  const p=eligible[0]
  const extras=[]
  if(i>=1)extras.push('remote',type===3?'wall':'light')
  if((smart||i===2)&&p.id!=='milner')extras.push('wifi')
  if(i===2)extras.push('keypad')
  return {title,p,extras,price:p.price+addonPrice(extras),note:measures}
 })
 const fit=type===1?`A megadott adatok alapján szűrtünk. A kiválasztott szett névleges határa ${eligible[0].kg} kg és ${lengthOf(eligible[0])}.`:type===2?`A feltüntetett szárnyhossz legfeljebb ${lengthOf(eligible[0])}.`:'A Milner meghajtó beépített WiFi-vel szerepel a kínálatban.'
 out.innerHTML=`<div class="stack"><div><h2>${uncertain?'Három szemléltető csomag':'Három lehetőség az Ön kapujához'}</h2><p>${fit} ${caution}</p></div>
 <div class="grid bundles">${packages.map(({title,p,extras,price},i)=>`<article class="panel pad stack ${i===1?'best':''}">
 ${tag(title)}<h3>${p.brand} ${p.name}</h3>
 <p>${['Alapfelszereltség a megadott igényekkel.',type===3?'Több kezelési lehetőség a mindennapokra.':'Tartalék távirányító és fényjelzés.','Kódzáras és telefonos belépés is.'][i]}</p>
 <div class="packageItems">${[...parts(p),...extras.map(k=>features[k][0])].map(t=>`<div class="row">${icon('check',16)} ${t}</div>`).join('')}</div>
 <div><small>Bruttó mintaár szerelés nélkül</small><div class="price">${ft(price)}</div></div>
 ${action('pick:'+i,'Ár telepítéssel',i===1?'btn':'btn dark')}
 ${link('termek/'+p.id,'Az alapszett adatlapja','link')}</article>`).join('')}</div>
 <p class="small">A csomagok ugyanarra a hajtásra épülnek, a kiegészítők eltérnek. A javaslat és a tartozékok szemléltető példák. ${eligible.length>1?'További szóba jövő modellek a mintában':''}</p>
 <div class="flex">${eligible.slice(1).map(p=>link('termek/'+p.id,p.brand+' '+p.name,'link')).join('')}${link('ajanlat/'+(type===3?'garazs':'kert'),'Felmérést kérek','link')}</div></div>`
 if(scroll)out.scrollIntoView({block:'start'})
}
function setModel(p,extras=[],pack='',note=''){
 Object.assign(deal,{mode:'set',model:p.id,extras:[...extras],pack,note,install:true})
}
const sumLines=arr=>arr.reduce((n,[,amount])=>n+amount,0)
function doorLines(){
 const a=deal.w*deal.h/1e6
 const areaPrice=rate=>Math.round(a*rate/100)*100
 return [[`Kapulap és vasalat (${a.toFixed(2).replace('.',',')} m²)`,95000+areaPrice(42000)],
 [colors[color][0]+' felület',areaPrice([3500,6800,2500,0][color])],
 [patterns[design.pattern],[0,13900,29900][design.pattern]],
 [glazing[design.glass],[0,69000,59000][design.glass]]]
}
const localTown=()=>norm(deal.town)==='kecskemet'
function breakdown(){
 const {mode,model,motor,extras,install,w,h,km}=deal
 const door=mode==='door',p=find(door?motor:model)
 const rows=door?doorLines():[]
 if(p)rows.push([`${p.brand} ${p.name}${p.baseColor&&!p.grey?' · '+p.baseColor:''}${p.cat===4?' kapu':' szett'}`,p.price])
 if(door&&w*h>8000000&&p)rows.push(['Nagyobb nyílás motorfelára',35000])
 for(const code of extras)rows.push(features[code])
 if(install){
  const labor=door||p.cat===4?(door&&w*h>8000000?139000:99000):[0,64900,89900,44900,0,125000][p.cat]
  rows.push(['Telepítés',labor])
  rows.push([localTown()?'Kiszállás Kecskeméten':`Kiszállás (${km} km egy irányban)`,localTown()?0:Math.max(0,km-10)*360])
 }
 return rows
}
function calcPage(){
 const isDoor=deal.mode==='door',p=find(isDoor?deal.motor:deal.model)
 const choices=orderItems.filter(p=>isDoor?p.cat===3:p.cat<=5).map(p=>[p.id,`${p.brand} ${p.name}${p.baseColor&&!p.grey?' · '+p.baseColor:''} · ${ft(p.price)}`])
 if(isDoor)choices.unshift(['none','Kézi működtetés'])
 const addons=p?.cat===4?['remote','wall','keypad']:p?.cat===3?['remote','wall','keypad',...(p.id==='milner'?[]:['wifi'])]:['remote','light','keypad','wifi']
 deal.extras=deal.extras.filter(k=>p&&addons.includes(k))
 return toolPage('Árkalkulátor','A bruttó mintaárak a választásokkal azonnal frissülnek. A kalkuláció tájékoztató jellegű, nem minősül ajánlatnak.',`
 <div class="workbench calc">
 <form id="calculator" class="stack panel pad">
 <button class="quickTotal bar" type="button" data-action="showTotal"><span>Bruttó mintaár</span><strong></strong></button>
 <div class="seg">${[['door','Egyedi garázskapu'],['set','Webshoptermék']].map(([k,t])=>`<button type="button" class="${deal.mode===k?'sel':''}" data-action="mode:${k}">${t}</button>`).join('')}</div>
 ${isDoor?`${dimensions()}<small>Szélesség 1800–6000 mm, magasság 1800–3200 mm. A méretek a demó számítási tartományát jelölik.</small>${surfaceFields()}`:''}
 <label>${isDoor?'Kapunyitó motor':'Kiválasztott termék'}${select(isDoor?'motor':'model',choices,isDoor?deal.motor:deal.model,'Meghajtó vagy termék')}</label>
 ${p?`<div class="stack compact"><h3>Kiegészítők</h3>${addons.map(k=>`<label class="bar extra"><span class="row"><input type="checkbox" name="extra" value="${k}" ${deal.extras.includes(k)?'checked':''}>${features[k][0]}</span><span>${ft(features[k][1])}</span></label>`).join('')}</div>`:''}
 <div class="stack"><label class="tick"><input type="checkbox" name="install" ${deal.install?'checked':''}>Telepítést is kérek</label>
 <div id="destination" class="stack compact" ${deal.install?'':'hidden'}>
 <label>Település<input name="town" maxlength="45" list="cities" required value="${safe(deal.town)}"></label><datalist id="cities"><option>Kecskemét</option><option>Nagykőrös</option><option>Lajosmizse</option><option>Kiskunfélegyháza</option></datalist>
 <div id="distance" class="stack compact" ${localTown()?'hidden':''}>${field('Távolság Kecskeméttől egy irányban (km)','km','type="number" min="1" max="500" required',deal.km)}
 <small>Az első 10 km díjmentes, azon felül 180 Ft/km oda-vissza. Adja meg a becsült távolságot, a demó nem használ térképes útvonaltervezést.</small></div>
 </div></div>${field('Név a PDF-en (opcionális)','client','maxlength="55" autocomplete="off" placeholder="Pl. Minta Anna"',deal.name)}
 <details><summary>Hogyan számolunk?</summary><p>Egyedi kapunál a vasalat és a kapulap mintaára 95 000 Ft és 42 000 Ft/m². A felület felára színtől függően 0–6800 Ft/m². A területalapú tételeket száz forintra kerekítjük. 8 m² felett magasabb szerelési díjjal és motoros kivitel esetén felárral számolunk.</p><p>A webshoptermékeknél a rögzített szettárhoz adjuk az extrákat, a választott szerelést és a kiszállást. A kompatibilitást, a méreteket és a tényleges díjakat szakembernek kell ellenőriznie.</p></details>
 </form>
 <aside class="calcCard panel stack">${isDoor?photoScene():img(p.pic,p.name,'calcModel')}<div class="pad stack">
 <div id="estimate" aria-live="polite"></div>
 <div class="stack compact">${action('pdf','Mintaajánlat letöltése (PDF)')}${action('inquiry','Egyeztetést kérek','btn outline')}</div>
 ${isDoor?link('tervezo','Megnézem a saját házamon','link'):link('valaszto','Kapunyitó-ajánló','link')}</div></aside></div>`)
}
const compactText=s=>s.trim().replace(/\s+/g,' ')
function calcTitle(){
 if(deal.mode==='door')return `Garázskapu · ${deal.w} × ${deal.h} mm`
 return [deal.pack,find(deal.model).brand+' '+find(deal.model).name].filter(Boolean).join(' · ')
}
function syncEstimate(){
 const form=$('#calculator');if(!form)return false
 const locality=localTown()
 $('#destination').hidden=!deal.install
 $('#distance').hidden=locality
 form.elements.town.disabled=!deal.install
 form.elements.km.disabled=!deal.install||locality
 form.elements.town.setCustomValidity(deal.town.trim()?'':'Adja meg a települést.')
 const valid=form.checkValidity()
 const rows=valid?breakdown():[]
 $('.quickTotal strong').textContent=valid?ft(sumLines(rows)):'–'
 $('#estimate').innerHTML=valid?`${tag('Előzetes kalkuláció')}<h3>${safe(calcTitle())}</h3>
 ${deal.note&&deal.mode==='set'?`<small>${safe(deal.note)}</small>`:''}
 <div class="costs">${rows.map(([t,n])=>`<div class="bar"><span>${safe(t)}</span><b>${ft(n)}</b></div>`).join('')}</div>
 <div class="bar total"><b>Bruttó mintaár</b><strong class="price">${ft(sumLines(rows))}</strong></div>`:'<div class="info">Ellenőrizze a méreteket és a telepítési adatokat. A számítás csak érvényes értékekkel készül el.</div>'
 for(const el of document.querySelectorAll('[data-action=pdf],[data-action=inquiry]'))el.disabled=!valid
 return valid
}


const scripts=new Map()
function loadVendor(path){
 if(!scripts.has(path))scripts.set(path,new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.onload=resolve;el.onerror=()=>{scripts.delete(path);reject(Error('PDF modul'))}
  el.src='vendor/'+path;document.head.appendChild(el)
 }))
 return scripts.get(path)
}
async function pdfFile(){
 const door=deal.mode==='door',rows=breakdown(),sum=sumLines(rows),title=calcTitle()
 const person=compactText(deal.name)||'Érdeklődő'
 const where=deal.install?compactText(deal.town)+' · telepítéssel':'Telepítés nélkül'
 const spec=door?`${colors[color][0]} · ${patterns[design.pattern]} · ${glazing[design.glass]}`:deal.note||cats[find(deal.model).cat]
 const image=await composite(1000,door?null:find(deal.model))
 if(!window.jspdf||!window.pdfLato)await Promise.all([loadVendor('jspdf.umd.min.js'),loadVendor('lato.js')])
 const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true})
 for(const [i,weight] of ['normal','bold'].entries()){
  doc.addFileToVFS('Lato-'+weight+'.ttf',window.pdfLato[i])
  doc.addFont('Lato-'+weight+'.ttf','Lato',weight)
 }
 const ink='#10232e',teal='#006b75',ice='#16dae6',muted='#52636b'
 function rect(x,y,w,h,fill){doc.setFillColor(fill);doc.rect(x,y,w,h,'F')}
 function line(x,y,s,size=11,bold=false,fill=ink,align='left',max=510){
  doc.setFont('Lato',bold?'bold':'normal');doc.setFontSize(size)
  const width=doc.getTextWidth(s)
  if(width>max)doc.setFontSize(size*max/width)
  doc.setTextColor(fill);doc.text(s,x,y,{align})
 }
 doc.setProperties({title:'Koffenstein – Előzetes mintaajánlat',subject:'Tájékoztató mintakalkuláció'})
 rect(0,0,596,80,ink);rect(0,78,596,3,ice)
 line(38,38,'KOFFENSTEIN',18,true,'#ffffff')
 line(38,57,'Kaputechnika Kft.',11,false,'#dbe6ea')
 line(556,37,'MINTAAJÁNLAT',13,true,ice,'right')
 line(556,57,new Date().toLocaleDateString('hu-HU'),11,false,'#ffffff','right')
 line(38,119,title,22,true)
 line(38,148,person,13,true,teal,'left',274)
 line(38,172,where,11,false,muted,'left',274)
 doc.setFont('Lato','normal');doc.setFontSize(11)
 doc.splitTextToSize(spec,268).slice(0,3).forEach((s,i)=>line(38,197+i*15,s,11,false,ink))
 let factor=Math.min(220/image.width,112/image.height)
 let w=image.width*factor,h=image.height*factor
 doc.addImage(image.toDataURL('image/jpeg',.9),'JPEG',446-w/2,179-h/2,w,h)
 rect(38,253,519,29,'#eaf3f5');line(48,272,'TÉTEL',10,true,teal);line(546,272,'BRUTTÓ MINTAÁR',10,true,teal,'right')
 let y=302
 for(const [s,n] of rows){
  line(48,y,s,11,false,ink,'left',375);line(546,y,ft(n),11,true,ink,'right');rect(38,y+9,519,.65,'#d5e0e4');y+=27
 }
 rect(38,y,519,48,ink);line(51,y+30,'Becsült végösszeg',14,true,'#ffffff');line(545,y+31,ft(sum),19,true,ice,'right')
 line(38,742,'Tájékoztató minta, nem minősül kötelező érvényű ajánlatnak.',12,true,teal)
 line(38,763,'Az árak és a képek szemléltető jellegűek. A méretet, a tartozékok illeszkedését és a telepítés',10,false,muted)
 line(38,778,'feltételeit helyszíni egyeztetéssel kell pontosítani. A dokumentum nem igazol megrendelést.',10,false,muted)
 line(38,811,'Koffenstein Kaputechnika   /   Kecskemét, Ceglédi út 15.',10,true)
 line(556,811,'1 / 1',10,true,teal,'right')
 downloadFile(doc.output('blob'),'Koffenstein-mintaajanlat.pdf')
}
let pendingEstimate=null
function mountPremium(){
 if(current==='valaszto')recommend()
 if(current==='tervezo'){handles();updateDoor()}
 if(current==='kalkulator')syncEstimate()
 if(current==='ajanlat'&&pendingEstimate){
  quote.estimate=pendingEstimate
  if(pendingEstimate.door){
   quote.values={w:pendingEstimate.w,h:pendingEstimate.h}
   for(const [key,val] of Object.entries(quote.values))$('#quote').elements[key].value=val
   $('#quote input[value=known]').checked=true
   syncDimensions()
  }
  pendingEstimate=null
 }
 if(current==='ajanlat'&&quote.estimate&&$('#quote')){
  const q=quote.estimate
  $('#quote .steps').insertAdjacentHTML('afterend',`<div class="info"><strong>A kalkulátorban kiválasztva</strong><br>${safe(q.text)}</div>`)
  if(quote.step===3){
   if(q.town)$('#quote input[name=town]').value=q.town
   if(q.name)$('#quote input[name=person]').value=q.name
   $('#quote textarea').value=q.text
  }
 }
}
function calcInput(el){
 const {name,value}=el
 if(['w','h'].includes(name)){
  deal[name]=el.valueAsNumber
  if(!Number.isFinite(deal[name]))deal[name]=0
  updateDoor()
 }
 if(['pattern','glass'].includes(name)){design[name]=+value;updateDoor()}
 if(el.closest('#calculator')){
  if(name==='client')deal.name=value
  if(name==='town')deal.town=value
  if(name==='km')deal.km=+value
  if(name==='install')deal.install=el.checked
  if(name==='extra'){
   deal.extras=Array.from(document.querySelectorAll('input[name=extra]:checked'),x=>x.value)
   if(deal.pack)deal.pack='Egyedi csomag'
  }
  if(name==='motor'||name==='model'){
   deal[name]=value;deal.extras=[];deal.pack='';deal.note=''
   render(false,false);return
  }
  syncEstimate()
 }
}
document.addEventListener('input',e=>{
 const el=e.target
 if(el.closest('#designForm,#calculator'))calcInput(el)
 if(el.closest('#finder')){
  if(el.name==='type'){
   ideal.type=+el.value
   ideal.len=[0,4,2,0,0][ideal.type];ideal.weight=ideal.type===1?400:0
   $('#finderDims').innerHTML=recommendDims()
  }
  recommend()
 }
})
document.addEventListener('change',async e=>{
 if(e.target.id!=='building')return
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 if(file.size>15*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type)){
  notice('Válasszon legfeljebb 15 MB-os JPG, PNG vagy WebP fotót.');return
 }
 const url=URL.createObjectURL(file)
 try{
  const loaded=await loadPicture(url)
  if(!loaded.naturalWidth||current!=='tervezo')throw Error()
  changeImage(url)
 }catch{URL.revokeObjectURL(url);notice('A kép nem nyitható meg. Próbáljon másik fotót.')}
})
document.addEventListener('submit',e=>{
 if(e.target.id==='designForm'){
  if(deal.mode!=='door')deal.extras=[]
  deal.mode='door';deal.pack='';deal.note='';navigate('kalkulator')
 }
 if(e.target.id==='finder')recommend(true)
})
document.addEventListener('click',async e=>{
 const el=e.target.closest('button')
 if(!el)return
 if(el.dataset.tone!==undefined){
  color=+el.dataset.tone;design.original=false;handles();updateDoor();syncEstimate()
 }
 if(!el.dataset.action)return
 const [k,v]=el.dataset.action.split(':')
 switch(k){
 case 'sample':changeImage('');break
 case 'align':design.adjust=!design.adjust;design.original=false;handles();break
 case 'before':design.original=!design.original;design.adjust=false;handles();break
 case 'recenter':design.corners=design.image?photoCorners():sampleCorners();$('#scene').innerHTML=photoScene(true);updateDoor();handles();break
 case 'showTotal':$('#estimate').scrollIntoView({block:'start'});break
 case 'saveView':
  try{const cv=await composite(2000);cv.toBlob(blob=>downloadFile(blob,'Koffenstein-latvanyterv.jpg'),'image/jpeg',.95)}
  catch{notice('A kép mentése nem sikerült. Próbálja újra.')}break
 case 'mode':
  if(deal.mode!==v){deal.mode=v;deal.extras=[];deal.pack='';deal.note='';render(false,false)}break
 case 'pick':{
  const pkg=packages[+v];setModel(pkg.p,pkg.extras,pkg.title,pkg.note);navigate('kalkulator');break
 }
 case 'estimate':setModel(find(v));navigate('kalkulator');break
 case 'pdf':
  if(!syncEstimate())return
  el.disabled=true;el.textContent='PDF készítése…'
  try{await pdfFile()}catch(error){console.error(error);notice('A PDF elkészítése nem sikerült. Próbálja újra.')}
  finally{el.disabled=false;el.textContent='Mintaajánlat letöltése (PDF)'}break
 case 'inquiry':{
  if(!syncEstimate())return
  const door=deal.mode==='door'
  const rows=breakdown()
  pendingEstimate={door,w:deal.w,h:deal.h,name:deal.name,town:deal.install?deal.town:'',text:[calcTitle(),!door?deal.note:'',...rows.map(([t])=>t),deal.install?'':'Szerelés nélkül','Mintaár '+ft(sumLines(rows))].filter(Boolean).join(' · ')}
  navigate('ajanlat/'+(door?'garazs':deal.model));break
 }
 }
})
render(true)


