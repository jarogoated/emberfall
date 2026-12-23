const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const rel=window.release,rail=$('#rail'),viewer=$('#viewer'),guide=$('#guide')
const en={updates:'Already on 0.1.0? Install the current version once using the Windows installer. Starting with 0.2.0, Emberfall checks for releases at startup and asks before installing an update.',overview:'Overview',gallery:'Gallery',specs:'System requirements',guide:'Installation',genre:'Dark fantasy · Single player',intro:'You wake with no memory. A bloodstained letter leads you across seven regions, down to a forgotten forge and up to the gates of Harrowkeep.',get:'Free download',shots:'Screenshots',os:'Operating system',graphics:'Graphics',gpu:'Hardware-accelerated WebGL 2',space:'Installed size',input:'Controls',keys:'Mouse and keyboard',language:'Game language',english:'English',play:'Your journey begins here',description:'A short, playable prototype with two endings. Play offline after installation, without an account. Progress is saved on your computer.',how:'How to install',credits:'Credits & licenses',top:'Back to top ↑',step1:'Download the Windows installer and open the MSI file in your Downloads folder.',step2:'Choose the destination folder in the setup wizard and select Install.',step3:'Open Emberfall from the Start menu. Choose New journey and press E to pick up the letter.',notice:'This installer is unsigned. Windows may show a warning. You can uninstall the game from Installed apps.',verify:'SHA-256 checksum'}
const de=Object.fromEntries(all('[data-t]').map(e=>[e.dataset.t,e.textContent]))
const media=[['Snow','Der weiße Pass','The White Crossing'],['Guard','Der violette Hain','The Violet Orchard'],['Forge','Die Schmiede','The Root Forge'],['Nave','Die versunkene Kathedrale','The Drowned Choir'],['Forest','Erwachen im Wald','The Waking Wood'],['Letter','Brams Brief','Bram’s letter'],['Castle','Burg Harrowkeep','Harrowkeep']]
let lang='de',index=0
try{if(localStorage.emberLang==='en')lang='en'}catch{}
const title=i=>media[i][lang==='de'?1:2]
function show(i){
 index=(i+media.length)%media.length
 const frame=$('#frame')
 frame.src='media/'+media[index][0]+'.jpg';frame.alt=title(index)
 $('#label').textContent=title(index)
 $('#count').textContent=(index+1)+' / '+media.length
 if(!viewer.open)viewer.showModal()
}
media.forEach(([key],i)=>{
 const btn=document.createElement('button')
 btn.className='shot';btn.innerHTML='<img src="media/'+key+'.jpg" alt=""><svg><use href="#expand"/></svg>'
 btn.onclick=()=>show(i);rail.append(btn)
})
function changeLanguage(){
 const english=lang==='en'
 document.documentElement.lang=lang
 all('[data-t]').forEach(e=>e.textContent=(english?en:de)[e.dataset.t])
 $('#lang span').textContent=lang.toUpperCase()
 $('#lang').ariaLabel=english?'Auf Deutsch wechseln':'Switch to English'
 all('.shot img').forEach((el,i)=>el.alt=title(i))
 all('.next').forEach(b=>b.ariaLabel=english?'Next':'Weiter')
 all('.prev').forEach(b=>b.ariaLabel=english?'Previous':'Zurück')
 all('.close').forEach(b=>b.ariaLabel=english?'Close':'Schließen')
}
$('#lang').onclick=()=>{lang=lang==='de'?'en':'de';changeLanguage();try{localStorage.emberLang=lang}catch{}}
changeLanguage()
all('[data-version]').forEach(e=>e.textContent=rel.version)
$('[data-size]').textContent=Math.ceil(rel.bytes/1e6)+' MB'
$('[data-space]').textContent=Math.ceil(rel.installed/1e6)+' MB'
$('#digest').textContent=rel.sha256
all('.cta').forEach(a=>{a.href='https://github.com/jarogoated/emberfall/releases/download/v'+rel.version+'/'+rel.name;a.download=rel.name})
all('[data-guide]').forEach(b=>b.onclick=()=>guide.showModal())
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()})
})
function slide(dir){
 if(viewer.open)return show(index+dir)
 const max=rail.scrollWidth-rail.clientWidth
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 const left=dir===1&&rail.scrollLeft>=max-2?0:dir===-1&&rail.scrollLeft<=2?max:rail.scrollLeft+dir*step
 rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
all('.prev').forEach(b=>b.onclick=()=>slide(-1));all('.next').forEach(b=>b.onclick=()=>slide(1))
document.addEventListener('keydown',e=>{if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))slide(e.key==='ArrowRight'?1:-1)})
let start=0
viewer.ontouchstart=e=>start=e.touches[0].clientX
viewer.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)slide(dx>0?-1:1)}
function active(){
 const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4
 const key=end||$('#system').getBoundingClientRect().top<innerHeight*.38?'#system':$('#gallery').getBoundingClientRect().top<innerHeight*.48?'#gallery':'#top'
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash===key))
}
addEventListener('scroll',active,{passive:true});active()