const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const ids=["11182","11366","12519","13022","13055","14179","15718","16417","16921","19435","20837","21516","23960","26841","28950","29623","31667"];
const test=src=>new Promise(r=>{const i=new Image();const t=setTimeout(()=>r('timeout'),20000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth+'x'+i.naturalHeight)};i.onerror=()=>{clearTimeout(t);r('ERR')};i.src=src});
(async()=>{
 const r=await fetch('https://data.objkt.com/v3/graphql',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:'{gallery(where:{gallery_id:{_in:'+JSON.stringify(ids)+'},registry:{name:{_eq:"fxhash"}}}){gallery_id name logo}}'})});
 const g=(await r.json()).data.gallery;
 for(const x of g){const c=(x.logo||'').replace('ipfs://','');log(x.gallery_id+'|'+x.name+'|'+x.logo+'|'+await test('https://assets.objkt.media/file/assets-003/'+c+'/artifact'))}
 log('DONE '+g.length);
})().catch(e=>log('E '+e));
