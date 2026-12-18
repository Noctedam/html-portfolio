
'use strict'
const groupText=[
 'A lakossági kapuktól az ipari rendszerekig. Keressen típusra, méretre vagy tartozékra.',
 'Mérje meg a mozgó kaputest teljes hosszát, és ellenőrizze a tömegét. Hossz szerinti szűrésnél csak az ismert határértékű modellek jelennek meg.',
 'A méretet egy szárnyra adja meg. A pántoknál rendelkezésre álló hely és a tömör burkolat befolyásolja a hajtás kiválasztását.',
 'A sín hossza, a kapulap tömege és a nyílás magassága együtt határozza meg, melyik szett fér el a garázsban.',
 'Válasszon szélességet és magasságot milliméterben. Ha a nyílás eltér a kész méretektől, kérhet egyedi felmérést.',
 'A szűrő a névleges karhosszt mutatja. A szabad átjáróhoz a sorompóház és a karvég helyével is számolni kell.',
 'A fogaskerék modulja, a rögzítőfülek iránya és a mozgási út alapján válasszon fogaslécet. Lejtős pályához fékek is elérhetők.',
 'Érzékelő, tartóoszlop vagy védőház keresésekor a meglévő fotocella típusát is ellenőrizze.',
 'Egy távirányító azonosításához a frekvencia mellett a kódolás és a rádióvevő típusa is szükséges.',
 'A vezérlés villogókimenetének adatai alapján válasszon fényjelzőt.',
 'Egy új rádióvevő a kezelési lehetőségeket bővíti. Komplett vezérlő cseréjénél a motor és az érzékelők illeszkedése is fontos.',
 'Mobilhálózat, WiFi vagy vezetékes hálózat alapján is választhat. Ellenőrizze a lefedettséget a vezérlő közvetlen közelében.',
 'A sorompóháznak és a karnak külön típuskódja lehet. A világításhoz és megtámasztáshoz mindkettőt jegyezze fel.',
 'Az áramkimaradás áthidalása és a hálózattól független üzem különböző méretezést igényel. A választáshoz adja meg a motor típusát.',
 'A vasalat és a rögzítési pontok mellett a kézi nyitást és az okostelefonos vezérlést is érdemes megtervezni.',
 'A tengelyméret, a rendelkezésre álló tápellátás és a kapu felülete segít az ipari hajtás kiválasztásában.',
 'Telephelyi bejáratokhoz az óránkénti nyitásszámot és a járműforgalom ritmusát is adja meg.'
]
const sectionId=p=>p.cat===15||p.idx===161?2:[0,1,1,0,0,3,1,1,1,1,1,1,3,1,0][p.cat]
const groups=[[4,3,14],[1,2,6],[8,7,9,10,11,13],[5,12,16,15]]
const groupTitles=['Garázskapuk','Kertkapuk','Vezérlés és tartozékok','Ipari megoldások']
const guideIds=['motor','motor','motor','wifi','meres','belepes','motor','motor','wifi','motor','motor','wifi','belepes','motor','meres','ipari','ipari']
const catalogImage=(f,alt)=>img(f,safe(alt)).replace('<img ','<img loading="lazy" decoding="async" ')
const colorModels=items.filter(p=>[155,157].includes(p.idx)).map(p=>({...p,id:p.id+'grey',name:p.name+' · Szürke',grey:true}))
const orderItems=[...items,...colorModels]
const hasGarage=()=>lines().some(x=>x.cat===4)
const money=p=>ft(p.price)+(p.idx===133?' / m':'')
const itemGuides=p=>guideIds[p.cat]
const labels=p=>p.cat===4?'Fehér · 40 mm · WiFi':p.title.replace(/^(BENINCA|BFT|POWERTECH|KOFFENSTEIN|MILNER TORE|HI-MOTIONS)[ -]+/i,'').replace(p.name,'').replace(/[–-] \d év garanci.*$/i,'').trim().replace(/^\s*–\s*/,'')
const categoriesFor=c=>items.filter(p=>!c||p.groups.includes(c))
const wordIndex=new Map(items.map(p=>[p.id,norm([p.name,p.brand,p.title,...p.groups.map(k=>cats[k]),p.id,...p.kit,...p.rows.flat()].join(' '))]))
function matching(q){
 const words=q.toLowerCase().replace(/(\d)\s*[x×*]\s*(\d)/g,'$1$2').split(/\s+/).map(norm).filter(Boolean)
 const rank=p=>norm(p.name)===words.join('')?0:words.every(w=>norm(p.name+p.title).includes(w))?1:2
 return items.filter(p=>words.every(w=>wordIndex.get(p.id).includes(w))).sort((a,b)=>rank(a)-rank(b))
}
function card(p){
 return `<article class="prod panel"><a href="#termek/${p.id}">${catalogImage(p.pic,p.title)}${tag(p.brand)}<h3>${safe(p.name)}</h3><p>${safe(labels(p))}</p></a><div class="price">${money(p)}</div><div class="bar">${link('termek/'+p.id,'Részletek','btn dark sm')}${compareTick(p)}</div></article>`
}

function selectors(p){
 const family=p.cat
 const sections={
  1:['A kapu hossza és tömege','Az átjáró szélessége csak a szabad nyílást mutatja. Úszókapunál az ellensúlyos rész is együtt mozog a kapuval. A tömeghez ezt és a teljes burkolatot számítsa hozzá.',p.kit.includes('4 m fogasléc')?'A négy egyméteres fogasléchez a teljes mozgási út alapján további elemekre is szükség lehet.':'Külön ellenőrizze, milyen fogasléc illik a meglévő fogaskerékhez, és hány méter szükséges a teljes nyitáshoz.'],
  2:['Méretezés két szárnyra','A hosszadat egy szárnyra vonatkozik. Eltérő szélességű kapuszárnyaknál mindkét méretet adja meg. A tömör felület a szélterhelés miatt kisebb kapunál is befolyásolja a választást.',[36,43].includes(p.idx)?'A burkolat alatti elhelyezés miatt már a térkövezés előtt érdemes meghatározni a hajtások helyét.':'Egy felülnézeti fénykép a pántról, a pillérről és a kerítés belső síkjáról segít megítélni, hogyan fér el a hajtás.'],
  3:['A megfelelő sín kiválasztása','A nyitott kapu fölött a motoron kívül a sínnek is helyet kell hagyni. A nyílás magasságát és a garázs belső hosszát a kész padlószinthez mérje.','Meglévő kapunál küldjön képet a vezetősínről és a kapu belső oldaláról. A kapulap súlya és a vasalat állapota is befolyásolja, mekkora hajtásra van szükség.'],
  4:['Beépítés a garázsba',`A kiválasztott kapu névleges felülete ${(p.w*p.h/1e6).toLocaleString('hu-HU',{maximumFractionDigits:2})} m². A belső oldalon a két káva szélességét külön mérje meg. Az áthidaló és a mennyezet közötti helyet a táblázatban szereplő vasalathoz kell ellenőrizni.`,'A 40 mm-es panel magja poliuretánhab. A táblázat hőátbocsátási értéke magára a panelre vonatkozik. A teljes beépített kapunál a méret és a csatlakozások tömítése is számít.'],
  5:['A behajtó kialakítása',`A ${p.m} méteres kar felnyitásakor az átjáró fölé fordul. Jelölje meg, ha a bejáratot tető, vezeték vagy faág keresztezi. A kar végénél a támasz helyét is figyelembe kell venni.`,'A beléptetés tervezéséhez adja meg a csúcsórában érkező járművek számát. A rendszeres használók, a vendégek és a gyalogosok útját külön érdemes megtervezni.'],
  6:['A helyszín felmérése','A kapu teljes mozgási útja mellett mérje fel a fogaskerék helyét is. A kapu lejtése és az alsó tartóprofil mérete különösen fontos a kiválasztáshoz.','Meglévő alkatrész cseréjénél a fogazat oldaláról készült közeli kép és a régi elem jelölése segíti az azonosítást.'],
  7:['Érzékelés a bejáratnál','Rajzolja be a két oldali tartópontot és a köztük lévő távolságot. Jelölje meg, hol van pillér, illetve melyik oldalon érhető el kábel.','Tartó vagy védőház rendelésekor a használni kívánt érzékelő pontos típusát is adja meg. Azonos oszlopmagasság mellett a rögzítés eltérhet.'],
  8:p.idx===91||p.idx===92?['Beléptetés kódzárral','A kódzár a bejárat mellé kerül. Az elhelyezésnél a gyalogos és az autóból történő használat eltérő magasságot igényelhet.','Több felhasználó esetén gondolja át, hány külön azonosítóra lesz szükség, és ki fogja kezelni a hozzáféréseket.']:['Csere vagy új távirányító','Ha a régi távirányító megvan, készítsen képet az előlapról és a hátoldali jelölésről. Ennek hiányában a rádióvevő típusa segít megállapítani, melyik adó tanítható hozzá.','Társasházi használatnál a vevő kezelőjével előzetesen egyeztetni kell az új adó felvételét. A gombok száma a vezérelhető funkciók számát jelzi.'],
  9:['A jelzőfény helye','A kapu mozgását jelző fényhez olyan helyet érdemes keresni, amely az érkezési irányokból jól látható. A kiválasztáshoz a vezérlő adattáblája is hasznos.','A kapumotor feszültsége és a jelzőfénynek szánt kimenet feszültsége eltérhet. A megfelelő típust a vezérlő dokumentációja alapján egyeztetjük.'],
  10:['Illesztés a meglévő rendszerhez','A vezérlés az egész kapu működését irányítja, a rádióvevő a kézi adó parancsát fogadja. Ha csak új távirányítókat szeretne használni, először a vevő bővíthetőségét célszerű ellenőrizni.','Rendelés előtt írja össze a motorok típusát, a használt távirányítókat és az érzékelőket. A tápellátás és a motoroldali kimenet külön adat.'],
  11:['Távoli kezelés tervezése','A nyitási parancs továbbítása és a tényleges kapuállapot visszajelzése külön funkció. Jelezze, ha távolról is látni szeretné, hogy bezáródott-e a kapu.','Közös használat esetén a kezelendő kapuk számát, a hozzáférések körét és a helyszínen elérhető hálózatot is érdemes megadni.'],
  12:['Melyik változat illik a sorompóhoz?','A sorompóház és a kar felirata eltérhet. Az egyeztetéshez mindkettőről készítsen képet, és mérje meg a kar teljes hosszát.','A meglévő világítás, gumiprofil vagy támaszték is befolyásolhatja a tartozék kiválasztását. Jelezze, melyik elemet szeretné cserélni vagy megtartani.'],
  13:['Mennyi tartalék szükséges?','A méretezés kiindulópontja a kapunyitó típusa és az áramkimaradás idejére tervezett nyitások száma. Az akkumulátor kapacitásából önmagában nem következik a működési idő.','Az egyeztetéshez a vezérlő típusjelét is adja meg. A töltés módja és a tartalék táp csatlakozása modellenként változik.'],
  14:['Meglévő kapuhoz rendelné?','A kapulap belső oldaláról és a jelenlegi vasalatról készült fotó segít azonosítani a megfelelő kivitelt. A nyílásméret mellett a rögzítési helyek kialakítása is lényeges.','Ha új garázskapuval együtt rendel, a kiválasztott méretet és a mennyezet anyagát is jelezze az egyeztetéskor.'],
  15:['Tengelyvégi elhelyezés','A hajtás a kapu tengelyének végén kap helyet. A kapufelület mellett a tengely átmérője, a szabad oldaltávolság és a rugórendszer kialakítása is fontos.','Küldje el a meglévő motor és vezérlő típusjelét, a helyszínen rendelkezésre álló feszültséget, valamint az óránként várható nyitások számát.']
 }
 const [heading,t1,t2]=sections[family]
 return `<section class="practical"><h3>${heading}</h3><p>${t1}</p><p>${t2}</p></section>`
}
function shortcuts(){
 return `<div class="grid four quickCats">${[[4,'Garázskapuk','g2500'],[1,'Kapunyitók','wolf424'],[8,'Távirányítók','togo4va'],[5,'Sorompók','lady4']].map(([c,label,id])=>link('bolt/'+c,img(find(id).pic,'')+`<b>${label}</b>`,'')).join('')}</div>`
}

function categoryPanel(cat){
 return `${cat?'':shortcuts()}<details class="aisles"><summary>Összes kategória <span>${cat?cats[cat]:'Mind a '+items.length+' termék'}</span></summary><div class="grid four">${groups.map((group,i)=>`<section><h3>${groupTitles[i]}</h3>${group.map(c=>link('bolt/'+c,`<span>${cats[c]}</span><b>${categoriesFor(c).length}</b>`,c===cat?'picked':'')).join('')}</section>`).join('')}</div>${cat?link('bolt','Minden termék','link'):''}</details>`
}
function results(){
 const f=filters
 const prods=matching(f.query).filter(p=>(!f.cat||p.groups.includes(f.cat))&&(!f.brand||p.brand===f.brand)&&(!f.v||p.v===f.v)&&(!f.weight||p.kg>=f.weight)&&(!f.len||(f.cat===5?p.m===f.len:p.m>=f.len))&&(!f.w||p.w===f.w)&&(!f.h||p.h===f.h))
 if(!f.cat&&!f.query&&f.sort==='catalog'){
  const picked=['wolf424','g2500','bill3','togo4va','jim','lady4','pupilla','star','proup']
  const order=p=>picked.includes(p.id)?picked.indexOf(p.id):100+categoriesFor(p.cat).indexOf(p)
  prods.sort((a,b)=>order(a)-order(b))
 }
 if(f.sort!=='catalog')prods.sort((a,b)=>f.sort==='name'?a.name.localeCompare(b.name,'hu'):(a.price-b.price)*(f.sort==='desc'?-1:1))
 const shown=prods.slice(0,f.limit)
 return `<div class="bar space"><b aria-live="polite">${prods.length} találat${shown.length<prods.length?' · '+shown.length+' látható':''}</b><button type="button" class="link" data-shopreset>Szűrők törlése</button></div>`+(prods.length?related(shown)+(shown.length<prods.length?`<button class="btn dark moreCatalog" data-shopmore>További ${Math.min(prods.length-shown.length,18)} termék</button>`:''):`<div class="stack pad soft space"><h3>Nincs pontos találat</h3><p>Próbáljon rövidebb típusszámot, vagy nézze meg az összes kategóriát.</p>${action('reset','Minden termék','link')}${link('ajanlat','Segítséget kérek','link')}</div>`)
}
function shop(){
 const f=filters,c=f.cat,ps=categoriesFor(c)
 const options=(key,t,unit,values)=>select(key,[[0,t],...(values||[...new Set(ps.map(x=>x[key]).filter(Boolean))].sort((a,b)=>a-b)).map(n=>[n,String(n).replace('.',',')+unit])],f[key],t)
 const brands=[...new Set(ps.map(p=>p.brand))].sort()
 const g=guidesData[guideIds[c]]
 return page('Webáruház',`<div class="bar"><h1>${families[c]||'Kaputechnika webáruház'}</h1><label class="search">${icon('search')}<input type="search" aria-label="Termékkeresés" id="query" placeholder="Típus, méret, tartozék" value="${safe(f.query)}"></label></div>
 <p class="lead space">${groupText[c]}</p>
 ${categoryPanel(c)}
 <div class="filters flex space">
 ${select('cat',cats.map((v,i)=>[i,v]),c,'Kategória')}
 ${brands.length>1?select('brand',[['','Összes márka'],...brands.map(b=>[b,b])],f.brand,'Márka'):''}
 ${c===4?options('w','Szélesség',' mm')+options('h','Magasság',' mm'):''}
 ${c===1?options('weight','Kapu tömege',' kg',[450,500,600,800,1000,1200,1500,1700,2000,3500,4500])+options('len','Kapu hossza',' m',[5,6,8]):''}
 ${c===2?options('len','Szárnyhossz',' m',[2,2.1,2.5,3,3.5,4.5,5]):''}
 ${c===5?options('len','Karhossz',' m',[3,4,5,7,8]):''}
 ${[1,2,15,16].includes(c)?options('v','Feszültség',' V'):''}
 <div class="sort">${select('sort',[['catalog','Ajánlott sorrend'],['price','Ár szerint növekvő'],['desc','Ár szerint csökkenő'],['name','Név szerint']],f.sort,'Rendezés')}</div></div>
 <div id="results">${results()}</div>
 <div class="bar guideBar soft pad space"><div>${tag('Vásárlás előtt')}<h3>${g.title}</h3></div><div class="flex">${link('tudastar/'+guideIds[c],'Útmutató','link')}${c===4?link('tervezo','Fotós tervező'):c===5?link('sorompo','Sorompók'):c>=6?link('szerviz','Szakértői segítség'):link('valaszto','Kapunyitó-választó')}</div></div>
 <p class="space small">A 2026. december 18-i kínálat bemutatója. Egy termék több kategóriában is szerepelhet. A bruttó árak tájékoztató jellegűek, a készletet külön egyeztetjük. A próbarendelés nem kerül továbbításra.</p>${inlineCompare()}`)
}
function optionsFor(p){
 if(p.cat===4){
  const options=(key,label)=>select('door'+key, [...new Set(categoriesFor(4).map(x=>x[key]))].sort((a,b)=>a-b).map(n=>[n,n+' mm']),p[key],label)
  return `<div class="grid two"><label>Szélesség${options('w','Szélesség')}</label><label>Magasság${options('h','Magasság')}</label></div>`
 }
 if([155,157].includes(p.idx)){
  const base=items.find(x=>x.idx===p.idx).id
  return `<label>Sorompóház színe${select('variant',[[base,'Narancssárga'],[base+'grey','Szürke']],p.id,'Sorompóház színe')}</label><small>A képek az alaptípust mutatják.</small>`
 }
 if([163,164,167,168].includes(p.idx)){
  const idx=p.idx%2?163:164
  return `<label>Kézi működtetés${select('variant',[idx,idx+4].map((n,i)=>{const a=items.find(x=>x.idx===n);return [a.id,(i?'Gyorskioldású':'Láncos')+' · '+a.name]}),p.id,'Kézi működtetés')}</label>`
 }
 return ''
}
function gallery(p){
 const pics=p.gallery
 return `<div class="gallery"><button type="button" class="photoZoom" aria-label="Nagyítás" data-zoom>${img(p.pic,safe(p.title),'pic object')}<span>${icon('search',18)} Nagyítás</span></button>
 ${pics.length>1?`<div class="thumbs">${pics.map((f,i)=>`<button type="button" data-thumb="${i}" aria-pressed="${!i}" aria-label="${i+1}. kép">${catalogImage(f,'')}</button>`).join('')}</div>`:''}</div>`
}
function details(p){
 const rec=p.rec.map(find).filter(Boolean)
 const more=items.filter(t=>t.cat===p.cat&&t.idx!==p.idx&&!p.rec.includes(t.id)).sort((a,b)=>Math.abs(a.price-p.price)-Math.abs(b.price-p.price)).slice(0,3)
 const guide=itemGuides(p)
 const top=p.cat<=5||p.cat===15
 
 const fields=p.cat<=5?specs(p):[]
 const title=p.cat===4?p.name+' garázskapu':p.title.replace(/\s*[–-] \d év garanci.*$/i,'')
 return page(`${link('bolt','Webáruház','')} / ${link('bolt/'+p.cat,cats[p.cat],'')} / ${safe(p.name)}`,
 `<div class="split productIntro">${gallery(p)}
 <div class="stack">${tag(p.brand+' / '+cats[p.cat])}<h1>${safe(title)}</h1>
 ${fields.length?`<div class="flex data bar">${fields.map(([v,n])=>`<div><b>${v}</b><small>${n}</small></div>`).join('')}</div>`:''}
 <p class="introNote">${safe(p.notes)}</p>${optionsFor(p)}
 <div class="bar"><span class="price">${money(p)}</span><small>Bruttó bemutatóár</small></div>
 <div class="flex actions">${action('add:'+p.id,'Kosárba teszem')}${link('ajanlat/'+p.id,top?'Telepítéssel kérem':'Egyeztetek a bolttal','btn dark')}</div>
 ${p.cat<=5?action("estimate:"+p.id,"Árkalkuláció és PDF-ajánlat","link"):''}
 <div class="flex bar">${compareTick(p)}${jump('specSheet','Műszaki részletek')}</div></div></div>
 <div class="featureSplit sheet" id="specSheet"><div>${headBlock(p.name,'Műszaki adatok')}${facts(p.rows.map(row=>row.map(safe)))}</div>
 <div class="stack">${p.kit.length?`<h2>A csomag tartalma</h2><div class="bullets">${p.kit.map(t=>`<span class="row">${icon('check',18)}${t}</span>`).join('')}</div>`:''}
 ${selectors(p)}<div class="soft pad stack"><h3>Mire figyeljen választáskor?</h3><p>${groupText[p.cat]}</p>
 ${link('tudastar/'+guide,guidesData[guide].title,'link')}${p.cat===4?action('measure','Mérési rajz','link'):''}</div>
 ${p.extra.length?`<h3>További képek és részletek</h3><div class="extraPics">${p.extra.map((f,i)=>`<button data-extra="${i}" aria-label="Kiegészítő kép nagyítása, ${i+1}">${catalogImage(f,p.name+' · részlet '+(i+1))}</button>`).join('')}</div><small>A képeken külön rendelhető kiegészítők is szerepelhetnek.</small>`:''}
 ${qa([['Hogyan ellenőrizhetem, hogy megfelelő-e?',guidesData[guide].intro+' Az egyeztetéshez a választott termék neve automatikusan átkerül az ajánlatkérésbe.'],['Mit tartalmaz az ár?','A feltüntetett bruttó termékár a 2026. december 18-i katalógusból származik. A kiszállítás és a szerelés költségét külön egyeztetjük. A próbarendelés nem jár fizetéssel.']])}
 <a class="link" target="_blank" rel="noopener noreferrer" href="${safe(p.url)}">Eredeti termékadatlap megnyitása</a></div></div>
 ${rec.length?`<section class="shopRelated">${headBlock('Webáruház','Kapcsolódó termékek')}${related(rec)}</section>`:''}
 <div class="space">${headBlock('Összehasonlításhoz','Hasonló modellek')}${related(more)}${link('bolt/'+p.cat,'Teljes kategória','link space')}</div>
 ${inlineCompare()}`)
}


let rememberedShop
function refreshGrid(){
 $('#results').innerHTML=results()
 rememberedShop={...filters}
}
document.addEventListener('change',ev=>{
 const el=ev.target
 if(el.name==='variant')navigate('termek/'+el.value)
 if(['doorw','doorh'].includes(el.name)){
  const choice=items.find(a=>a.w===+$('[name=doorw]').value&&a.h===+$('[name=doorh]').value)
  if(choice)navigate('termek/'+choice.id)
 }
})
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button')
 if(!el)return
 const d=el.dataset
 if('shopreset' in d){filters=initialFilters(filters.cat);rememberedShop=null;render(false,false)}
 if('shopmore' in d){
  const n=filters.limit
  filters.limit+=18
  refreshGrid()
  const next=$('#results').querySelectorAll('article')[n]
  if(next){next.querySelector('a').focus({preventScroll:true});next.scrollIntoView({block:'start'})}
 }
 if(!['zoom','extra','thumb','step'].some(k=>k in d))return
 const p=find(location.hash.split('/')[1])
 if(!p)return
 const thumb=$('[data-thumb][aria-pressed=true]')
 if('thumb'in d){
  $('.photoZoom img').src=el.querySelector('img').src
  document.querySelectorAll('[data-thumb]').forEach(x=>x.setAttribute('aria-pressed',String(x===el)))
  return
 }
 const extra='extra'in d||('step'in d&&el.closest('.zoomed').dataset.group==='extra')
 const files=extra?p.extra:p.gallery
 const index=(Number(d.step??d.extra??thumb?.dataset.thumb??0)+files.length)%files.length
 const body=`<div class="zoomed" data-group="${extra?'extra':'main'}">${img(files[index],safe(p.name))}${files.length>1?`<div class="bar"><button class="btn outline sm" data-step="${index-1}">Előző</button><b aria-live="polite">${index+1} / ${files.length}</b><button class="btn outline sm" data-step="${index+1}">Következő</button></div>`:''}</div>`
 if('step'in d){const dir=+d.step<+el.closest('.zoomed').querySelector('b').textContent.split('/')[0]-1?0:1;$('.zoomed').outerHTML=body;dialog.querySelectorAll('[data-step]')[dir].focus()}
 else show(safe(p.name),body)
})


