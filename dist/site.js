const main=document.querySelector('main'), dialog=document.querySelector('dialog'), panel=document.querySelector('#panel')
const key=location.pathname.split('/')[greek?2:1]
const photos={hotel:[15,18,16,5,10,3],studios:[7,8,21,19,13,9]}
const photoAlt=n=>({
 15:['Hotel garden and bougainvillea','Κήπος του ξενοδοχείου με μπουκαμβίλια'],
 18:['Triple room in blue tones','Τρίκλινο δωμάτιο σε μπλε τόνους'],
 16:['Terrace with blue shutters','Βεράντα με μπλε παντζούρια'],
 5:['Guest room in grey tones','Δωμάτιο σε γκρι τόνους'],
 10:['Bedroom with olive accents','Δωμάτιο με λαδί λεπτομέρειες'],
 3:['Twin beds in the blue room','Δύο μονά κρεβάτια στο μπλε δωμάτιο'],
 7:['Studio opening onto the garden','Στούντιο με πρόσβαση στον κήπο'],
 8:['Studio patio','Αυλή του στούντιο'],
 21:['Beds in a triple studio','Κρεβάτια σε τρίκλινο στούντιο'],
 19:['Outdoor dining table','Τραπέζι στην αυλή'],
 13:['Studio kitchenette','Κουζινάκι του στούντιο'],
 9:['Studio sleeping area','Χώρος ύπνου στο στούντιο']
})[n][greek?1:0]
const icon=[
'<path d="M5 59h72M11 59V33h9V20h18v13h9v26M20 20a9 9 0 0 1 18 0M29 11V3m-3 3h6M26 30v-5a3 3 0 0 1 6 0v5zM20 33h18M23 59V46a6 6 0 0 1 12 0v13M47 41h19v18M52 54v-7h6v7zM11 39h36M72 59V39m0 12c-9 0-2-26 0-28 2 2 9 28 0 28Z"/>',
'<path d="M4 59h74M13 59V25a23 19 0 0 1 46 0v34M19 59V26a17 15 0 0 1 34 0v33M19 41h34M19 46q4-3 8 0t8 0t8 0t10 0M19 51q4-3 8 0t8 0t8 0t10 0M29 41a8 8 0 0 1 16 0M36 29v-5m-8 8-3-4m19 4 3-4M66 59l-3-12h13l-3 12M69 47l1-20m0 12q-10-6-6-12 6 3 6 12Zm0-6q1-12 7-13 1 9-7 13Zm0 10q5-10 10-9-1 7-10 9Z"/>'
]
const escapeText=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const imageUrl=(n,url)=>url?.startsWith('https://cdn.sanity.io/')?escapeText(url)+'?w=2000&fit=max&auto=format':'/images/'+Number(n)+'.webp'
const label=p=>p.keyName==='hotel'?'Hotel':'Studios'
const link=p=>(greek?'/el/':'/')+p.keyName+'/'
let properties,current
function popup(html,photo=false){
 dialog.classList.toggle('photo',photo)
 panel.innerHTML=html
 translate(panel)
 localLinks(panel)
 if(!dialog.open)dialog.showModal()
}
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a')) dialog.close()}
function booking(p){
 if(!p)return popup('<b>Choose your stay</b>'+properties.map(v=>'<button class="navlink" data-choice="'+v.keyName+'">'+v.title+'</button>').join(''))
 popup('<b>Book your stay</b><h3>'+p.title+'</h3><p>Choose where to check availability and rates.</p><a class="cta" target="_blank" rel="noopener" href="'+p.booking+'">Book direct</a><a class="cta" target="_blank" rel="noopener" href="'+p.bookingCom+'">Booking.com</a>')
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button||!properties)return
 if(button.id==='menu')popup('<b>Menu</b>'+[['/','Home'],...properties.map(p=>[link(p),p.title]),...(current?[['#rooms',label(current)==='Hotel'?'Rooms':'Studio types'],['#facilities','Facilities'],['#gallery','Gallery']]:[]),['/#paros','Discover Paros'],['/#beaches','Best beaches'],['/#activities','Activities'],['/#getting-here','Getting here'],['/#faq','FAQ'],['/hotel-guide.pdf','Hotel Guide'],['#contact','Contact']].map(([href,name])=>'<a class="navlink" href="'+href+'">'+name+'</a>').join(''))
 if(button.id==='book'||button.matches('[data-book]'))booking(current)
 if(button.dataset.choice)booking(properties.find(v=>v.keyName===button.dataset.choice))
 if(button.matches('[data-photo]'))popup(button.innerHTML,true)
 if(button.hasAttribute('data-slide')){
 const hero=button.closest('.hero'),p=properties.find(v=>v.keyName===hero.id)
 hero.querySelector('img').alt=photoAlt(photos[hero.id][button.dataset.slide])
 hero.querySelector('img').src=imageUrl(photos[hero.id][button.dataset.slide],button.dataset.slide==='0'?p.coverUrl:null)
 hero.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 }
})
function home(){
 main.innerHTML='<div class="split">'+properties.map((p,i)=>`
 <article class="hero" id="${p.keyName}"><a href="${link(p)}">
 <img src="${imageUrl(photos[p.keyName][0],p.coverUrl)}" alt="${photoAlt(photos[p.keyName][0])}">
 <div class="copy"><svg viewBox="0 0 82 64" aria-hidden="true">${icon[i]}</svg><h2>${p.title}</h2><span class="cta">Explore ${label(p)}</span></div></a>
 <div class="switch">${[0,1,2].map(n=>`<button aria-label="${p.title} photo ${n+1}" aria-pressed="${n===0}" data-slide="${n}"></button>`).join('')}</div>
 </article>`).join('')+`</div>
 <a href="#getting-here" class="location"><svg viewBox="0 0 24 24"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg>Parikia, Paros · Greece <span>Getting here</span></a>
 <section id="paros"><img loading="lazy" src="/images/27.webp" alt="A harbour seen through a stone arch"><div><b>Discover Paros</b><h1>Stay by Livadia Beach in Parikia</h1><p>Both Helliniko properties are a short walk from the sand. Follow the waterfront into Parikia for dinner, or spend the afternoon exploring the narrow lanes of the old town.</p><a class="cta" href="#island">Sights</a><a class="cta" href="#beaches">Best beaches</a><a class="cta" href="#activities">Activities</a></div></section>`
}
function facilities(p){
 const paths={
 room:'M2 19V6m20 13v-7H2m0 5h20M5 12V9h5v3m2 0V7h7q3 0 3 5',
 garden:'M12 22V10m0 8C2 18 2 10 2 10q8 0 10 8Zm0-4C23 14 22 3 22 3Q12 3 12 14Z',
 kitchen:'M5 2v7m-3-7v6q3 6 6 0V2M5 11v11m13 0V2q-6 2-5 12h5',
 bath:'M4 13V6a3 3 0 0 1 6 0M7 8h6M2 13h20q0 7-6 7H8q-6 0-6-7Zm4 7-1 2m13-2 1 2M8 10v.5m4-.5v.5',
 food:'M3 6h14v6a7 7 0 0 1-14 0Zm14 2h2a3 3 0 0 1 0 6h-2M2 21h18M7 2v1m5-1v1',
 service:'M2 20h20M4 17h16a8 8 0 0 0-16 0ZM12 9V6m-2 0h4',
 transport:'M3 18v-6l3-7h12l3 7v6ZM3 12h18M6 15h2m8 0h2M5 18v3m14-3v3'
 }
 const groups=p.facilities.map(g=>{
 const heading=(greek&&g.titleEl)||g.title
 const lines=((greek&&g.itemsEl)||g.items||'').split('\n').map(s=>s.trim()).filter(Boolean)
 if(!heading||!lines.length)return ''
 return `<article><h3><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${Object.hasOwn(paths,g._key)?paths[g._key]:paths.service}"/></svg>${escapeText(heading)}</h3><ul>${lines.map(line=>'<li>'+escapeText(line)+'</li>').join('')}</ul></article>`
 }).join('')
 return `<section id="facilities" aria-labelledby="facilities-title"><b>${p.title}</b><h2 id="facilities-title">Facilities</h2><div class="amenities">${groups}</div></section>`
}
function property(p){
 const rooms=key==='hotel'?'Rooms':'Studios'
 main.className='inside'
 main.innerHTML=`<nav><a href="#rooms">${rooms}</a><a href="#facilities">Facilities</a><a href="#gallery">Gallery</a><a href="/#getting-here">Getting here</a><a href="/hotel-guide.pdf" target="_blank" rel="noopener">Hotel Guide</a><a href="#contact">Contact</a></nav>
 <div class="hero"><a href="#rooms"><img src="${imageUrl(photos[key][0],p.coverUrl)}" alt="${photoAlt(photos[p.keyName][0])}"><div class="copy"><b>Parikia · Paros</b><h1>${p.title}</h1><span class="cta">View ${rooms}</span></div></a></div>
 <section id="rooms"><h2>Our ${rooms}</h2><p>${p.intro}</p>
 <div class="rooms ${p.rooms.length===3?'three':''}">${p.rooms.map(r=>`<article><button data-photo><img src="${imageUrl(r.fallback,r.photoUrl)}" alt="${escapeText(r.title)}"></button><h3>${escapeText(r.title)}</h3><span class="label">${Number(r.size)} m² · ${Number(r.guests)} guests</span><p>${escapeText(r.details)}</p><button class="cta" data-book>Check availability</button></article>`).join('')}</div>
 </section>
 ${facilities(p)}
 <section id="gallery"><h2>Gallery</h2><div class="gallery">${photos[key].map((n,i)=>`<button data-photo><img loading="lazy" src="${imageUrl(n)}" alt="${photoAlt(n)}"></button>`).join('')}</div><b>Check-in 15:00–21:00 · Check-out 08:00–10:30</b><p>Guests must be at least 18 to check in. Please contact us in advance if you plan to bring a pet.</p><button class="cta" data-book>Book ${label(p)}</button></section>`
}
async function start(){
 const defaults=await fetch('/content.json').then(r=>r.json())
 let data=[]
 try{
 const query='*[_type=="property"]{title,keyName,intro,booking,bookingCom,facilities[]{_key,title,titleEl,items,itemsEl},"coverUrl":cover.asset->url,rooms[]{title,details,size,guests,fallback,"photoUrl":photo.asset->url}}'
 data=(await fetch('https://tsm5gfmj.apicdn.sanity.io/v2025-02-19/data/query/production?query='+encodeURIComponent(query),{signal:AbortSignal.timeout(1600)}).then(r=>r.json())).result||[]
 }catch{}
 properties=defaults.map(d=>{
 const v=data.find(x=>x.keyName===d.keyName)
 const p=v?.rooms?.length?v:d
 return {...p,facilities:Array.isArray(p.facilities)?p.facilities:d.facilities,title:escapeText(p.title||d.title),intro:escapeText(p.intro||d.intro),booking:escapeText(/^https:\/\/book\.roompanda\.com\//.test(p.booking)?p.booking:d.booking),bookingCom:escapeText(/^https:\/\/www\.booking\.com\//.test(p.bookingCom)?p.bookingCom:d.bookingCom)}
 })
 current=properties.find(p=>p.keyName===key)
 current?property(current):home()
 translate(main)
 localLinks(main)
 document.querySelector("body > .property-nav")?.remove()
 if(current){
  const nav=main.querySelector("nav")
  nav.className="property-nav"
  document.querySelector("header").after(nav)
  const offset=()=>document.documentElement.style.setProperty("--nav-height",nav.offsetHeight+"px")
  offset()
  new ResizeObserver(offset).observe(nav)
 }
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
start()
