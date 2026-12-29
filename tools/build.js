#!/usr/bin/env node
/* Regenerates every HTML page, sitemap.xml and robots.txt from content/*.js.
   Usage:  node tools/build.js [https://your-site-address/]
   You only need this after editing content files by hand. The admin does it for you when it publishes. */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'); global.self = global;
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
require(path.join(root, 'assets/js/art.js')); require(path.join(root, 'assets/js/views.js'));
const V = global.INFINIX_VIEWS, C = {}; for (const k of V.FILES) C[k] = V.parse(read(`content/${k}.js`));
if (process.argv[2]) { C.site.url = process.argv[2].replace(/\/?$/, '/'); fs.writeFileSync(path.join(root, 'content/site.js'), V.serialise('site', C.site)); }
const out = V.build(C, Date.now().toString(36));
/* remove pages whose content is gone */
for (const d of ['technolabs/services', 'technolabs/projects', 'game-studio/games', 'game-studio/services']) { const p = path.join(root, d); if (fs.existsSync(p)) for (const s of fs.readdirSync(p)) { const f = `${d}/${s}/index.html`; if (fs.existsSync(path.join(root, f)) && !out[f]) { fs.unlinkSync(path.join(root, f)); try { fs.rmdirSync(path.join(p, s)); } catch (e) { /* folder has other files: keep it */ } console.log('removed', f); } } }
for (const [f, t] of Object.entries(out)) { const p = path.join(root, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); }
console.log(Object.keys(out).length + ' files written' + (C.site.url ? '' : '. Add your site address to also create sitemap.xml'));
