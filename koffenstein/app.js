
'use strict';
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const safe=s=>String(s??'').replace(/[<>&"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[k]))
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}|[^a-z0-9]/gu,'')
const ft=n=>new Intl.NumberFormat('hu-HU').format(n)+' Ft'
const icons={
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0"/><circle cx="12" cy="10" r="2.6"/>',
 phone:'<path d="M4 3l4-1 3 6-3 2q2 4 6 6l2-3 6 3-1 4c-3 6-22-9-17-17Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 5.5 5.5"/>',
 bag:'<rect x="4" y="6" width="16" height="16" rx="2"/><path d="M9 9V5a3 3 0 0 1 6 0v4"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="m4 12 5 5L20 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>'
}
const icon=(id,n=22)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[id]}</svg>`
const gate=n=>`<svg width="49" height="42" viewBox="0 0 52 42" stroke="#10232e" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${[
'<path d="M1 13 26 1l25 12M5 12v28h42V12M11 40V16h30v24"/><path stroke="#009ba9" d="M12 22h28M12 28h28M12 34h28"/>',
'<path d="M2 7h5v32H2zM45 7h5v32h-5zM7 12h38v23H7zM26 12v23"/><path stroke="#009ba9" d="M10 18h13m6 0h13M10 24h13m6 0h13M10 30h13m6 0h13"/>',
'<path d="M1 5h50v34H1zM6 39V13h26v26M37 39V13h9v26"/><path stroke="#009ba9" d="M7 19h24M7 26h24M7 33h24"/>',
'<path d="M3 17h10v22H3zM1 39h15M13 18 46 2l3 6-36 17M44 28v11m-5 0h10"/><path stroke="#009ba9" stroke-width="3" d="M7 23h2m12-8 2 4m8-9 2 4m8-9 2 4"/>'][n]}</svg>`
const action=(a,s,cl='btn')=>`<button type="button" class="${cl}" data-action="${a}">${s}</button>`
const link=(a,s,cl='btn')=>`<a href="#${a}" class="${cl}">${s}</a>`
const ic=(a,id,label)=>`<button type="button" class="icon" aria-label="${label}" data-action="${a}">${icon(id)}</button>`
const img=(file,alt,cl='')=>`<img class="${cl}" src="${resources[file]||'media/'+file}" alt="${alt}">`
const tag=s=>`<div class="eyebrow">${s}</div>`
const phone='<a class="row" href="tel:+36703400100">'+icon('phone',17)+'+36 70 340 0100</a>'
const paths=[['garazs','Garázskapuk'],['kert','Kapunyitók'],['ipar','Ipari kapuk'],['szerviz','Szerviz'],['kalkulator','Árkalkulátor'],['bolt','Webáruház']]
const cats=['Minden termék','Toló- és úszókapuk','Kétszárnyú kapuk','Garázskapu-motorok','Garázskapuk','Sorompók','Fogaslécek és fékek','Fotocellák','Távirányítók és kódzárak','Villogó lámpák','Vezérlések és rádióvevők','Telefonos kapunyitás','Sorompó-kiegészítők','Akkumulátorok és napelemek','Garázskapu-kiegészítők','Tengelyvégmotorok','Ipari kapunyitó szettek']
const families=[...cats]
Object.assign(families,{0:'',1:'Toló- és úszókapunyitó szettek',2:'Kétszárnyú kapunyitó szettek',3:'Garázskapu-nyitó szettek',4:'Motoros garázskapuk',5:'Automata sorompók'})
const items=catalog
for(const x of items)if([155,157].includes(x.idx))x.baseColor='Narancssárga'
const find=id=>orderItems.find(p=>p.id===id)
const parts=p=>p.kit
const lengthOf=p=>p.m?(p.cat===2?'2 × ':'')+String(p.m).replace('.',',')+' m':'Egyeztetendő'
const specs=p=>[[],[[p.kg+' kg','max. kaputömeg'],[lengthOf(p),'max. kapuhossz'],[p.v+' V','motorfeszültség']],[[lengthOf(p),'szárnyhossz'],[p.v+' V','motorfeszültség']],[[p.v+' V','motorfeszültség'],['Bordásszíjas','sín']],[[p.name,'kapuméret'],['40 mm','panel'],['Fehér','szín']],[[lengthOf(p),'karhossz'],['24 V','motorfeszültség']]][p.cat]
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('koff-demo-'+k))??f}catch{return f}}
const save=(k,v)=>{try{localStorage.setItem('koff-demo-'+k,JSON.stringify(v))}catch{}}
let cart=read('cart',{}),compare=read('compare',[]),current='',filters={},quote,checkout=false,color=0
const lines=()=>orderItems.filter(p=>cart[p.id]>0)
const total=()=>lines().reduce((n,p)=>n+p.price*cart[p.id],0)
const count=()=>lines().reduce((n,p)=>n+cart[p.id],0)
const initialFilters=cat=>({cat,query:'',sort:'catalog',limit:18,w:0,h:0,brand:'',weight:0,len:0,v:0})
const saveState=()=>{save('cart',cart);save('compare',compare);header()}
function header(){
 $('header').innerHTML=`<div class="top"><div class="wrap bar"><div class="flex">
 <a href="#uzlet" class="row address">${icon('pin',17)} Kecskemét, Ceglédi út 15.</a>
 <span class="row hours">${icon('clock',16)} H–Cs 9–16 &nbsp; / &nbsp; P 9–15</span>
 <button class="demo" data-action="demo">DEMÓ</button></div><div class="flex">${link('referenciak','Referenciák','desktop')}${link('tudastar','Tudástár','desktop')}${link('uzlet','Szaküzlet','desktop')}${phone}</div></div></div>
 <div class="wrap nav bar"><a href="#kezdolap" class="brand">${img('c4.png','Koffenstein Kaputechnika Kft. – főoldal')}</a>
 <nav>${paths.map(([k,t])=>link(k,t,k===current||k==='bolt'&&['termek','kosar','osszevetes'].includes(current)?'active':'')).join('')}</nav>
 <div class="tools row">${ic('search','search','Keresés')}<a class="icon" href="#kosar" aria-label="Kosár, ${count()} termék">${icon('bag')}${count()?`<span class="count">${count()}</span>`:''}</a>${link('ajanlat','Ajánlatot kérek','btn dark')}<div class="mobile">${ic('menu','menu','Menü')}</div></div></div>`
}
const directions='https://www.google.com/maps/dir/?api=1&destination=Kecskem%C3%A9t%2C+Cegl%C3%A9di+%C3%BAt+15'
const external=(href,label,cl='')=>`<a class="${cl}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
const directoryGroup=(heading,entries)=>`<section class="footGroup"><h3>${heading}</h3>${entries.map(([key,label])=>link(key,label,'')).join('')}</section>`
const contactMail='hello@koffensteinkaputechnika.hu'
$('footer').innerHTML=`<div class="siteFoot">
 <div class="footCall"><div class="wrap"><div><h2>Beszéljük át a terveit!</h2><p>Küldjön egy fotót a bejáratról, vagy egyeztessen helyszíni felmérést.</p></div><div class="flex">${phone}${link('ajanlat','Ajánlatot kérek')}</div></div></div>
 <div class="wrap">
 <div class="footMain">
 <section class="footBusiness">
 ${link('kezdolap',img('c4.png','Koffenstein Kaputechnika Kft. – főoldal')+img('c4.png',''),'footLogo')}
 <p>Családi vállalkozás Kecskeméten. Kaputechnika a felméréstől a szerelésen át a szervizig.</p>
 <a href="mailto:${contactMail}">${contactMail}</a>
 <div class="networks">${external('https://www.facebook.com/KoffensteinKaputechnika','Facebook')}${external('https://www.instagram.com/koffensteinkaputechnika/','Instagram')}</div>
 </section>
 ${directoryGroup('Kaputechnika',[['garazs','Garázskapuk'],['kert','Kertkapunyitók'],['ipar','Ipari kapuk'],['gyorskapuk','Gyorskapuk'],['sorompo','Sorompók'],['bolt','Webáruház']])}
 ${directoryGroup('Tervezés és segítség',[['tervezo','Fotós kaputervező'],['valaszto','Kapunyitó-ajánló'],['kalkulator','Árkalkulátor'],['referenciak','Referenciák'],['tudastar','Tudástár'],['szerviz','Szerviz és alkatrészek']])}
 <section class="footVisit"><h3>Kecskeméti szaküzlet</h3>${link('uzlet',icon('pin',18)+'6000 Kecskemét, Ceglédi út 15.','row')}<dl><div><dt>Hétfő–csütörtök</dt><dd>9:00–16:00</dd></div><div><dt>Péntek</dt><dd>9:00–15:00</dd></div></dl>${external(directions,'Útvonaltervezés','mapRoute')}</section>
 </div>
 <div class="footSupport"><div>${icon('phone',20)}<b>Műszaki segítség vásárlóinknak</b></div><a href="tel:+36706230095">+36 70 623 0095</a><span>Hétfő–péntek 7:00–17:00</span><span>Kecskemét és 100 km-es körzete</span></div>
 <div class="footLower"><span>© 2026 Koffenstein Kaputechnika Kft.</span><div>${external('https://koffenstein.hu/impresszum/','Impresszum')}${external('https://www.kaputechnika-webshop.hu/adatvedelmi-nyilatkozat-3','Adatvédelem')}${external('https://www.kaputechnika-webshop.hu/vasarlasi-feltetelek-5','Vásárlási feltételek')}${action('demo','A demóról','text')}</div></div>
 <p class="footNotice">Bemutató változat. Az árak tájékoztató jellegűek. A próbarendelés és az űrlapok nem továbbítanak adatot.</p>
 </div></div>`
const page=(crumb,html)=>`<div class="page wrap"><div class="bread">${link('kezdolap','Főoldal','')} / ${crumb}</div>${html}</div>`
const sections=[
 ['garazs','Garázskapu','Új kapu vagy motor','c11.jpg','Szekcionált garázskapu','Családi ház','A nyílás mérete és a mennyezet alatti hely határozza meg, melyik vasalat építhető be. Kérjen felmérést vagy nézze meg a kész méreteket.'],
 ['kert','Kertkapu','Nyíló-, toló- és úszókapu','c5.png','Kétszárnyú kertkapu','Lakóház','A meglévő kapuhoz a nyitás módja, a méret és a használat gyakorisága alapján választunk hajtást.'],
 ['ipar','Ipari kapu','Szekcionált és gyorskapuk','c9.jpg','Üvegezett ipari kapu','Ipari csarnok','Raktárhoz, műhelyhez vagy csarnokhoz keres kaput? A nyílás mérete mellett az áthaladó járművekről és a napi forgalomról is egyeztetünk.'],
 ['sorompo','Sorompó','Parkolók és telephelyek','c14.jpg','Automata sorompó','Parkoló','A behajtó szélessége, a járműforgalom és a beléptetés módja alapján állítjuk össze az ajánlatot.']
]
const choices=(base='')=>`<div class="grid four">${sections.map(([key,title,sub],i)=>link(base?base+'/'+key:key,gate(i)+`<span><strong>${title}</strong><small>${sub}</small></span>`,'row cat')).join('')}</div>`
const storeBlock=`<div class="band inverse">${img('c1.webp','A Ceglédi úti szaküzlet')}<div class="stack">${tag('Kecskeméti szaküzlet')}<h2>Próbálja ki a kapunyitókat!</h2><p class="lead">Nézze meg működés közben a motorokat, és hasonlítsa össze a garázskapuk színeit a bemutatóteremben.</p><div class="flex">${icon('pin')} 6000 Kecskemét, Ceglédi út 15.</div><div class="flex">${icon('clock')} Hétfő–csütörtök 9–16 &nbsp; / &nbsp; Péntek 9–15</div><div class="flex"><a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=Kecskem%C3%A9t%2C+Cegl%C3%A9di+%C3%BAt+15" target="_blank" rel="noopener">Útvonaltervezés</a>${phone}</div></div></div>`
const homeSolutions=[
 ['garazs','Garázskapuk','6-0','Új kapu, egyedi méret vagy a meglévő kapu motorizálása.'],
 ['kert','Kertkapunyitók','5-6','Hajtások nyíló-, toló- és úszókapukhoz.'],
 ['ipar','Ipari kapuk','2-12','Szigetelt csarnokkapuk és gyorskapuk sűrű forgalomhoz.'],
 ['sorompo','Sorompók','8-5','Beléptetés társasházak, parkolók és telephelyek számára.']
]
const featuredSets=[
 ['Kapunyitók',['wolf424','bill3','jim','bob2124']],
 ['Garázskapuk',['g2500','g2135','g2750','k5']],
 ['Tartozékok',['togo4va','pupilla','star','proup']],
 ['Ipari megoldások',['eva5','lady4','jack2450','bull624turbo']]
]
function homeProducts(index){
 return featuredSets[index][1].map(id=>{
  const p=find(id)
  return link('termek/'+id,`${catalogImage(p.pic,p.title)}<div><small>${p.brand} · ${cats[p.cat]}</small><h3>${p.name}</h3><b>${money(p)}</b></div>`,'miniItem')
 }).join('')
}
document.addEventListener('click',ev=>{
 const button=ev.target.closest('[data-shelf]')
 if(!button)return
 button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 $('#featuredProducts').innerHTML=homeProducts(+button.dataset.shelf)
})
const home=()=>`<div class="startPage">
 <section class="hero">${img('hero.png','Antracit garázskapu egy modern házon – illusztráció','bg')}<div class="wrap"><div>${tag('Koffenstein  /  Kecskemét')}<h1>Garázskapu és<br>kapuautomatika<span>.</span></h1><p>Egyedi garázskapuk, kapunyitók és ipari rendszerek. Felmérés, telepítés és szerviz egy csapattól.</p><div class="flex">${link('ajanlat','Felmérést kérek')}${link('bolt','Webáruház','btn light')}</div></div>
 ${link('tervezo',`<i>${icon('plus')}</i><b>Szekcionált garázskapu<small>Kipróbálom a saját házamon</small></b>`,'hot row')}</div></section>
 <div class="wrap premiumLinks">${premiumLinks()}</div>
 <section class="homeBlock wrap"><div class="homeHead"><h2>Milyen kapuhoz keres megoldást?</h2>${link('valaszto','Segítség a választáshoz','link')}</div>
 <div class="grid four solutionCards">${homeSolutions.map(([key,title,pic,copy])=>link(key,`${rpic(pic,title)}<div><h3>${title}</h3><p>${copy}</p></div>`,'solutionCard')).join('')}</div>
 </section>
 <section class="homeStats"><div class="wrap">${[['2 000+','beszerelt motor'],['500+','egyedi garázskapu'],['15+','év szakmai tapasztalat']].map(([n,s])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}${external('https://www.google.com/maps?cid=3056152122388637486','<b>350+</b><span>Google-értékelés</span>')}</div></section>
 <section class="homeBlock wrap"><div class="homeHead"><h2>A webáruház kínálatából</h2>${link('bolt','Mind a '+items.length+' termék','link')}</div>
 <div class="shelfTabs" role="group" aria-label="Kiemelt termékkategóriák">${featuredSets.map(([title],i)=>`<button type="button" aria-controls="featuredProducts" data-shelf="${i}" aria-pressed="${!i}">${title}</button>`).join('')}</div>
 <div class="grid four" id="featuredProducts" aria-live="polite">${homeProducts(0)}</div></section>
 <section class="homeService"><div class="wrap homeBlock">
 <div class="homeHead"><h2>A felméréstől az átadásig</h2>${link('ajanlat','Egyeztetek a csapattal','link')}</div>
 <div class="grid homeSteps">${[
 ['tudastar/meres','Helyszíni felmérés','Megmérjük a nyílást, ellenőrizzük a rögzítési pontokat és a motor helyét. Egy fotóval már az első egyeztetés is könnyebb.','Mérési útmutató'],
 ['kalkulator','Tervezés és ajánlat','A használat gyakoriságához és a kapu méretéhez választunk hajtást. A kalkulátorban a szerelés és a kiszállás költségét is megbecsülheti.','Mintaárak kiszámítása'],
 ['szerviz','Szerelés és szerviz','Beállítjuk a hajtást és megmutatjuk a kezelést. Meglévő kapunál a típusszám alapján segítünk javítást vagy alkatrészt kérni.','Szerviz és alkatrészek']
 ].map(([k,t,d,l])=>`<article><h3>${t}</h3><p>${d}</p>${link(k,l,'link')}</article>`).join('')}</div>
 </div></section>
 <section class="wrap homeBlock"><div class="homeHead"><h2>Elkészült munkáink</h2>${link('referenciak','Összes referencia','link')}</div>
 <div class="grid workSamples">${['arany','panorama','kontener'].map(key=>{const [pic,title,where]=projects[key];return link('referenciak/'+key,`${rpic(pic,title)}<small>${where}</small><h3>${title}</h3>`,'')}).join('')}</div>
 <div class="feedback">${tag('Vásárlói visszajelzések')}<p>Az ügyfelek a bemutatótermi próbát, a választásban kapott segítséget és a használat bemutatását emelik ki.</p>${external('https://www.google.com/maps?cid=3056152122388637486','Vélemények a Google-on','link')}</div></section>
 <section class="wrap homeBlock planning">
 <div><div class="homeHead"><h2>Gyakori kérdések</h2></div>
 ${qa([qas[0][0],qas[1][0],qas[2][0],['Hogyan kérhetek felmérést?','Az ajánlatkérésben válassza ki a kapu típusát, majd a helyszíni felmérést. Adja meg a települést és az elérhetőségét. A kiszállás díját és időpontját előre egyeztetjük.']])}</div>
 <div><div class="homeHead"><h2>Vásárlás előtt</h2>${link('tudastar','Tudástár','link')}</div>
 ${['meres','motor','wifi'].map(key=>{const g=guidesData[key];return link('tudastar/'+key,`${rpic(g.pic,g.title)}<b>${g.title}</b>`,'readRow')}).join('')}</div>
 </section>
 <section class="visitHome wrap">${img('c1.webp','A kecskeméti bemutatóterem')}<div>${tag('Kecskemét · Ceglédi út 15.')}<h2>Nézze meg működés közben!</h2><p>A szaküzletben kipróbálhatja a kapunyitókat, és összevetheti a kapupanelek színeit és felületeit. Hozzon magával egy fotót és néhány méretet.</p><div class="flex">${link('uzlet','Szaküzlet és csapatunk','btn dark sm')}${external(directions,'Útvonaltervezés','link')}</div></div></section>
 </div>`
const colors=[['Antracit','transparent','#34383b'],['Dióbarna','#834428','#865638'],['Ezüstszürke','#878d90','#a4a8aa'],['Törtfehér','#e9e9df','#eeeede']]
const designer=()=>`<div class="stack"><div class="scene">${img('hero.png','Garázskapu színelőnézet')}<div class="door" style="--paint:${colors[color][1]}"></div></div><div class="bar"><div class="row">${colors.map(([s,,c],i)=>`<button class="swatch" aria-label="${s}" title="${s}" aria-pressed="${i===color}" style="background:${c}" data-action="paint:${i}"></button>`).join('')}</div><b id="color">${colors[color][0]}</b></div><small>A színek illusztrációk. A tényleges árnyalatot a bemutatóteremben ellenőrizheti.</small></div>`


function select(field,values,selected,label){
 return `<select aria-label="${label}" name="${field}">${values.map(([k,t])=>`<option value="${k}" ${String(selected)===String(k)?'selected':''}>${t}</option>`).join('')}</select>`
}
const compareTick=p=>`<label class="tick"><input type="checkbox" data-compare="${p.id}" ${compare.includes(p.id)?'checked':''}>Összehasonlítom</label>`
const compareBar=()=>compare.length?`<div class="bar compare"><b>${compare.length} / 3 termék</b><div class="row">${action('clearCompare','Törlés','text')}${compare.length>1?link('osszevetes','Összehasonlítás','btn sm'):'Jelöljön még egyet'}</div></div>`:''
function comparison(){
 const ps=compare.map(find).filter(Boolean)
 if(!ps.length)return empty('Nincs összehasonlított termék')
 const row=(s,fn)=>`<tr><th>${s}</th>${ps.map(p=>`<td>${fn(p)}</td>`).join('')}</tr>`
 return page(link('bolt','Webáruház','')+' / Összehasonlítás',`<div class="bar"><h1>Termékek összehasonlítása</h1>${action('clearCompare','Mindet törlöm','link')}</div>
 <div class="scroll space"><table><tbody>${row('Modell',p=>link('termek/'+p.id,img(p.pic,p.name)+`<b>${p.brand} ${p.name}</b>`,'')+action('removeCompare:'+p.id,'Eltávolítás','link'))}
 ${row('Felhasználás',p=>cats[p.cat])}${row('Bruttó ár',p=>`<b>${ft(p.price)}</b>`)}
 ${row('Motorfeszültség',p=>p.v?p.v+' V':'–')}${row('Max. kaputömeg',p=>p.kg?p.kg+' kg':'–')}${row('Hossz / szárny / kar',p=>p.cat<3||p.cat===5?lengthOf(p):'–')}${row('A csomagban',p=>parts(p).join(', ')||'–')}
 ${[...new Set(ps.flatMap(p=>p.rows.map(r=>r[0])))].filter(k=>!['Gyártó','Márka','Motorfeszültség'].includes(k)&&ps.filter(p=>p.rows.some(r=>r[0]===k)).length>=2).map(k=>row(safe(k),p=>safe(p.rows.find(r=>r[0]===k)?.[1]||'–'))).join('')}
 ${row('Vásárlás',p=>action('add:'+p.id,'Kosárba','btn sm'))}</tbody></table></div><p class="space">A „–” jelöli a hiányzó vagy az adott típusra nem vonatkozó adatot. A beépítés feltételeit egyeztetni kell.</p>`)
}
function empty(s){return page('Webáruház',`<div class="stack"><h1>${s}</h1>${link('bolt','Tovább a webáruházba','link')}</div>`)}
const orderSummary=(delivery=0)=>`<div class="soft pad stack"><h3>Összesítés</h3>${lines().map(p=>`<div class="bar"><span>${cart[p.id]}${p.idx===133?" m":""} × ${p.name}${p.baseColor&&!p.grey?' · '+p.baseColor:''}</span><b>${ft(p.price*cart[p.id])}</b></div>`).join('')}<div class="bar small"><span>Átvétel</span><span id="delivery">${delivery?'Házhozszállítás':'Szaküzletben'}</span></div><div class="bar data"><b>Bruttó összeg</b><strong class="price">${ft(total())}</strong></div><small>A demóban az átvétel díjmentes. A szerelés külön ajánlat alapján kérhető.</small>${current==='kosar'?link('penztar','Tovább a pénztárhoz'):''}</div>`
function basket(){
 if(!count())return empty('A kosár még üres')
 return page(`${link('bolt','Webáruház','')} / Kosár`,`<h1>Kosár</h1><div class="cart space"><div>${lines().map(p=>`<div class="line">${img(p.pic,p.name)}<div class="stack compact">${link('termek/'+p.id,`<b>${p.brand} ${p.name}${p.baseColor&&!p.grey?" · "+p.baseColor:""}</b>`,'')}<div class="qty row">${ic('less:'+p.id,'minus','Mennyiség csökkentése')}<span>${cart[p.id]}${p.idx===133?" m":""}</span>${ic('more:'+p.id,'plus','Mennyiség növelése')}</div></div><div class="end"><b>${ft(cart[p.id]*p.price)}</b><div>${action('del:'+p.id,'Eltávolítás','text small')}</div></div></div>`).join('')}<div class="space">${link('bolt','Folytatom a vásárlást','link')}</div></div>${orderSummary()}</div>`)
}
const field=(s,name,opts='',val='')=>`<label>${s}<input name="${name}" ${opts} value="${safe(val)}"></label>`
const contact=()=>`<div class="grid two">${field('Név','person','required autocomplete="off"','Minta Anna')}${field('E-mail','email','required type=email autocomplete="off"','anna@example.com')}</div>`
const demoInfo='<div class="info">Próbaüzem. Használja a mintaadatokat. Az űrlap tartalma a böngészőben marad.</div>'
function cashier(){
 if(lines().some(p=>p.idx===149)&&!hasGarage())return empty('A rögzítőkészlet csak garázskapuval együtt rendelhető.')
 if(!count())return empty('A kosár üres')
 return page(`${link('kosar','Kosár','')} / Pénztár`,`<h1>Próbarendelés</h1><div class="cart space"><form id="checkout" class="stack">${demoInfo}${contact()}
 <h3>Átvétel</h3><label class="choice"><input name="how" type="radio" value="shop" checked><span>Személyesen, Kecskeméten<small>Ceglédi út 15. • Fizetés átvételkor</small></span></label>
 <label class="choice"><input name="how" type="radio" value="home"><span>Házhozszállítás<small>Fizetés utánvéttel</small></span></label>
 <div id="address" hidden>${field('Szállítási cím','address','disabled required','6000 Kecskemét, Minta utca 1.')}</div>
 <button class="btn">Próbarendelés véglegesítése</button></form>${orderSummary()}</div>`)
}
function confirmation(title,info){
 main.innerHTML=page('Visszaigazolás',`<div class="stack pad soft"><div class="row">${icon('check',32)}${tag('Sikeres próba')}</div><h1>${title}</h1><p class="lead">${info}</p><p>Nem történt valódi rendelés, adatküldés vagy fizetés.</p><div class="flex">${link('kezdolap','Kezdőlap')}${link('bolt','Webáruház','btn outline')}</div></div>`)
 window.scrollTo(0,0)
}
const measure=`<div class="guide"><svg viewBox="0 0 360 204" role="img" aria-label="A a szélesség, B a magasság, C a felső hely, D és E a két oldalsó káva"><g stroke="#10232e" stroke-width="2" fill="white"><path d="M12 184V12h336v172Z" fill="#d9e3e5"/><path d="M67 184V57h226v127Z"/></g><g stroke="#007784" stroke-width="2" fill="none"><path d="M73 151h214m-214-4v8m214-8v8M248 63v115m-4-115h8m-8 115h8M151 16v37m-4-37h8m-8 37h8M16 103h47m234 0h47"/></g><g fill="#005763" font-weight="bold" font-size="16"><text x="171" y="144">A</text><text x="257" y="122">B</text><text x="162" y="40">C</text><text x="33" y="92">D</text><text x="313" y="92">E</text></g></svg></div><p>A belső oldalról mérje meg a szabad nyílás szélességét (A) és magasságát (B). A felső helyet (C) és az oldalsó kávákat (D, E) külön adja meg milliméterben.</p>`
const getQuote=(key,opt)=>{
 let product=find(key),i=product?sectionId(product):sections.findIndex(s=>s[0]===key)
 return {step:i<0?1:2,i,product,sub:quoteLabel(i,opt)||(i>1&&['0','1'].includes(opt)?[['Szekcionált ipari kapu','Gyorskapu'],['Parkoló','Telephely']][i-2][Number(opt)]:''),mode:'visit',values:{},photo:'',color:colors[color][0]}
}
const radios=(name,opts,value)=>opts.map(([k,s,d])=>`<label class="choice"><input type="radio" name="${name}" value="${k}" ${value===k?'checked':''}><span><strong>${s}</strong>${d?`<small>${d}</small>`:''}</span></label>`).join('')
const photoField=()=>`<label>Fotó a helyszínről (opcionális)<input id="photo" type="file" accept="image/jpeg,image/png,image/webp"></label><div id="preview">${quote?.photo?`<img class="photo" src="${quote.photo}" alt="Fotó előnézete">${action('removePhoto','Fotó eltávolítása','link')}`:''}</div>`
const valuesOf=form=>Object.fromEntries(new FormData(form).entries())
function quoteForm(){
 const {step,i,product,sub,mode,values:v}=quote
 const s=sections[i],subject=product?product.brand+' '+product.name+(product.baseColor&&!product.grey?' · '+product.baseColor:''):sub||s?.[1]
 const steps=`<div class="grid steps">${['Kaputípus','Méretek','Kapcsolat'].map((t,j)=>`<div class="step ${step>j?'on':''}">${j+1}. ${t}</div>`).join('')}</div>`
 if(step===1)return page('Ajánlatkérés',`<div class="stack">${tag('Felmérés és telepítés')}<h1>Milyen kapuhoz kér ajánlatot?</h1>${steps}${choices('ajanlat')}<p>Nem kell előre ismernie a pontos méreteket. A következő lépésben felmérést is kérhet.</p></div>`)
 const dims=i===0?[['A · Szélesség','w'],['B · Magasság','h'],['C · Felső hely','c'],['D · Bal oldal','d'],['E · Jobb oldal','e']]:i===1?[['Hossz vagy szárnyhossz','w'],['Tömeg (kg)','kg'],['Napi nyitások','uses']]:[['Szélesség','w'],...(i===2?[['Magasság','h']]:[]),['Napi nyitások','uses']]
 const fields=`<div class="stack" id="dims" ${mode==='visit'?'hidden':''}>${i===0?measure:''}<div class="grid two">${dims.map(([t,k])=>field(t+(['kg','uses'].includes(k)?'':' (mm)'),k,`type="number" min="1" step="1" ${k==='w'||k==='h'?'data-required':''}`,v[k])).join('')}</div></div>`
 return page(`Ajánlatkérés / ${subject}`,`<div class="split"><form id="quote" class="stack">${tag(subject)}<h1>${step===3?'Hogyan érhetjük el?':i===0?'Mekkora a kapunyílás?':'Szüksége van felmérésre?'}</h1>${steps}
 ${step===2?`${radios('mode',[['visit','Helyszíni felmérést kérek','Elég a települést és az elérhetőségét megadnia.'],['known','Megadom a méreteket','Amit nem ismer, később pontosítjuk.']],mode)}${fields}
 ${i===0&&!product?`<label>Szín${select('color',[...colors.map(([s])=>[s,s]),['Nyitott','Még nem döntöttem']],quote.color,'Kiválasztott szín')}</label>`:''}${photoField()}`:
 `${demoInfo}<p>${mode==='visit'?'Helyszíni felméréssel':'Megadott méretekkel'}${i===0&&!product?' · '+quote.color:''}${quote.photo?' · Fotó kiválasztva':''}</p>${contact()}${field('Település','town','required','Kecskemét')}<label>Megjegyzés<textarea name="note" placeholder="Pl. mikor érhető el?"></textarea></label>`}
 <div class="bar">${action('backQuote','Vissza','link')}<button class="btn">${step===2?'Tovább a kapcsolathoz':'Próbaigény elküldése'}</button></div></form>
 <div class="backdrop inverse">${img(product?.pic||s[3],subject,product?'object':'')}<div class="pad stack">${tag('Kecskemét és környéke')}<p class="lead">${i===0?'A kecskeméti szaküzlet a település alapján előre egyezteti a felmérés időpontját és az esetleges kiszállási díjat.':'A település és a munka jellege alapján egyeztetjük a kiszállás feltételeit.'}</p>${phone}</div></div></div>`)
}


function service(){
 return page('Szerviz',`<div class="split"><form id="service" class="stack">${tag('Szerviz és alkatrész')}<h1>Miben segíthetünk?</h1>${demoInfo}
 <label>Ügytípus${select('service',[['fix','Hiba bejelentése'],['part','Alkatrész azonosítása'],['advice','Javítás vagy csere?']],'fix','Ügytípus')}</label>
 ${field('Típus vagy rendelési szám (opcionális)','model','placeholder="Pl. WOLF424"')}${contact()}<label>A kérdés röviden<textarea required name="issue" placeholder="Mi történt a kapuval?"></textarea></label>
 ${photoField()}<button class="btn">Próbabejelentés</button></form>
 <div class="stack"><div class="backdrop inverse">${img('c10.jpg','Benincà sorompó')}<div class="stack pad"><h3>Műszaki segítség saját vásárlóinknak</h3><p>Kecskemét és 100 km-es körzete<br>Hétfő–péntek 7–17</p><a href="tel:+36706230095" class="row">${icon('phone')}+36 70 623 0095</a></div></div><details><summary>Javítás vagy csere?</summary><p>Az egyeztetéshez készítse elő a hajtás típusát, korát, a hibajelzést és a korábbi javítások adatait. Ezek alapján a szerviz javasolhat helyszíni vizsgálatot.</p></details></div></div>`)
}
let lastKey='', noticeTimer
function notice(s){clearTimeout(noticeTimer);$('.notice').textContent=s;noticeTimer=setTimeout(()=>$('.notice').textContent='',2900)}
function show(t,h){
 dialog.innerHTML=`<div class="bar"><h2 id="modalTitle">${t}</h2>${ic('close','close','Bezárás')}</div><div class="stack">${h}</div>`
 if(!dialog.open)dialog.showModal()
}
function search(q=''){
 $('#hits').innerHTML=matching(q).map(p=>link('termek/'+p.id,`${catalogImage(p.pic,p.name)}<span><b>${p.brand} ${p.name}</b>${ft(p.price)}</span>`,'row result')).join('')||'<p>Nincs találat. Próbálkozzon másik típussal.</p>'
}
function navigate(path){
 if(location.hash==='#'+path)render(true)
 else location.hash=path
}
function syncDimensions(){
 if(!$('#dims'))return
 let disabled=$('#quote').elements.mode.value==='visit'
 $('#dims').hidden=disabled
 $('#dims').querySelectorAll('input').forEach(el=>{el.disabled=disabled;el.required=!disabled&&el.hasAttribute('data-required')})
}
function render(reset=false,top=true){
 dialog.close()
 let [key,id,opt]=location.hash.slice(1).split('/')
 if(!key||key==='main')key='kezdolap'
 if(current!==key||reset){if(quote?.photo)URL.revokeObjectURL(quote.photo);quote=null}
 current=key
 const sec=sections.findIndex(s=>s[0]===key)
 if(key==='bolt'&&(reset||!filters.sort||lastKey!==id)){const category=Number.isInteger(+id)&&cats[+id]?+id:0;filters=current==='bolt'&&lastKey===id&&rememberedShop?.cat===category?{...rememberedShop}:initialFilters(category);lastKey=id}
 if(key==='ajanlat'&&(!quote||reset))quote=getQuote(id,opt)
 if(key==='szerviz'&&!quote)quote={photo:''}
 const routes={kezdolap:home,bolt:shop,termek:()=>find(id)?details(find(id)):empty('A termék nem található'),kosar:basket,penztar:cashier,ajanlat:quoteForm,szerviz:service,osszevetes:comparison,tervezo:designPage,valaszto:recommendPage,kalkulator:calcPage,uzlet:showroom,referenciak:()=>projectsPage(id),tudastar:()=>library(id),megoldas:()=>solutionPage(id),gyorskapuk:()=>fastPage(id)}
 header()
 main.innerHTML=sec>=0?richCategory(sec):(Object.hasOwn(routes,key)?routes[key]():home())
 if(key==='szerviz')main.insertAdjacentHTML('beforeend',serviceHelp())
 syncDimensions()
 mountPremium()
 document.title=(main.querySelector('h1')?.innerText.replaceAll('\n',' ')||'Szaküzlet')+' | Koffenstein demó'
 if(top){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function setQty(id,n){
 if(n>0&&find(id)?.idx===149&&!hasGarage()){show('Garázskapu szükséges','<p>A rögzítőkészlet csak garázskapuval együtt rendelhető.</p>'+link('bolt/4','Garázskapuk'));return false}
 if(n>99){notice('Legfeljebb 99 db választható.');return false}
 if(n>0)cart[id]=n;else delete cart[id]
 saveState();return true
}
function updateCompare(){
 saveState()
 if(current==='osszevetes'){render(false,false);return}
 if($('#compareBar'))$('#compareBar').innerHTML=compareBar()
 document.querySelectorAll('[data-compare]').forEach(x=>x.checked=compare.includes(x.dataset.compare))
}
function removePhoto(){
 if(quote.photo)URL.revokeObjectURL(quote.photo)
 quote.photo='';$('#photo').value='';$('#preview').innerHTML=''
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.hash&&a.origin===location.origin){
  if(a.classList.contains('skip')){e.preventDefault();main.focus();return}
  if(!e.ctrlKey&&!e.metaKey&&a.target!=='_blank'){e.preventDefault();dialog.close();navigate(a.hash.slice(1))}
  return
 }
 const el=e.target.closest('[data-action]')
 if(!el)return
 const [k,id]=el.dataset.action.split(':'),p=find(id)
 switch(k){
 case 'close':dialog.close();break
 case 'menu':show('Menü',[...paths,['tudastar','Tudástár'],['sorompo','Sorompók'],['tervezo','Fotós kaputervező'],['valaszto','Kapunyitó-választó'],['referenciak','Referenciák'],['uzlet','Szaküzlet']].map(([key,t])=>link(key,t,'link')).join('')+link('ajanlat','Ajánlatot kérek'));break
 case 'demo':show('A bemutatóról','<p>A kosár és az összehasonlítás ezen az eszközön marad. A rendelés és az ajánlatkérés csak szimuláció, a mintaadatokat nem továbbítjuk.</p><p>A nyitókép illusztráció. A termékek és árak forrása a Kaputechnika Webshop 2026. decemberi kínálata. A telefonos és térképes hivatkozások valódi elérhetőségeket nyitnak meg.</p>'+action('resetAll','Kosár és összehasonlítás ürítése','btn outline'));break
 case 'resetAll':cart={};compare=[];color=0;saveState();navigate('kezdolap');break
 case 'search':show('Termékkeresés','<input type="search" autofocus id="quick" aria-label="Keresőszó" placeholder="Pl. WOLF424 vagy garázskapu"><div id="hits"></div>');search();$('#quick').focus();break
 case 'ref':navigate('referenciak/'+id);break
 case 'paint':color=+id;$('.door').style.setProperty('--paint',colors[color][1]);$('#color').textContent=colors[color][0];document.querySelectorAll('.swatch').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===color)));break
 case 'measure':show('Hogyan mérjem le a nyílást?',measure+link('ajanlat/garazs','Tovább az ajánlatkéréshez'));break
 case 'reset':rememberedShop=null;filters=initialFilters(0);navigate('bolt');break
 case 'clearCompare':compare=[];updateCompare();break
 case 'removeCompare':compare=compare.filter(k=>k!==id);updateCompare();break
 case 'add':if(setQty(id,(cart[id]||0)+1))show('A termék a kosárba került',`<div class="row result">${img(p.pic,p.name)}<div><b>${p.brand} ${p.name}${p.baseColor&&!p.grey?" · "+p.baseColor:""}</b>${ft(p.price)}</div></div><div class="bar"><b>Kosár (${count()} db)</b><strong class="price">${ft(total())}</strong></div>${link('kosar','Kosár megtekintése')}${link('bolt','Folytatom a vásárlást','link')}`);break
 case 'more':case 'less':case 'del':setQty(id,k==='del'?0:cart[id]+(k==='more'?1:-1));render(false,false);break
 case 'backQuote':if(quote.step===3){quote.step=2;render()}else navigate('ajanlat');break
 case 'removePhoto':removePhoto();break
 }
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query'){filters.query=el.value;filters.limit=18;refreshGrid()}
 if(el.id==='quick')search(el.value)
})
document.addEventListener('change',e=>{
 const el=e.target
 if(el.closest('.filters')){
  if(el.name==='cat'){rememberedShop=null;filters=initialFilters(+el.value);navigate(+el.value?'bolt/'+el.value:'bolt')}
  else{filters[el.name]=['sort','brand'].includes(el.name)?el.value:+el.value;filters.limit=18;refreshGrid()}
 }
 if(el.dataset.compare){
  const k=el.dataset.compare
  if(el.checked&&compare.length>=3){el.checked=false;notice('Egyszerre három termék hasonlítható össze.');return}
  compare=el.checked?[...compare,k]:compare.filter(x=>x!==k);updateCompare()
 }
 if(el.name==='mode')syncDimensions()
 if(el.id==='photo'){
  const file=el.files[0];removePhoto()
  if(!file)return
  if(file.size>10000000||!['image/png','image/jpeg','image/webp'].includes(file.type)){notice('Legfeljebb 10 MB méretű JPG, PNG vagy WebP kép választható.');return}
  quote.photo=URL.createObjectURL(file)
  $('#preview').innerHTML=`<img class="photo" src="${quote.photo}" alt="Fotó előnézete">${action('removePhoto','Fotó eltávolítása','link')}`
 }
 if(el.name==='how'){
  const home=el.value==='home'
  $('#address').hidden=!home;$('#address input').disabled=!home;$('#delivery').textContent=home?'Házhozszállítás':'Szaküzletben'
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 const form=e.target
 if(form.id==='checkout'){
  const info=`${count()} db termék · ${ft(total())} · ${$('#delivery').textContent}`
  cart={};saveState();confirmation('Próbarendelés rögzítve',info)
 }
 if(form.id==='quote'&&quote.step===2){
  quote.values=valuesOf(form);quote.mode=quote.values.mode;quote.color=quote.values.color||quote.color;quote.step=3;render();return
 }
 if(form.id==='service'||form.id==='quote'){
  if(quote.photo)URL.revokeObjectURL(quote.photo)
  const info=form.id==='service'?'Szervizbejelentés':(quote.product?.name||quote.sub||sections[quote.i][1])+' · '+(quote.mode==='known'?'Megadott méretekkel':'Helyszíni felméréssel')
  quote=null;confirmation('Köszönjük a próbaigényt!',info)
 }
})
window.addEventListener('hashchange',()=>render(true))
if('scrollRestoration' in history)history.scrollRestoration='manual'


