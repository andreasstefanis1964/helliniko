const airport='https://tgftp.nws.noaa.gov/data/observations/metar/stations/LGPA.TXT'
function parseStation(raw){
 const stamp=raw.match(/^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2})\s+LGPA\s/)
 const wind=raw.match(/\s(?:\d{3}|VRB)(\d{2,3})(?:G\d{2,3})?KT\s/)
 const temp=raw.match(/\s(M?\d\d)\/(?:M?\d\d|\/\/)?\s/)
 if(!stamp||!temp)return []
 const [,y,m,d,h,min]=stamp
 return [{icaoId:'LGPA',obsTime:Date.UTC(+y,+m-1,+d,+h,+min)/1000,temp:Number(temp[1].replace('M','-')),wspd:wind?Number(wind[1]):null}]
}
const town='https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=37.09&lon=25.16'
async function source(url,key,ctx){
 const cache=caches.default
 const hit=await cache.match(key)
 if(hit)return hit.json()
 const r=await fetch(url,{headers:{'User-Agent':'HellinikoParos/1.0 (https://hotelhelliniko.gr/)',Accept:url===airport?'text/plain':'application/json'},signal:AbortSignal.timeout(5500)})
 if(!r.ok||r.status===204)throw Error('Weather source unavailable')
 const json=url===airport?parseStation(await r.text()):await r.json()
 const expires=Date.parse(r.headers.get('Expires'))
 const ttl=url===town?Math.max(900,Math.ceil((expires-Date.now())/1000)||0):300
 ctx.waitUntil(cache.put(key,Response.json(json,{headers:{'Cache-Control':'public, max-age='+ttl}})))
 return json
}
export default {
 async fetch(req,env,ctx){
 const u=new URL(req.url)
 const redirects=new Map([['/page1.html','/hotel/'],['/page2.html','/studios/'],['/assets/files/hotel-directory2026_ENEL.pages.pdf','/hotel-guide.pdf']])
 if(redirects.has(u.pathname))return Response.redirect('https://hotelhelliniko.gr'+redirects.get(u.pathname)+u.search,301)
 if(u.pathname!=='/api/weather')return new Response('Not found',{status:404})
 if(req.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET'}})
 const [reports,model]=await Promise.all([airport,town].map((url,i)=>source(url,u.origin+'/api/weather/station-v2-'+i,ctx).catch(()=>null)))
 const now=Date.now()
 const obs=Array.isArray(reports)&&reports.filter(o=>o.icaoId==='LGPA'&&Number.isFinite(o.temp)&&now>=o.obsTime*1000&&now-o.obsTime*1000<90*60000).sort((a,b)=>b.obsTime-a.obsTime)[0]
 const station=obs?{time:obs.obsTime*1000,temp:obs.temp,wind:Number.isFinite(obs.wspd)?Math.round(obs.wspd*1.852):null}:null
 const forecast=(model?.properties?.timeseries||[]).filter(x=>Date.parse(x.time)<=now+3*3600000&&Date.parse(x.time)>now-3600000).map(x=>{
 const d=x.data.instant.details
 return {time:Date.parse(x.time),temp:Math.round(d.air_temperature),wind:Math.round(d.wind_speed*3.6),code:x.data.next_1_hours?.summary.symbol_code||''}
 }).filter(x=>Number.isFinite(x.temp))
 return Response.json({station,forecast},{headers:{'Cache-Control':'no-store'}})
 }
}
