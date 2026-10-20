/* Vérification légère sans dépendance externe ni serveur. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const embeddedScript = html.match(/<script>\s*('use strict';[\s\S]*?)<\/script>/);
assert(embeddedScript, 'Script de jeu introuvable');
new vm.Script(embeddedScript[1], { filename: 'sunrain-jeu.js' });
for (const label of ['ARCHE-07', 'BIO-001', 'BIO-002', 'Mousse terrestre',
  'Fougère commune', 'Scanner', 'Refuge 12', 'Codex']) {
  assert(html.includes(label), 'Élément manquant : ' + label);
}
for (const functionName of ['garden', 'codex', 'spectrumMarkup', 'earth', 'render']) {
  assert(html.includes('function ' + functionName + '('), 'Écran manquant : ' + functionName);
}
const images = html.match(/data:image\/webp;base64,/g) || [];
assert(images.length >= 5, 'Illustrations WebP intégrées manquantes');
assert(fs.existsSync(path.join(root, 'manifest.webmanifest')));
assert(html.includes('assets/refonte-v04.css'), 'Feuille de style mobile v0.4 non chargee');
assert(fs.existsSync(path.join(root, 'assets', 'refonte-v04.css')), 'Feuille de style responsive manquante');
assert(html.includes('assets/no-scroll-v041.css'), 'Mode plein ecran sans defilement non charge');
assert(html.includes('function dashboard()'), 'Tableau de bord sans defilement manquant');
assert(html.includes("case 'view-section':"), 'Onglets de sous-vues manquants');
assert(fs.existsSync(path.join(root, 'assets', 'no-scroll-v041.css')), 'Styles plein ecran manquants');
const noScrollCSS = fs.readFileSync(path.join(root, 'assets', 'no-scroll-v041.css'),'utf8');
assert(/\.content\.dashboard-content\s*\{[\s\S]*?overflow:hidden!important/.test(noScrollCSS), 'La zone centrale doit tenir sans defilement');
assert(html.includes("case 'garden-page':"), 'Navigation paginee du Jardin manquante');
assert(html.includes("case 'codex-page':"), 'Navigation paginee du Codex manquante');
assert(html.includes('speciesPage*4'), 'Pagination des organismes non active');
assert(html.includes('codexPage*4'), 'Pagination des fiches scientifiques non active');
assert(noScrollCSS.includes('.compact-pager'), 'Controle de pagination non stylise');
assert(noScrollCSS.includes('flex:0 0 var(--scene-height)!important'), 'Illustrations non fixees entre onglets');
for (const screen of ['base','scan','earth','garden']) {
  assert(noScrollCSS.includes('.dashboard-' + screen + '{--scene-height:'), 'Hauteur illustree non definie : '+screen);
}
assert(noScrollCSS.includes('@media(max-height:610px)'), 'Adaptation des petits ecrans absente');

assert(fs.existsSync(path.join(root, 'assets', 'sunrain-icon.svg')));
new vm.Script(fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8'));
console.log('SUNRAIN : syntaxe JavaScript, 5 écrans et images intégrées vérifiés.');
