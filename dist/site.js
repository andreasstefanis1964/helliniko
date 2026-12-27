const main=document.querySelector('main'), dialog=document.querySelector('dialog'), panel=document.querySelector('#panel')
const key=location.pathname.split('/')[1]
const photos={hotel:[15,18,16,5,10,3],studios:[7,8,21,19,13,9]}
const icon=[
'<path d="M5 59h72M11 59V33h9V20h18v13h9v26M20 20a9 9 0 0 1 18 0M29 11V3m-3 3h6M26 30v-5a3 3 0 0 1 6 0v5zM20 33h18M23 59V46a6 6 0 0 1 12 0v13M47 41h19v18M52 54v-7h6v7zM11 39h36M72 59V39m0 12c-9 0-2-26 0-28 2 2 9 28 0 28Z"/>',
'<path d="M4 59h74M13 59V25a23 19 0 0 1 46 0v34M19 59V26a17 15 0 0 1 34 0v33M19 41h34M19 46q4-3 8 0t8 0t8 0t10 0M19 51q4-3 8 0t8 0t8 0t10 0M29 41a8 8 0 0 1 16 0M36 29v-5m-8 8-3-4m19 4 3-4M66 59l-3-12h13l-3 12M69 47l1-20m0 12q-10-6-6-12 6 3 6 12Zm0-6q1-12 7-13 1 9-7 13Zm0 10q5-10 10-9-1 7-10 9Z"/>'
]
const escapeText=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const imageUrl=(n,url)=>url?.startsWith('https://cdn.sanity.io/')?escapeText(url)+'?w=2000&fit=max&auto=format':'/images/'+Number(n)+'.webp'
const label=p=>p.keyName==='hotel'?'Hotel':'Studios'
const link=p=>'/'+p.keyName+'/'
let properties,current
function popup(html,photo=false){
 dialog.classList.toggle('photo',photo)
 panel.innerHTML=html
 translate(panel)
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
 if(button.id==='menu')popup('<b>Menu</b>'+[['/','Home'],...properties.map(p=>[link(p),p.title]),...(current?[['#rooms',label(current)==='Hotel'?'Rooms':'Studio types'],['#gallery','Gallery']]:[]),['/#paros','Discover Paros'],['/#getting-here','Getting here'],['/#faq','FAQ'],['/hotel-guide.pdf','Hotel Guide'],['#contact','Contact']].map(([href,name])=>'<a class="navlink" href="'+href+'">'+name+'</a>').join(''))
 if(button.id==='book'||button.matches('[data-book]'))booking(current)
 if(button.dataset.choice)booking(properties.find(v=>v.keyName===button.dataset.choice))
 if(button.matches('[data-photo]'))popup(button.innerHTML,true)
 if(button.hasAttribute('data-slide')){
 const hero=button.closest('.hero'),p=properties.find(v=>v.keyName===hero.id)
 hero.querySelector('img').src=imageUrl(photos[hero.id][button.dataset.slide],button.dataset.slide==='0'?p.coverUrl:null)
 hero.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 }
})
function home(){
 main.innerHTML='<div class="split">'+properties.map((p,i)=>`
 <article class="hero" id="${p.keyName}"><a href="${link(p)}">
 <img src="${imageUrl(photos[p.keyName][0],p.coverUrl)}" alt="">
 <div class="copy"><svg viewBox="0 0 82 64" aria-hidden="true">${icon[i]}</svg><h2>${p.title}</h2><span class="cta">Explore ${label(p)}</span></div></a>
 <div class="switch">${[0,1,2].map(n=>`<button aria-label="${p.title} photo ${n+1}" aria-pressed="${n===0}" data-slide="${n}"></button>`).join('')}</div>
 </article>`).join('')+`</div>
 <a href="#getting-here" class="location"><svg viewBox="0 0 24 24"><path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg>Parikia, Paros · Greece <span>Getting here</span></a>
 <section id="paros"><img loading="lazy" src="/images/27.webp" alt="A harbour seen through a stone arch"><div><b>Discover Paros</b><h1>By Livadia Beach</h1><p>Both Helliniko properties are a short walk from the sand. Follow the waterfront into Parikia for dinner, or spend the afternoon exploring the narrow lanes of the old town.</p><a class="cta" href="#island">Things to do</a></div></section>`
}
function property(p){
 const rooms=key==='hotel'?'Rooms':'Studios'
 document.title=p.title+' · Paros'
 main.className='inside'
 main.innerHTML=`<nav><a href="#rooms">${rooms}</a><a href="#gallery">Gallery</a><a href="/#getting-here">Getting here</a><a href="/hotel-guide.pdf" target="_blank" rel="noopener">Hotel Guide</a><a href="#contact">Contact</a></nav>
 <div class="hero"><a href="#rooms"><img src="${imageUrl(photos[key][0],p.coverUrl)}" alt=""><div class="copy"><b>Parikia · Paros</b><h1>${p.title}</h1><span class="cta">View ${rooms}</span></div></a></div>
 <section id="rooms"><h2>Our ${rooms}</h2><p>${p.intro}</p>
 <div class="rooms ${p.rooms.length===3?'three':''}">${p.rooms.map(r=>`<article><button data-photo><img src="${imageUrl(r.fallback,r.photoUrl)}" alt="${escapeText(r.title)}"></button><h3>${escapeText(r.title)}</h3><span class="label">${Number(r.size)} m² · ${Number(r.guests)} guests</span><p>${escapeText(r.details)}</p><button class="cta" data-book>Check availability</button></article>`).join('')}</div>
 <p>All ${rooms.toLowerCase()} include air conditioning, free Wi-Fi, a mini fridge, a private bathroom with shower and daily housekeeping.</p></section>
 <section id="gallery"><h2>Gallery</h2><div class="gallery">${photos[key].map((n,i)=>`<button data-photo><img loading="lazy" src="${imageUrl(n)}" alt="${p.title} photo ${i+1}"></button>`).join('')}</div><b>Check-in 15:00–21:00 · Check-out 08:00–10:30</b><p>Guests must be at least 18 to check in. Please contact us in advance if you plan to bring a pet.</p><button class="cta" data-book>Book ${label(p)}</button></section>`
}
async function start(){
 const defaults=await fetch('/content.json').then(r=>r.json())
 let data=[]
 try{
 const query='*[_type=="property"]{title,keyName,intro,booking,bookingCom,"coverUrl":cover.asset->url,rooms[]{title,details,size,guests,fallback,"photoUrl":photo.asset->url}}'
 data=(await fetch('https://tsm5gfmj.apicdn.sanity.io/v2025-02-19/data/query/production?query='+encodeURIComponent(query),{signal:AbortSignal.timeout(1600)}).then(r=>r.json())).result||[]
 }catch{}
 properties=defaults.map(d=>{
 const v=data.find(x=>x.keyName===d.keyName)
 const p=v?.rooms?.length?v:d
 return {...p,title:escapeText(p.title||d.title),intro:escapeText(p.intro||d.intro),booking:escapeText(/^https:\/\/book\.roompanda\.com\//.test(p.booking)?p.booking:d.booking),bookingCom:escapeText(/^https:\/\/www\.booking\.com\//.test(p.bookingCom)?p.bookingCom:d.bookingCom)}
 })
 current=properties.find(p=>p.keyName===key)
 current?property(current):home()
 translate(main)
 if(greek) document.title=document.title.replace("Parikia, Paros","Παροικιά, Πάρος").replace(" · Paros"," · Πάρος")
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
start()
