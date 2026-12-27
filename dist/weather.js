;(()=>{
const t=(a,b)=>greek?b:a
const button=document.getElementById('weather')
const box=document.createElement('dialog')
box.className='meteo'
box.setAttribute('aria-label',t('Paros weather','Καιρός στην Πάρο'))
document.body.append(box)
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Athens',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const paths={
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
 moon:'M21 15A10 10 0 0 1 9 3a9 9 0 1 0 12 12Z',
 cloud:'M6 17a4 4 0 1 1 1-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7Z',
 wind:'M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h10a3 3 0 1 1-3 3'
}
function sky(code=''){
 let path=paths.cloud,label=t('Cloudy','Νεφώσεις')
 if(!code){path=paths.wind;label=''}
 else if(code.includes('thunder')){path+='M13 16l-3 4h4l-2 3';label=t('Thunderstorms','Καταιγίδες')}
 else if(/snow|sleet/.test(code)){path+='M8 21h.1M12 21h.1M16 21h.1';label=t('Snow or sleet','Χιόνι ή χιονόνερο')}
 else if(code.includes('rain')){path+='M8 19l-1 3m6-3-1 3m6-3-1 3';label=t('Rain','Βροχή')}
 else if(code.includes('clearsky')){path=code.includes('night')?paths.moon:paths.sun;label=t('Clear','Αίθριος καιρός')}
 else if(/fair|partlycloudy/.test(code)){path+='M3 9a4 4 0 0 1 6-5M2 3l1 1m3-3v1';label=t('Partly cloudy','Λίγες νεφώσεις')}
 else if(code.includes('fog')){path+='M3 20h17M6 23h10';label=t('Fog','Ομίχλη')}
 return ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>',label]
}
let data,loading=false,last=0
function render(){
 const now=Date.now()
 const station=data?.station&&now-data.station.time<5400000?data.station:null
 const hours=(data?.forecast||[]).filter(f=>f.time>now-3600000)
 const current=hours.find(h=>h.time<=now)
 const value=station||current
 const [icon,label]=sky(current?.code)
 const title=t('Weather in Paros','Καιρός στην Πάρο')
 const temp=value?Math.round(value.temp)+'°C':t('Weather','Καιρός')
 button.innerHTML=icon+'<span class="place">'+t('Paros','Πάρος')+'</span>'+temp
 button.setAttribute('aria-label',title+' · '+temp)
 button.title=title+' · '+temp
 if(!box.open)return
 const wind=value?.wind!=null?t('Wind ','Άνεμος ')+value.wind+t(' km/h',' χλμ./ώρα'):''
 const stationLabel=t('Paros Airport observation','Μέτρηση αεροδρομίου Πάρου')
 const forecastLabel=t('Parikia forecast','Πρόγνωση Παροικιάς')
 const rows=hours.map(h=>{const [symbol,condition]=sky(h.code);return '<div title="'+condition+'"><time>'+clock.format(h.time)+'</time>'+symbol+'<strong>'+h.temp+'°</strong><span>'+condition+'</span></div>'}).join('')
 box.innerHTML='<button class="close" aria-label="'+t('Close','Κλείσιμο')+'">×</button><h2>'+title+'</h2>'+
 (value?'<div class="temperature">'+temp+'</div>'+wind+'<small>'+(station?stationLabel:forecastLabel)+' · '+clock.format(value.time)+' '+t('local time','τοπική ώρα')+'</small>':
 '<p>'+ (loading?t('Checking weather…','Ανάκτηση δεδομένων…'):t('Current weather is unavailable.','Ο καιρός δεν είναι διαθέσιμος αυτή τη στιγμή.'))+'</p>')+
 (rows?'<h3>'+forecastLabel+'</h3><div class="hours">'+rows+'</div>':'')+
 (station?'<small><a target="_blank" rel="noopener" href="https://aviationweather.gov/data/metar/?id=LGPA">NOAA · LGPA</a></small>':'')+
 (rows?'<small><a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · '+t('Rounded values, local time','Στρογγυλοποιημένες τιμές, τοπική ώρα')+'</small>':'')+
 (!value&&!loading?'<button class="reload">'+t('Try again','Δοκιμάστε ξανά')+'</button>':'')
}
async function refresh(){
 if(loading||document.hidden)return
 loading=true
 render()
 try{
 const r=await fetch('/api/weather',{signal:AbortSignal.timeout(9000)})
 if(r.ok){data=await r.json();last=Date.now()}
 }catch{}finally{loading=false;render()}
}
button.onclick=()=>{box.showModal();render();if(Date.now()-last>=300000)refresh()}
box.onclick=e=>{if(e.target===box||e.target.closest('.close'))box.close();else if(e.target.closest('.reload'))refresh()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();if(Date.now()-last>=300000)refresh()}})
setInterval(refresh,300000)
refresh()
})()
