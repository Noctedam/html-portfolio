
'use strict'
const rpic=(n,s,cl='')=>img('r'+n+(n==='2-12'?'.jpg':'.webp'),s,cl)
const jump=(id,s)=>`<button type="button" class="link" data-jump="${id}">${s}</button>`
const headBlock=(label,title,lead='')=>`<div class="blockHead">${tag(label)}<h2>${title}</h2>${lead?`<p>${lead}</p>`:''}</div>`
const zone=(id,body,cls='')=>`<section class="zone ${cls}" id="${id}"><div class="wrap">${body}</div></section>`
const qa=rows=>`<div class="faqList">${rows.map(([t,s])=>`<details><summary>${t}</summary><p>${s}</p></details>`).join('')}</div>`
const facts=rows=>`<dl class="facts">${rows.map(([s,t])=>`<div><dt>${s}</dt><dd>${t}</dd></div>`).join('')}</dl>`
const chapterNav=rows=>`<div class="chapterNav"><div class="wrap"><select id="chapterSelect" aria-label="Ugrás a fejezethez"><option value="">Tartalom ezen az oldalon</option>${rows.map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select>${rows.map(([k,t])=>jump(k,t)).join('')}</div></div>`
const related=ps=>`<div class="grid products space">${ps.map(card).join('')}</div>`
const pageHero=(kicker,title,desc,picture,primary,second)=>`<div class="editorial"><div class="wrap">${rpic(picture,title)}<div class="introContent">${tag(kicker)}<h1>${title}</h1><p>${desc}</p><div class="flex">${primary}${second}</div></div></div></div>`
const faqSection=(rows,k='ajanlat',label='Kérdések és válaszok')=>zone('faq',`<div class="doubleFaq"><div>${headBlock('Gyakori kérdések',label)}${link(k,'Személyes egyeztetést kérek','link')}</div>${qa(rows)}</div>`)
const offer=(title,text,route,pic,cta='Ajánlatot kérek')=>`<section class="offerBand"><div class="wrap">${rpic(pic,title)}<div class="inverse stack">${tag('Koffenstein · Kecskemét')}<h2>${title}</h2><p>${text}</p><div class="flex">${link(route,cta)}${phone}</div></div></div></section>`
const featureGrid=cards=>`<div class="grid illustrated">${cards.map(([n,s,t,k,caption])=>`<article>${link(k,rpic(n,s)+`<h3>${s}</h3>`,'')}<p>${t}</p>${link(k,caption||'Részletesen','link')}</article>`).join('')}</div>`
const infoRows=rows=>`<div class="rowsText">${rows.map(([t,s])=>`<div><h3>${t}</h3><p>${s}</p></div>`).join('')}</div>`
document.addEventListener('change',ev=>{
 if(ev.target.id==='chapterSelect'&&ev.target.value){
  document.querySelector('.chapterNav [data-jump="'+ev.target.value+'"]').click()
  ev.target.selectedIndex=0
 }
})
const solutions={
 lakossagi:{parent:0,n:'6-0',name:'Szekcionált garázskapuk',quote:'garazs/lakossagi',headline:'Mennyi hely kell a kapu mögött?',desc:'A kapulap vízszintes panelekből áll. Nyitáskor a vezetősín a mennyezet alá fordítja a paneleket, így a bejárat előtt nem kell helyet hagyni a kapu kilendülésének.',
 second:'6-15',caption:'A paneltől a kész kapuig',shop:4,
 data:[['Nyílás','Szélesség és magasság több ponton'],['Oldalsó kávák','A függőleges vezetősínek helye'],['Áthidaló alatt','Kész padlótól mért magasság'],['Mennyezet','Sín, motor és lámpák helye']],
 more:[['Szigetelt kapulap','A bemutatott 40 mm-es panel két külső lemeze között szigetelőréteg van. Fűtött garázsnál a panel mellett az alsó és oldalsó tömítések illeszkedését is ellenőrizni kell.'],['Fény és külön bejárás','Az ablakok magasságával szabályozható, mennyire látnak be az utcáról. Ha a garázsba gyalog is rendszeresen érkeznek, az egyedi kapuba külön személyajtó tervezhető.'],['Régi kapu cseréje','A régi keret eltávolítása után megváltozhat a szabad nyílás. A felméréskor egyeztetjük a bontás, a fogadófelület javítása és az új kapu felszerelésének sorrendjét.'],['Beépítés és átadás','A szerelő beállítja a kapu mozgását és a motor végállásait. Az átadáskor érdemes kipróbálni a távirányítókat és átbeszélni az áramszünet esetén követendő lépéseket.']]},
 szekcionalt:{parent:2,n:'2-5',name:'Ipari szekcionált kapuk',quote:'ipar/0',headline:'Fény, hőszigetelés és szabad átjárás',desc:'A kapulap vízszintes elemei a vezetősínen felfelé haladnak. A nyitott kapu helyét a csarnok belmagasságához, a világításhoz és a tető lejtéséhez igazítjuk.',
 data:[['Kapupanel','40 mm, poliuretán habbal'],['Acélburkolat','Mindkét oldalon 0,5 mm'],['Panelek magassága','500 és 610 mm'],['Alapszínek','RAL 9002 és RAL 9006'],['Választható kivitel','Ablak, panorámasáv, személybejáró']],
 more:[['Normál sínvezetés','A kapu a szemöldök felett a mennyezet felé fordul. A lámpák és gépészeti vezetékek helyét a nyitott kapulappal együtt érdemes ellenőrizni.'],['Függőleges vezetés','Magas csarnokban a kapulap a nyílás feletti fal előtt maradhat. Így a mennyezet nagyobb része szabadon használható.'],['Tetősíkot követő vezetés','Ferde tetőnél a sín a tető vonalát követheti. A lejtés és a tartószerkezet helye már a felméréskor fontos adat.']],second:'9-4',caption:'Melyik sínvezetés illik a csarnokhoz?',case:'panorama'},
 uszo:{parent:1,n:'5-6',name:'Toló- és úszókapuk',quote:'kert/uszo',headline:'Mennyi hely marad a kerítés mellett?',desc:'A kapu oldalra fut, ezért az autó a nyitási íven kívül is közel állhat a bejárathoz. A motor kiválasztása előtt a teljes kaputest útját kell ismerni.',
 data:[['Sínen futó kapu','Talajra rögzített sín és kerekek'],['Úszókapu','Görgőcsoportokon fut, nincs sín az úttesten'],['Amit mérjen le','Teljes kapuhossz és szabad átjáró'],['Amit fotózzon le','Görgők, oszlopok, alsó profil'],['Fontos körülmény','Tömör burkolat és szélterhelés']],
 more:[['A nyílás és a kaputest hossza eltérhet','Úszókapunál az ellensúlyos rész is helyet kér a kerítés mellett. A teljes hossz és a nyílás szélessége külön adat.'],['Mit jelent a fogasléc hossza?','A motor a kapura szerelt fogaslécen keresztül mozgatja a kaput. Több szettben 4 méter van, hosszabb úthoz további elemekre lehet szükség.'],['Mikor elég egy távirányító?','Egy családnál a kézi adók mellett jól jöhet a telefonos nyitás. Több felhasználónál azt is tisztázni kell, hogyan változnak a jogosultságok.']],second:'10-9',caption:'A sín és a motor találkozása',shop:1},
 szarnyas:{parent:1,n:'2-7',name:'Nyílókapuk automatizálása',quote:'kert/szarnyas',headline:'A pillér formája is beleszól a választásba',desc:'A nyílókapu egy vagy két szárnya a pántok körül fordul. Egy széles falazott pillér és egy keskeny acéloszlop eltérő motorelrendezést kívánhat.',
 data:[['Szárnyhossz','Szárnyanként, a forgásponttól'],['Tömeg','Külön a két oldalra'],['Pillér','Szélesség és pántmélység'],['Mozgás','Nyitás iránya és kívánt szöge'],['Burkolat','Áttört vagy tömör']],
 more:[['Egyeneskaros motor','A szárny és a pillér közötti távolságok határozzák meg, hogy a motor elfér-e a kívánt nyitási szög mellett.'],['Csuklókaros motor','Mélyebben fekvő forgáspontnál ez a kialakítás is szóba kerülhet. A kar mozgásához a pillér mellett is kell szabad hely.'],['Egy vagy két szárny','Egyetlen nyíló szárnyra külön összeállítást kérjen. A bemutatott kétszárnyú készletek két motorral érkeznek.']],second:'5-12',caption:'Hajtás a bejárat adottságaihoz',shop:2},
 garazsmotor:{parent:0,n:'7-1',name:'Meglévő garázskapu motorral',quote:'garazs/garazsmotor',headline:'Megtartható a mostani kapu?',desc:'Egy jól működő billenő vagy szekcionált kapu sok esetben utólag is motorizálható. Az első lépés a szerkezet és a sínvezetés ellenőrzése.',
 data:[['Kapu típusa','Billenő, szekcionált vagy nyíló'],['Méretek','Szélesség, magasság és belső mélység'],['Szerkezet','Rugók, vezetősínek, vasalat'],['Vezérlés','Távirányító, fali gomb vagy telefon'],['Helyszíni kérdés','Van-e másik bejárat a garázsba?']],
 more:[['Egyenletes mozgás','A szoruló vagy féloldalasan futó kaput először szakemberrel nézesse át. A hajtást a rendben lévő szerkezethez választjuk ki.'],['Mennyezeti hely','A mennyezetre kerülő sínnek és a motornak a teljes mozgási út mentén el kell férnie. A gerendákat, lámpákat vagy csöveket is mutassa meg a fotón.'],['Vezérlés a mindennapokra','A távirányító mellett kérhető fali nyitás is. A telefonos elérés egyes típusoknál beépített, más típusoknál külön modult igényel.']],second:'6-10',caption:'Mit ellenőrzünk a helyszínen?',shop:3},
 telephely:{parent:2,n:'2-3',name:'Telephelyi kapuautomatika',quote:'ipar/telephely',headline:'Amikor egy műszak alatt sokan érkeznek',desc:'Egy műszakváltáskor néhány perc alatt érkező autók másképp terhelik a hajtást, mint az egyenletes napi forgalom. A kapu mechanikája és a csúcsidő együtt számít.',
 data:[['Külső kapu','Toló-, úszó- vagy nyílókapu'],['Csarnokkapu','Tengelyvégi hajtás is választható'],['Csúcsterhelés','Nyitások egy forgalmas órában'],['Belépés','Porta, távirányító vagy beléptető'],['Átjárás','Gyalogosok és járművek útvonala']],
 more:[['Külső bejárat','Az ipari tolókapunál a szélnek kitett felület, a hossza és a tömege együtt számít. A kerítés melletti teljes mozgási út legyen látható a felméréskor.'],['Csarnokkapu','A tengelyvégi motor a kapu tengelyéhez kapcsolódik. Meglévő rendszer esetén a vasalat és a hajtás azonosítóját is kérjük.'],['Porta és jogosultság','Érdemes külön meghatározni a dolgozók, a fuvarozók és az alkalmi látogatók belépését, valamint a portáról történő nyitás módját.']],second:'10-12',caption:'A telephely három külön feladata'}
}
const fast=[
 ['Merevített PVC','Beltér','1,2','Műhely és raktár közötti átjáró','Általános anyagmozgatásra, ha a két munkaterületet rendszeresen el kell választani.'],
 ['Önjavító','Beltér','2,5','Sűrű targoncaforgalom','A vezetésből kiugró ponyva megfelelő körülmények között visszailleszkedhet. A sérüléseket külön ellenőrizni kell.'],
 ['Kompakt hajtású','Beltér','2,5','Szűk hely a motor mellett','A koaxiális hajtás helytakarékos elrendezést tesz lehetővé. A nyílás feletti helyet is felmérjük.'],
 ['Integrált vezérlésű','Beltér','2,5','Kevés hely a vezérlőszekrénynek','A vezérlés a kapuba építhető, így a falon kevesebb helyet kell fenntartani a szerelvényeknek.'],
 ['Hűtött terekhez','Hűtés','2','Pozitív hőmérsékletű hűtőtér','A rövid nyitva tartás mérsékelheti a légcserét a hűtött zóna és az előtér között.'],
 ['Tisztatéri','Higiénia','2','Szabályozott légáramlás','Alacsony légáteresztésű kivitel. A helyiségek közötti nyomáskülönbséget a tervezésnél egyeztetjük.'],
 ['Élelmiszeripari','Higiénia','2,5','Feldolgozóüzem','AISI 304 rozsdamentes acélszerkezetű kialakítás. A tisztítás módja és gyakorisága a kiválasztás része.'],
 ['Hőszigetelt','Hűtés','2','Hűtőház és előtér között','A réteges, szigetelt ponyva eltérő hőmérsékletű terek elválasztására szolgál.'],
 ['Mélyhűtőházi','Hűtés','1,5','Fagyasztott áru mozgatása','Dupla ponyva és fűtött elemek. Megfelelő kivitelben akár −35 °C-os környezetben is alkalmazható.'],
 ['Szélálló','Kültér','1','Külső csarnoknyílás','A névleges felső mérethatár 12 m szélesség és 10 m magasság. A konkrét nyílás szélterhelését külön ellenőrizni kell.'],
 ['Darupályás','Kültér','','Darupálya átvezetése','A pálya helye és a daru mozgása alakítja a záródást. A névleges mérethatár akár 20 m szélesség és 15 m magasság.'],
 ['Duplaponyvás','Kültér','','Hő- és hangszigetelési igény','Két ponyvaréteg választja el a tereket. A szerkezetet a helyi szélterheléshez és a nyílás méretéhez igazítják.'],
 ['Extra nagyméretű','Kültér','','Hangár vagy nehézipari csarnok','Egyedi tervezésű kialakítás, akár 35 m szélességi és 30 m magassági határértékkel. A méretek együttes teljesíthetősége projektfüggő.']
]
const code=i=>'KG-'+String(i+1).padStart(2,'0')
function quoteLabel(i,opt){
 if(i===2&&/^kg(0[1-9]|1[0-3])$/.test(opt))return opt.toUpperCase().replace('KG','KG-')+' · '+fast[+opt.slice(2)-1][0]+' gyorskapu'
 if(Object.hasOwn(solutions,opt)&&solutions[opt].parent===i)return solutions[opt].name
 return ''
}
function fastList(group='Mind'){
 return fast.map(([name,cat,speed,what],i)=>group!=='Mind'&&cat!==group?'':link('gyorskapuk/'+code(i),`${rpic('12-'+(i+1),name+' gyorskapu')}<div><small>${code(i)}　/　${cat}</small><h3>${name}</h3><p>${what}</p></div><b>${speed?'Akár '+speed+' m/s':'Egyedi sebesség'}</b>`,'fastUnit')).join('')
}
function fastPage(id){
 const i=fast.findIndex((a,i)=>code(i)===id)
 if(i>=0){
  const [name,cat,speed,what,desc]=fast[i],route='ajanlat/ipar/'+code(i).replace('-','').toLowerCase()
  return page(`${link('ipar','Ipari kapuk','')} / ${link('gyorskapuk','Gyorskapuk','')} / ${code(i)}`,`<div class="split">${rpic('12-'+(i+1),name,'pic object')}<div class="stack">${tag(code(i)+' / '+cat)}<h1>${name} gyorskapu</h1><h3>${what}</h3><p class="lead">${desc}</p>${facts([['Nyitási sebesség',speed?'Akár '+speed+' m/s':'Projektfüggő'],['Méret','Helyszínre tervezve'],['Meghajtás','Használati gyakoriság szerint']])}${link(route,'Erre a típusra kérek ajánlatot')}${link('gyorskapuk','A 13 kivitel összehasonlítása','link')}</div></div>
  <div class="pad space soft"><h3>Mit készítsen elő az egyeztetéshez?</h3><p>A nyílás mérete, a jellemző járművek és az óránkénti áthaladások mellett ${({'Hűtés':'a két oldal üzemi hőmérsékletét','Higiénia':'a tisztítási és légtechnikai követelményeket','Kültér':'a szélnek való kitettséget és a tartószerkezet adatait','Beltér':'a rendelkezésre álló oldalsó és felső helyet'})[cat]} is érdemes megadni.</p></div>`)
 }
 return page(`${link('ipar','Ipari kapuk','')} / Gyorskapuk`,`${tag('Koffenstein / Ipari rendszerek')}<div class="space"><h1>Ipari gyorskapuk</h1><p class="lead">Válasszon üzemi környezetet, majd nyissa meg a kívánt kivitelt. A sebességek felső értékek, a tényleges működés a mérettől és a vezérléstől is függ.</p></div>
 <div class="flex pills space">${['Mind','Beltér','Hűtés','Higiénia','Kültér'].map((g,i)=>`<button type="button" data-fast="${g}" aria-pressed="${!i}">${g} (${i?fast.filter(x=>x[1]===g).length:13})</button>`).join('')}</div>
 <div class="fastList" aria-live="polite">${fastList()}</div>
 <div class="soft pad stack space"><h3>Mikor válasszon szekcionált kaput?</h3><p>A gyorskapu a sűrű áthaladást segíti. A homlokzat tartós lezárásához a merev, hőszigetelt kapu lehet a kiindulópont. A két feladat ugyanazon a bejáraton is felmerülhet.</p>${link('megoldas/szekcionalt','Szekcionált kapuk összevetése','link')}</div>`)
}


const categoryData=[
 ['Otthon / Garázskapuk','Garázskapu az épülethez igazítva','Új építkezés, régi kapu cseréje vagy utólagos motorizálás? Nézze meg, mit enged a nyílás, és milyen felület illik a házhoz.','2-8','tervezo','Kipróbálom a házamon','bolt/4','Kész méretek','garazs','arany'],
 ['Otthon / Kertkapuk','Kapunyitás az autóból','A kapu mozgása dönti el, milyen hajtás jöhet szóba. A méret, a tömeg és a helyszín alapján már összevetheti a szetteket.','2-7','valaszto','Kapunyitó-választó','ajanlat/kert','Felmérést kérek','kert','kert'],
 ['Vállalkozások / Kapurendszerek','Ipari kapuk és hajtások','A naponta kétszer nyíló csarnokkapu és a folyamatosan használt targoncás átjáró más feladatot lát el. Válasszon a helyszín alapján.','2-5','gyorskapuk','13 gyorskapu összevetése','ajanlat/ipar','Ajánlatot kérek','ipar','panorama'],
 ['Beléptetés / Sorompók','Sorompók parkolókhoz és telephelyekhez','Az átjáró szélessége adja a kiindulópontot. A csúcsidőben érkező járművek számát és a nyitás módját is érdemes előre átgondolni.','8-5','bolt/5','Sorompók árakkal','ajanlat/sorompo','Felmérést kérek','sorompo','sorompo']
]
const qas=[
 [['A falnyílás mérete elég az ajánlathoz?','Előzetes egyeztetéshez igen. A gyártás előtt az oldalsó kávákat, a nyílás feletti falrészt, a belső mélységet és a kész padló szintjét is ellenőrizzük.'],['Kaphatok a kapuba épített személybejárót?','Megfelelő nyílásnál alacsony küszöbű személybejáró is tervezhető. Az ajtó helyét az ablakokkal és a panelosztással együtt érdemes kijelölni.'],['Hol tudom megnézni a színeket?','Kecskeméten, a Ceglédi út 15. alatti bemutatóteremben. A tervezőben látható szín az Ön kijelzőjétől és a fotó fényviszonyaitól is függ.'],['Mi történik, ha nem tudok pontosan mérni?','Felméréshez elég megadnia a települést és az elérhetőségét. A kiszállás feltételeit és időpontját előre egyeztetjük.']],
 [['Meglévő kaput is lehet automatizálni?','Sok esetben igen. A pántok, görgők, ütközők és a kapu futása meghatározó. A szoruló szerkezetet előbb szakembernek kell megvizsgálnia.'],['Mit jelent a 2 × 2,5 m?','Kétszárnyú kapunál ez szárnyankénti névleges hossz. A pillér méretei, a szárny tömege és a burkolata is hatással van a választásra.'],['24 vagy 230 voltos hajtást válasszak?','A vezérlés, a nyitások gyakorisága és az esetleges tartalék áramellátás együtt számít. Az egyes modellek lehetőségeit a terméklapon találja.'],['Kell külön WiFi-modul?','A választott vezérlőegységtől függ. A telefonos nyitási igényt már a szett kiválasztásakor érdemes jelezni, meglévő rendszernél pedig a pontos típust kérjük.']],
 [['Mi a különbség a gyorskapu és a szekcionált kapu között?','A gyorskapu könnyű ponyvája rövid áthaladási ciklusokra készül. A merev szekcionált kapu a hőszigetelt lezárásban erős. Külső átjárónál akár mindkét funkcióra szükség lehet.'],['Lehet a kapunak külön személybejárója?','Igen, egyedi szekcionált kapunál ez is tervezhető. Az ajtó helye, küszöbe és a járművek útvonala a felmérés része.'],['Milyen adatokat írjak a műszaki egyeztetéshez?','A szabad átjáró szélessége és magassága mellett a legmagasabb járművet, a csúcsórás forgalmat, a hőmérsékletet és a mennyezet alatti akadályokat érdemes megadni.'],['Meglévő ipari kapuhoz kérhető új motor?','A kapu és a tengely azonosítása után kiválasztható a megfelelő hajtás. A típustábla és a kapu belső oldaláról készült fotó sokat segít.']],
 [['A karhossz azonos a szabad átjáróval?','A terméknél megadott hossz a kar névleges mérete. A ház, a felfogatás és a támasz helyigénye miatt a használható szélességet a helyszínen ellenőrizzük.'],['Hogyan kezelhetők a látogatók?','A napi használók távirányítós vagy más azonosítós belépése mellé portai nyitás is tervezhető. A látogatói jogosultságokat a választott rendszerrel együtt egyeztetjük.'],['Miért kérdezik a csúcsórás forgalmat?','Ugyanannyi napi nyitás egyenletesen elosztva és néhány perces hullámokban eltérő terhelést jelent. A legforgalmasabb időszakot külön is rögzítjük.'],['Mit kell fotózni a helyszínen?','A teljes átjárót mindkét irányból, az oldalsó helyet és a kar feletti teret. A telepítés előtt a nyomvonalat és a vezérlést is pontosítjuk.']]
]
const categories=[
 [['6-0','Új szekcionált kapu','Felfelé nyílik, így az autó a garázs előtt közel állhat a kapuhoz. Vesse össze a kész nyílásméreteket.','megoldas/lakossagi','Szerkezet és beépítés'],['2-18','Egyedi méret és felület','Eltérő nyílásokhoz is kialakítható egymással harmonizáló kapupár. Próbáljon ki több színt a saját fotóján.','tervezo','Fotós kaputervező'],['7-1','Utólagos motorizálás','Ha a kapulap és a vasalat megtartható, már egy új hajtással is megoldható a távirányítás.','megoldas/garazsmotor']],
 [['5-6','Toló- és úszókapuk','A kapu a kerítéssel párhuzamosan mozog. A teljes kaputestnek szabad hely kell az egyik oldalon.','megoldas/uszo'],['2-7','Egy- és kétszárnyú kapuk','A nyitás íve, a pillér és a pántok helyzete együtt határozza meg, milyen kar fér el.','megoldas/szarnyas'],['2-3','Telephelyi bejáratok','Műszakváltásnál a csúcsórás terhelés és az egyes járművek beléptetése is befolyásolja a tervezést.','megoldas/telephely']],
 [['2-13','Szekcionált ipari kapu','Műhely vagy csarnok külső lezárásához. Az ablakokat és a személybejárót a napi közlekedéshez igazítjuk.','megoldas/szekcionalt','Vasalatok és paneltípusok'],['12-2','PVC gyorskapu','Targoncás anyagmozgatás, hűtött terek és speciális ipari környezetek. Szűrjön az üzem típusa szerint.','gyorskapuk','13 kivitel megtekintése'],['10-12','Ipari kapuautomatika','Új vagy meglévő hajtásnál a kapu tömege mellett a nyitások gyakorisága és a vezérlés módja is lényeges.','megoldas/telephely','Hajtások és vezérlés']],
 [['2-14','Lakópark és társasház','A lakók belépésénél fontos az egyedi azonosítás és a távirányítók kezelése lakóváltáskor.','ajanlat/sorompo/0','Parkolóhoz kérek ajánlatot'],['2-3','Telephely és raktár','Nagy járműveknél az érkezési ív, a sorompó helye és a szabad áthaladási szélesség összefügg.','ajanlat/sorompo/1','Telephelyet egyeztetek'],['8-9','Gyakori áthaladás','Rövid kar és sűrű belépés esetén a nyitási idő is számít. Nézze meg a gyors DIVA.3 kialakítását.','termek/diva3','DIVA.3 adatlap']]
]
const tech=[
 ['6-8','Mitől különböznek a kapupanelek?','A 40 mm vastag szigetelt kapulap külső felületét a ház arányaihoz választhatja. A sűrű vízszintes vonalak tagolják a homlokzatot, a sima felület nagyobb összefüggő síkot ad.',[['Keskeny borda','Sűrűbb vízszintes osztás'],['Széles borda','Ritkább, hangsúlyosabb vonalak'],['Borda nélküli','Egységes, sík megjelenés']],'tudastar/meres','Nyílásmérési útmutató'],
 ['5-12','Helyszíni adatok a motorizáláshoz','Két azonos szélességű kapuhoz is szükség lehet eltérő hajtásra. Az ajánlatkéréshez a teljes bejáratról és a mozgó alkatrészekről készült kép segít.',[['Tolókapu','Teljes hossz és tömeg'],['Nyílókapu','Szárnyhossz és pillérmélység'],['Használat','Napi és csúcsórás nyitások'],['Vezérlés','Távirányító, kódzár, telefon']],'valaszto','Három csomag összehasonlítása'],
 ['9-4','Merre nyílik a kapu a csarnokban?','A nyílás feletti helyet a darupálya, a világítás és a gépészet egyaránt befolyásolja. A sínvezetés kiválasztásakor a nyitott kapu teljes helyigényét vizsgáljuk.',[['Normál','A mennyezet alá fordul'],['Függőleges','A nyílás feletti fal elé emelkedik'],['Tetőkövető','A tetősík vonalát követi'],['Kapulap','40 mm-es hőszigetelt panel']],'megoldas/szekcionalt','Szerkezeti részletek'],
 ['8-12','Hová kerüljön a sorompó?','A karnak felnyitva is el kell férnie. A portánál a várakozó járművek helyét és a gyalogos útvonalat is átbeszéljük.',[['Átjáró','Hasznos szélesség és felső tér'],['Forgalom','Járműtípus és óránkénti belépés'],['Azonosítás','Távirányító vagy beléptetőrendszer'],['Előkészítés','Fogadófelület és kábelnyomvonal']],'ajanlat/sorompo','Felmérést kérek']
]
function richCategory(i){
 const [k,title,desc,pic,primary,pl,secondary,sl,key,project]=categoryData[i]
 const [pn,heading,body,detailsRows,dest,caption]=tech[i]
 const guides=['meres','motor','ipari','belepes']
 const nav=[['types','Kivitelek'],['tech','Műszaki részletek'],...(i===0?[["preview","Színpróba"]]:[]),['range',i===2?'Gyorskapuk':'Kínálat'],['example','Referencia'],['faq','Kérdések']]
 let display
 if(i===2)display=headBlock('Üzemi környezet','Gyorskapu a munkafolyamathoz','Más a cél a hűtőházban és más egy forgalmas összekötő folyosón. Válasszon az alábbi példákból.')+`<div class="fastList">${fastList('Hűtés')}</div>`+link('gyorskapuk','Mind a 13 gyorskapu','btn dark fit')
 else if(i===3)display=headBlock('Benincà / 24 V','Mekkora karra van szükség?','Válasszon névleges karhosszt az árak és a terméklapok szűréséhez. A hasznos átjárási szélességet külön mérjük fel.')+`<div class="flex pills">${[0,3,4,5,7,8].map(n=>`<button data-arm="${n}" aria-pressed="${!n}">${n?n+' m':'Összes'}</button>`).join('')}</div><div class="grid products space" id="arms">${armProducts()}</div>`
 else display=headBlock('Webáruház',i===0?'Garázskapu vagy csak meghajtás?':'Szett a meglévő kapuhoz')+`<div class="flex pills">${(i===0?[[4,'Garázskapuk'],[3,'Motorok']]:[[1,'Toló- és úszókapuk'],[2,'Kétszárnyú kapuk']]).map(([c,t],j)=>`<button data-shopgroup="${c}" aria-pressed="${!j}">${t}</button>`).join('')}</div><div id="groupCards">${groupProducts(i===0?4:1)}</div>`
 return pageHero(k,title,desc,pic,link(primary,pl),link(secondary,sl,'btn light'))+chapterNav(nav)
 +zone('types',headBlock('Felhasználás',['Mi változik a garázsban?','Hogyan mozog a kertkapu?','Milyen átjárót tervez?','Hol szabályozná a behajtást?'][i])+featureGrid(categories[i]))
 +zone('tech',`<div class="featureSplit">${rpic(pn,heading)}<div>${headBlock('Tervezés',heading,body)}${facts(detailsRows)}${link(dest,caption,'link space')}</div></div>${i===0?`<div class="panelFinish">${['Keskeny borda','Széles borda','Sima panel'].map((s,j)=>`<div>${rpic('6-'+(11+j),s)}<b>${s}</b></div>`).join('')}</div>`:''}`,'mist')
 +(i===0?zone('preview',`<div class="featureSplit"><div>${headBlock('Színpróba','Hogyan illik a házhoz?','Válasszon egy színt a mintaházon, vagy próbálja ki a tervezőt egy saját fotóval. A méretezéshez a nyílás mellett a kávákat is ellenőrizze.')}<div class="flex">${link('tervezo','Saját fotót használok')}${action('measure','Mérési rajz','link')}</div></div>${designer()}</div>`,'mist preview'):'')
 +zone('range',display+inlineCompare())
 +zone('example',projectFeature(project),'night')
 +zone('guide',`<div class="bar guideBar"><div>${tag('Tudástár')}<h2>${guidesData[guides[i]].title}</h2></div>${link('tudastar/'+guides[i],'Útmutató elolvasása','btn outline')}</div>`,'mist')
 +faqSection(qas[i],'ajanlat/'+key)
 +offer('Egyeztessünk a helyszínről!','Küldje el a települést, a kapu típusát és egy fotót. Pontos méretek nélkül is kérhet felmérést.','ajanlat/'+key,['6-9','5-11','9-21','2-14'][i])
}
function armProducts(n=0){return items.filter(p=>p.cat===5&&(!n||p.m===n)).sort((a,b)=>a.m-b.m).map(card).join('')}
function groupProducts(cat){return related(items.filter(p=>p.cat===cat).sort((a,b)=>a.price-b.price).slice(0,3))+link('bolt/'+cat,'Teljes kategória és szűrők','link space')}
function solutionPage(id){
 if(!Object.hasOwn(solutions,id))return richCategory(2)
 const s=solutions[id],parent=sections[s.parent]
 return pageHero(parent[1]+' / Részletek',s.name,s.desc,s.n,link('ajanlat/'+s.quote,'Ajánlatot kérek'),link(parent[0],parent[1]+' áttekintése','btn light'))
 +zone('data',`<div class="featureSplit"><div>${headBlock('Kiválasztás',s.headline)}${facts(s.data)}</div>${rpic(s.second,s.caption,['uszo','lakossagi'].includes(id)?'object':'')}</div>`)
 +zone('features',headBlock('Műszaki útmutató',s.caption)+infoRows(s.more),'mist')
 +(s.shop?zone('range',headBlock('Kapcsolódó szettek',families[s.shop])+groupProducts(s.shop)+inlineCompare()):zone('sample',projectFeature(s.case||'ipar'),'night'))
 +faqSection(qas[s.parent].slice(0,3),'ajanlat/'+s.quote)
}


const projects={
 arany:['2-11','Három aranytölgy kapu','Lakóház','garazs','Azonos felületű kapuk, három különböző megoldás a fényre és az átjárásra.','Az egyik kapu zárt, a második három ablakos. A harmadikba az ablakokon kívül alacsony küszöbű személybejáró is került.','A kapukat együtt érdemes megtervezni, hogy az ablakok és a vízszintes vonalak egymás mellé kerüljenek.'],
 panorama:['2-5','Panorámaablakos ipari kapu','Csarnok','ipar','A két ablaksor zárt kapu mellett is természetes fényt enged a műhelybe.','A RAL 9006 ezüstszínű kapulapba két sor panorámaablak került. Az ezüst felület a csarnok függőlegesen bordázott burkolatához illeszkedik.','A felméréshez jelölje meg, milyen magasságban lenne szükség kilátásra és mennyire fontos a takarás.'],
 kontener:['2-6','Szekcionált kapuk konténerben','Egyedi beépítés','ipar','A vezetősínek helyét a konténer belső mélysége és tartószerkezete határozza meg.','A nyílásokhoz igazított, szigetelt kapulapokkal a bejárat előtt nem kellett helyet hagyni a nyíló szárnyaknak.','Az ilyen beépítésnél a falnyílás mellett a mennyezet és a csatlakozó szerkezetek fotója sokat segít.'],
 kert:['5-6','Kertkapu oldalsó nyitással','Lakóingatlan','kert','A kerítéssel párhuzamosan mozgó kapu a bejáró előtti teret szabadon hagyja.','A képen jól látható, miért számít a pillér és a kerítés melletti szabad sáv. A teljes kaputestnek ezen a szakaszon kell elférnie.','Ha hasonló megoldás érdekli, a nyílás és az oldalsó szabad hely hosszát is küldje el.'],
 sorompo:['2-3','Automata sorompó a behajtón','Járműbeléptetés','sorompo','A sorompó a bevezető út széléről nyúlik a forgalmi sáv fölé.','A karral lezárt behajtón az érkezők egyenként engedhetők be. A várakozó autók számára helyet kell hagyni a sorompó előtt.','A sorompó melletti gyalogos útvonalat és a sorban álló járművek helyét is érdemes megmutatni.'],
 garazs:['2-18','Két garázs egy homlokzaton','Lakossági kapuk','garazs','A két nyílás egymás mellett adja a homlokzat nagy részét. A szín és a vízszintes osztások ezért együtt érvényesülnek.','A képen a fa hatású felület és a világos falsávok tagolják a széles bejáratot.','A színválasztáshoz olyan képet készítsen, amelyen a tető és a nyílászárók is láthatók.'],
 ipar:['2-12','Üvegezett csarnokkapu','Ipari kapuk','ipar','A csarnokból zárt kapuk mellett is látható a külső munkaterület.','Az üvegezett mezők a kapu nagy részén átengedik a természetes fényt. A keretek osztása követi a kapulap tagolását.','Egyeztetéskor jelezze, hol dolgoznak a kapu közelében és mekkora üvegfelületet szeretne.']
}
function projectFeature(k){
 const [pic,title,kind,key,need,result]=projects[k]
 return `<div class="featureSplit inverse">${rpic(pic,title)}<div class="stack">${tag('Elkészült munka / '+kind)}<h2>${title}</h2><p>${need}</p><p>${result}</p><div class="flex">${link('referenciak/'+k,'Munka részletei')}${link('ajanlat/'+key,'Hasonlót szeretnék','btn light')}</div></div></div>`
}
function projectsPage(id){
 if(Object.hasOwn(projects,id)){
  const [pic,title,kind,key,need,result,tip]=projects[id]
  return page(`${link('referenciak','Referenciák','')} / ${kind}`,`<div class="featureSplit caseMain">${rpic(pic,title)}<div class="stack">${tag(kind)}<h1>${title}</h1><p class="lead">${need}</p><p>${result}</p><div class="soft pad"><h3>Hasonló munkát tervez?</h3><p>${tip}</p></div><div class="flex">${link('ajanlat/'+key,'Hasonlót szeretnék')}${link(key,'Műszaki részletek','link')}</div></div></div>
  <div class="space">${headBlock('Referenciák','További munkák')}${projectTiles(Object.keys(projects).filter(k=>k!==id).slice(0,3))}</div>`)
 }
 return page('Referenciák',`<h1>Elkészült munkák</h1><p class="lead">Nézze meg, hogyan változtatja meg a kaput a fényigény, a rendelkezésre álló hely és a napi forgalom.</p><div class="flex pills space">${[['all','Mind'],...sections.map(s=>s.slice(0,2))].map(([k,t],i)=>`<button data-case="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div id="workGrid" class="space">${projectTiles(Object.keys(projects))}</div>`)
}
function projectTiles(ids){return featureGrid(ids.map(k=>[projects[k][0],projects[k][1],projects[k][4],'referenciak/'+k,'Munka megnyitása']))}
const guidesData={
 meres:{title:'Hogyan mérje le a garázs nyílását?',pic:'2-17',intro:'A kapu helyigénye a nyílásnál nem ér véget. A vezetősín és a motor a garázs belső falán és mennyezetén is helyet kér.',target:'garazs',steps:[
 ['A kész felület a kiindulópont','A nyílás szélességét több magasságban, a magasságát több ponton mérje meg. Ha a padló még nincs kész, jegyezze fel a várható rétegvastagságot is. A méreteket milliméterben adja meg.'],
 ['Mérje meg a kávákat is','A bal és jobb oldali falsávot külön rögzítse. A felső méret a nyílás tetejétől a legközelebbi akadályig rendelkezésre álló hely. A kisebb érték sem feltétlenül kizáró ok, a vasalat kiválasztásához fontos.'],
 ['A nyitott kapu helye','Fotózza le belülről a teljes nyílást, majd a mennyezetet a garázs hátsó része felé. A lámpatest, az áthidaló vagy a csővezeték is szűkítheti a rendelkezésre álló teret.']]},
 motor:{title:'Mitől függ a kapunyitó mérete?',pic:'5-11',intro:'Egy hosszú, tömör kapuszárny és egy rövidebb, áttört kapu hasonló tömeg mellett is eltérő igénybevételt jelenthet.',target:'kert',steps:[
 ['Induljon a nyitás módjából','Nyílókapunál külön mérje meg a két szárnyat és a pántok elhelyezését. Tolókapunál a kaputest teljes hosszát, a szabad átjárót és a nyitott kapu helyét rögzítse.'],
 ['Gondoljon a legforgalmasabb időszakra','A reggeli egymás utáni kiállások terhelését másképp kell értékelni, mint a nap során elszórt nyitásokat. Társasháznál a felhasználók számát is írja fel.'],
 ['Mit tartalmaz a szett?','Azonos motor mellett is lehet eltérés a tartozékokban. Ellenőrizze a fogasléc hosszát, a távirányítók számát és a fotocellát. A szükséges kiegészítőket a konkrét helyszínhez kell igazítani.']]},
 ipari:{title:'Gyorskapu vagy szekcionált kapu?',pic:'9-22',intro:'Egy raktár külső lezárása és a két csarnokrész közti átjárás különálló feladat. A döntéshez kövesse végig az áru útját egy munkanapon.',target:'ipar',steps:[
 ['Mi mozog az átjáróban?','A rakomány magasságával és szélességével együtt mérje fel a járművet. Rögzítse, milyen gyakran kell megállni a kapunál, és melyik műszakban a legsűrűbb a forgalom.'],
 ['Mi történik zárás után?','A merev, szigetelt szekcionált kapu egy külső nyílás tartós lezárásához használható. A könnyű gyorskapu a munkanap közbeni rövid nyitási idővel segíti az áthaladást.'],
 ['Milyen a két oldal környezete?','Hűtött térnél a két hőmérséklet, tisztatérnél a légáramlás, kültéren a szélnek való kitettség fontos. Speciális feltételeknél már az ajánlat előtt tisztázni kell a követelményeket.']]},
 belepes:{title:'Sorompóválasztás a csúcsórához',pic:'2-14',intro:'Egy kisebb parkoló is lehet intenzív forgalmú, ha a járművek egyszerre érkeznek. A méretezéshez a bejáratot és a használatot együtt kell látni.',target:'sorompo',steps:[
 ['Mérje fel az útvonalat','A szabad átjárót, a nyitott kar feletti helyet és a járművek fordulási ívét is rögzítse. A névleges karhossz önmagában nem adja meg a hasznos szélességet.'],
 ['Becsülje meg a forgalmat','Számolja meg az áthaladásokat a legforgalmasabb időszakban. A sorban várakozó autóknak a sorompó előtt is hely kell.'],
 ['Határozza meg, ki nyithat','Más belépési mód illik a napi dolgozókhoz, a vendégekhez és a fuvarozókhoz. A meglévő portai vagy beléptetőrendszer típusát is adja meg.']]},
 wifi:{title:'Telefonos kapunyitás meglévő motorhoz',pic:'6-10',intro:'Elsőként a vezérlő pontos típusát érdemes azonosítani. Az okostelefonos nyitás lehet beépített funkció vagy külön kiegészítő.',target:'kert',steps:[
 ['A típusszám az első kérdés','A számlán, termékleíráson vagy kívülről látható adattáblán keresse meg a típusszámot. Ebből lehet kiindulni a vezérlő és a modul összevetésénél.'],
 ['Milyen funkcióra van szüksége?','Külön igény lehet a nyitási parancs, az állapot-visszajelzés vagy az időszakos vendéghozzáférés. A pontos szolgáltatás eszközfüggő.'],
 ['A kapcsolat helye is számít','A kiválasztásnál fontos, hogy a kapunál milyen adatkapcsolat áll rendelkezésre. A WiFi és a mobilhálózati vezérlés eltérő eszközt és üzemeltetést igényel.']]},
 szerviz:{title:'Mi segít a gyors hibabejelentésben?',pic:'5-12',intro:'A konkrét hibajelenség alapján a szerviz könnyebben azonosítja, hogy hajtásra, vezérlésre vagy mechanikai alkatrészre lehet szükség.',target:'szerviz',steps:[
 ['Azonosítsa a rendszert','Keresse elő a típust, a vásárlás idejét és – ha megvan – a rendelési számot. Fényképezze le a teljes kaput és a kívülről olvasható feliratokat.'],
 ['Írja le, mi változott','Jelezze, hogy a hiba minden nyitásnál vagy csak időnként jelentkezik. A pontos hibakód, a szokatlan hang vagy egy ismétlődő megállási pont is hasznos adat.'],
 ['Kinek szól a bejelentés?','A saját vásárlók műszaki támogatását külön telefonszámon fogadja a cég. Ha új alkatrészt szeretne azonosítani, az ügytípusnál válassza az alkatrész lehetőséget.']]}
}
function articleShelf(ids=['meres','motor','ipari']){
 return zone('articles',`<div class="bar guideBar"><h2>Vásárlás előtt</h2>${link('tudastar','Teljes tudástár','link')}</div>${featureGrid(ids.map(k=>{const o=guidesData[k];return [o.pic,o.title,o.intro,'tudastar/'+k,'Elolvasom']}))}`,'articleShelf')
}
function library(id){
 if(!Object.hasOwn(guidesData,id))return page('Tudástár',`<h1>Útmutatók és gyakori kérdések</h1><p class="lead">A nyílás mérésétől a hajtás kiválasztásáig.</p><div class="space">${featureGrid(Object.entries(guidesData).map(([k,g])=>[g.pic,g.title,g.intro,'tudastar/'+k,'Útmutató megnyitása']))}</div>`)
 const g=guidesData[id]
 return page(`${link('tudastar','Tudástár','')} / ${g.title}`,`<div class="reading"><article class="stack"><h1>${g.title}</h1><p class="lead">${g.intro}</p>${id==='meres'?measure:''}${infoRows(g.steps)}<div class="flex">${link(g.target,'Kapcsolódó megoldások')}${link(g.target==='szerviz'?'szerviz':'ajanlat/'+g.target,g.target==='szerviz'?'Szervizbejelentés':'Felmérést kérek','link')}</div></article><aside class="stack">${rpic(g.pic,g.title)}<div class="soft pad stack"><h3>Kapcsolódó útmutatók</h3>${Object.entries(guidesData).filter(([k])=>k!==id).slice(0,3).map(([k,o])=>link('tudastar/'+k,o.title,'link')).join('')}</div></aside></div>`)
}


function inlineCompare(){return '<div id="compareBar" style="display:contents">'+compareBar()+'</div>'}
function showroom(){
 return storeBlock.replace('<h2>','<h1>').replace('</h2>','</h1>')+zone('about',`<div class="featureSplit"><div>${headBlock('Rólunk','Családi vállalkozás Kecskeméten','István 2003 óta foglalkozik kaputechnikával. A szaküzletben a műszaki és a vásárlási kérdésekre is talál segítséget.')}${infoRows([['István · Műszaki vezetés','A felmérés, a kapu kiválasztása és a telepítés műszaki részletei.'],['Emese · Szaküzlet','Termékválasztás, rendelések és egyeztetés a vásárlókkal.'],['Zoli · Szerelés','Helyszíni szerelés és a kapu működésének ellenőrzése.']])}</div>${rpic('5-11','Helyszíni munka')}</div>`)
 + zone('visit',headBlock('Látogatás előtt','Mit hozzon magával?')+featureGrid([['2-17','Garázskapuhoz','A belső nyílás méreteit és a mennyezetről készült fotót.','tudastar/meres','Mérési segédlet'],['2-7','Kertkapuhoz','A kapu méreteit, a pillérekről és a pántokról készült fotókat.','tudastar/motor','Motorválasztás'],['5-12','Alkatrészhez','A gyártót, típusszámot és egy képet a keresett alkatrészről.','szerviz','Szerviz és alkatrész']]),'mist')
}
function serviceHelp(){
 return zone('process',`<div class="featureSplit">${rpic('5-12','Kapunyitó szerelése')}<div>${headBlock('Szerviz és alkatrész','Mire lesz szükség a bejelentés után?')}${infoRows([['A berendezés azonosítása','A típusszám vagy a vásárlás adatai alapján pontosítható a hajtás és a vezérlés kivitele.'],['A hiba körülményei','Jegyezze fel, melyik mozgásnál és milyen gyakran jelentkezik a hiba. A kijelzett hibakódot is írja meg.'],['Egyeztetés','A leírás alapján egyeztetünk az alkatrészről vagy a helyszíni vizsgálatról és a várható költségekről.']])}${link('tudastar/szerviz','Hibabejelentési útmutató','link space')}</div></div>`,'mist')+faqSection([['Nem találom a típusszámot. Mit küldjek?','Készítsen fotót a berendezés külsejéről és a teljes kapuról. Ha megvan, adja meg a rendelés azonosítóját is.'],['Csak távirányítóra van szükségem.','Válassza az alkatrészt, és adja meg a jelenlegi távirányító és a vevő típusát. A hasonló külső önmagában nem igazolja a kompatibilitást.'],['Új meghajtást szeretnék a régi helyett.','Az ajánlatkérésben a meglévő kapu méretét, kialakítását és a használat gyakoriságát is megadhatja.']])
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button[data-jump],button[data-case],button[data-fast],button[data-arm],button[data-shopgroup]')
 if(!el)return
 const d=el.dataset
 if(d.jump){
  const node=document.getElementById(d.jump)
  if(node){node.tabIndex=-1;node.focus({preventScroll:true});node.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  return
 }
 el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
 if(d.case)$('#workGrid').innerHTML=projectTiles(Object.keys(projects).filter(k=>d.case==='all'||projects[k][3]===d.case))
 if(d.arm)$('#arms').innerHTML=armProducts(+d.arm)
 if(d.shopgroup)$('#groupCards').innerHTML=groupProducts(+d.shopgroup)
 if(d.fast)$('.fastList').innerHTML=fastList(d.fast)
})


