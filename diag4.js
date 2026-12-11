const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const ids=[11182,11366,12519,13022,13055,14179,15718,16417,16921,19435,20837,21516,23960,26841,28950,29623,31667];
const test=src=>new Promise(r=>{const i=new Image();const t=setTimeout(()=>r('timeout'),20000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth+'x'+i.naturalHeight)};i.onerror=()=>{clearTimeout(t);r('ERR')};i.src=src});
(async()=>{
 const B='https://killedbyapixel.github.io/fxhashArchive/data/tokens/index-';
 const first=await (await fetch(B+'000.json')).json();
 log('type '+(Array.isArray(first)?'array '+first.length:Object.keys(first).slice(0,10).join(',')));
 log('sample '+JSON.stringify(Array.isArray(first)?first[0]:first).slice(0,700));
 const found={};
 for(let i=0;i<28;i++){const d=await (await fetch(B+String(i).padStart(3,'0')+'.json')).json();const arr=Array.isArray(d)?d:(d.tokens||d.items||Object.values(d));for(const t of arr){if(t&&ids.includes(Number(t.id)))found[t.id]=t}}
 for(const id of ids){const t=found[id];log(id+' '+JSON.stringify(t).slice(0,500))}
 log('DONE');
})().catch(e=>log('E '+e));
