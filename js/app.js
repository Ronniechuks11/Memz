(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ST=window.STORE,C=window.COLLECTIONS,P=window.PRODUCTS,LB=window.LOOKBOOK;
const hdr=$('#hdr');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AA=p=>(window.__A&&window.__A[p])||p;
const img=(id,sm)=>AA('assets/img/'+(sm?'sm/':'')+id+'.webp');
const byId=id=>P.find(p=>p.id===id);
const cname=id=>(C.find(c=>c.id===id)||{}).name||id;
const colImgs=(p,cn)=>{const c=p.colors.find(x=>x[0]===cn);return c&&c[2]?c[2]:p.imgs};
const waLink=t=>'https://wa.me/'+ST.intl+(t?'?text='+encodeURIComponent(t):'');
const HEART='<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9-9.5C2 7 4.5 4.5 7.5 4.5c2 0 3.6 1 4.5 2.6.9-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.5 4.5 6C19.5 15.4 12 20 12 20z"/></svg>';
const WAI='<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
/* storage */
const store={get(k,d){try{const v=localStorage.getItem('mz_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('mz_'+k,JSON.stringify(v))}catch(e){}}};
let wish=store.get('wish',[]);if(!Array.isArray(wish))wish=[];
const inW=id=>wish.some(w=>w.id===id);
function saveW(){store.set('wish',wish);$('#wCnt').textContent=wish.length;$('#wCnt').classList.toggle('on',wish.length>0)}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;$('#toasts').appendChild(t);setTimeout(()=>t.classList.add('out'),2400);setTimeout(()=>t.remove(),2900)}
function toggleW(id,c,s){const p=byId(id);const i=wish.findIndex(w=>w.id===id);
 if(i>-1&&c===undefined){wish.splice(i,1);toast('Removed from your list')}
 else{if(i>-1)wish.splice(i,1);wish.push({id,c:c||p.colors[0][0],s:s||p.sizes[0]});toast('Added to your list ♥')}
 saveW();$$('[data-heart="'+id+'"]').forEach(b=>{b.classList.toggle('on',inW(id));b.setAttribute('aria-pressed',inW(id))})}
/* components */
function card(p,i){const first=colImgs(p,p.colors[0][0])[0];
 return `<article class="card rv" style="--d:${(i%4)*70}ms"><div class="cimgw">
 <a class="cimg" href="#/p/${p.id}" aria-label="${esc(p.name)}"><img loading="lazy" decoding="async" src="${img(first,1)}" alt="${esc(p.name)}">${p.new?'<span class="badge">New</span>':''}</a>
 <button class="heart ${inW(p.id)?'on':''}" data-heart="${p.id}" aria-label="Save to my list" aria-pressed="${inW(p.id)}">${HEART}</button>
 <button class="qv" data-qv="${p.id}">Quick view</button></div>
 <div class="cbody"><small>${esc(cname(p.cat))}</small><h3><a href="#/p/${p.id}">${esc(p.name)}</a></h3>
 <div class="dots">${p.colors.map(c=>`<i title="${esc(c[0])}" ${c[2]?`data-cimg="${c[2][0]}" role="button" tabindex="0" aria-label="${esc(c[0])}"`:''} style="background:${c[1]}"></i>`).join('')}</div></div></article>`}
const grid=l=>`<div class="grid">${l.map(card).join('')}</div>`;
function head(k,t,s){return `<div class="shead rv"><span class="eyebrow">${k}</span><h2>${t}</h2>${s?`<p>${s}</p>`:''}</div>`}
const waMsg=items=>{let m='Hello Memz Culture, I would like to enquire about:\n';items.forEach(w=>{const p=byId(w.id);if(p)m+='• '+p.name+' ('+w.c+', '+w.s+')\n'});return m};
function enquiryForm(items,id){return `<form class="eform" id="${id}" novalidate>
 <label>Your name<input name="n" autocomplete="name" placeholder="Your name"></label>
 <label>Phone / WhatsApp<input name="t" inputmode="tel" autocomplete="tel" placeholder="e.g. 0803…"></label>
 <label class="full">Message<textarea name="m" rows="5" placeholder="Tell us what you need: occasion, date, colours, measurements…">${esc(items&&items.length?waMsg(items):'')}</textarea></label>
 <div class="full eact"><a class="btn" data-send="wa" target="_blank" rel="noopener" href="#">${WAI} Send on WhatsApp</a><button type="button" class="btn ghost" data-send="mail">Send by email</button><button type="button" class="btn ghost" data-send="copy">Copy message</button></div>
 <p class="full note">This site has no checkout or payments. Your message opens in WhatsApp and Memz Culture replies with details and a quote.</p></form>`}
function contactCard(){return `<div class="ccard"><h3>Direct contact</h3>
 <p><b>WhatsApp</b><span class="sel">${ST.phone}</span></p><p><b>Email</b><span class="sel">${ST.email}</span></p>
 <div class="eact"><a class="btn" target="_blank" rel="noopener" href="${waLink('Hello Memz Culture, I would like to enquire.')}">${WAI} WhatsApp</a><a class="btn ghost" href="mailto:${ST.email}">Email us</a><a class="btn ghost" href="tel:${ST.tel}">Call</a></div></div>`}
function formBody(f){const n=f.n.value.trim(),t=f.t.value.trim(),m=f.m.value.trim();return m?(n?'Name: '+n+'\n':'')+(t?'Phone: '+t+'\n':'')+'\n'+m:''}
function syncWa(f){const a=$('[data-send=wa]',f);if(a)a.href=waLink(formBody(f))}
function sendForm(f,mode){const body=formBody(f);
 if(!body){toast('Please write a short message first');f.m.focus();return false}
 if(mode==='mail'){window.location.href='mailto:'+ST.email+'?subject='+encodeURIComponent('Enquiry from Memz Culture website')+'&body='+encodeURIComponent(body);toast('Opening your email app…');return true}
 if(mode==='copy'){(navigator.clipboard?navigator.clipboard.writeText(body):Promise.reject()).then(()=>toast('Message copied')).catch(()=>{f.m.select();toast('Select and copy the message')});return}
 return true}

/* views */
const views={};
views.home=()=>{const nw=P.filter(p=>p.new).slice(0,4),bs=P.filter(p=>p.best).slice(0,4);
const mq=['Kimono Robes','Kaftans','Two-Piece Sets','Statement Earrings','Charm Bracelets','African Prints','Made to Measure'].map(t=>`<span>${t}</span><b>✦</b>`).join('');
return `
<section class="hero"><div class="hero-media"><video id="heroV" autoplay muted loop playsinline preload="auto" poster="assets/video/hero-poster.jpg"><source src="assets/video/hero.mp4" type="video/mp4"></video></div>
 <div class="hero-shade"></div>
 <div class="hero-in"><span class="eyebrow">Fashion &amp; Accessories</span>
  <h1>Wear the <em>culture</em> with pride.</h1>
  <p>Kimono robes, kaftans, two-piece sets and statement accessories in bold African prints. Made to measure, made to be noticed.</p>
  <div class="hero-cta"><a class="btn" href="#/shop">Explore the collection</a><a class="btn ghost" href="#/contact">Order a custom piece</a></div></div>
 <button class="vtog" id="heroPause" aria-label="Pause video"><svg class="i-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg><svg class="i-play" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></button>
 <div class="scroll-cue" aria-hidden="true"><i></i></div></section>
<div class="marquee" aria-hidden="true"><div class="mq">${mq}${mq}${mq}${mq}</div></div>
<section class="sec wrap">${head('Shop by category','The collections','Four ways into the world of Memz Culture.')}
 <div class="tiles">${C.map((c,i)=>`<a class="tile rv" style="--d:${i*80}ms" href="#/shop?c=${c.id}"><img loading="lazy" src="${img(c.img,1)}" alt=""><div><h3>${c.name}</h3><p>${c.blurb}</p><span>View pieces →</span></div></a>`).join('')}</div></section>
<section class="sec wrap">${head('Just in','New arrivals','Fresh from the studio.')}${grid(nw)}<div class="center rv"><a class="btn ghost" href="#/shop">View all pieces</a></div></section>
<section class="band"><div class="band-bg" data-par></div><div class="wrap band-in rv"><span class="eyebrow light">Made to measure</span><h2>Your print. Your fit. <em>Your moment.</em></h2><p>Choose from our prints or bring your own cloth. Every piece can be cut and finished to your measurements.</p><a class="btn" href="#/contact">Start an enquiry</a></div></section>
<section class="sec wrap">${head('Loved most','Best sellers','The pieces people ask for again and again.')}${grid(bs)}</section>
<section class="sec wrap steps">${head('How ordering works','Simple &amp; personal','No cart, no checkout. Just a conversation on WhatsApp.')}
 <div class="stepgrid">${[['1','Choose','Save the pieces you love to your list.'],['2','Enquire','Send your list on WhatsApp with your colours and measurements.'],['3','Confirm','We reply with timing and details, and agree everything together.'],['4','Receive','Your piece is made, finished and delivered.']].map((s,i)=>`<div class="step rv" style="--d:${i*80}ms"><b>${s[0]}</b><h4>${s[1]}</h4><p>${s[2]}</p></div>`).join('')}</div></section>
<section class="story"><div class="wrap sgrid"><div class="simg rv"><img loading="lazy" src="${img('indigo-kimono-a')}" alt="Indigo teal kimono robe on a rail and worn"></div>
 <div class="stext rv"><span class="eyebrow">Our story</span><h2>Culture you can <em>wear</em>.</h2><p>Memz Culture celebrates African prints and the craft behind them. From kimono robes with bold trims to ruffled kaftans, peplum sets and statement earrings, every piece is designed to make you feel confident and celebrated.</p><p>Colour, cloth and cut, brought together so you can wear your heritage your way.</p><a class="btn ghost" href="#/about">Read more</a></div></div></section>
<section class="sec wrap"><div class="lbhead rv"><div><span class="eyebrow">Lookbook</span><h2>Seen on the <em>rail</em></h2></div><div class="lbnav"><button class="ibtn" id="lbPrev" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="ibtn" id="lbNext" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
 <div class="lbtrack rv" id="lbTrack">${LB.map(l=>{const p=byId(l[0]);return `<a class="lb" href="#/p/${l[0]}"><img loading="lazy" src="${img(l[1],1)}" alt="${esc(p.name)}"><span>${esc(p.name)}</span></a>`}).join('')}</div></section>
<section class="sec wrap cta rv"><span class="eyebrow">Let’s create</span><h2>Ready for something made just for you?</h2><p>Tell us about your event and we’ll take it from there.</p><div class="eact c"><a class="btn" target="_blank" rel="noopener" href="${waLink('Hello Memz Culture, I would like to enquire.')}">${WAI} Chat on WhatsApp</a><a class="btn ghost" href="#/wishlist">View my list</a></div></section>`};

views.shop=q=>{const c=q.get('c')||'all',s=q.get('s')||'feat';
 let l=P.filter(p=>c==='all'||p.cat===c);
 if(s==='az')l=[...l].sort((a,b)=>a.name.localeCompare(b.name));if(s==='new')l=[...l].sort((a,b)=>(b.new?1:0)-(a.new?1:0));
 const chips=[['all','All']].concat(C.map(x=>[x.id,x.name]));
 return `<section class="page wrap"><div class="shead"><span class="eyebrow">Shop</span><h1>${c==='all'?'All pieces':esc(cname(c))}</h1><p>${l.length} piece${l.length===1?'':'s'}</p></div>
 <div class="filters"><div class="chips">${chips.map(x=>`<a class="chip ${c===x[0]?'on':''}" href="#/shop?c=${x[0]}&s=${s}">${x[1]}</a>`).join('')}</div>
 <label class="sort">Sort <select id="sortSel" data-c="${c}">${[['feat','Featured'],['new','Newest'],['az','A – Z']].map(o=>`<option value="${o[0]}" ${s===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label></div>
 ${l.length?grid(l):'<p class="empty">Nothing here yet.</p>'}</section>`};

views.collections=()=>`<section class="page wrap"><div class="shead"><span class="eyebrow">Browse</span><h1>Collections</h1></div>
 <div class="tiles big">${C.map((c,i)=>`<a class="tile rv" style="--d:${i*80}ms" href="#/shop?c=${c.id}"><img loading="lazy" src="${img(c.img)}" alt=""><div><h3>${c.name}</h3><p>${c.blurb}</p><span>View pieces →</span></div></a>`).join('')}</div></section>`;

views.p=(q,id)=>{const p=byId(id);if(!p)return views.notfound();
 const rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat&&x.id!==p.id)).slice(0,4);
 const w=wish.find(x=>x.id===p.id);const sc=w?w.c:p.colors[0][0],ss=w?w.s:p.sizes[0];
 return `<section class="page wrap pdp"><nav class="crumb"><a href="#/">Home</a> / <a href="#/shop?c=${p.cat}">${esc(cname(p.cat))}</a> / ${esc(p.name)}</nav>
 <div class="pgrid"><div class="gal"><div class="gmain" id="gmain"><img id="gimg" src="${img(colImgs(p,sc)[0])}" alt="${esc(p.name)}"></div><div class="gthumbs" id="gthumbs"></div></div>
 <div class="pinfo"><small class="eyebrow">${esc(cname(p.cat))}</small><h1>${esc(p.name)}</h1><p class="pdesc">${esc(p.desc)}</p>
  <div class="opt"><b>Colour: <span id="cLab">${esc(sc)}</span></b><div class="cdots">${p.colors.map(c=>`<button class="cd ${c[0]===sc?'on':''}" data-col="${esc(c[0])}" title="${esc(c[0])}" aria-label="${esc(c[0])}" style="background:${c[1]}"></button>`).join('')}</div></div>
  <div class="opt"><b>Size</b><div class="sizes">${p.sizes.map(s=>`<button class="sz ${s===ss?'on':''}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
  <div class="pact"><button class="btn" id="addList" data-id="${p.id}">${inW(p.id)?'Update my list':'Add to my list'}</button><a class="btn ghost" id="enqNow" target="_blank" rel="noopener" href="#">${WAI} Enquire on WhatsApp</a></div>
  <p class="note">No prices are shown online. Message us for a personal quote.</p>
  <div class="tabs"><div class="tbar"><button class="tb on" data-tab="d">Details</button><button class="tb" data-tab="o">Ordering</button><button class="tb" data-tab="c">Care</button></div>
  <div class="tp on" data-pane="d"><dl>${Object.entries(p.specs).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
  <div class="tp" data-pane="o"><p>Pieces are made to order with a lead time agreed when you enquire. Send your measurements on WhatsApp or ask for a fitting guide.</p></div>
  <div class="tp" data-pane="c"><p>Hand wash gently in cool water or dry clean structured pieces. Keep earrings and bracelets dry and store them flat.</p></div></div></div></div>
 <div class="rel">${head('You may also love','More from the collection')}${grid(rel)}</div></section>`};

views.about=()=>`<section class="page wrap about"><div class="shead"><span class="eyebrow">About</span><h1>Memz Culture</h1></div>
 <div class="sgrid"><div class="simg rv"><img src="${img('green-bloom-kaftan')}" alt="Green bloom tiered kaftan"></div><div class="stext rv"><h2>Fashion &amp; Accessories</h2>
 <p>Memz Culture is a fashion and accessories brand built around African prints: kimono robes, kaftans, peplum sets, statement earrings and charm bracelets.</p>
 <p>We believe clothes should fit your body, your culture and your occasion. That’s why almost everything can be made to measure, in colours chosen with you.</p>
 <p>Whether it’s a wedding, a birthday, a church celebration or a photoshoot, we’d love to dress you.</p><a class="btn" href="#/contact">Talk to us</a></div></div>
 <div class="stepgrid vals">${[['Bold prints','African print cloth in colour combinations you won’t see everywhere.'],['Made to measure','Tailored to your measurements, in the size and length you want.'],['Finished with care','Ruffles, trims and details finished so every piece looks as good up close.']].map(v=>`<div class="step rv"><h4>${v[0]}</h4><p>${v[1]}</p></div>`).join('')}</div></section>`;

views.wishlist=()=>{const it=wish.map(w=>({w,p:byId(w.id)})).filter(x=>x.p);
 return `<section class="page wrap"><div class="shead"><span class="eyebrow">Saved</span><h1>My list</h1><p>Pieces you’d like to enquire about.</p></div>
 ${it.length?`<div class="wl">${it.map(({w,p})=>`<div class="wrow rv"><a href="#/p/${p.id}"><img src="${img(colImgs(p,w.c)[0],1)}" alt=""></a><div><h3><a href="#/p/${p.id}">${esc(p.name)}</a></h3><small>${esc(w.c)} · ${esc(w.s)}</small></div><button class="ibtn dark" data-rm="${p.id}" aria-label="Remove"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`).join('')}</div>
 <h2 class="sub">Send your enquiry</h2><div class="cgrid">${enquiryForm(wish,'ef')}${contactCard()}</div>`
 :`<div class="empty rv"><p>Your list is empty.</p><a class="btn" href="#/shop">Browse the collection</a></div>`}</section>`};

views.contact=()=>`<section class="page wrap"><div class="shead"><span class="eyebrow">Contact</span><h1>Let’s make something beautiful</h1><p>Tell us about your piece and your event.</p></div><div class="cgrid">${enquiryForm(wish,'ef')}${contactCard()}</div></section>`;
views.notfound=()=>`<section class="page wrap"><div class="empty"><h1>Page not found</h1><a class="btn" href="#/">Back home</a></div></section>`;

/* router */
let cur='/';
const dec=s=>{try{return decodeURIComponent(s)}catch(e){return s}};
function nav(path){if(path===cur)return;cur=path;go(true)}
function go(anim){const [pth,qs]=cur.split('?');const parts=pth.split('/').filter(Boolean);const name=parts[0]||'home';const q=new URLSearchParams(qs||'');
 const run=()=>{const v=views[name]||views.notfound;$('#app').innerHTML=v(q,dec(parts[1]||''));window.scrollTo({top:0,behavior:'instant'});
  $$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===name||(name==='p'&&a.dataset.nav==='shop')));
  bindView(name);observe();onScroll();closeAll();
  const t=name==='p'?(byId(dec(parts[1]||''))||{}).name:name==='home'?'':name[0].toUpperCase()+name.slice(1);
  document.title=(t?t+' — ':'')+'Memz Culture — Fashion & Accessories'};
 if(!anim){run();return}
 const c=$('#curtain');c.classList.add('in');setTimeout(()=>{run();c.classList.remove('in');c.classList.add('out');setTimeout(()=>c.classList.remove('out'),600)},420)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a){e.preventDefault();const p=a.getAttribute('href').slice(1);nav(p);try{location.hash=p}catch(x){}}});
window.addEventListener('hashchange',()=>{const h=location.hash;if(h.startsWith('#/'))nav(h.slice(1))});

/* view bindings */
let vobs=[];
function setGallery(ids){const g=$('#gimg'),t=$('#gthumbs');g.src=img(ids[0]);$('#gmain').classList.remove('zoom');
 t.innerHTML=ids.length>1?ids.map((x,i)=>`<button class="gt ${i?'':'on'}" data-gi="${x}" aria-label="Photo ${i+1}"><img src="${img(x,1)}" alt=""></button>`).join(''):''}
function bindView(name){
 const app=$('#app');
 const so=$('#sortSel');if(so)so.onchange=()=>nav('/shop?c='+so.dataset.c+'&s='+so.value);
 if(name==='home'){const v=$('#heroV'),pb=$('#heroPause');let manual=false;
  if(v){v.muted=true;v.play().catch(()=>{});
   pb.onclick=()=>{if(v.paused){manual=false;v.play().catch(()=>{});pb.classList.remove('paused');pb.setAttribute('aria-label','Pause video')}else{manual=true;v.pause();pb.classList.add('paused');pb.setAttribute('aria-label','Play video')}};
   const hio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){if(!manual)v.play().catch(()=>{})}else v.pause()}),{threshold:.05});hio.observe(v);vobs.push(hio)}
  const tr=$('#lbTrack');if(tr){$('#lbPrev').onclick=()=>tr.scrollBy({left:-320,behavior:'smooth'});$('#lbNext').onclick=()=>tr.scrollBy({left:320,behavior:'smooth'})}}
 if(name==='p'){const id=dec(cur.split('?')[0].split('/')[2]||''),p=byId(id);let col=$('.cd.on').dataset.col,sz=$('.sz.on').dataset.size;
  setGallery(colImgs(p,col));
  const wa=()=>{$('#enqNow').href=waLink('Hello Memz Culture, I would like to enquire about: '+p.name+' ('+col+', '+sz+')')};wa();
  app.onclick=e=>{const t=e.target.closest('button');if(!t)return;
   if(t.classList.contains('cd')){$$('.cd').forEach(x=>x.classList.remove('on'));t.classList.add('on');col=t.dataset.col;$('#cLab').textContent=col;setGallery(colImgs(p,col));wa()}
   if(t.classList.contains('sz')){$$('.sz').forEach(x=>x.classList.remove('on'));t.classList.add('on');sz=t.dataset.size;wa()}
   if(t.id==='addList'){toggleW(id,col,sz);t.textContent='Update my list'}
   if(t.classList.contains('tb')){$$('.tb').forEach(x=>x.classList.toggle('on',x===t));$$('.tp').forEach(x=>x.classList.toggle('on',x.dataset.pane===t.dataset.tab))}
   if(t.classList.contains('gt')){$$('.gt').forEach(x=>x.classList.toggle('on',x===t));$('#gimg').src=img(t.dataset.gi)}};
  const gm=$('#gmain'),gi=$('#gimg');
  const org=e=>{const r=gm.getBoundingClientRect();gi.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'};
  gm.onpointermove=e=>{if(e.pointerType==='touch')return;org(e);gm.classList.add('zoom')};gm.onpointerleave=()=>gm.classList.remove('zoom');
  gm.onclick=e=>{if(matchMedia('(hover:none)').matches){org(e);gm.classList.toggle('zoom')}}}
 if(name==='wishlist'||name==='contact'){const f=$('#ef');if(f){syncWa(f);f.oninput=()=>syncWa(f);f.addEventListener('pointerdown',()=>syncWa(f));f.onclick=e=>{const b=e.target.closest('[data-send]');if(!b)return;if(b.dataset.send==='wa'){syncWa(f);if(!formBody(f)){e.preventDefault();toast('Please write a short message first');f.m.focus()}}else sendForm(f,b.dataset.send)}};
  app.onclick=e=>{const r=e.target.closest('[data-rm]');if(r){const i=wish.findIndex(w=>w.id===r.dataset.rm);wish.splice(i,1);saveW();go(false)}}}
 if(name!=='p'&&name!=='wishlist'&&name!=='contact')app.onclick=null;
}
/* global delegates */
function swapCard(d){const c=d.closest('.card');if(!c)return;const im=$('.cimg img',c);im.src=img(d.dataset.cimg,1)}
document.addEventListener('mouseover',e=>{const d=e.target.closest('[data-cimg]');if(d)swapCard(d)});
document.addEventListener('click',e=>{
 const d=e.target.closest('[data-cimg]');if(d){swapCard(d);return}
 const h=e.target.closest('[data-heart]');if(h){e.preventDefault();toggleW(h.dataset.heart);if(h.closest('#modal')){const on=inW(h.dataset.heart);h.innerHTML=on?'Saved ♥':'Save ♡'}return}
 const q=e.target.closest('[data-qv]');if(q){openModal(q.dataset.qv);return}
 if(e.target.closest('[data-close]')||e.target===$('#modal'))closeAll()});
function openModal(id){const p=byId(id);const m=$('#modal');
 m.innerHTML=`<div class="mbox"><button class="ibtn mx" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="mimg"><img src="${img(colImgs(p,p.colors[0][0])[0])}" alt="${esc(p.name)}"></div><div class="minfo"><small class="eyebrow">${esc(cname(p.cat))}</small><h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p><div class="dots">${p.colors.map(c=>`<i title="${esc(c[0])}" style="background:${c[1]}"></i>`).join('')}</div><div class="pact"><a class="btn" href="#/p/${p.id}">Full details</a><button class="btn ghost" data-heart="${p.id}" aria-pressed="${inW(p.id)}">${inW(p.id)?'Saved ♥':'Save ♡'}</button></div></div></div>`;
 m.classList.add('on');m.setAttribute('aria-hidden','false');$('#scrim').classList.add('on');document.body.classList.add('lock')}
function closeAll(){['modal','search','mmenu'].forEach(i=>{const el=$('#'+i);el.classList.remove('on');el.setAttribute('aria-hidden','true')});$('#scrim').classList.remove('on');document.body.classList.remove('lock');$('#burger').setAttribute('aria-expanded','false')}
$('#scrim').onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#burger').onclick=()=>{$('#mmenu').classList.add('on');$('#mmenu').setAttribute('aria-hidden','false');$('#burger').setAttribute('aria-expanded','true');document.body.classList.add('lock')};
$('#mclose').onclick=closeAll;
/* search */
$('#openSearch').onclick=()=>{const s=$('#search');s.classList.add('on');s.setAttribute('aria-hidden','false');document.body.classList.add('lock');setTimeout(()=>$('#sq').focus(),80);renderS('')};
$('#closeSearch').onclick=closeAll;
function renderS(v){const tk=v.trim().toLowerCase().split(/\s+/).filter(Boolean);const l=P.filter(p=>{const h=' '+(p.name+' '+cname(p.cat)+' '+p.colors.map(c=>c[0]).join(' ')).toLowerCase();return tk.every(t=>h.includes(' '+t)||h.includes('-'+t))});
 $('#sres').innerHTML=l.length?l.map(p=>`<a class="sr" href="#/p/${p.id}"><img src="${img(p.imgs[0],1)}" alt=""><div><h4>${esc(p.name)}</h4><small>${esc(cname(p.cat))}</small></div></a>`).join(''):'<p class="empty">No matches. Try “kimono” or “earrings”.</p>'}
$('#sq').oninput=e=>renderS(e.target.value);
/* reveals / scroll */
let io;
function observe(){if(io)io.disconnect();vobs.forEach(o=>o.disconnect());vobs=[];
 io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.05});
 $$('.rv').forEach(el=>io.observe(el))}
let tick=false,pars=[];
function onScroll(){pars=$$('[data-par]').map(el=>({el,p:el.parentElement}));upd()}
function upd(){tick=false;const y=window.scrollY;hdr.classList.toggle('sc',y>40);
 const hm=$('.hero-media');if(hm&&y<innerHeight*1.2)hm.style.transform='translate3d(0,'+Math.min(y*.16,innerHeight*.05).toFixed(1)+'px,0)';
 pars.forEach(o=>{const r=o.p.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;o.el.style.transform='translate3d(0,'+(Math.tanh(k)*-40).toFixed(1)+'px,0)'})}
window.addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
/* init */
$('#yr').textContent=new Date().getFullYear();
$('#fphone').textContent=ST.phone;$('#femail').textContent=ST.email;$('#femail').href='mailto:'+ST.email;
['fwa','fab','mwa'].forEach(i=>{$('#'+i).href=waLink('Hello Memz Culture, I would like to enquire.')});
saveW();
const h=location.hash;if(h.startsWith('#/'))cur=h.slice(1);
go(false);
const L=$('#loader');let done=false;function hideL(){if(done)return;done=true;L.classList.add('out');setTimeout(()=>L.remove(),900)}
setTimeout(hideL,1900);
})();
