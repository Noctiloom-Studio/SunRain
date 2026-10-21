/* SUNRAIN — pictogrammes détourés 2D HD, palette de la maquette des cinq vues. */
'use strict';
const SUNRAIN_ICON_GLYPHS={
 flask:[".......oo.......","......o++o......","......o++o......","......o++o......",".....oo++oo.....",".....o+**+o.....","....o+****+o....","...o+******+o...","..o+********+o..","..o+********+o..","...o++++++++o...","....oooooooo...."],
 receiver:["........oo......",".......o++o.....","......o+**+o....",".....o+***o.....","...oo+***o......","..o++***o.......","..o+***o........","...ooooo.........","......o..........",".....o+o.........","....o+++o........","...ooooooo......."],
 dna:["....oo.....oo...","....o+o...o+o...",".....o+o.o+o....","......o+o+o.....",".......ooo......","......o+o+o.....",".....o+o.o+o....","....o+o...o+o...","....oo.....oo...",".....o+o.o+o....","......o+o+o.....",".......ooo......","......o+o+o.....",".....o+o.o+o....","....oo.....oo..."],
 journal:["....oooooooo....","....o++++++o....","....o+****+o....","....o+oooo+o....","....o+****+o....","....o+oooo+o....","....o+****+o....","....o+oooo+o....","....o+****+o....","....o+oooo+o....","....o++++++o....","....oooooooo...."],
 play:[".....oo.........",".....o+oo.......",".....o+*+oo.....",".....o+***+oo...",".....o+*****+o..",".....o+***+oo...",".....o+*+oo.....",".....o+oo.......",".....oo........."],
 wave:["..o...........o.","..o......o....o.","..o..o...o.o..o.","..o..o.o.o.o..o.","..o..o.o.o.o..o.","..o.oo.o.ooo..o.","..ooo..o..o.ooo.","...o...o..o..o..","...o......o..o.."],
 target:[".....oooooo.....","...oo++++++oo...","..o++oooooo++o..","..o+oo++++oo+o..","..o+o+oooo+o+o..","..o+o+o**o+o+o..","..o+o+o**o+o+o..","..o+o+oooo+o+o..","..o+oo++++oo+o..","..o++oooooo++o..","...oo++++++oo...",".....oooooo....."],
 rain:["....ooooooo.....","..oo+++++++oo...","..o+*******+o...","..o+*******+oo..","..oo+++++++++o..","...ooooooooooo..","....o...o...o...","...o...o...o....","....o...o...o..."],
 cube:["......oooo......","....oo++++oo....","...o++****++o...","..o++******++o..","..o+oooooooo+o..","..o+o******o+o..","..o+o******o+o..","..o+o******o+o..","...o+o****o+o...","....o+oooo+o....","......oooo......"],
 map:["..oooo..ooooo...","..o++ooo++++o...","..o+**o+****o...","..o+**o+****o...","..o+**o+****o...","..o+**o+****o...","..o+**o+****o...","..o+**o+****o...","..o++ooo++++o...","..oooo..ooooo..."],
 compass:["......oooo......","....oo++++oo....","...o++****++o...","..o++*o**o*++o..","..o+**o**o**+o..","..o+***oo***+o..","..o+***oo***+o..","..o+**o**o**+o..","..o++*o**o*++o..","...o++****++o...","....oo++++oo....","......oooo......"],
 fungus:["...oooo...oooo..","..o+**+o.o+**+o.","..o+****o+****o.","...oooooo.ooooo.","....o++o...o++o.","....o++o...o++o.","....o++o...o++o.","....oooo...oooo."],
 paw:["..oo...oo...oo...",".o++o.o++o.o++o..","..oo...oo...oo...","......oo........","....oo++oo......","...o+****+o.....","..o+******+o....","..o+******+o....","...o++++++o.....","....oooooo......"],
 sprout:[".....o..o.......","....o+oo+o......","...o+****+o.....","....o+**+o......",".....o++o.......","......oo........","......oo........",".....o++o.......","....o++++o......","...oooooooo....."],
 settings:[".....oo..oo.....","....o++oo++o....","..ooo+****+ooo..","..o++*oooo*++o..","...o+o+**+o+o...","...o+o+**+o+o...","..o++*oooo*++o..","..ooo+****+ooo..","....o++oo++o....",".....oo..oo....."],
 unknown:["....oooooooo....","...o++++++++o...","..o++oooooo++o..","..o+oo....oo+o..","..o+o..oo..o+o..","..o+o..oo..o+o..","..o+o...o..o+o..","..o+o..oo..o+o..","..o+o......o+o..","..o++oooooo++o..","...o++++++++o...","....oooooooo...."]
};
const SUNRAIN_ICON_THEMES={
 base:['#264b64','#80d9f1','#e5faff'],scan:['#263f62','#76bdeb','#d7eaff'],
 garden:['#24573b','#67c978','#ddffa8'],sprout:['#22483e','#77d7ac','#e4ffce'],
 earth:['#293d6d','#91b9ed','#e6efff'],codex:['#2e466f','#9ebbed','#f1f4ff'],
 battery:['#28542a','#83d157','#e6ff9c'],data:['#194a76','#5baff0','#d5f0ff'],
 cube:['#194a76','#5baff0','#d5f0ff'],biomass:['#28502c','#7fda6d','#e4ffa3'],
 organisms:['#28502c','#7fda6d','#e4ffa3'],flask:['#383e67','#9aa9e8','#eff0ff'],
 receiver:['#2e4366','#99b5e6','#e8f2ff'],dna:['#304476','#a0b3f0','#ecf0ff'],
 journal:['#27536a','#77c9e7','#e2f7ff'],play:['#344a71','#a7b8ee','#f0f5ff'],
 wave:['#24576c','#5bd5e5','#d9ffff'],target:['#2b4579','#9fb7ed','#ecf3ff'],
 rain:['#23536f','#65bbec','#ccf0ff'],map:['#284d68','#88d1ee','#ebfbff'],
 compass:['#324775','#9cb1ed','#eff4ff'],fungus:['#563f35','#e28e53','#ffcb88'],
 paw:['#334366','#a5b6e2','#e8eeff'],settings:['#2d4e69','#7fc4e4','#e4f8ff'],
 unknown:['#2d465c','#7795ac','#b9d0df']
};
const SUNRAIN_ICON_ALIASES={radio:'receiver',book:'codex',water:'humidity',sun:'light',moon:'period',gear:'settings'};
function sunrainIcon(name,size=20,garden=false){
 const id=SUNRAIN_ICON_ALIASES[name]||name;
 const art=SUNRAIN_ICON_GLYPHS[id]||GARDEN_PIXEL_GLYPHS[id]||GARDEN_PIXEL_GLYPHS.organisms;
 const colors=SUNRAIN_ICON_THEMES[id]||GARDEN_PIXEL_THEMES[id]||SUNRAIN_ICON_THEMES.unknown;
 const width=Math.max(...art.map(row=>row.length));
 const x0=Math.floor((18-width)/2),y0=Math.floor((18-art.length)/2);
 let pixels='';
 for(let y=0;y<art.length;y++)for(let x=0;x<art[y].length;x++){
  const c=art[y][x]==='o'?colors[0]:art[y][x]==='+'?colors[1]:art[y][x]==='*'?colors[2]:null;
  if(c)pixels+=`<rect x="${x+x0}" y="${y+y0}" width="1" height="1" fill="${c}"/>`;
 }
 return `<svg class="sunrain-icon${garden?' garden-pixel-icon':''}" aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 18 18" shape-rendering="crispEdges">${pixels}</svg>`;
}
