const ARTIST='tz1WtbcACsCduN22r4jup9ZcpTa8MX5ibAdV',ARTIST2='tz1STqFuyVsdEuv8Dja2aLw6CAzckTWwwfTR',MINE=[ARTIST,ARTIST2];
const BURN='tz1burnburnburnburnburnburnburjAYjjX';
const API='https://api.tzkt.io/v1';
const V2='KT1U6EHmNxJTkvaWJ4ThczG4FSDaHC21ssvi',V3='KT1EfsNuqwLAWDd3o4pvfUx1CAh5GMdTrRvr';
// Projets : contrat gentk, code générateur (identifie la série sans ambiguïté), date de publication.
const P=[
 // Cinq collections les plus récentes de la seconde adresse (tz1STq…wwfTR), avril-mai 2022.
 {slug:'8what',t:'8what?',d:'2022-04-16',id:11182,c:V2,g:'ipfs://QmTvVbnpQFBycTy8mExbkVBtQnhUuRfr9dNsJurqDimo5x',cov:'ipfs://QmWeBqwLBeT6Dn9HkFyr6ASUNsymqyK9f7GVwzYdVLUodi',by:ARTIST2},
 {slug:'deconstruction',t:'(de)construction',d:'2022-04-17',id:11366,c:V2,g:'ipfs://QmcVxVybn1n8vM1rWv87hq62yDW7YJ9hXJHibJBEaVodag',cov:'ipfs://QmYgVoTcWA6dJzpbVJiFfEtpHt5BzVd6nokTHka1acVU29',by:ARTIST2},
 {slug:'fractura-libre',t:'Fractura Libre',d:'2022-05-05',id:12519,c:V2,g:'ipfs://QmTh8Pdqf5h65Ghuj37zntfaTDJ66Zexi4xH3ZnsuGfcyh',cov:'ipfs://QmfKMvKR61MbHufAkp9rKJwBupRPowUM6zD6Qbjbgq7UgB',by:ARTIST2},
 {slug:'broken-abstractions',t:'Broken Abstractions',d:'2022-05-16',id:13022,c:V2,g:'ipfs://QmRRLBgjeEdk36G2xJY6zowzRefr8RtFCiXRNnXK6Dsi68',cov:'ipfs://QmSWNHuo97gbrVz3UfDJNv5QhanMotRTkVrhTS1P7dPH3V',by:ARTIST2},
 {slug:'broken-abstractions-in-black',t:'Broken Abstractions in Black',d:'2022-05-17',id:13055,c:V2,g:'ipfs://Qmbqdtzwas7yRzd4UGf919tTQ39mk5yDShwW9xcq1TQbyj',cov:'ipfs://QmeKj1zafHsM2QPuyFhx34NJhUiMxkYtgoSN8XpnjybpPP',by:ARTIST2},
 {slug:'generative-composition',t:'Generative Composition',d:'2022-06-04',id:14179,c:V2,g:'ipfs://Qma9ZwGJF3HVoN8cX8Qy78siHeWUZ34h8CNvzFckA5BaV2',a:'generative-composition'},
 {slug:'human-nonsense-filter',t:'Human Nonsense Filter',d:'2022-07-01',id:15718,c:V2,g:'ipfs://QmUFcu7StRjiaEJpKW7uSy2CZb5KeR5pLFBxttWBabmTyT',a:'human-nonsense-filter'},
 {slug:'apartments',t:'Apartments',d:'2022-07-14',id:16417,c:V2,g:'ipfs://QmWZseuvzHfcUJBDvwgPgChZA61P62SZmggC9x1ocfnNud',a:'apartments'},
 {slug:'building-a-monument',t:'Building a Monument',d:'2022-07-24',id:16921,c:V2,g:'ipfs://QmSyCrmnQ1AUMKB1ybBXc2QU3vF2akFcvTiFR31rv9bAFH',a:'building-a-monument'},
 {slug:'un-bouquet-pour-papa',t:'Un bouquet pour Papa',d:'2022-09-15',id:19435,c:V2,g:'ipfs://QmQJ6ebEV15TZB6tgya6HAkBsQLx4NLEs9jhCnrZTuxEJa',a:'un-bouquet-pour-papa'},
 {slug:'vandal',t:'Vandal',d:'2022-10-30',id:20837,c:V2,g:'ipfs://QmUTqn53dWJbPUmrKUhBmQLb2SrWfdsLTdgvepGeYAoNdh',a:'vandal'},
 {slug:'fx-embroidery',t:'fx(embroidery)',d:'2022-11-17',id:21516,c:V2,g:'ipfs://QmcmfsnLPsPzs9wS4JUx3B4thzyCwCohUwyseuVnQuM4kZ',a:'fx(embroidery)'},
 {slug:'fragments-of-metropolis',t:'Fragments of Metropolis',d:'2023-01-19',id:23960,c:V2,g:'ipfs://QmS5SscU3DTptLdQYoEWmFftcSGxRBs9E2HViYANJr9rVB',a:'fragments-of-metropolis'},
 {slug:'deconstruction-ii',t:'(de)construction II',d:'2023-04-24',id:26841,c:V3,g:'ipfs://Qma4L7AZHfKnQ3BEsDgBpn2xDhzhcciG1JC4VqBzVseff3',a:'(de)construction-ii'},
 {slug:'map',t:'M.A.P.',d:'2023-09-20',id:28950,c:V3,g:'ipfs://QmQWAzBjbtACLw6HkcX8LX1bMxwknseEvnn64FfuoNYWYc',a:'m.a.p.'},
 {slug:'5-grid-compression',t:'5-grid Compression',d:'2023-12-04',id:29623,c:V3,g:'onchfs://bddee2269104a4e8a9e5416089818e35d876cc5c5fb3f45cd42352439ee80e12',a:'5-grid-compression',chain:1},
 {slug:'wefts',t:'Wefts',d:'2025-04-02',id:31667,c:V3,g:'onchfs://796a4ccb6da7e43685e8801fbd0d3b7520327bef9b4212cdbbd3582b1a3dbc56',a:'wefts',chain:1}
];

const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const cid=u=>typeof u==='string'&&u.startsWith('ipfs://')?u.slice(7).split('?')[0]:null;
const test=src=>new Promise(r=>{const i=new Image();const t=setTimeout(()=>r('timeout'),20000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth+'x'+i.naturalHeight)};i.onerror=()=>{clearTimeout(t);r('ERR')};i.src=src});
const B=c=>'https://assets.objkt.media/file/assets-003/'+c+'/artifact';
(async()=>{
 for(const p of P){
  const rows=await (await fetch(API+'/tokens?contract='+p.c+'&metadata.generatorUri='+encodeURIComponent(p.g)+'&select=tokenId,metadata.name,metadata.displayUri,metadata.thumbnailUri&limit=1000&sort.asc=id')).json();
  const tot=rows.length;const noDisp=rows.filter(r=>!r['metadata.displayUri']).length;
  const sample=rows.slice(0,12);
  const res=await Promise.all(sample.map(r=>test(B(cid(r['metadata.displayUri'])))));
  const disps=new Set(rows.map(r=>r['metadata.displayUri']));
  log(p.slug+' tokens='+tot+' noDisp='+noDisp+' distinctDisp='+disps.size+' first='+(rows[0]&&rows[0]['metadata.name'])+' '+(rows[0]&&rows[0]['metadata.displayUri']));
  log('   hd: '+res.join(' '));
  if(p.cov) log('   cov: '+await test(B(cid(p.cov))));
  const bad=sample.filter((r,i)=>res[i]==='ERR'||res[i]==='timeout');
  for(const r of bad.slice(0,2)){const c=cid(r['metadata.displayUri']);const alt=[];for(const b of ['001','002','004','005'])alt.push(b+':'+await test('https://assets.objkt.media/file/assets-'+b+'/'+c+'/artifact'));alt.push('disp:'+await test('https://assets.objkt.media/file/assets-003/'+c+'/display'));alt.push('thumb:'+await test(B(cid(r['metadata.thumbnailUri']))));log('   bad '+r['metadata.name']+' '+c+' '+alt.join(' '))}
 }
 log('DONE');
})().catch(e=>log('E '+e));
