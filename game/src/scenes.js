import {random} from './random.js';
import {TITLES} from './config.js';
export function makeScenes(seed){return TITLES.map((name,index)=>{
 const rng=random(seed+index*997),elements=[],differences=[];
 const add=(type,x,y,props={})=>{const e={id:elements.length,type,x,y,...props};elements.push(e);return e;};
 // Hit and ring centres follow the changed feature, not a character's feet.
 const diff=(e,change,label)=>{const dy={person:-43,snowman:-34,sail:-25,pine:-29,reflection:7}[e.type]||0;differences.push({id:differences.length,target:e.id,x:e.x,y:e.y+dy,r:32,change,label});};
 if(index===0){
  add('sun',568,45,{r:32});
  for(let i=0;i<4;i++)add('house',67+i*127,254,{w:112,h:158+i%2*25,color:['#c98a60','#deb779','#b87851','#d5a574'][i],text:['NET & KNOT','PORT 08','SALT HOUSE','TEA & TIDE'][i]});
  add('lighthouse',536,192);add('rope',300,142);
  diff(add('lamp',536,120,{color:'#ffe49a'}),{color:'#78bcb2'},'the lighthouse lamp');
  add('stall',178,350,{color:'#c86446'});add('stall',392,350,{color:'#527f73'});
  diff(add('sign',194,319,{text:'FISH',color:'#244d50'}),{text:'FINS'},'stall sign: FISH → FINS');
  for(let i=0;i<8;i++)add('fish',120+i*16,357,{color:i%2?'#9ebdb0':'#709e9e'});
  diff(add('flag',87,99,{color:'#c15f45',pattern:0}),{pattern:1},'the harbor pennant');
  diff(add('gull',296,74),{hidden:true},'the high-flying gull');
  diff(add('barrel',53,394,{color:'#ae7546'}),{color:'#4c8480'},'the painted barrel');
  add('boat',157,490,{color:'#b56142'});add('boat',444,517,{color:'#376b68'});
  diff(add('sail',157,421,{color:'#f3db9c'}),{color:'#b6c7a5'},'the little sail');
  diff(add('crate',329,409,{text:'08'}),{text:'03'},'crate number 08 → 03');
  diff(add('person',498,365,{color:'#456d6b',hat:'#c65f46'}),{hat:'#e4ba62'},'the fishmonger’s hat');
  diff(add('buoy',285,532,{color:'#c7694b'}),{x:305},'the drifting buoy');
  diff(add('window',65,200,{lit:true}),{lit:false},'the net-maker’s window');
  diff(add('reflection',452,568,{color:'#eccb7c'}),{hidden:true},'the golden reflection');
  for(let i=0;i<7;i++)add('crate',36+i*84,438,{text:i%2?'SALT':'',s:.65});
  for(let i=0;i<8;i++)add('post',20+i*79,463);
  for(let i=0;i<6;i++)add('bowl',347+i*18,353,{color:i%2?'#d9aa70':'#9ba99a'});
  add('sign',392,317,{text:'FRESH / 04',color:'#315650',s:.8});
  add('net',567,359);add('barrel',565,417,{s:.65,color:'#a77c52'});
  add('person',259,384,{s:.8,hat:'#e4bd71',color:'#b87659'});
  add('gull',378,49,{s:.7});add('gull',410,65,{s:.6});
 }else if(index===1){
  add('glasshouse',300,237);add('fountain',305,401);
  for(let i=0;i<7;i++)add('plant',45+i*84,330,{s:1.25,color:i%2?'#426e58':'#638b5c',kind:i%3});
  diff(add('clock',300,137,{hand:0}),{hand:1},'the conservatory clock');
  diff(add('flower',82,268,{color:'#ce795d'}),{color:'#e6c05f'},'the coral orchid');
  diff(add('butterfly',438,205,{color:'#e8af58'}),{hidden:true},'the amber butterfly');
  diff(add('can',89,469,{color:'#b77b50'}),{color:'#6d9d9b'},'the watering can');
  diff(add('sign',471,417,{text:'FERN 12',color:'#315e52'}),{text:'FERN 21'},'plant label: 12 → 21');
  diff(add('lamp',170,167,{color:'#f1c96f'}),{color:'#91bdb3'},'the hanging lantern');
  diff(add('pot',542,461,{color:'#bd7957',hidden:true}),{hidden:false},'an extra terracotta pot');
  diff(add('bird',348,338,{color:'#d2a95b'}),{color:'#8aaba2'},'the fountain visitor');
  diff(add('flag',535,112,{color:'#ce9275',pattern:0}),{pattern:1},'the garden banner');
  diff(add('person',199,491,{hat:'#aa7352',color:'#5d8272'}),{hat:'#e5bc63'},'the gardener’s hat');
  diff(add('flower',384,532,{color:'#deb762'}),{x:405},'the path-side bloom');
  for(let i=0;i<10;i++)add('plant',24+i*61,570,{s:.65,color:i%2?'#315e51':'#78945b',kind:i%3});
  for(let i=0;i<5;i++)add('flower',43+i*119,360,{color:['#dc9276','#e7c56e','#a987a0'][i%3]});
  add('bench',468,507);add('bench',97,404,{s:.8});
  for(let i=0;i<4;i++)add('plant',220+i*55,226,{s:.45,color:'#658b60',kind:i%3});
  for(let i=0;i<3;i++)add('butterfly',106+i*138,168+i%2*59,{s:.55,color:'#dcc888'});
  add('sign',78,518,{text:'BOTANICA',color:'#38685a',s:.65});
 }else if(index===2){
  for(let i=0;i<4;i++)add('house',73+i*148,296,{w:133,h:188+i%2*24,color:['#65526a','#786369','#425d65','#6e5262'][i],text:['INK & PAPER','NIGHT TEA','SPICE 09','LUCKY NOODLE'][i],night:true});
  diff(add('moon',476,45,{r:27}),{r:21},'the silver moon');
  add('rope',300,140);add('rope',300,200);
  for(let i=0;i<7;i++)add('lantern',45+i*84,155+Math.sin(i)*15,{color:i%2?'#d3844d':'#c75e51'});
  diff(add('lantern',296,190,{color:'#d7aa5b'}),{color:'#7aa79e'},'the jade lantern');
  diff(add('cat',114,105,{color:'#e4c599'}),{hidden:true},'the rooftop cat');
  diff(add('flag',205,240,{color:'#c68561',pattern:0}),{pattern:1},'the tea-shop banner');
  add('stall',135,412,{color:'#97704f'});add('stall',436,440,{color:'#995f50'});
  diff(add('sign',436,380,{text:'SOUP 06',color:'#3c5055'}),{text:'SOUP 09'},'soup price: 06 → 09');
  diff(add('pot',80,497,{color:'#4c9290'}),{color:'#b27359'},'the blue street pot');
  diff(add('person',288,437,{color:'#8a6d83',hat:'#d8ae65'}),{hat:'#7ab0a7'},'the night walker’s hat');
  diff(add('window',512,235,{lit:true}),{lit:false},'the noodle-shop window');
  diff(add('bird',363,105,{color:'#d6c8a4'}),{hidden:true},'the paper bird');
  diff(add('crate',544,527,{text:'TEA'}),{x:524},'the tea delivery');
  diff(add('reflection',205,554,{color:'#ddb56b'}),{hidden:true},'the lantern’s puddle');
  for(let i=0;i<9;i++)add('bowl',66+i*19,426,{color:i%2?'#d9aa70':'#9ba99a'});
  for(let i=0;i<7;i++)add('lamp',28+i*90,352,{color:'#e6c26f',s:.55});
  add('person',376,512,{s:.85,hat:'#aa785a',color:'#618b86'});
  add('sign',137,375,{text:'TEA / 03',color:'#465d61',s:.7});
  add('cat',30,553,{s:.8,color:'#d1b186'});add('bench',365,568,{s:.8});
  for(let i=0;i<5;i++)add('bowl',398+i*18,443,{color:i%2?'#cda477':'#91b5aa'});
  for(let i=0;i<4;i++)add('flag',66+i*148,221,{color:'#a77761',pattern:i%2,s:.55});
 }else{
  add('aurora',300,70);
  for(let i=0;i<5;i++)add('mountain',i*150,260,{s:1+i%2*.2});
  for(let i=0;i<9;i++)add('pine',25+i*70,338,{s:.6+rng()*.45});
  for(let i=0;i<3;i++)add('house',87+i*211,410,{w:147,h:112,color:['#9d6d52','#b07d5e','#8d6860'][i],text:['NORTH 04','STAR POST','HOT COCOA'][i],snow:true});
  add('dome',341,245);add('lift',300,116);
  diff(add('flag',68,223,{color:'#c97758',pattern:0}),{pattern:1},'the summit flag');
  diff(add('telescope',350,204,{color:'#d5b379'}),{color:'#7baca5'},'the brass telescope');
  diff(add('snowman',182,484,{hat:'#374c59'}),{hat:'#b6674d'},'the snowman’s hat');
  diff(add('sign',298,358,{text:'STAR 07',color:'#365765'}),{text:'STAR 01'},'observatory sign: 07 → 01');
  diff(add('sled',426,538,{color:'#b9624e'}),{color:'#4e8c88'},'the red sled');
  diff(add('window',83,359,{lit:true}),{lit:false},'the chalet window');
  diff(add('bird',511,160,{color:'#e6d7b4'}),{hidden:true},'the snow bird');
  diff(add('person',546,483,{hat:'#d4ae5e',color:'#4c7f7e'}),{hat:'#bc6f65'},'the skier’s woolly hat');
  diff(add('chair',220,128),{hidden:true},'the empty lift chair');
  diff(add('pine',45,533,{s:.7}),{x:65},'the little foreground pine');
  diff(add('star',390,63,{s:1.5}),{hidden:true},'the bright northern star');
  for(let i=0;i<6;i++)add('post',87+i*88,570,{snow:true});
  add('sled',106,462,{s:.7,color:'#a77855'});add('bench',357,478,{s:.8});
  add('person',237,421,{s:.7,hat:'#d8bb7b',color:'#b26f5a'});
  for(let i=0;i<3;i++)add('pine',308+i*48,566,{s:.4+i*.08});
  add('chair',415,140);add('chair',110,123);
  add('sign',92,421,{text:'TRAIL / 2',color:'#365765',s:.65});
 }
 // Atmosphere is generated once into records, never re-rolled between panels.
 for(let i=0;i<24;i++)add(index>1?'star':'cloud',rng()*600,20+rng()*100,{s:.2+rng()*.4});
 for(let i=0;i<42;i++)add(index===0?'wave':index===3?'snow':'stone',15+rng()*570,index===0?480+rng()*110:405+rng()*190,{s:.3+rng()*.6});
 for(let i=0;i<12;i++)add(index===3?'snow':'grass',15+rng()*570,390+rng()*205,{s:.5+rng()*.5});
 return {name,index,elements,differences};
});}
export function changedElements(scene,count){const changes=new Map(scene.differences.slice(0,count).map(d=>[d.target,d.change]));return scene.elements.map(e=>({...e,...changes.get(e.id)}));}
