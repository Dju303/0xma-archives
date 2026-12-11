const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const q=async(query)=>{const r=await fetch('https://data.objkt.com/v3/graphql',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query})});return r.status+' '+(await r.text()).slice(0,1500)};
(async()=>{
 log('A '+await q('{gallery(where:{name:{_eq:"Apartments"}}){gallery_id name logo registry{name} }}').catch(e=>'E '+e));
 log('B '+await q('{gallery(where:{gallery_id:{_eq:"16417"}}){gallery_id name logo}}').catch(e=>'E '+e));
 const k=await (await fetch('https://api.tzkt.io/v1/bigmaps/149776/keys?key=16417')).json().catch(e=>[]);
 log('C '+JSON.stringify(k).slice(0,600));
 for(const g of ['https://gateway.fxhash.xyz/ipfs/','https://gateway.fxhash2.xyz/ipfs/','https://ipfs.io/ipfs/','https://dweb.link/ipfs/','https://nftstorage.link/ipfs/']){
   try{const r=await fetch(g+'QmNe1akCSYnQG6P7qTqtdQKAXuHkEiT3pNfstfefZLEiDC',{method:'HEAD'});log('G '+g+' '+r.status+' '+r.headers.get('content-type'))}catch(e){log('G '+g+' E '+e)}
 }
 log('DONE');
})();
