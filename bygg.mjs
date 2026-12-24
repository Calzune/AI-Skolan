// Körs efter varje ändring: node bygg.mjs
// 1. Skriver version och fillista i sw.js, så att installerade appar märker att något är nytt.
// 2. Med "node bygg.mjs artifact <mapp>" görs i stället en kopia för claude.ai, utan PWA-delarna.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
const las = f => readFileSync(f);
const lista = d => readdirSync(d).sort().map(f => d + '/' + f);

if (process.argv[2] === 'artifact') {
  const ut = process.argv[3]; mkdirSync(ut, { recursive: true });
  for (const f of ['app.js', 'labb.js', 'stil.css', 'bilder.js', 'exempel.js', 'innehall', 'vendor']) cpSync(f, ut + '/' + f, { recursive: true });
  const html = las('index.html').toString()
    .replace(' data-pwa', '')
    .replace(/<!-- pwa -->[\s\S]*?<!-- \/pwa -->\n?/g, '')
    .replace(/<!-- claude ([\s\S]*?) -->/g, '$1');
  writeFileSync(ut + '/index.html', html);
  console.log('Kopia för claude.ai i', ut);
} else {
  const filer = ['index.html', 'app.js', 'labb.js', 'stil.css', 'bilder.js', 'exempel.js', 'manifest.webmanifest', ...lista('innehall'), ...lista('typsnitt').filter(f => /woff2|css$/.test(f)), ...lista('vendor').filter(f => f.endsWith('.js')), ...lista('ikoner').filter(f => !f.includes('skarm'))];
  const h = createHash('sha256'); for (const f of filer) h.update(f).update(las(f));
  const sw = las('sw.js').toString(); const mall = sw.replace(/const VERSION = .*/, '').replace(/const FILER = .*/, ''); h.update(mall);
  const v = h.digest('hex').slice(0, 10);
  writeFileSync('sw.js', sw.replace(/const VERSION = .*/, `const VERSION = '${v}';`).replace(/const FILER = .*/, `const FILER = ${JSON.stringify(['./', ...filer.filter(f => f !== 'index.html')])};`));
  console.log('Version', v, filer.length, 'filer', Math.round(filer.reduce((a, f) => a + las(f).length, 0) / 1024), 'kB');
}
