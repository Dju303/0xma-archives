// Télécharge l'aperçu de chaque exemplaire et la couverture de chaque collection,
// et les range dans le dépôt pour que le site les serve lui-même (thumbs/, covers/).
// Certains VPN et filtres bloquent les passerelles IPFS et le CDN d'objkt ; une image
// servie depuis dju303.github.io passe partout. Lancé par .github/workflows/images.yml.
import fs from 'node:fs/promises';
import sharp from 'sharp';

const src = await fs.readFile(new URL('../app.js', import.meta.url), 'utf8');
const V2 = 'KT1U6EHmNxJTkvaWJ4ThczG4FSDaHC21ssvi', V3 = 'KT1EfsNuqwLAWDd3o4pvfUx1CAh5GMdTrRvr';
const P = [...src.matchAll(/\{slug:'([^']+)',cov:'ipfs:\/\/([^']+)',th:'ipfs:\/\/([^']+)',.*?c:(V2|V3),g:'([^']+)'/g)]
  .map(m => ({ slug: m[1], cov: m[2], th: m[3], c: m[4] === 'V2' ? V2 : V3, g: m[5] }));
if (P.length < 17) throw new Error('Projets lus dans app.js : ' + P.length);

const cid = u => typeof u === 'string' && u.startsWith('ipfs://') ? u.slice(7).split('?')[0] : null;
const sources = c => [
  'https://assets.objkt.media/file/assets-003/' + c + '/artifact',
  'https://ipfs.raribleuserdata.com/ipfs/' + c,
  'https://gateway.pinata.cloud/ipfs/' + c,
  'https://ipfs.io/ipfs/' + c,
];
async function fetchImage(c) {
  for (const u of sources(c)) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(30000) });
      if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b.length > 200) return b; }
    } catch {}
  }
  throw new Error('introuvable : ' + c);
}
const exists = p => fs.access(p).then(() => true, () => false);
async function save(c, out, width, quality) {
  if (await exists(out)) return 'déjà';
  const buf = await fetchImage(c);
  await sharp(buf, { limitInputPixels: false }).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(out);
  return 'ok';
}

await fs.mkdir('covers', { recursive: true });
const fails = [];
for (const p of P) {
  // Couverture : aperçu officiel en grand, sinon la vignette officielle.
  try { await save(p.cov, `covers/${p.slug}.webp`, 1400, 82); }
  catch { try { await save(p.th, `covers/${p.slug}.webp`, 1400, 82); } catch (e) { fails.push(p.slug + ' couverture'); } }
  const rows = await (await fetch(`https://api.tzkt.io/v1/tokens?contract=${p.c}&metadata.generatorUri=${encodeURIComponent(p.g)}&select=tokenId,metadata.thumbnailUri,metadata.displayUri&limit=10000`)).json();
  await fs.mkdir(`thumbs/${p.c}`, { recursive: true });
  let ok = 0;
  const queue = [...rows];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let r; (r = queue.shift());) {
      const out = `thumbs/${p.c}/${r.tokenId}.webp`;
      try { await save(cid(r['metadata.displayUri']) || cid(r['metadata.thumbnailUri']), out, 400, 75); ok++; }
      catch { try { await save(cid(r['metadata.thumbnailUri']), out, 400, 75); ok++; } catch { fails.push(p.slug + ' ' + r.tokenId); } }
    }
  }));
  console.log(p.slug, ok + '/' + rows.length);
}
console.log('Échecs :', fails.length, fails.slice(0, 50).join(', '));
