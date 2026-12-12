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

const o=document.getElementById('o');o.textContent='';const log=s=>{o.textContent+=s+'\n'};
const cid=u=>typeof u==='string'&&u.startsWith('ipfs://')?u.slice(7).split('?')[0]:null;
const test=src=>new Promise(r=>{const i=new Image();const t=setTimeout(()=>r('T'),20000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth)};i.onerror=()=>{clearTimeout(t);r('X')};i.src=src});
const S={ob:c=>'https://assets.objkt.media/file/assets-003/'+c+'/artifact',pin:c=>'https://gateway.pinit.io/ipfs/'+c,rar:c=>'https://ipfs.raribleuserdata.com/ipfs/'+c};
(async()=>{
 for(const p of P){
  const rows=await (await fetch(API+'/tokens?contract='+p.c+'&metadata.generatorUri='+encodeURIComponent(p.g)+'&select=metadata.thumbnailUri,metadata.displayUri&limit=1000')).json();
  const pick=[0,1,2,Math.floor(rows.length/2),rows.length-2,rows.length-1].map(i=>rows[i]).filter(Boolean);
  const out={};
  for(const k of ['ob','pin','rar']) for(const f of ['thumbnailUri','displayUri']){out[k+'.'+f[0]]=(await Promise.all(pick.map(r=>test(S[k](cid(r['metadata.'+f])))))).join(',')}
  log(p.slug+' n='+rows.length+' '+Object.entries(out).map(([k,v])=>k+'['+v+']').join(' '));
 }
 log('DONE');
})().catch(e=>log('E '+e));
