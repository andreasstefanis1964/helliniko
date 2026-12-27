const tr=(en,el)=>greek?el:en
const beaches=[
 [37.09343,25.15494,tr('Livadia','Λιβάδια'),tr('On foot from Helliniko','Με τα πόδια από το Helliniko'),tr('Walk down to the sand for a morning swim, then follow the waterfront towards Parikia for coffee.','Κατεβείτε στην αμμουδιά για μια πρωινή βουτιά και συνεχίστε παραλιακά προς την Παροικιά για καφέ.')],
 [37.12932,25.21536,tr('Kolymbithres','Κολυμπήθρες'),tr('Granite coves','Γρανιτένιοι κολπίσκοι'),tr('Look for a small sandy cove between the rounded rocks on the west side of Naoussa Bay. Come early for a choice of spots.','Αναζητήστε μια μικρή αμμουδιά ανάμεσα στους λείους βράχους στη δυτική πλευρά του κόλπου της Νάουσας. Ελάτε νωρίς για να διαλέξετε σημείο.')],
 [37.14643,25.22457,tr('Monastiri','Μοναστήρι'),tr('Walking and swimming','Περίπατος και κολύμπι'),tr('Combine a walk on the marked paths of Paros Park with a swim in the bay below the monastery.','Συνδυάστε μια βόλτα στα σηματοδοτημένα μονοπάτια του Πάρκου Πάρου με μια βουτιά στον κόλπο κάτω από το μοναστήρι.')],
 [37.13167,25.27711,tr('Santa Maria','Σάντα Μαρία'),tr('Beach bars and water sports','Beach bars και θαλάσσια σπορ'),tr('East of Naoussa, a long stretch of sand brings beach bars, sunbeds and water sports together. Try the smaller bays to the north for a change of pace.','Ανατολικά της Νάουσας θα βρείτε μεγάλη αμμουδιά με μπαρ, ξαπλώστρες και θαλάσσια σπορ. Για πιο ήσυχες στιγμές, εξερευνήστε τους μικρούς όρμους βορειότερα.')],
 [37.01279,25.24255,tr('Golden Beach','Χρυσή Ακτή'),tr('Windsurfing','Ιστιοσανίδα'),tr('Watch the sails off the east coast or ask a local school about a windsurfing lesson suited to the day’s conditions.','Δείτε τα πανιά στην ανατολική ακτή ή ρωτήστε μια τοπική σχολή για μάθημα ιστιοσανίδας ανάλογα με τις συνθήκες της ημέρας.')],
 [36.9862,25.1557,tr('Faragas','Φάραγγας'),tr('South coast swimming','Κολύμπι στη νότια ακτή'),tr('Choose the main sandy beach for sunbeds or explore the two smaller coves. Bring shade if you plan to stay in a smaller bay.','Επιλέξτε τη μεγάλη αμμουδιά για ξαπλώστρες ή εξερευνήστε τους δύο μικρότερους όρμους. Πάρτε ομπρέλα αν προτιμάτε τους μικρούς κολπίσκους.')]
]
const experiences=[
 ['Lefkes Paros',tr('Hiking','Πεζοπορία'),tr('The Byzantine Road · 3.5 km','Βυζαντινή Οδός · 3,5 χλμ.'),
 tr('Start in Lefkes and look for the Byzantine Road signs towards Prodromos. Follow the old marble paving out of the village, past olive groves and down into the valley. Finish in the lanes of Prodromos with a coffee.','Ξεκινήστε στις Λεύκες και ακολουθήστε τις πινακίδες της Βυζαντινής Οδού προς τον Πρόδρομο. Το παλιό μαρμαρόστρωτο μονοπάτι βγαίνει από το χωριό, περνά από ελαιώνες και κατηφορίζει στην κοιλάδα. Κλείστε τη βόλτα με καφέ στα στενά του Προδρόμου.'),
 tr('The distance is one way. Plan your return by bus or taxi before leaving Lefkes.','Η απόσταση αφορά τη μία κατεύθυνση. Οργανώστε την επιστροφή σας με λεωφορείο ή ταξί πριν φύγετε από τις Λεύκες.')],
 ['Naoussa Paros',tr('Cycling','Ποδηλασία'),tr('Naoussa to Santa Maria','Από τη Νάουσα στη Σάντα Μαρία'),
 tr('Rent a trekking bike in Naoussa and head east towards Santa Maria. Take a swimming break before riding back. For an inland ride, ask about the climb towards Lefkes.','Νοικιάστε ποδήλατο trekking στη Νάουσα και κινηθείτε ανατολικά προς τη Σάντα Μαρία. Κάντε μια στάση για βουτιά πριν επιστρέψετε. Για ορεινή διαδρομή, ρωτήστε για την ανάβαση προς τις Λεύκες.'),
 tr('You’ll share roads with cars. Ask the rental shop to suggest a route for your experience and check the wind for the return.','Η διαδρομή περνά από δρόμους με αυτοκίνητα. Ζητήστε από το κατάστημα ενοικίασης διαδρομή ανάλογη με την εμπειρία σας και ελέγξτε τον άνεμο για την επιστροφή.')],
 ['Parikia Old Town Paros',tr('Local food','Γαστρονομία'),tr('A taste of Parikia','Γεύσεις της Παροικιάς'),
 tr('Start at a bakery in the old town with a cheese pie. At lunch, look for xinomyzithra, a soft local cheese, and chickpeas baked slowly in a clay pot. At a waterfront taverna, ask for gouna, a salted fish dried in the sun.','Ξεκινήστε με ένα μυζηθροπιτάκι από φούρνο της παλιάς πόλης. Στο μεσημεριανό αναζητήστε ξινομυζήθρα και ρεβίθια σιγοψημένα σε πήλινο σκεύος. Σε παραλιακή ταβέρνα δοκιμάστε γούνα, το παραδοσιακό λιαστό ψάρι.'),
 tr('For something sweet, look for a jar of local fig preserve to take home.','Για κάτι γλυκό, αναζητήστε παριανό γλυκό του κουταλιού σύκο για το σπίτι.')],
 ['Golden Beach Paros',tr('Water sports','Θαλάσσια σπορ'),tr('Windsurfing at Golden Beach','Ιστιοσανίδα στη Χρυσή Ακτή'),
 tr('Head to the east coast and visit a beachside school. First time on a board? Ask about an introductory lesson and what equipment is included. Experienced riders can check board and sail rentals.','Στην ανατολική ακτή θα βρείτε σχολές δίπλα στη θάλασσα. Αν είναι η πρώτη σας φορά, ρωτήστε για εισαγωγικό μάθημα και τον εξοπλισμό που περιλαμβάνεται. Αν έχετε εμπειρία, αναζητήστε σανίδα και πανί για ενοικίαση.'),
 tr('Check the wind and lesson availability with the school before setting off.','Επιβεβαιώστε τις συνθήκες ανέμου και τη διαθεσιμότητα μαθημάτων με τη σχολή πριν ξεκινήσετε.')],
 ['Panagia Ekatontapyliani Parikia',tr('History & culture','Ιστορία και πολιτισμός'),tr('A walk through old Parikia','Περίπατος στην παλιά Παροικιά'),
 tr('Walk from the harbour to Panagia Ekatontapyliani. Visit the Archaeological Museum nearby, then wander through the old market to the Venetian castle. Finish at Agios Konstantinos overlooking the bay.','Από το λιμάνι περπατήστε μέχρι την Παναγία Εκατονταπυλιανή. Επισκεφθείτε το κοντινό Αρχαιολογικό Μουσείο και διασχίστε την παλιά αγορά μέχρι το Ενετικό Κάστρο. Ολοκληρώστε τη βόλτα στον Άγιο Κωνσταντίνο με θέα στον κόλπο.'),
 tr('Check museum opening hours before planning your walk.','Ελέγξτε το ωράριο του μουσείου πριν οργανώσετε τον περίπατό σας.')]
]
const routesFromHotel='https://www.google.com/maps/dir/?api=1&origin=Hotel+Helliniko+Paros&origin_place_id=ChIJATq76xFxmBQR8ATv02znRTM&destination='
document.getElementById('activities').innerHTML=`
 <b>${tr('Explore the island','Εξερευνήστε το νησί')}</b><h2>${tr('Activities in Paros','Δραστηριότητες στην Πάρο')}</h2>
 <div class="experiences"><img loading="lazy" src="/images/27.webp" alt="${tr('A harbour framed by a stone arch','Λιμάνι μέσα από πέτρινη καμάρα')}"><div>
 ${experiences.map(([start,name,title,body,tip],i)=>`<details name="experience" ${i===0?'open':''}><summary>${name}</summary><h3>${title}</h3><p>${body}</p><p>${tip}</p><a target="_blank" rel="noopener" href="${routesFromHotel+encodeURIComponent(start)}">${tr('Directions to the starting point','Οδηγίες για την αφετηρία')}</a></details>`).join('')}
 </div></div>`
const coast=document.getElementById('beaches')
coast.innerHTML=`
 <b>${tr('Our six picks','Έξι προτάσεις για μπάνιο')}</b><h2>${tr('Best beaches in Paros','Οι καλύτερες παραλίες της Πάρου')}</h2>
 <div class="coast"><div class="beach-list">${beaches.map((b,i)=>`<button aria-pressed="false" aria-controls="beach-result" data-index="${i}"><span>${i+1}</span><strong>${b[2]}</strong><small>${b[3]}</small></button>`).join('')}</div>
 <div class="atlas"><div id="beach-map" aria-label="${tr('Map of Paros beaches','Χάρτης παραλιών Πάρου')}"></div><div id="beach-result" aria-live="polite"></div></div></div>`
const dots=[],buttons=Array.from(coast.querySelectorAll('button'))
let atlas,selected=0
function chooseBeach(i){
 selected=i
 const [lat,lon,name,tag,description]=beaches[i]
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 dots.forEach((d,j)=>{d.getElement().classList.toggle('chosen',i===j);d.setZIndexOffset(i===j?900:0)})
 if(atlas&&!atlas.getBounds().pad(-.08).contains([lat,lon]))atlas.panTo([lat,lon])
 document.getElementById('beach-result').innerHTML=`<h3>${name}</h3><p>${description}</p><a href="${routesFromHotel+lat+','+lon+(i===0?'&travelmode=walking':'')}" target="_blank" rel="noopener">${tr('Directions from Helliniko','Οδηγίες από το Helliniko')}</a>`
}
buttons.forEach((b,i)=>b.onclick=()=>chooseBeach(i))
chooseBeach(0)
function initMap(){
 const area=document.getElementById('beach-map')
 if(!window.L){area.hidden=true;return}
 atlas=L.map(area,{scrollWheelZoom:false,zoomSnap:.25,minZoom:9,maxZoom:17,attributionControl:false})
 L.control.attribution({prefix:false}).addTo(atlas)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(atlas)
 const fit=()=>atlas.fitBounds(beaches.map(b=>b.slice(0,2)),{padding:[35,35],animate:false})
 fit()
 beaches.forEach(([lat,lng,name],i)=>{
 const icon=L.divIcon({className:'beach-pin',html:String(i+1),iconSize:[30,30]})
 const marker=L.marker([lat,lng],{icon,title:name,alt:name}).addTo(atlas).bindTooltip(name,{direction:'bottom',offset:[0,14]})
 marker.getElement().setAttribute('aria-label',name)
 marker.on('click',()=>chooseBeach(i))
 dots.push(marker)
 })
 atlas.on('resize',fit)
 chooseBeach(selected)
}
const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();initMap()}},{rootMargin:'350px'})
observer.observe(coast)
