// Run after "npm run build". Check static files locally, without recording a visit.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const { projects, publications, experience } = JSON.parse(readFileSync('app/academic.json', 'utf8'));
const docs = new Map();
for (const file of readdirSync('out', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(join('out', file), 'utf8');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ID in ' + file);
  assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, 'Expected a single page title in ' + file);
  docs.set('/' + file.replaceAll('\\', '/').replace(/index\.html$/, ''), { html, ids: new Set(ids) });
}

const home = docs.get('/');
const origin = new URL(home.html.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
const routes = new Set();
let count = 0;
for (const [path, { html }] of docs) {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical) {
    assert.ok(html.includes('property="og:url" content="' + canonical + '"'), 'Share URL mismatch on ' + path);
    routes.add(canonical);
  } else {
    assert.match(html, /name="robots" content="noindex"/, 'No canonical or noindex on ' + path);
  }
  for (const [, href] of html.matchAll(/\s(?:href|src|data)="([^"]+)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin !== origin) continue;
    const dest = decodeURIComponent(target.pathname);
    const file = join('out', dest, dest.endsWith('/') ? 'index.html' : '');
    assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), path + ' has a broken link to ' + href);
    if (target.hash && docs.has(dest)) {
      assert.ok(docs.get(dest).ids.has(decodeURIComponent(target.hash.slice(1))), path + ' has a broken anchor ' + href);
    }
    count++;
  }
}
const sitemap = readFileSync('out/sitemap.xml', 'utf8');
assert.deepEqual(routes, new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])));
assert.deepEqual(readFileSync('out/Zonghan_Du_CV.pdf'), readFileSync('public/Zonghan_Du_CV.pdf'));
assert.deepEqual(experience.flatMap(job => job.projects).sort(), projects.map(p => p.id).sort());
for (const project of projects) {
  assert.ok(home.ids.has('project-' + project.id) && docs.has('/research/' + project.id + '/'), project.id);
  assert.deepEqual([...project.resources].sort(), publications.filter(p => p.project === project.id).map(p => p.id).sort());
}
for (const paper of publications) {
  assert.ok(home.ids.has('paper-' + paper.id), paper.id);
  if (paper.project) assert.ok(home.ids.has('project-' + paper.project), paper.project);
}
console.log('Checked', docs.size, 'pages,', count, 'internal URLs, all projects, references and the PDF.');
