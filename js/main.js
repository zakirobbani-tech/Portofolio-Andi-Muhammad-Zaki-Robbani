addEventListener('DOMContentLoaded',()=>{
const $=i=>document.getElementById(i),D=DATA,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TR=(a,b)=>window.ZR_I18N?window.ZR_I18N.t(a,b):a;
const I=k=>k?(k.startsWith('assets/')?k:(IMG_EXT[k]?'assets/img/'+k+'.'+IMG_EXT[k]:k)):'';
const cv=p=>I(p.img||(p.gallery||[])[0]||'');
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.title=D.name+' — Game Producer | ZR / Field Notes';
$('lg').innerHTML=`<a class="lgo" href="#top" aria-label="ZR — ke atas halaman"><img src="assets/img/zr-logo.png" width="360" height="179" alt="Logo ZR"></a>`;
const parts=D.name.split(' ');$('nm').innerHTML=`<span>${E(parts.slice(0,2).join(' '))}</span><em>${E(parts.slice(2).join(' '))}</em>`;
$('idn').textContent=TR(D.identity,'Produser Game | Manajer Proyek Pengembangan Game | Perencanaan Produksi & Koordinasi Artist')+' — '+TR(D.tagline,'MENGEMBANGKAN GAME. MENDOKUMENTASIKAN PROSES.');$('bio').textContent=TR(D.bio,'Saya membantu mengubah ide game kreatif menjadi proses produksi yang terstruktur melalui perencanaan, dokumentasi, koordinasi tim, dan alur kerja yang jelas. Berbasis di Makassar, Indonesia.');$('bio2').textContent=TR(D.bio2,'Saya menyusun scope, timeline, dan dokumentasi, lalu mengoordinasikan programmer dan artist hingga hasil siap diserahkan. MAGER merupakan pengalaman kepemimpinan komunitas yang mendukung, bukan identitas utama portofolio ini.');
$('av').innerHTML=`<img src="${I(D.photo)}" alt="${E(D.name)}">`;
const A0=D.achievements[0];$('b1').innerHTML=`<span style="font-size:22px">${A0.icon}</span><div><b>${E(A0.title.split('—')[0])}</b>${E(A0.place)}</div>`;
$('sts').innerHTML=D.stats.map(s=>`<div class="st"><b data-n="${s[0]}">0</b><span>${E(s[1])}</span></div>`).join('');
const words=[...D.skills,...D.tools.map(t=>t[0])];
$('mq').innerHTML=words.concat(words).map(t=>`<span>${E(t)}</span>`).join('');
$('ab').innerHTML=`<div class="cd rv" style="grid-column:span 6">${D.education.logo?`<img class="lg2" src="${I(D.education.logo)}" alt="Logo ${E(D.education.school)}">`:''}<div class="ic">🎓</div><h3>${E(D.education.school)}</h3><p>${E(D.education.major)} — fokus Game<br>${E(D.education.year)}</p></div>`+
D.achievements.map(a=>`<div class="cd rv" style="grid-column:span 6">${a.img?`<img class="lg2" style="border-radius:50%" src="${I(a.img)}" alt="Trofi">`:''}<div class="ic">${a.icon}</div><h3>${E(a.title)}</h3><p>${E(a.place)}<br>${E(a.date)}</p></div>`).join('');
const groups=D.skillGroups.map(g=>[g[0],g[1].slice()]);
const known=groups.flatMap(g=>g[1]),rest=D.skills.filter(s=>!known.includes(s));if(rest.length)groups.push(["Lainnya",rest]);
$('sk').innerHTML=groups.map(([t,l])=>`<div class="cd rv"><h3>${E(t)}</h3>${l.filter(x=>D.skills.includes(x)).map(s=>`<span class="chip">${E(s)}</span>`).join('')}</div>`).join('');
$('tools').innerHTML=D.tools.map(t=>`<div class="tool rv">${t[1]?`<img src="${I(t[1])}" alt="" loading="lazy">`:`<u>${E(t[0][0])}</u>`}${E(t[0])}</div>`).join('');
$('tl').innerHTML=D.experience.map(e=>`<div class="cd q rv experience-card">${e.logo?`<img class="lg2" src="${I(e.logo)}" alt="Logo ${E(e.place)}" loading="lazy">`:''}<small>${E(e.date)}</small><h3>${E(TR(e.title,e.titleId||e.title))}</h3><p><b>${E(e.place)}</b>${e.desc?' — '+E(TR(e.desc,e.descId||e.desc)):''}</p>${e.responsibilities?`<details><summary>${TR('Key responsibilities','Tanggung jawab utama')}</summary><ul>${e.responsibilities.map(x=>`<li>${E(TR(x,x))}</li>`).join('')}</ul></details>`:''}${e.skills?`<div class="mt">${e.skills.map(s=>`<span>${E(s)}</span>`).join('')}</div>`:''}</div>`).join('');
const em=D.contact.find(c=>c[0]=='✉️');
$('big').innerHTML=`<button class="big" id="cpb" aria-label="Salin email">${E(em[2])}</button><div class="cp" id="cp">Klik untuk menyalin email · <a href="${E(em[3])}">atau kirim langsung</a></div>`;
$('cpb').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(em[2]).then(()=>$('cp').textContent='Email tersalin ✓').catch(()=>location.href=em[3])};
$('ct').innerHTML=D.contact.map(c=>`<div class="cd rv"><a href="${E(c[3])}" target="_blank" rel="noopener noreferrer"><div class="ic">${c[0]}</div><small>${E(c[1])}</small><b>${E(c[2])}</b></a></div>`).join('');
$('ft').innerHTML=`<img class="ftlogo" src="assets/img/zr-logo.png" width="360" height="179" alt="Logo ZR" loading="lazy"><br>© 2026 ${E(D.name)}. Terima kasih sudah berkunjung.`;
$('wh').innerHTML=D.capabilities.map((c,i)=>`<div class="cd rv" style="grid-column:span 6"><small>0${i+1}</small><h3>${E(c[0])}</h3><p><b>${E(c[1])}</b><br>${E(c[2])}</p></div>`).join('');
$('cn').innerHTML=D.cases.map((c,i)=>`<article class="cd rv cn" data-note="${E(c.id)}" tabindex="0" role="button" aria-label="Open case note: ${E(c.t)}"><small>CASE NOTE 0${i+1}</small><h3>${E(c.t)}</h3><p>${E(TR(c.ctx,c.ctxId||c.ctx))}</p><div class="mt"><span>${E(c.role)}</span><span>${E(c.status)}</span></div><button class="btn o note-open" type="button" data-note-open="${E(c.id)}">${TR('Read Case Note','Baca Catatan Kasus')}</button></article>`).join('');
$('lb3').innerHTML=`<div class="cd rv" style="grid-column:span 12"><img class="lg2" src="${I('t_bl')}" alt="" loading="lazy" width="48" height="48"><h3>Blender — learning in progress</h3><p>${E(D.lab)}<br><b>Blender outputs &amp; what I learned: to be added</b> (belum ada file Blender di repo; tidak ditampilkan agar tidak mengklaim yang belum ada).</p></div>`;
const mt=$('mt');mt.onclick=()=>{const o=document.querySelector('nav').classList.toggle('open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Tutup menu':'Buka menu')};document.querySelectorAll('#nv a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('nav').classList.remove('open');mt.setAttribute('aria-expanded',false)}));
/* projects */
const F=D.projects.filter(p=>p.featured),R=D.projects.map((p,i)=>[p,i]).filter(([p])=>!p.featured);
$('feat').innerHTML=D.projects.map((p,i)=>[p,i]).filter(([p])=>p.featured).map(([p,i])=>`<article class="feat rv" data-i="${i}">${cv(p)?`<img src="${cv(p)}" alt="${E(p.title)} — screenshot menu utama" loading="lazy">`:''}<div class="fc"><span class="tg">Featured Project · ${E(p.cat)}</span><h3>${E(p.title)}</h3><div class="mt">${p.meta.map(x=>`<span>${E(x)}</span>`).join('')}</div><p>${E(TR(p.desc,p.descId||p.desc))}</p><ul class="fl">${p.features.map(f=>`<li>${E(f)}</li>`).join('')}</ul><button class="btn o" data-v="${i}">Explore Project</button><a class="btn" href="${E(p.link)}" target="_blank" rel="noopener noreferrer">Play on itch.io</a></div></article>`).join('');
const cats=['Semua',...new Set(R.map(([p])=>p.cat))];
$('tab').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${E(c)}">${E(c)}</button>`).join('')+'<span class="ar"><button id="pv" aria-label="Sebelumnya">←</button><button id="nx" aria-label="Berikutnya">→</button></span>';
function dp(c){$('pj').innerHTML=R.filter(([p])=>c=='Semua'||p.cat==c).map(([p,i])=>`<article class="cd pj rv" data-i="${i}" tabindex="0" role="button"><div class="pt">${cv(p)?`<img src="${cv(p)}" alt="${E(p.title)}" loading="lazy">`:p.icon}</div><div class="pb"><span class="tg">${E(TR(p.cat,({'Game':'Pengembangan Game','Animasi':'Animasi 3D','Video':'Video','Project Management':'Manajemen Proyek','Web Development':'Pengembangan Web'})[p.cat]||p.cat))} · ${E(p.year||'')}</span><h3>${E(p.title)}</h3><p>${E((p.descId&&window.ZR_I18N.lang()==='id'?p.descId:p.desc).slice(0,110))}…</p><div class="archive-meta">${p.role?`<span>${E(p.role)}</span>`:''}${p.status?`<span>${E(TR(p.status,({'In Development':'Dalam Pengembangan','Concept':'Konsep','Prototype / Testing':'Prototipe / Pengujian','Status to Confirm':'Status Perlu Dikonfirmasi','Details to Confirm':'Detail Perlu Dikonfirmasi'})[p.status]||p.status))}</span>`:''}</div></div></article>`).join('');$('pj').scrollLeft=0;obs();stg()}
$('pv').onclick=()=>$('pj').scrollBy({left:-440,behavior:'smooth'});$('nx').onclick=()=>$('pj').scrollBy({left:440,behavior:'smooth'});
function open(i){const p=D.projects[i];
const galleryItems=p.galleryPaths||((p.gallery||[]).length>1?p.gallery.slice(1).map(g=>I(g)):[]);
const videoBlock=p.videoAvailable&&p.video?`<h4 class="project-subtitle">${TR('Video Preview','Pratinjau Video')}</h4><div class="project-video"><video controls preload="metadata" playsinline ${p.poster?`poster="${E(p.poster)}"`:''} aria-label="Preview 3D sign language animation"><source src="${E(p.video)}" type="video/mp4">Your browser does not support HTML5 video.</video></div>`:'';
const imageBlock=galleryItems.length?`<div class="gl">${galleryItems.map(g=>{const src=typeof g==='string'?I(g):g;return `<img src="${E(src)}" alt="${E(p.title)} project gallery image" loading="lazy">`}).join('')}</div>`:'';
$('mb').innerHTML=`${cv(p)?`<div class="pt" style="height:240px"><img src="${cv(p)}" alt="${E(p.title)}"></div>`:''}<div class="pb"><button class="x" id="xx" aria-label="Tutup">✕</button><span class="tg">${E(p.cat)}${p.tools?' · '+E(p.tools):''}</span><h3>${E(p.title)}</h3>${p.meta?`<div class="mt">${p.meta.map(m=>`<span>${E(m)}</span>`).join('')}</div>`:''}${p.projectContext?`<div class="project-facts"><div><small>Project Context</small><b>${E(p.projectContext)}</b></div><div><small>Project Category</small><b>${E(p.projectType||'')}</b></div><div><small>Project Scope</small><b>${E(p.projectScope||'')}</b></div><div><small>My Role</small><b>${E(p.role||'')}</b></div><div><small>Content</small><b>${E(p.contentType||'')}</b></div></div>`:''}<p style="color:var(--mut)">${E(p.desc)}</p>${videoBlock}${p.animationProcess?`<h4 class="project-subtitle">Animation Refinement Process</h4><ul>${p.animationProcess.map(f=>`<li>${E(f)}</li>`).join('')}</ul>`:''}${p.technicalChallenges?`<h4 class="project-subtitle">Key Technical Challenges</h4><ul>${p.technicalChallenges.map(f=>`<li>${E(f)}</li>`).join('')}</ul>`:''}${p.contributions?`<h4 class="project-subtitle">My Contributions</h4><ul>${p.contributions.map(f=>`<li>${E(f)}</li>`).join('')}</ul>`:''}${p.features?`<ul>${p.features.map(f=>`<li>${E(f)}</li>`).join('')}</ul>`:''}${p.link?`<a class="btn" href="${E(p.link)}" target="_blank" rel="noopener noreferrer">Play on itch.io</a>`:''}</div>${imageBlock}`;
$('md').classList.add('on');$('xx').onclick=()=>$('md').classList.remove('on')}

function openNote(id){const n=D.cases.find(x=>x.id===id);if(!n)return;
$('mb').innerHTML=`<div class="pb"><button class="x" id="xx" aria-label="Close">✕</button><span class="tg">CASE NOTE</span><h3>${E(n.t)}</h3><p>${E(TR(n.ctx,n.ctxId||n.ctx))}</p><h4 class="project-subtitle">${TR('Problem / Challenge','Masalah / Tantangan')}</h4><p>${E(TR(n.challenge,n.challengeId||n.challenge))}</p><h4 class="project-subtitle">${TR('My Role','Peran Saya')}</h4><p>${E(n.role)}</p><h4 class="project-subtitle">${TR('Process','Proses')}</h4><ul>${n.process.map(x=>`<li>${E(x)}</li>`).join('')}</ul><h4 class="project-subtitle">${TR('Decisions & Solutions','Keputusan & Solusi')}</h4><p>${E(TR(n.decisions,n.decisionsId||n.decisions))}</p><h4 class="project-subtitle">${TR('Tools Used','Tools yang Digunakan')}</h4><p>${E(n.tools.join(' · '))}</p><h4 class="project-subtitle">${TR('Lessons Learned','Pembelajaran')}</h4><p>${E(TR(n.lessons,n.lessonsId||n.lessons))}</p><p class="archive-meta">${E(n.status)}</p><button class="btn o" id="relatedProject" data-project-id="${E(n.projectId)}">${TR('View Related Project','Lihat Proyek Terkait')}</button></div>`;
$('md').classList.add('on');if(window.ZR_I18N)window.ZR_I18N.apply($('mb'));$('xx').onclick=()=>$('md').classList.remove('on');
$('relatedProject').onclick=()=>{const idx=D.projects.findIndex(p=>p.id===n.projectId);if(idx>=0)open(idx);else $('md').classList.remove('on')};
}
$('cn').onclick=e=>{const b=e.target.closest('[data-note-open],[data-note]');if(b)openNote(b.dataset.noteOpen||b.dataset.note)};$('cn').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const b=e.target.closest('[data-note]');if(b){e.preventDefault();openNote(b.dataset.note)}}};
$('tab').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('tab').children].forEach(x=>x.classList.toggle('on',x==b));dp(b.dataset.c)};
$('pj').onclick=e=>{const c=e.target.closest('.pj');if(c)open(c.dataset.i)};$('feat').onclick=e=>{const b=e.target.closest('[data-v]');if(b)open(b.dataset.v)};
$('pj').onkeydown=e=>{if(e.key=='Enter'){const c=e.target.closest('.pj');if(c)open(c.dataset.i)}};
$('mb').onclick=e=>{if(e.target.tagName=='IMG'&&e.target.closest('.gl')){$('lbi').src=e.target.src;$('lbx').classList.add('on')}};
$('lbx').onclick=()=>$('lbx').classList.remove('on');$('md').onclick=e=>{if(e.target==$('md'))$('md').classList.remove('on')};
addEventListener('keydown',e=>e.key=='Escape'&&($('lbx').classList.contains('on')?$('lbx').classList.remove('on'):$('md').classList.remove('on')));
/* typing */
let ri=0,ci=0,del=0;(function t(){const w=D.heroRoles[ri];ci+=del?-1:1;$('ty').textContent=w.slice(0,ci);let s=del?35:70;
if(!del&&ci==w.length){del=1;s=1400}else if(del&&ci==0){del=0;ri=(ri+1)%D.heroRoles.length;s=300}setTimeout(t,RM?3000:s)})();
/* progress + nav indicator */
addEventListener('scroll',()=>{$('pg').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>nio.observe(s));
/* reveal + counters */
function cnt(el){const n=+el.dataset.n;let v=0;const t=setInterval(()=>{v++;el.textContent=v;if(v>=n)clearInterval(t)},Math.max(40,900/n))}
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(cnt);rio.unobserve(e.target)}),{threshold:.12});
function obs(){document.querySelectorAll('.rv,.sts').forEach(e=>rio.observe(e))}
function stg(){document.querySelectorAll('#pj .rv').forEach((e,i)=>e.style.transitionDelay=(i%3)*0.12+'s')}
dp('Semua');
if(window.ZR_I18N){window.ZR_I18N.apply(document.body);window.ZR_I18N.mount();}
/* loader: progres sesuai pemuatan gambar */
const pre=['zaki','last_lantern',...D.experience.map(e=>e.logo).filter(Boolean)].map(I);let done=0;const fin=()=>{$('ldp').textContent='100%';$('ldb').style.width='100%';setTimeout(()=>{$('ld').classList.add('out');document.dispatchEvent(new Event('ready'))},RM?0:450)};
pre.forEach(s=>{const im=new Image();im.onload=im.onerror=()=>{done++;const p=Math.round(done/pre.length*100);$('ldp').textContent=p+'%';$('ldb').style.width=p+'%';if(done==pre.length)fin()};im.src=s});
dp('Semua');
/* spotlight + tilt + card glow */
const root=document.documentElement;addEventListener('pointermove',e=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');const c=e.target.closest&&e.target.closest('.cd');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}
 if(!RM){const a=$('av');if(a&&innerWidth>900){a.style.transform=`rotateY(${(e.clientX/innerWidth-.5)*10}deg) rotateX(${-(e.clientY/innerHeight-.5)*8}deg)`}}},{passive:true});
/* background animasi (js/bg.js) */
const fx=$('fx');let sc='unreal';try{sc=localStorage.getItem('bg')||'unreal'}catch(e){}
fx.dataset.scene=sc;if(typeof initBG=='function')initBG(fx,RM);if(typeof initBG2=='function')initBG2(fx,RM);
const bt=$('bgt'),lab=()=>bt.textContent='Background: '+(fx.dataset.scene=='unreal'?'Unreal':'Lantern');lab();
bt.onclick=()=>{fx.dataset.scene=fx.dataset.scene=='unreal'?'lantern':'unreal';try{localStorage.setItem('bg',fx.dataset.scene)}catch(e){}lab();if(RM){location.reload()}};
/* magnetic buttons + cursor (desktop) */
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 const c=$('cur');addEventListener('mousemove',e=>{c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
 document.addEventListener('mouseover',e=>c.classList.toggle('h',!!e.target.closest('a,button,.pj')));
 document.addEventListener('mousemove',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
 document.addEventListener('mouseout',e=>{const b=e.target.closest('.btn');if(b)b.style.transform=''});
}
/* GSAP: hero reveal + parallax (optional, graceful if CDN fails) */
document.addEventListener('ready',()=>{if(RM||!window.gsap)return;
 gsap.from('.hero h1 span,.hero h1 em',{yPercent:110,duration:1,stagger:.12,ease:'power4.out'});
 gsap.from('.hero .idn,.hero .ty,.hero p,.hero .btn,.sts',{y:30,opacity:0,duration:.9,stagger:.1,delay:.3,ease:'power3.out'});
 if(window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
  gsap.to('.avw img',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.avw',scrub:true}});gsap.to('.feat img',{yPercent:10,ease:'none',scrollTrigger:{trigger:'.feat',scrub:true}});
  gsap.to('.beam',{y:150,ease:'none',scrollTrigger:{trigger:'.hero',scrub:true,start:'top top',end:'bottom top'}});}
});
});
