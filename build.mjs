import {JSDOM} from 'jsdom'
import {runInContext} from 'node:vm'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>readFileSync(f,'utf8')
const origin='https://hotelhelliniko.gr'
const properties=JSON.parse(read('dist/content.json'))
const pages={
 home:[
 ['Helliniko Hotel & Studios | Parikia, Paros','Stay near Livadia Beach in Parikia, Paros. Compare Helliniko Hotel rooms and self-catering studios, explore the island and book directly.'],
 ['Helliniko Hotel & Studios | Παροικιά, Πάρος','Διαμονή κοντά στην παραλία Λιβάδια στην Παροικιά της Πάρου. Συγκρίνετε δωμάτια και στούντιο με κουζινάκι και κάντε απευθείας κράτηση.']],
 hotel:[
 ['Helliniko Hotel | Rooms near Livadia Beach, Paros','Explore double and triple rooms at Helliniko Hotel in Parikia, Paros. See room sizes, photos and amenities near Livadia Beach and check availability.'],
 ['Helliniko Hotel | Δωμάτια στην Παροικιά της Πάρου','Δίκλινα και τρίκλινα δωμάτια στο Helliniko Hotel κοντά στην παραλία Λιβάδια στην Παροικιά. Δείτε φωτογραφίες, παροχές και διαθεσιμότητα.']],
 studios:[
 ['Helliniko Studios | Self-catering studios in Parikia, Paros','Find a studio with a kitchenette at Helliniko Studios near Livadia Beach in Parikia, Paros. Compare layouts, see photos and book your stay directly.'],
 ['Helliniko Studios | Στούντιο στην Παροικιά της Πάρου','Ανακαλύψτε τα Helliniko Studios με κουζινάκι κοντά στην παραλία Λιβάδια στην Παροικιά της Πάρου. Δείτε τύπους στούντιο, παροχές και διαθεσιμότητα.']]
}
const urls=[]
for(const key of Object.keys(pages))for(const lang of ['en','el']){
 const el=lang==='el',home=key==='home'
 const [title,description]=pages[key][+el]
 const path=home?'/':'/'+key+'/'
 const root=el?'/el/':'/',route=root+path.slice(1),url=origin+route
 const image=origin+'/images/'+(key==='studios'?7:15)+'.webp'
 const dom=new JSDOM(read('templates/'+(home?'home':'property')+'.html'),{url,runScripts:'outside-only'})
 const w=dom.window,d=w.document,run=s=>runInContext(s,dom.getInternalVMContext())
 w.ResizeObserver=w.IntersectionObserver=class{observe(){}}
 w.fetch=async u=>({json:async()=>u==='/content.json'?properties:{result:[]}})
 const add=(tag,attrs,parent=d.head)=>{
  const node=d.createElement(tag)
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v)
  parent.append(node)
  return node
 }
 for(const button of d.querySelectorAll('.languages button')){
  const a=d.createElement('a')
  a.lang=a.hreflang=button.lang
  a.href=(a.lang==='el'?'/el':'')+path
  a.textContent=button.textContent
  a.setAttribute('aria-label',button.getAttribute('aria-label'))
  if(lang===a.lang)a.setAttribute('aria-current','page')
  button.replaceWith(a)
 }
 run(read('dist/language.js'))
 run('translate(document.body);localLinks(document.body)')
 const credit=add('small',{class:'site-credit'},d.querySelector('footer'))
 credit.append(el?'Η ιστοσελίδα σχεδιάστηκε και κατασκευάστηκε από την ':'Website designed and developed by ')
 add('a',{href:'https://ela-tourism-technologies.com/'+(el?'el/':''),target:'_blank',rel:'noopener'},credit).textContent='A.S. ELA TOURISM TECHNOLOGIES LTD'
 await run(read('dist/site.js'))
 if(home)run(read('dist/paros.js'))
 d.documentElement.removeAttribute('style')
 d.title=title
 d.querySelector('[name=description]').content=description
 d.querySelector('[rel=canonical]').href=url
 for(const hreflang of ['en','el','x-default'])add('link',{rel:'alternate',hreflang,href:origin+(hreflang==='el'?'/el':'')+path})
 for(const [property,content] of Object.entries({'og:type':'website','og:site_name':'Helliniko Hotel & Studios','og:locale':el?'el_GR':'en_GB','og:locale:alternate':el?'en_GB':'el_GR','og:title':title,'og:description':description,'og:url':url,'og:image':image}))add('meta',{property,content})
 add('meta',{name:'robots',content:'max-image-preview:large'})
 add('meta',{name:'twitter:card',content:'summary_large_image'})
 const website={'@type':'WebSite','@id':origin+'/#website',name:'Helliniko Hotel & Studios',url:origin+'/',inLanguage:['en','el']}
 const page={'@type':'WebPage','@id':url+'#page',name:title,url,inLanguage:lang,description,isPartOf:{'@id':website['@id']}}
 const graph=[website,page]
 page.mainEntity=[]
 for(const p of properties.filter(p=>home||p.keyName===key)){
  const hotel=p.keyName==='hotel',id=origin+'/'+p.keyName+'/#property'
  const business={'@type':hotel?'Hotel':'LodgingBusiness','@id':id,name:p.title,url:origin+root+p.keyName+'/',image:origin+'/images/'+(hotel?15:7)+'.webp',logo:origin+'/images/logo.jpg',telephone:'+306980022058',email:'hellinikohotel@live.com',address:{'@type':'PostalAddress',streetAddress:el?'Λιβάδια':'Livadia',addressLocality:el?'Παροικιά':'Parikia',addressRegion:el?'Πάρος':'Paros',postalCode:'84400',addressCountry:'GR'}}
  if(!home){
   business.description=description
   business.containsPlace=[...d.querySelectorAll('.rooms article')].map((n,i)=>({
    '@type':hotel?'HotelRoom':'Apartment',name:n.querySelector('h3').textContent,description:n.querySelector('p').textContent,image:n.querySelector('img').src,
    occupancy:{'@type':'QuantitativeValue',maxValue:p.rooms[i].guests},floorSize:{'@type':'QuantitativeValue',value:p.rooms[i].size,unitCode:'MTK'}
   }))
   assert.equal(business.containsPlace.length,p.rooms.length)
   graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:el?'Αρχική':'Home',item:origin+root},{'@type':'ListItem',position:2,name:p.title,item:url}]})
  }
  page.mainEntity.push({'@id':id})
  graph.push(business)
 }
 add('script',{type:'application/ld+json'}).textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 assert.equal(d.querySelectorAll('h1').length,1)
 assert.equal(d.documentElement.lang,lang)
 mkdirSync('dist'+route,{recursive:true})
 writeFileSync('dist'+route+'index.html',dom.serialize())
 urls.push(url)
 console.log(route,d.querySelector('h1').textContent,d.querySelector('.rooms h3')?.textContent||'')
 dom.window.close()
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
