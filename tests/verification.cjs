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


// SUNRAIN v0.5 : le Jardin possede sa propre composition pleine page.
assert(html.includes('function gardenDashboard()'), 'Nouvelle structure du Jardin introuvable');
assert(html.includes("if(section==='garden')return gardenDashboard()"), 'Le Jardin ne charge pas sa propre vue');
assert(html.includes("case 'garden-tab':"), 'Onglets du Jardin non connectes');
assert(html.includes('class="garden-climate-bar"'), 'Barre climatique permanente manquante');
assert(html.includes('class="garden-subnav"'), 'Sous-navigation du Jardin manquante');
assert(html.includes('class="garden-mode-bar garden-actions-three"'), 'Modes Placer/Observer/Analyser manquants');
assert(html.includes('class="grid-overlay"'), 'Grille de plantation 3x4 manquante');
assert(html.includes('assets/jardin-v05.css'), 'Style du Jardin absent dans le HTML');
const gardenCssPath=path.join(root,'assets','jardin-v05.css');
assert(fs.existsSync(gardenCssPath), 'CSS du Jardin absent du depot');
const gardenCss=fs.readFileSync(gardenCssPath,'utf8');
for(const key of ['.garden-canvas','.garden-climate-bar','.garden-selection','.garden-subnav','.garden-mode-bar']){
 assert(gardenCss.includes(key), 'Zone graphique du Jardin absente : '+key);
}
// SUNRAIN v0.5.1 — navigation fixe, hauteur compacte et insets non doublés.
assert(html.includes('assets/navigation-v051.css'), 'CSS de navigation non charge');
const navCssPath=path.join(root,'assets','navigation-v051.css');
assert(fs.existsSync(navCssPath), 'CSS de navigation manquant');
const navCss=fs.readFileSync(navCssPath,'utf8');
assert(navCss.includes('height:48px') && navCss.includes('min-height:48px'), 'Cibles tactiles trop petites');
assert(navCss.includes('top:3px'), 'Decalage des icones absent');
assert(navCss.includes('html.sunrain-native-insets'), 'Protection des marges natives absente');
const androidActivity=fs.readFileSync(path.join(root,'android','app','src','main','java','fr','sunrain','app','MainActivity.java'),'utf8');
assert(androidActivity.includes("classList.add('sunrain-native-insets')"), 'WebView ne neutralise pas le double inset');
// v0.5.2 : les grandes illustrations sont remplacées par des espaces vides,
// sans sacrifier la grille ni les images d'organismes utiles au gameplay.
assert(html.includes('assets/emplacements-v052.css'), 'Feuille de style des emplacements absente');
assert(fs.existsSync(path.join(root,'assets','emplacements-v052.css')), 'Emplacements CSS non trouvés');
assert(html.includes('function sceneSlot(section)'), 'Emplacements des écrans Base/Scan/Terre manquants');
assert(html.includes("['base','scan','earth'].includes(section)?sceneSlot(section)"), 'Zones vides non utilisées');
const gardenSection=html.split('function gardenDashboard()')[1].split('function sceneSlot(section)')[0];
assert(gardenSection.includes('class="garden-decor-empty"'), 'Emplacement du décor T-01 manquant');
assert(!gardenSection.includes('<img src="${IMAGES.garden}"'), 'Illustration de fond toujours visible dans le Jardin');
assert(gardenSection.includes('class="grid-overlay"'), 'Grille du Jardin masquée');
assert(gardenSection.includes('class="garden-organism'), 'Collection biologique masquée');
// SUNRAIN v0.6.0 : les quatre autres ecrans partagent un design dense,
// chaque fonction preserve les commandes deja approuvees.
const scheme=fs.readFileSync(path.join(root,'assets','maquettes-v060.css'),'utf8');
assert(html.includes('assets/maquettes-v060.css'), 'Interface premium non chargee');
for(const fn of ['srBaseDashboard','srScanDashboard','srEarthDashboard','srCodexDashboard','premiumDashboard']){
 assert(html.includes('function '+fn+'()'), 'Ecran manque : '+fn);
}
for(const rule of ['.sr-base-stage','.sr-scanner','.sr-earth-region','.sr-species-grid','.sr-modal-backdrop']){
 assert(scheme.includes(rule), 'Regle graphique manquante : '+rule);
}
for(const act of ["case 'sr-tune':","case 'sr-step':","case 'sr-popup':","case 'sr-codex-top':"]){
 assert(html.includes(act), 'Action perdue : '+act);
}
assert(html.includes('return premiumDashboard()'), 'Interface premium non branchee');
// v0.7.0 : nouvelle maquette simplifiee du Jardin sans decor de fond.
const simpleCSSPath=path.join(root,'assets','jardin-simplifie-v070.css');
assert(fs.existsSync(simpleCSSPath), 'Style du Jardin simplifie non trouve');
assert(html.includes('assets/jardin-simplifie-v070.css'), 'Jardin simplifie non charge');
assert(html.includes('garden-v05 garden-simple'), 'Nouvelle structure du Jardin non active');
const simpleCSS=fs.readFileSync(simpleCSSPath,'utf8');
for(const rule of ['.garden-placeholder','.garden-organism-portrait','.garden-climate-stat','.garden-mode-bar']){
 assert(simpleCSS.includes(rule),'Style de la maquette absent : '+rule);
}
assert(html.includes('state.edit||state.cells.some(Boolean)'), 'Indication vide superposee aux plantes');
const gardenReadable=html.split('function gardenDashboard()')[1].split('function sceneSlot(')[0];
assert(!gardenReadable.includes('garden-life-meter'), 'La fausse jauge de croissance est encore presente');
for (const label of ['À découvrir','Non placé','présent','TERRARIUM VIDE','CHOISISSEZ UNE ESPÈCE DÉCOUVERTE','Période','Conseils de culture']) {
 assert(gardenReadable.includes(label), 'Information utile au joueur manquante : '+label);
}
assert(gardenReadable.includes('cases occupées sur 12'), 'Compteur des cases non explicite');
assert(html.includes("['moss','fern','fungus','snail','algae'"),'Ordre de la collection non conforme a la maquette');
// v0.8.0 : Base, Scan, Terre et Codex epures selon la nouvelle DA.
const simpleViewsCSSPath=path.join(root,'assets','interfaces-epurees-v080.css');
assert(fs.existsSync(simpleViewsCSSPath), 'CSS des quatre interfaces simplifiees absent');
assert(html.includes('assets/interfaces-epurees-v080.css'), 'CSS simplifie non charge');
const simpleStyles=fs.readFileSync(simpleViewsCSSPath,'utf8');
for(const selector of ['.sr-base-simple','.sr-scan-simple','.sr-earth-simple','.sr-codex-simple','.simple-codex-grid']) {
 assert(simpleStyles.includes(selector), 'Style absent : '+selector);
}
for(const fn of ['simpleBaseDashboard','simpleScanDashboard','simpleEarthDashboard','simpleCodexDashboard','simpleMainDashboard']) {
 assert(html.includes('function '+fn+'()'), 'Interface simplifiee manquante : '+fn);
}
assert(html.includes('return simpleMainDashboard()'), 'Nouvelle interface non active');
assert(html.includes('data-action="autoscan"'), 'Balayage du Scanner absent');
assert(html.includes('id="freq-slider"'), 'Curseur de frequence absent');
assert(html.includes('id="decode"'), 'Commande analyse manquante');
assert(html.includes('data-action="protocol"'), 'Transmission du protocole absente');
assert(html.includes('data-action="sr-popup" data-id="codex"'), 'Fiche detaillee du Codex inaccessible');
assert(html.includes('function gardenDashboard()'), 'Jardin existant non preserve');

 // SUNRAIN v0.9.0 : finition graphique sans changements de mecanique.
const finishPath=path.join(root,'assets','jardin-finition-v090.css');
assert(fs.existsSync(finishPath),'Feuille de finition du Jardin manquante');
assert(html.includes('assets/jardin-finition-v090.css'),'Feuille v0.9 non reliee au jeu');
const finishCSS=fs.readFileSync(finishPath,'utf8');
for(const selector of ['.garden-finished>.garden-canvas','.garden-glass','.garden-bezel-corner','.garden-organism[data-status="placed"]','.garden-mode-bar button.primary','.garden-climate-stat']){
 assert(finishCSS.includes(selector),'Finition graphique non integree : '+selector);
}
const garden90=html.split('function gardenDashboard()')[1].split('function sceneSlot(')[0];
assert(garden90.includes('garden-v05 garden-simple garden-finished'),'Jardin v0.9 non actif');
assert(garden90.includes('class="garden-glass"'),'Verre de terrarium absent');
assert(garden90.includes('class="garden-bezel-corner tl"'),'Chassis technique absent');
assert(garden90.includes('data-status='),'Etats reels des organismes non relies');
assert(garden90.includes('data-climate='),'Cartes climatiques non reliees');
assert(garden90.includes('class="grid-overlay"'),'Grille 3x4 introuvable');
assert(!garden90.includes('IMAGES.garden'),'Ancien fond decoratif restaure par erreur');
assert(!garden90.includes('garden-life-meter'),'Fausse jauge de croissance restauree');
assert(garden90.includes('cases occupées sur 12'),'Compteur explicite perdu');
assert(garden90.includes('class="garden-occupancy"'),'Compteur hors grille absent');
assert(!garden90.includes('class="seed-pop"'),'Compteur masque encore une case de plantation');
assert(garden90.includes('<span>Placer</span></button>')&&garden90.includes('<span>Observer</span></button>'),'Modes de jeu perdus');
assert(!finishCSS.includes('overflow-y:scroll'),'Defilement vertical introduit par erreur');
assert(finishCSS.includes('prefers-reduced-motion'),'Animations sans controle de mouvement');

// SUNRAIN v0.9.1 : retours UX sur temperature, compteur et analyse.
const jardin91CssPath=path.join(root,'assets','jardin-retours-v091.css');
assert(fs.existsSync(jardin91CssPath),'Feuille correctrice Jardin absente');
assert(html.includes('assets/jardin-retours-v091.css'),'CSS v0.9.1 non charge');
const jardin91Css=fs.readFileSync(jardin91CssPath,'utf8');
for(const rule of ['.garden-window .seed-pop','.garden-feedback','.garden-actions-three','.garden-analyze']){
 assert(jardin91Css.includes(rule),'Regle Jardin 0.9.1 absente : '+rule);
}
assert(html.includes("thermometer:['001110000'"),'Pictogramme de thermometre manquant');
const jardin91=html.split('function gardenDashboard()')[1].split('function sceneSlot(')[0];
assert(jardin91.includes("['thermometer','#f1b865','Temp.'"),'Temperature encore affichee avec l icone du soleil');
assert(jardin91.includes("['light','#e8bf6e','Lumière'"),'Icône de lumière HD absente');
assert(jardin91.includes('class="garden-feedback" id="garden-feedback"'),'Zone de retour des actions absente');
assert(jardin91.includes('garden-mode-bar garden-actions-three'),'Trois commandes absentes');
assert(jardin91.includes('data-action="inspect"'),'Analyse absente des boutons permanents');
assert(jardin91.includes('+2 données'),'Gain de l analyse non affiche');
assert(jardin91.includes('aria-label="${planted} cases occupées sur 12"'),'Compteur des cases modifie');
assert(!jardin91.includes('Observer les cultures · +2 données'),'Ancien bouton d analyse conserve');
assert(html.includes("if(state.screen==='garden'){\n  gardenFeedback=msg;"),'Notifications Jardin toujours flottantes');
assert(html.includes("case 'inspect':if(!state.cells.some(Boolean))"),'Analyse sans cultures non protegee');
// SUNRAIN v0.9.2 : seules les illustrations du Jardin sont remasterisées.
const pixelJsPath=path.join(root,'assets','jardin-pixelart-v092.js');
const pixelCssPath=path.join(root,'assets','jardin-pixelart-v092.css');
assert(fs.existsSync(pixelJsPath)&&fs.existsSync(pixelCssPath),'Assets pixel art Jardin manquants');
assert(html.includes('assets/jardin-pixelart-v092.js'),'Script pixel art Jardin non charge');
assert(html.includes('assets/jardin-pixelart-v092.css'),'CSS pixel art Jardin non charge');
const pixelJs=fs.readFileSync(pixelJsPath,'utf8');
const pixelCss=fs.readFileSync(pixelCssPath,'utf8');
new vm.Script(pixelJs,{filename:'jardin-pixelart-v092.js'});
for(const id of ['thermometer','humidity','light','period','organisms','substrate','conditions','place','observe','analyze','battery','data','biomass','base','scan','garden','earth','codex']){
 assert(pixelJs.includes('"'+id+'":'),'Pictogramme HD manquant : '+id);
}
for(const species of ['moss','fern','fungus','springtail','snail','algae']){
 assert(pixelJs.includes('"'+species+'":['),'Masque de détourage absent : '+species);
 assert(pixelCss.includes('garden-sprite-'+species),'Animation/visuel espèce absent : '+species);
}
for(const k of ["gardenIcon(symbol,22)","gardenSprite(sp.img,'card-'+id)","gardenSprite(SPECIES[id].img,'grid-'+i)","gardenSprite(SPECIES[id].img,'observe-'+i)","gardenIcon('analyze',22)"]){
 assert(garden90.includes(k),'Jardin HD mal relié : '+k);
}
assert(html.includes("icon(id==='garden'?'sprout':id"),'Icônes communes de navigation non intégrées');
assert(pixelCss.includes('prefers-reduced-motion:reduce'),'Absence de respect des animations réduites');
assert(pixelJs.includes('function gardenBotanicalFrames('),'Poses biologiques absentes');
assert(pixelCss.includes('garden93-frame'),'Animation des poses absente');
assert(pixelJs.includes('gardenAnimalFrames('),'Animations animales localisées manquantes');
assert(pixelJs.includes('maskId}-clean'),'Détourage de la fougère incomplet');
assert(pixelCss.includes('.garden-sprite-snail,.')||pixelCss.includes('.garden-sprite-snail,\n'),'Escargot encore déplacé entier');
const icons93=fs.readFileSync(path.join(root,'assets','icons-v093.js'),'utf8');
const css93=fs.readFileSync(path.join(root,'assets','maquette-v093.css'),'utf8');
new vm.Script(icons93,{filename:'icons-v093.js'});
for(const symbol of ['flask','receiver','dna','journal','play','wave','target','rain','cube','map','compass','fungus','paw','sprout'])assert(icons93.includes(symbol+':'),'Pictogramme absent : '+symbol);
assert(html.includes('assets/icons-v093.js')&&html.includes('assets/maquette-v093.css'),'Habillage des cinq vues non chargé');
assert(html.includes("function icon(name,color='currentColor',size=18){return sunrainIcon(name,size)}"),'Anciennes icônes monochromes encore utilisées');
assert(html.includes("gardenSprite(s.img,'codex-'+id)"),'Images du Codex non détourées');
assert(pixelCss.includes('.garden-frame:not(.garden-frame-0){opacity:0!important}'),'Animation reduite sans pose fixe');
assert(!pixelCss.includes('.dashboard-base')&&!pixelCss.includes('.dashboard-scan')&&!pixelCss.includes('.dashboard-earth')&&!pixelCss.includes('.dashboard-codex'),'Modification interdite d un autre écran');
const swSource=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
assert(swSource.includes('jardin-pixelart-v092.js')&&swSource.includes('jardin-pixelart-v092.css')&&swSource.includes('icons-v093.js')&&swSource.includes('maquette-v093.css'),'Cache hors ligne incomplet');

assert(html.includes('assets/mobile-v096.css') && fs.existsSync(path.join(root,'assets','mobile-v096.css')), 'Gabarit mobile absent');
assert(html.includes("adjacent('snail','fern')"), 'Variante issue de la faune absente');
assert(!html.includes('Les animaux ne peuvent pas encore être placés.'), 'Placement de la faune encore bloqué');
assert(fs.existsSync(path.join(root, 'assets', 'sunrain-icon.svg')));
new vm.Script(fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8'));
console.log('SUNRAIN : syntaxe JavaScript, 5 écrans et images intégrées vérifiés.');
