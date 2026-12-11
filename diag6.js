const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const test=src=>new Promise(r=>{const i=new Image();const t=setTimeout(()=>r('timeout'),20000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth+'x'+i.naturalHeight)};i.onerror=()=>{clearTimeout(t);r('ERR')};i.src=src});
const P={26841:['QmecrMzogs4iseRRWWKVdzwNsGR1swhYvGS6QKUsUWySTX','QmQtewPiJ5rfgXEcNVwE62q4t49isXEEuNtzbuqsrjCXTo'],28950:['QmYEkJfP8tnaxSXkbTqEsbev13WVepvdTkBB84q3GjTG2x','Qmd71LoTXJ64LTcfjjbRgyKWtMQqvwYB6j65EPbEnjY4H1'],29623:['QmQ8YnwHkwb8Tdyct6u2xb7VQsUMiBD21b5jSv8mgVuiDW','QmZUHR8LTwUKPNXQZkWsU6ot5n1GL7EGLsRDxSma3eEkVA'],31667:['QmPFU4Ndf6d4CU5UYjD2kkvQpscg4YtccqvdpAAVvRDcgA','Qme4wGVwgiLSg9bdccHgp3hRs7DG8jsxDG356FfkTHoXRi']};
(async()=>{
 for(const [id,[d,t]] of Object.entries(P)){
  const c=[];
  for(const b of ['001','002','003','004','005','006']){c.push('d'+b+':'+await test('https://assets.objkt.media/file/assets-'+b+'/'+d+'/artifact'))}
  c.push('t003:'+await test('https://assets.objkt.media/file/assets-003/'+t+'/artifact'));
  for(const g of ['https://ipfs.io/ipfs/','https://dweb.link/ipfs/','https://gateway.pinata.cloud/ipfs/','https://w3s.link/ipfs/','https://4everland.io/ipfs/','https://ipfs.filebase.io/ipfs/','https://flk-ipfs.xyz/ipfs/','https://ipfs.fxhash.xyz/ipfs/','https://gateway.fxhash.xyz/ipfs/']) c.push(g.split('/')[2]+':'+await test(g+d));
  for(const p of ['thumbs','previews']) for(const e of ['webp','jpg','png']) c.push(p+'.'+e+':'+await test('https://killedbyapixel.github.io/fxhashArchive/data/'+p+'/'+id+'.'+e));
  log(id+' '+c.join(' '));
 }
 log('DONE');
})();
