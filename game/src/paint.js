// Original code-drawn tableaux. All decorative variation comes from element records.
import {PALETTES} from './config.js';
import {changedElements} from './scenes.js';
const ink='#263f43',cream='#f6dfac',gold='#e7ba67';
export function paintScene(c,scene,right=false,count=9){
 const p=PALETTES[scene.index];
 const rect=(x,y,w,h,f,stroke=true)=>{c.fillStyle=f;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(x,y,w,h);}};
 const line=(points,color=ink,width=2)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();};
 const poly=(points,f,stroke=true)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(stroke){c.strokeStyle=ink;c.lineWidth=2;c.stroke();}};
 const oval=(x,y,rx,ry,f,stroke=true)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(stroke){c.strokeStyle=ink;c.lineWidth=2;c.stroke();}};
 const text=(t,x,y,size=13,color=cream)=>{c.fillStyle=color;c.font=`bold ${size}px Georgia,serif`;c.textAlign='center';c.fillText(t,x,y);};
 c.save();c.clearRect(0,0,600,600);
 let g=c.createLinearGradient(0,0,0,440);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);rect(0,0,600,600,g,false);
 rect(0,385,600,215,p[2],false);
 if(scene.index===0){rect(0,374,600,95,'#b6a17b');rect(0,462,600,12,'#e1c38c');g=c.createLinearGradient(0,474,0,600);g.addColorStop(0,'#699b95');g.addColorStop(1,'#285966');rect(0,474,600,126,g,false);}
 if(scene.index===1){poly([[245,380],[355,380],[480,600],[120,600]],'#c5bea0');for(let j=0;j<7;j++)line([[236-j*13,405+j*27],[364+j*13,405+j*27]],'#9b9d81');}
 if(scene.index===2){for(let j=0;j<9;j++)for(let i=0;i<12;i++)line([[i*58+(j%2)*29,409+j*23],[i*58+44+(j%2)*29,409+j*23]],'#758080',1);}
 const elements=right?changedElements(scene,count):scene.elements;
 for(const e of elements){if(e.hidden)continue;c.save();c.translate(e.x,e.y);c.scale(e.s||1,e.s||1);const col=e.color||gold;
 switch(e.type){
 case 'sun':oval(0,0,e.r,e.r,'#ffe6a3',false);oval(0,0,e.r+12,e.r+12,'#ffe6a31c',false);break;
 case 'moon':oval(0,0,e.r,e.r,'#f8e7ba',false);oval(-7,-7,6,8,'#decfae',false);oval(9,8,4,4,'#decfae',false);break;
 case 'cloud':line([[-24,0],[-12,-3],[0,0],[18,-3],[30,0]],'#fff2ce66',6);break;
 case 'star':line([[-3,0],[3,0]],cream,1);line([[0,-4],[0,4]],cream,1);break;
 case 'aurora':for(let j=0;j<4;j++){c.beginPath();c.moveTo(-340,25+j*13);c.bezierCurveTo(-130,-90+j*18,20,110+j*7,340,-40+j*15);c.strokeStyle=['#76d3b34d','#a6e5bf55','#80c9be44','#c7d6ab33'][j];c.lineWidth=14;c.stroke();}break;
 case 'mountain':poly([[-130,80],[0,-150],[155,80]],'#668798');poly([[-46,-66],[0,-150],[57,-64],[20,-83],[-5,-62],[-22,-86]],'#ebeee0');break;
 case 'house':{
 const w=e.w,h=e.h;rect(-w/2,-h,w,h,col);poly([[-w/2-9,-h],[0,-h-48],[w/2+9,-h]],e.snow?'#e6e9de':'#5d6560');
 if(!e.snow){rect(-w/2+9,-h+12,12,28,'#a16f50');line([[-w/2+15,-h+6],[-w/2+10,-h-13],[-w/2+20,-h-31]],'#efe0bb88',7);}
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=-w/2+12+i*(w-24)/3,y=-h+31+j*43;rect(x,y,22,30,e.night||e.snow?'#efbf70':'#4d7270');line([[x+11,y],[x+11,y+30]],'#b18e61');line([[x,y+15],[x+22,y+15]],'#b18e61');}
 rect(-19,-49,38,49,'#375656');oval(9,-23,2,2,gold,false);rect(-w/2+4,-22,w-8,20,'#2c5155');text(e.text,0,-8,10);
 for(let i=0;i<5;i++)line([[-w/2+5,-h+15+i*28],[-w/2+16,-h+15+i*28]],'#ffffff30',1);break;}
 case 'window':rect(-13,-18,26,36,e.lit?'#ffe0a1':'#34565b');line([[0,-18],[0,18]],ink);line([[-13,0],[13,0]],ink);break;
 case 'lighthouse':poly([[-23,89],[-15,-70],[15,-70],[26,89]],'#f4d9a3');poly([[-20,14],[20,14],[22,41],[-22,41]],'#b9634c');rect(-23,-92,46,34,'#3c6667');poly([[-29,-92],[0,-118],[29,-92]],'#9a6247');rect(-6,52,12,37,'#34585a');line([[-32,-55],[32,-55]],ink,4);break;
 case 'lamp':line([[0,-40],[0,-15]],ink);oval(0,0,23,26,col+'25',false);rect(-10,-16,20,30,col);poly([[-15,-16],[0,-25],[15,-16]],ink);line([[0,-15],[0,14]],'#f7e3ae',1);break;
 case 'rope':c.beginPath();c.moveTo(-310,-20);c.quadraticCurveTo(0,30,310,-20);c.strokeStyle=ink;c.lineWidth=2;c.stroke();if(scene.index===0)for(let i=0;i<15;i++)oval(-280+i*40,8-Math.pow((i-7)/7,2)*20,4,6,'#ffe8aa');break;
 case 'flag':line([[0,35],[0,-31]],ink,3);poly([[0,-30],[33,-24],[28,0],[0,-5]],col);if(e.pattern)line([[4,-24],[26,-6]],cream,5);else oval(16,-16,5,5,cream,false);break;
 case 'sign':rect(-48,-17,96,34,col);rect(-44,-13,88,26,col);text(e.text,0,5,14);oval(-40,0,2,2,gold,false);oval(40,0,2,2,gold,false);break;
 case 'stall':rect(-67,-9,134,53,'#b58a56');rect(-74,-13,148,13,'#eed3a0');line([[-65,-5],[-65,-69]],ink,4);line([[65,-5],[65,-69]],ink,4);poly([[-83,-48],[-61,-83],[61,-83],[83,-48]],col);for(let i=0;i<6;i++)poly([[-61+i*22,-83],[-50+i*22,-83],[-60+i*26,-48],[-73+i*26,-48]],cream,false);for(let i=0;i<5;i++){rect(-55+i*25,12,19,25,'#d4a96b');line([[-54+i*25,14],[-38+i*25,34]],'#846d49');}break;
 case 'fish':oval(0,0,9,4,col);poly([[7,0],[14,-5],[14,5]],col);oval(-5,-1,1,1,ink,false);break;
 case 'barrel':oval(0,-23,20,7,col);rect(-20,-23,40,45,col);oval(0,22,20,6,col);line([[-20,-11],[20,-11]],'#3e5755',5);line([[-20,11],[20,11]],'#3e5755',5);for(let i=-10;i<=10;i+=10)line([[i,-20],[i,18]],'#6e5639',1);break;
 case 'crate':rect(-23,-22,46,44,'#bb925b');line([[-21,-20],[21,20],[-21,20],[21,-20]],'#745e43');rect(-19,-9,38,18,'#e5c68d',false);text(e.text||'QUAY',0,4,14,ink);break;
 case 'boat':poly([[-76,-12],[77,-12],[48,20],[-53,20]],col);line([[-67,-4],[64,-4]],cream,3);line([[0,-12],[0,-112]],ink,3);line([[-60,-13],[0,-109],[64,-12]],'#d8c79b',1);oval(0,30,65,4,'#b7cbb16b',false);break;
 case 'sail':poly([[-4,22],[-4,-74],[49,22]],col);line([[1,-56],[30,12]],'#a89b74',1);break;
 case 'buoy':oval(0,0,10,15,col);rect(-10,-1,20,5,cream,false);line([[0,-15],[0,-23]],ink);break;
 case 'reflection':for(let i=0;i<4;i++)line([[-24+i*4,i*5],[24-i*4,i*5]],col,3);break;
 case 'post':rect(-6,-22,12,39,'#795f44');oval(0,-23,9,4,e.snow?'#f0efdf':'#cdb17f');line([[-7,-8],[7,-8]],'#3f5751',4);break;
 case 'person':line([[-7,10],[-10,28]],ink,6);line([[7,10],[11,28]],ink,6);poly([[-11,-21],[9,-21],[15,12],[-15,12]],col);line([[-10,-16],[-20,0]],col,6);oval(0,-32,10,12,'#e1b381');oval(0,-42,16,4,e.hat);rect(-10,-52,20,12,e.hat);break;
 case 'gull':case 'bird':line([[-14,2],[-6,-4],[0,0],[7,-4],[15,1]],e.type==='gull'?cream:col,4);oval(0,1,4,3,col,false);break;
 case 'wave':line([[-15,0],[0,2],[18,0]],'#d8e2bc66',2);break;
 case 'stone':oval(0,0,9,3,'#d2c5a342',false);break;
 case 'snow':oval(0,0,9,3,'#f7f4e3',false);break;
 case 'grass':line([[-5,4],[0,-5],[2,3],[7,-1]],'#3b665d',2);break;
 case 'net':for(let j=0;j<7;j++){line([[-25+j*7,-34],[-14+j*7,28]],'#d2bd8b',1);line([[-25,-34+j*10],[24,-20+j*9]],'#d2bd8b',1);}line([[-28,-34],[25,-21]],ink,3);break;
 case 'bench':for(let j=0;j<3;j++)rect(-44,-23+j*10,88,7,'#a88158');line([[-35,5],[-35,24]],ink,4);line([[35,5],[35,24]],ink,4);line([[-36,-27],[-36,7]],ink,3);line([[36,-27],[36,7]],ink,3);break;
 case 'glasshouse':{
 c.beginPath();c.moveTo(-260,145);c.lineTo(-260,-35);c.bezierCurveTo(-260,-240,260,-240,260,-35);c.lineTo(260,145);c.closePath();c.fillStyle='#a6c7b580';c.fill();c.strokeStyle='#426a60';c.lineWidth=8;c.stroke();
 for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*57,144);c.lineTo(i*57,-32);c.quadraticCurveTo(i*48,-138,0,-193);c.strokeStyle='#648d78';c.lineWidth=3;c.stroke();}line([[-257,-40],[257,-40]],'#426a60',5);line([[-230,-110],[230,-110]],'#426a60',4);line([[-260,60],[260,60]],'#426a60',4);rect(-30,65,60,80,'#6c9882');oval(0,-190,7,7,gold);break;}
 case 'plant':{
 rect(-15,0,30,30,'#af7755');oval(0,0,18,5,'#d2a36d');
 if(e.kind===1){for(let j=-2;j<=2;j++){line([[0,0],[j*10,-70+Math.abs(j)*10]],'#3d6853',2);for(let k=0;k<4;k++){const x=j*8*(k+1)/4,y=-12-k*12;oval(x-8,y,9,4,col);oval(x+8,y-3,9,4,col);}}}
 else if(e.kind===2){for(let j=-2;j<=2;j++){c.save();c.rotate(j*.4);poly([[-5,0],[-10,-32],[0,-65],[8,-30],[5,0]],col);line([[0,-54],[0,0]],'#a8b27a',1);c.restore();}}
 else for(let i=-2;i<=2;i++){line([[0,0],[i*12,-40-Math.abs(i)*7]],'#3b6552',3);c.save();c.translate(i*10,-34-Math.abs(i)*7);c.rotate(i*.35);oval(0,0,9,26,col);line([[0,-20],[0,18]],'#a8b27a',1);c.restore();}break;}
 case 'flower':line([[0,27],[0,0]],'#3f7455',3);oval(-9,17,8,4,'#67935c');for(let i=0;i<5;i++){const a=i*Math.PI*2/5;oval(Math.cos(a)*9,Math.sin(a)*9,7,7,col);}oval(0,0,5,5,gold);break;
 case 'pot':poly([[-20,-15],[20,-15],[14,22],[-14,22]],col);rect(-23,-19,46,9,col);line([[-11,0],[11,0]],cream);break;
 case 'fountain':oval(0,30,74,23,'#446d66');oval(0,23,64,17,'#9cc5bc');rect(-9,-48,18,65,'#a6b59a');oval(0,-47,42,12,'#d6d3ad');for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(0,-52);c.quadraticCurveTo(i*13,-99,i*18,10);c.strokeStyle='#d0e6cb';c.lineWidth=2;c.stroke();}oval(0,-63,9,9,'#d9ddba');break;
 case 'clock':oval(0,0,34,34,'#ac864c');oval(0,0,28,28,'#f4e1af');for(let i=0;i<12;i++){const a=i*Math.PI/6;line([[Math.sin(a)*23,-Math.cos(a)*23],[Math.sin(a)*26,-Math.cos(a)*26]],ink,2);}line([[0,-18],[0,0],[e.hand?16:-14,e.hand?7:9]],ink,3);oval(0,0,3,3,ink);break;
 case 'can':rect(-18,-13,31,30,col);c.beginPath();c.arc(13,-5,15,-Math.PI/2,Math.PI/2);c.strokeStyle=ink;c.lineWidth=5;c.stroke();poly([[-16,0],[-37,-18],[-40,-12],[-19,13]],col);break;
 case 'butterfly':oval(-7,-2,8,13,col);oval(7,-2,8,13,col);line([[0,-11],[0,12]],ink,3);oval(-7,-4,3,5,cream,false);oval(7,-4,3,5,cream,false);break;
 case 'lantern':line([[0,-30],[0,-17]],ink);oval(0,0,18,23,col);for(let i=-1;i<=1;i++)line([[i*9,-17],[i*9,17]],'#f0cb8d77');rect(-10,-25,20,6,ink);rect(-10,20,20,5,ink);line([[0,25],[0,34]],gold,3);break;
 case 'cat':oval(0,0,14,9,col);oval(-10,-12,9,9,col);poly([[-18,-16],[-18,-28],[-9,-19],[-4,-28],[-3,-16]],col);line([[12,1],[24,-5],[23,-18]],col,6);oval(-13,-13,1,2,ink,false);oval(-7,-13,1,2,ink,false);break;
 case 'bowl':c.beginPath();c.arc(0,0,9,0,Math.PI);c.fillStyle=col;c.fill();c.strokeStyle=ink;c.stroke();line([[-4,-3],[8,-12]],cream);break;
 case 'pine':rect(-5,-10,10,28,'#6c6754');for(let j=0;j<3;j++){poly([[-29+j*6,0-j*22],[0,-48-j*22],[29-j*6,-j*22]],'#3a6a65');poly([[-23+j*6,-8-j*22],[0,-48-j*22],[23-j*6,-8-j*22],[0,-19-j*22]],'#e2e9d9');}break;
 case 'dome':rect(-61,0,122,57,'#bdc5b4');c.beginPath();c.arc(0,0,63,Math.PI,0);c.fillStyle='#c6cfbe';c.fill();c.strokeStyle=ink;c.stroke();poly([[-7,-61],[13,-61],[23,0],[1,0]],'#4b7076');line([[-67,3],[67,3]],ink,5);rect(-13,22,26,35,'#46656b');break;
 case 'telescope':c.rotate(-.45);rect(-27,-8,56,16,col);rect(23,-12,11,24,'#35565b');line([[-8,10],[-20,33]],ink,4);break;
 case 'lift':line([[-320,-17],[320,14]],ink,3);line([[-280,-20],[-280,132]],ink,6);line([[250,12],[250,150]],ink,6);break;
 case 'chair':line([[0,-16],[0,15],[19,15],[19,24]],ink,3);rect(-9,22,35,7,'#b58b60');break;
 case 'snowman':oval(0,10,22,25,'#f7f1d8');oval(0,-21,16,17,'#f7f1d8');rect(-16,-43,32,18,e.hat);rect(-22,-28,44,5,e.hat);poly([[1,-22],[22,-18],[1,-16]],'#c57f49');for(let j=0;j<3;j++)oval(0,j*9,2,2,ink,false);line([[-20,0],[-34,-16]],ink,3);break;
 case 'sled':line([[-38,13],[32,13],[42,4]],ink,4);line([[-26,10],[-24,-4]],ink);line([[23,10],[23,-4]],ink);rect(-34,-10,65,10,col);for(let i=0;i<5;i++)line([[-28+i*12,-9],[-28+i*12,-1]],cream,1);break;
 }
 c.restore();
 }
 g=c.createRadialGradient(300,280,180,300,300,430);g.addColorStop(0,'#102e3300');g.addColorStop(1,'#102e3338');rect(0,0,600,600,g,false);c.restore();
}
export function marker(c,x,y){c.save();c.lineWidth=8;c.strokeStyle='#173b40';c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.stroke();c.lineWidth=4;c.strokeStyle='#ffe1a1';c.stroke();c.fillStyle='#efc26d';c.beginPath();c.arc(x+19,y+19,10,0,Math.PI*2);c.fill();c.strokeStyle='#173b40';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(x+14,y+19);c.lineTo(x+18,y+23);c.lineTo(x+24,y+15);c.stroke();c.restore();}
