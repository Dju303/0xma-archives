{
const ARTIST='tz1WtbcACsCduN22r4jup9ZcpTa8MX5ibAdV',ARTIST2='tz1STqFuyVsdEuv8Dja2aLw6CAzckTWwwfTR',MINE=[ARTIST,ARTIST2];
const BURN='tz1burnburnburnburnburnburnburjAYjjX';
const API='https://api.tzkt.io/v1';
const V2='KT1U6EHmNxJTkvaWJ4ThczG4FSDaHC21ssvi',V3='KT1EfsNuqwLAWDd3o4pvfUx1CAh5GMdTrRvr';
// Visuels officiels de chaque projet (cov : aperçu choisi à la publication, th : sa vignette), relevés dans le catalogue fxhash.
// Projets : contrat gentk, code générateur (identifie la série sans ambiguïté), date de publication.
const P=[
 // Cinq collections les plus récentes de la seconde adresse (tz1STq…wwfTR), avril-mai 2022.
 {slug:'8what',cov:'ipfs://QmQ5wE5bRdCLu55X14wyt7ihCgfMRWxUECpkzY5fK7V5it',th:'ipfs://QmTQrU9QGB7eXNJfQKwHzMu4prm9nX1CERRUTT9nJibaPQ',t:'8what?',d:'2022-04-16',id:11182,c:V2,g:'ipfs://QmTvVbnpQFBycTy8mExbkVBtQnhUuRfr9dNsJurqDimo5x',by:ARTIST2},
 {slug:'deconstruction',cov:'ipfs://QmWfUTWxX7Pf19d7jKPz7FF2Y6YF82v6XC5htewWu9BiUJ',th:'ipfs://QmeuGHTX44sZ8ufZXkkmRzK58B1fx4y7ZWNAHFCJVzRGAK',t:'(de)construction',d:'2022-04-17',id:11366,c:V2,g:'ipfs://QmcVxVybn1n8vM1rWv87hq62yDW7YJ9hXJHibJBEaVodag',by:ARTIST2},
 {slug:'fractura-libre',cov:'ipfs://QmNafZUF3CSz22vFEoYyBYQCUCiitaAv82oBouRX2jKxq9',th:'ipfs://QmQpVsZupJWx8YC3Z3RQLZjDT56bLdMemLiLVkenQ6esVN',t:'Fractura Libre',d:'2022-05-05',id:12519,c:V2,g:'ipfs://QmTh8Pdqf5h65Ghuj37zntfaTDJ66Zexi4xH3ZnsuGfcyh',by:ARTIST2},
 {slug:'broken-abstractions',cov:'ipfs://QmbPxH9o7epN8BS5CUfDpHxkcfiMSuKCgdF2G9F3nNRHQs',th:'ipfs://QmSnAkYjAhFqvT1Xx741knXjRKoxS1pj6eXmkoSKGLkUdS',t:'Broken Abstractions',d:'2022-05-16',id:13022,c:V2,g:'ipfs://QmRRLBgjeEdk36G2xJY6zowzRefr8RtFCiXRNnXK6Dsi68',by:ARTIST2},
 {slug:'broken-abstractions-in-black',cov:'ipfs://QmSYoZTCX6qH3B8xtuZMbpS9iqgLvmgwxffwSs5RezEKKV',th:'ipfs://QmdUqkSxoD3GKD358BtbZXm9gXc2HXcy3S6fy6JGxMRbsh',t:'Broken Abstractions in Black',d:'2022-05-17',id:13055,c:V2,g:'ipfs://Qmbqdtzwas7yRzd4UGf919tTQ39mk5yDShwW9xcq1TQbyj',by:ARTIST2},
 {slug:'generative-composition',cov:'ipfs://QmUfNGvJzXx9n2yrrupssGwZuivyKaSKT7jPtqg41j4Ag2',th:'ipfs://QmSJJn7xrUvk9TnxjQ37jw8Cs7piphmrVJDB4GVsAxvzLL',t:'Generative Composition',d:'2022-06-04',id:14179,c:V2,g:'ipfs://Qma9ZwGJF3HVoN8cX8Qy78siHeWUZ34h8CNvzFckA5BaV2',a:'generative-composition'},
 {slug:'human-nonsense-filter',cov:'ipfs://QmZZtwC4ZvQh68SRz1dCE41V2s3vmg9VeosAxsHoNdk7qp',th:'ipfs://QmWj9MsBGx4HYdHa8d6J8akj4BsukAhdNBTdpKb7sx2Yqy',t:'Human Nonsense Filter',d:'2022-07-01',id:15718,c:V2,g:'ipfs://QmUFcu7StRjiaEJpKW7uSy2CZb5KeR5pLFBxttWBabmTyT',a:'human-nonsense-filter'},
 {slug:'apartments',cov:'ipfs://Qmc6HmK7aQkrEg12xBGjTEt2DSN5urWSHnWcHYhUdYzDBD',th:'ipfs://QmbQmWb31yTFr8KgMdaobkDDUkUhTqSwfKdi1PUfaAxDwF',t:'Apartments',d:'2022-07-14',id:16417,c:V2,g:'ipfs://QmWZseuvzHfcUJBDvwgPgChZA61P62SZmggC9x1ocfnNud',a:'apartments'},
 {slug:'building-a-monument',cov:'ipfs://QmZRyJJuymYvbpZ8WxgJjoXKG2N9tQa3oVceHpTD4wQYQa',th:'ipfs://QmWua3su1VUKuGL7yBNxUQwzzhVDFbbxsXmXhWQy8j8iyA',t:'Building a Monument',d:'2022-07-24',id:16921,c:V2,g:'ipfs://QmSyCrmnQ1AUMKB1ybBXc2QU3vF2akFcvTiFR31rv9bAFH',a:'building-a-monument'},
 {slug:'un-bouquet-pour-papa',cov:'ipfs://QmcsXSqmPnyGDZfBp6hCMsERZAQrUqjL8nuecwLSpRa7yF',th:'ipfs://QmXVBhHxNvBbK3VQXnVraPd2HRr75oTpdjwKAVgTczUTp4',t:'Un bouquet pour Papa',d:'2022-09-15',id:19435,c:V2,g:'ipfs://QmQJ6ebEV15TZB6tgya6HAkBsQLx4NLEs9jhCnrZTuxEJa',a:'un-bouquet-pour-papa'},
 {slug:'vandal',cov:'ipfs://QmR2FMJacF35s5y5PgaLSx5Q6MEkBRmroYA8939XSGsCLt',th:'ipfs://QmdFJ4skDjSyvMRCN2TvMPe2wafgT8mP1NKLTkdhTShZop',t:'Vandal',d:'2022-10-30',id:20837,c:V2,g:'ipfs://QmUTqn53dWJbPUmrKUhBmQLb2SrWfdsLTdgvepGeYAoNdh',a:'vandal'},
 {slug:'fx-embroidery',cov:'ipfs://QmdbxmrnQJjGssm8MC5C64N1fuf4S6xfjxtiknfLYey7wG',th:'ipfs://QmSXLzLtDvLC2NuSm9joRbLjsWRmF1W7dB33o8w41gupE3',t:'fx(embroidery)',d:'2022-11-17',id:21516,c:V2,g:'ipfs://QmcmfsnLPsPzs9wS4JUx3B4thzyCwCohUwyseuVnQuM4kZ',a:'fx(embroidery)'},
 {slug:'fragments-of-metropolis',cov:'ipfs://QmWq7CmS8cS8r5obWhoQELSwFHMDPsj5XoKBgJtdfr7iCM',th:'ipfs://QmRWSgZWdzuc7PGc922XP8kwKNXtb8wu2VUxqG2WfJ8jhE',t:'Fragments of Metropolis',d:'2023-01-19',id:23960,c:V2,g:'ipfs://QmS5SscU3DTptLdQYoEWmFftcSGxRBs9E2HViYANJr9rVB',a:'fragments-of-metropolis'},
 {slug:'deconstruction-ii',cov:'ipfs://QmecrMzogs4iseRRWWKVdzwNsGR1swhYvGS6QKUsUWySTX',th:'ipfs://QmQtewPiJ5rfgXEcNVwE62q4t49isXEEuNtzbuqsrjCXTo',t:'(de)construction II',d:'2023-04-24',id:26841,c:V3,g:'ipfs://Qma4L7AZHfKnQ3BEsDgBpn2xDhzhcciG1JC4VqBzVseff3',a:'(de)construction-ii'},
 {slug:'map',cov:'ipfs://QmYEkJfP8tnaxSXkbTqEsbev13WVepvdTkBB84q3GjTG2x',th:'ipfs://Qmd71LoTXJ64LTcfjjbRgyKWtMQqvwYB6j65EPbEnjY4H1',t:'M.A.P.',d:'2023-09-20',id:28950,c:V3,g:'ipfs://QmQWAzBjbtACLw6HkcX8LX1bMxwknseEvnn64FfuoNYWYc',a:'m.a.p.'},
 {slug:'5-grid-compression',cov:'ipfs://QmQ8YnwHkwb8Tdyct6u2xb7VQsUMiBD21b5jSv8mgVuiDW',th:'ipfs://QmZUHR8LTwUKPNXQZkWsU6ot5n1GL7EGLsRDxSma3eEkVA',t:'5-grid Compression',d:'2023-12-04',id:29623,c:V3,g:'onchfs://bddee2269104a4e8a9e5416089818e35d876cc5c5fb3f45cd42352439ee80e12',a:'5-grid-compression',chain:1},
 {slug:'wefts',cov:'ipfs://QmPFU4Ndf6d4CU5UYjD2kkvQpscg4YtccqvdpAAVvRDcgA',th:'ipfs://Qme4wGVwgiLSg9bdccHgp3hRs7DG8jsxDG356FfkTHoXRi',t:'Wefts',d:'2025-04-02',id:31667,c:V3,g:'onchfs://796a4ccb6da7e43685e8801fbd0d3b7520327bef9b4212cdbbd3582b1a3dbc56',a:'wefts',chain:1}
];
const $=id=>document.getElementById(id);
const app=$('app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parse=s=>{const [y,m,d]=s.slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const fmt=s=>parse(s).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const short=a=>a.slice(0,6)+'…'+a.slice(-4);
const cid=u=>typeof u==='string'&&u.startsWith('ipfs://')?u.slice(7).split('?')[0]:null;
// Images servies par le CDN d'objkt. Chaque image a une liste de sources de secours, essayées dans l'ordre si la précédente échoue.
const hd=u=>{const c=cid(u);return c?'https://assets.objkt.media/file/assets-003/'+c+'/artifact':''};
// Passerelle IPFS publique qui répond aux navigateurs sans page de vérification (ipfs.io et dweb.link en affichent une).
const ipfs=u=>{const c=cid(u);return c?'https://ipfs.raribleuserdata.com/ipfs/'+c:''};
// Une source qui ne répond pas du tout ne déclenche jamais d'erreur : après 6 s sans image, on passe à la suivante.
const born=new WeakMap();
setInterval(()=>{const now=Date.now();for(const el of document.querySelectorAll('img[data-alt]')){if(!el.dataset.alt||(el.complete&&el.naturalWidth))continue;const t=born.get(el);if(!t||t.src!==el.src){born.set(el,{src:el.src,at:now});continue}if(now-t.at>6000)imgErr(el)}},1500);
// Aperçus hébergés sur le site lui-même (voir scripts/fetch-images.mjs) : passent les VPN qui bloquent IPFS ou objkt.
const own=it=>'thumbs/'+cur.c+'/'+it.id+'.webp';
window.imgErr=(el)=>{const l=(el.dataset.alt||'').split('|').filter(Boolean);if(!l.length){el.classList.add('missing');return}el.dataset.alt=l.slice(1).join('|');el.src=l[0]};
// Pas de loading="lazy" : certains navigateurs intégrés (Android) ne chargent jamais ces images.
const img=(srcs,alt,lazy=false)=>{const l=srcs.filter(Boolean);return `<img src="${esc(l[0]||'')}" data-alt="${esc(l.slice(1).join('|'))}" alt="${esc(alt)}"${lazy?' loading="lazy"':''} onerror="imgErr(this)">`};
const local=p=>p.a?'img/'+p.slug+'.webp':'';
const get=async q=>{const r=await fetch(API+q);if(!r.ok)throw new Error('TzKT '+r.status);return r.json()};
const cover=(p,alt,lazy)=>img(['covers/'+p.slug+'.webp',ipfs(p.cov),hd(p.cov),ipfs(p.th),hd(p.th),local(p)],alt,lazy);
const years=[...new Set(P.map(p=>p.d.slice(0,4)))];

function home(){
 const panel=(p,i)=>`<a class="panel" href="#/${p.slug}" aria-label="${esc(p.t)}, ${p.d.slice(0,4)}">${cover(p,p.t)}<span class="cap"><b>${esc(p.t)}</b><span>${p.d.slice(0,4)}</span></span></a>`;
 app.innerHTML=`
 <section class="strip" aria-label="Collections">
  <div class="track" id="track" tabindex="0">${P.map(panel).join('')}</div>
  <p class="giant" aria-hidden="true">Œuvres</p>
  <p class="hint" aria-hidden="true">Défiler</p>
 </section>
 <section class="band"><div class="in intro">
  <h1>Olivier Mattia, œuvres génératives</h1>
  <div><p class="lede"><strong>${P.length} collections publiées sur fxhash</strong>, d'avril 2022 à avril 2025. Collages, architectures et tissages écrits en code avec p5.js. Chaque collection est un programme qui produit une série d'exemplaires uniques ; ouvrez-en une pour voir chaque exemplaire et son propriétaire actuel.</p>
  <div class="facts"><div><b>${P.length}</b><span>collections</span></div><div><b id="f-n">…</b><span>exemplaires en circulation</span></div><div><b id="f-o">…</b><span>collectionneurs</span></div></div></div>
 </div></section>`;
 const t=$('track');
 // La molette verticale fait défiler la bande horizontalement, sauf sur écran étroit où la bande s'empile.
 t.addEventListener('wheel',e=>{if(innerWidth<=700||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const max=t.scrollWidth-t.clientWidth;if((e.deltaY<0&&t.scrollLeft<=0)||(e.deltaY>0&&t.scrollLeft>=max-1))return;e.preventDefault();t.scrollLeft+=e.deltaY},{passive:false});
 t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();t.scrollBy({left:(e.key==='ArrowRight'?1:-1)*t.clientWidth*.4,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
 totals();
}
async function totals(){
 try{
  const q=c=>`/tokens/balances?token.contract=${c}&token.metadata.generatorUri.in=${encodeURIComponent(JSON.stringify(P.filter(p=>p.c===c).map(p=>p.g)))}&balance.gt=0&account.ne=${BURN}&select=account.address&limit=10000`;
  const rows=(await Promise.all([get(q(V2)),get(q(V3))])).flat();
  const n=$('f-n'),o=$('f-o');if(!n)return;
  n.textContent=rows.length.toLocaleString('fr-FR');o.textContent=new Set(rows).size.toLocaleString('fr-FR');
 }catch(e){const n=$('f-n');if(n){n.textContent='—';$('f-o').textContent='—'}}
}

let list=[],shown=48,cur=null;
// Exemplaires en circulation et propriétaires actuels, lus une fois par collection.
const cache={};
function load(p){
 return cache[p.slug]||(cache[p.slug]=get(`/tokens/balances?token.contract=${p.c}&token.metadata.generatorUri=${encodeURIComponent(p.g)}&balance.gt=0&account.ne=${BURN}&select=account,token.tokenId,token.metadata.name,token.metadata.displayUri,token.metadata.thumbnailUri,token.metadata.description,lastTime&limit=10000`)
  .then(rows=>({desc:rows[0]&&rows[0]['token.metadata.description'],list:rows.map(r=>({id:r['token.tokenId'],name:r['token.metadata.name']||'',n:+((r['token.metadata.name']||'').split('#').pop())||0,disp:r['token.metadata.displayUri'],th:r['token.metadata.thumbnailUri'],addr:r.account.address,alias:r.account.alias||'',since:r.lastTime})).sort((a,b)=>a.n-b.n)}))
  .catch(e=>{delete cache[p.slug];throw e}));
}

// Visionneuse : un exemplaire à la fois en plein écran. Toucher la moitié droite avance, la gauche recule ;
// glisser et les flèches du clavier font de même. Le lien en bas ouvre la collection complète.
let vw=null;
async function viewer(p){
 cur=p;
 app.innerHTML=`<section class="viewer" aria-label="${esc(p.t)}, visionneuse">
  <div class="stage" id="v-stage"></div>
  <button class="hit" id="v-hit" type="button" aria-label="Exemplaire suivant"></button>
  <div class="meta"><span id="v-who"></span><span id="v-n" aria-live="polite"></span></div>
  <p class="tap" id="v-tap">Touchez l'écran pour poser l'exemplaire suivant</p>
  <div class="foot"><h1>${esc(p.t)}</h1><a class="all" href="#/${p.slug}/tout">Voir la collection complète ›</a></div>
 </section>`;
 const v=vw={p,i:-1,list:[]};
 const stage=$('v-stage'),sec=app.querySelector('.viewer');
 // Pose une image centrée sur (x,y), en coordonnées de la visionneuse, sans la laisser déborder.
 const place=(x,y)=>{
  const n=v.list.length,it=v.i<0?null:v.list[v.i],key=it?it.id:'cover';
  const im=new Image();im.className='piece';im.onerror=()=>imgErr(im);
  if(it){im.dataset.alt=[ipfs(it.th),hd(it.th)].filter(Boolean).join('|');im.src=own(it);im.alt=it.name}
  else{im.dataset.alt=[ipfs(p.cov),hd(p.cov),ipfs(p.th),hd(p.th)].filter(Boolean).join('|');im.src='covers/'+p.slug+'.webp';im.alt=p.t}
  const W=sec.clientWidth,H=sec.clientHeight,h=Math.min(H*.62,W*.9*4/3),w=h*3/4;
  im.style.width=w+'px';im.style.height=h+'px';
  im.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';
  im.style.top=Math.max(8,Math.min(H-h-8,y-h/2))+'px';
  stage.appendChild(im);
  while(stage.children.length>8)stage.firstElementChild.remove();
  if(it){
   for(const u of [ipfs(it.disp),hd(it.disp)].filter(Boolean)){const big=new Image();big.onload=()=>{if(im.isConnected&&!im.dataset.big){im.dataset.big=1;im.dataset.alt='';im.src=u}};big.src=u}
   const nx=v.list[v.i+1];if(nx){const pre=new Image();pre.src=own(nx)}
   $('v-who').innerHTML=`#${it.n} · <a href="https://objkt.com/users/${esc(it.addr)}">${esc(who(it))}</a>`;
   $('v-n').textContent=(v.i+1)+' / '+n;
  }else{$('v-who').textContent='Aperçu de la collection';$('v-n').textContent=n?n+' exemplaires':''}
 };
 const next=(x,y)=>{if(vw!==v)return;$('v-tap').classList.add('gone');const n=v.list.length;v.i=v.i+1>=n?-1:v.i+1;place(x,y)};
 const back=()=>{if(vw!==v||stage.children.length<2)return;stage.lastElementChild.remove();const n=v.list.length;v.i=v.i-1<-1?n-1:v.i-1;
  const it=v.list[v.i];if(it){$('v-who').innerHTML=`#${it.n} · <a href="https://objkt.com/users/${esc(it.addr)}">${esc(who(it))}</a>`;$('v-n').textContent=(v.i+1)+' / '+n}else{$('v-who').textContent='Aperçu de la collection';$('v-n').textContent=n?n+' exemplaires':''}};
 v.next=next;v.back=back;
 $('v-hit').addEventListener('click',e=>{const r=sec.getBoundingClientRect();
  if(e.detail===0)next(r.width*(.25+Math.random()*.5),r.height*(.3+Math.random()*.35)); // clavier : position au hasard
  else next(e.clientX-r.left,e.clientY-r.top)});
 let x0=null;
 sec.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 sec.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(dx>60){e.preventDefault();back()}});
 const centre=()=>place(sec.clientWidth/2,sec.clientHeight*.45);
 centre();
 try{const got=await load(p);if(vw!==v)return;v.list=got.list;if(v.i<0&&stage.children.length===1)$('v-n').textContent=v.list.length+' exemplaires'}
 catch(e){if(vw===v)$('v-n').textContent='Propriétaires indisponibles pour le moment'}
}
addEventListener('keydown',e=>{if(!vw||!document.contains($('v-stage'))||dlg.open)return;if(e.key==='ArrowRight'){e.preventDefault();$('v-hit').click()}else if(e.key==='ArrowLeft'||e.key==='Backspace'){e.preventDefault();vw.back()}});
async function project(p){
 cur=p;shown=48;list=[];
 app.innerHTML=`<section class="band"><div class="in">
  <a class="back" href="#/${p.slug}">‹ Visionneuse</a>
  <div class="proj"><div class="cover">${cover(p,p.t,false)}</div>
  <div><h1>${esc(p.t)}</h1>
   <dl class="kv"><dt>Publication</dt><dd>${fmt(p.d)}</dd><dt>Projet fxhash</dt><dd>n° ${p.id}</dd><dt>Code</dt><dd>${p.chain?'stocké sur la blockchain Tezos':'IPFS'}</dd><dt>Exemplaires</dt><dd id="p-n">…</dd><dt>Collectionneurs</dt><dd id="p-o">…</dd></dl>
   <div id="p-top"></div>
   <p class="desc" id="p-desc"></p>
   <p><a href="https://objkt.com/collections/fxhash/projects/${p.id}">Voir la collection sur objkt</a></p>
  </div></div>
  <h2 style="margin-top:48px">Exemplaires et propriétaires</h2>
  <div class="tools"><input id="q" type="search" placeholder="Rechercher un numéro ou un propriétaire" aria-label="Rechercher un numéro ou un propriétaire"><select id="sort" aria-label="Trier"><option value="n">Par numéro</option><option value="o">Par propriétaire</option></select></div>
  <p class="status" id="st">Lecture des propriétaires sur la blockchain…</p>
  <div class="grid" id="its"></div>
  <button class="btn ghost more" id="more" type="button" hidden>Afficher plus</button>
 </div></section>`;
 $('q').addEventListener('input',()=>{shown=48;drawIts()});
 $('sort').addEventListener('change',()=>{shown=48;drawIts()});
 $('more').addEventListener('click',()=>{shown+=48;drawIts()});
 try{
  const got=await load(p);
  if(cur!==p)return;
  list=got.list;
  if(got.desc)$('p-desc').textContent=got.desc;
  const by={};for(const it of list)(by[it.addr]=by[it.addr]||{addr:it.addr,alias:it.alias,k:0}).k++;
  const top=Object.values(by).sort((a,b)=>b.k-a.k).slice(0,5),max=top[0]?.k||1;
  $('p-n').textContent=list.length.toLocaleString('fr-FR')+' en circulation';$('p-o').textContent=Object.keys(by).length.toLocaleString('fr-FR');
  $('p-top').innerHTML=top.length?'<p class="status">Plus grands collectionneurs</p>'+top.map(o=>`<div class="bar"><i style="width:${Math.max(4,o.k/max*60)}%"></i><span><a href="https://objkt.com/users/${esc(o.addr)}">${esc(who(o))}</a> · ${o.k}</span></div>`).join(''):'';
  drawIts();
 }catch(e){if(cur===p)$('st').textContent='Impossible de joindre TzKT pour le moment. Réessayez dans quelques minutes.'}
}
const who=o=>MINE.includes(o.addr)?'0xma (l\'artiste)':(o.alias||short(o.addr));
const filtered=()=>{const q=($('q')?.value||'').trim().toLowerCase().replace(/^#/,'');let l=list.filter(it=>!q||String(it.n)===q||it.addr.toLowerCase().includes(q)||it.alias.toLowerCase().includes(q));if($('sort')?.value==='o')l=[...l].sort((a,b)=>who(a).localeCompare(who(b))||a.n-b.n);return l};
function drawIts(){
 const l=filtered();
 $('st').textContent=list.length?`${l.length} exemplaire${l.length>1?'s':''} affiché${l.length>1?'s':''} sur ${list.length}. Propriétaires lus en direct sur Tezos.`:'';
 $('its').innerHTML=l.slice(0,shown).map(it=>`<button class="card it" type="button" data-k="${esc(it.id)}"><div class="ph">${img([own(it),ipfs(it.th),hd(it.th),ipfs(it.disp),hd(it.disp)],'')}</div><b>#${it.n}</b><span class="own${MINE.includes(it.addr)?' me':''}">${esc(who(it))}</span></button>`).join('');
 $('more').hidden=l.length<=shown;
}

const dlg=$('dlg');let at=-1;
function openIt(k){
 const l=filtered();at=l.findIndex(it=>it.id===k);if(at<0)return;const it=l[at];
 const im=$('dlg-img');im.classList.remove('missing');im.dataset.alt=[ipfs(it.th),hd(it.th)].filter(Boolean).join('|');im.onerror=()=>imgErr(im);im.src=own(it);
 // Aperçu hébergé affiché tout de suite, remplacé par l'image en grand dès qu'IPFS ou objkt la livre.
 for(const u of [ipfs(it.disp),hd(it.disp)].filter(Boolean)){const big=new Image();big.onload=()=>{if($('dlg-t').dataset.k===String(it.id)&&!im.dataset.big){im.dataset.big=1;im.src=u}};big.src=u}im.alt=it.name;
 $('dlg-t').textContent=it.name;
 $('dlg-dl').innerHTML=[['Propriétaire',`<a href="https://objkt.com/users/${esc(it.addr)}">${esc(who(it))}</a>`],['Adresse',esc(it.addr)],['Depuis',it.since?esc(fmt(it.since)):'—'],['Jeton',esc(cur.c===V2?'gentk v2':'gentk v3')+' n° '+esc(it.id)]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
 $('dlg-a').href=`https://objkt.com/tokens/${cur.c}/${encodeURIComponent(it.id)}`;
 if(!dlg.open)dlg.showModal();
}
const step=d=>{const l=filtered();if(!l.length)return;openIt(l[(at+d+l.length)%l.length].id)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)openIt(b.dataset.k)});
$('dlg-x').addEventListener('click',()=>dlg.close());
$('dlg-prev').addEventListener('click',()=>step(-1));
$('dlg-next').addEventListener('click',()=>step(1));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

function chrono(){
 const t0=parse('2022-03-15').getTime(),t1=parse('2025-06-01').getTime();
 const pos=s=>((parse(s).getTime()-t0)/(t1-t0)*100).toFixed(2)+'%';
 app.innerHTML=`<section class="band"><div class="in"><h2>Chronologie</h2><p class="sub">Chaque vignette est placée à sa date réelle de publication : seize collections entre avril 2022 et décembre 2023, puis Wefts en avril 2025.</p>
 <div class="line"><div class="axis"></div>${['2023','2024','2025'].map(y=>`<span class="yr" style="left:${pos(y+'-01-01')}">${y}</span>`).join('')}${P.map(p=>`<span class="tick" style="left:${pos(p.d)}"></span><a class="dot" href="#/${p.slug}" style="left:${pos(p.d)}" aria-label="${esc(p.t)}, ${fmt(p.d)}">${cover(p,'')}</a>`).join('')}</div>
 <div class="grid" style="margin-top:40px">${P.map(p=>`<a class="card" href="#/${p.slug}"><b>${esc(p.t)}</b><span>${fmt(p.d)}</span></a>`).join('')}</div></div></section>`;
}
function about(){
 app.innerHTML=`<section class="band"><div class="in about"><div><h2>À propos</h2>
 <p>Olivier Mattia publie sous le nom 0xma des œuvres génératives écrites avec p5.js. La plupart s'enregistrent en PNG avec la touche S, et les touches 1 à 9 changent la résolution du rendu.</p>
 <p>fxhash ayant fermé, ce site lit directement la blockchain Tezos : la liste des exemplaires et leurs propriétaires sont toujours à jour. Les images viennent d'objkt. <i>5-grid Compression</i> et <i>Wefts</i> ont leur code stocké sur la chaîne elle-même.</p></div>
 <ul class="links">
  <li><a href="https://objkt.com/users/${ARTIST}/created">Œuvres sur objkt</a><span>objkt.com</span></li>
  <li><a href="https://killedbyapixel.github.io/fxhashArchive/#/artist/${ARTIST}">Page artiste sur l'archive fxhash</a><span>killedbyapixel.github.io</span></li>
  <li><a href="https://objkt.com/users/${ARTIST2}/created">Œuvres de 2022 sur objkt</a><span>objkt.com</span></li>
  <li><a href="https://tzkt.io/${ARTIST}">Adresses Tezos sur TzKT</a><span>${short(ARTIST)}, ${short(ARTIST2)}</span></li>
  <li><a href="https://x.com/0xm4tt1a">Twitter / X</a><span>@0xm4tt1a</span></li>
 </ul></div></section>`;
}

async function route(){
 const h=location.hash.replace(/^#\/?/,'');
 if(dlg.open)dlg.close();
 const [slug,sub]=h.split('/');
 const p=P.find(p=>p.slug===slug);
 vw=null;
 if(p)(sub==='tout'?project:viewer)(p);else if(h==='chronologie')chrono();else if(h==='a-propos')about();else home();
 document.querySelectorAll('nav a').forEach(a=>{const on=a.getAttribute('href')==='#/'+(p?'':h);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 document.title=p?p.t+' · 0xma':'0xma, archives';
 window.scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
}
