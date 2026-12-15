import {makeScenes} from './scenes.js';
import {LEVELS,TITLES} from './config.js';
import {paintScene,marker} from './paint.js';
import {createAudio} from './audio.js';
import {stageShot} from './shots.js';
export function createGame(seed,shot){
 const scenes=makeScenes(seed),$=id=>document.getElementById(id),canvases=[$('left'),$('right')],audio=createAudio(!!shot);
 const state={scene:0,level:'Classic',screen:'title',found:[],elapsed:0,score:0,streak:0,mistakes:0,hints:3,lens:false,pointer:null,cursor:{x:300,y:300},keyboard:false,hint:null,wrong:null};
 const totalDetails=scenes.reduce((n,s)=>n+s.elements.length,0),totalDiff=scenes.reduce((n,s)=>n+s.differences.length,0);
 const scale=`${scenes.length} scenes · ${totalDetails} drawn details · ${totalDiff} differences in all · ${Object.keys(LEVELS).length} difficulties`;
 $('scale').textContent=scale;document.querySelector('.overlay-scale').textContent=scale;
 const bases=canvases.map(()=>{const c=document.createElement('canvas');c.width=c.height=600;return c;});
 const scene=()=>scenes[state.scene],count=()=>LEVELS[state.level],active=()=>scene().differences.slice(0,count());
 const time=()=>`${String(Math.floor(state.elapsed/60)).padStart(2,'0')}:${String(Math.floor(state.elapsed%60)).padStart(2,'0')}`;
 const key=()=>`brass-quay.best.${state.scene}.${state.level}`;
 function best(){if(shot)return 0;try{return Number(localStorage.getItem(key()))||0;}catch{return 0;}}
 function cache(){bases.forEach((c,i)=>paintScene(c.getContext('2d'),scene(),!!i,count()));}
 function hud(){
 $('scene-name').textContent=scene().name;$('remaining').textContent=count()-state.found.length;$('score').textContent=state.score;$('timer').textContent=time();$('streak').textContent=`STREAK ×${1+Math.floor(state.streak/3)} · ${state.mistakes} mistakes`;
 $('hint').textContent=`Hint · ${state.hints}`;$('hint').disabled=state.hints===0||state.screen!=='play';$('lens').classList.toggle('active',state.lens);$('lens').setAttribute('aria-pressed',String(state.lens));$('mute').textContent=audio.muted?'Sound off':'Sound on';
 $('dots').replaceChildren(...Array.from({length:count()},(_,i)=>{const d=document.createElement('i');d.className='dot'+(i<state.found.length?' yes':'');return d;}));
 document.querySelector('.detail-count').textContent=`${scene().elements.length} drawn details`;
 $('record').textContent=`${state.level} · Best in this scene: ${best()} · Hints cost 60 points. Misclicks cost 35. Completion adds a time bonus.`;
 $('found-list').replaceChildren(document.createTextNode('FIELD NOTES '));
 if(!state.found.length){const n=document.createElement('span');n.textContent='Find a difference to begin your collection.';$('found-list').append(n);}
 else for(const id of state.found){const n=document.createElement('span');n.className='note';n.textContent='✓ '+scene().differences[id].label;$('found-list').append(n);}
 $('difficulty').value=state.level;$('start-difficulty').value=state.level;$('start-scene').value=state.scene;
 [...$('tabs').children].forEach((b,i)=>{b.classList.toggle('active',i===state.scene);b.setAttribute('aria-pressed',String(i===state.scene));});
 $('overlay').hidden=state.screen!=='title';$('complete').hidden=state.screen!=='complete';
 }
 function reset(index=state.scene,level=state.level,screen='play'){
 Object.assign(state,{scene:index,level,screen,found:[],elapsed:0,score:0,streak:0,mistakes:0,hints:3,hint:null,wrong:null,keyboard:false,pointer:null});cache();hud();draw();
 }
 function start(){audio.play('click');reset(state.scene,state.level);}
 function finish(){
 state.score+=Math.max(100,900-Math.floor(state.elapsed)*2);state.screen='complete';
 if(!shot)try{localStorage.setItem(key(),String(Math.max(best(),state.score)));}catch{/* Private browsing still plays. */}
 const stars=state.mistakes===0&&state.hints===3?3:state.mistakes<4?2:1;
 $('stars').textContent='★'.repeat(stars)+'☆'.repeat(3-stars);$('summary').textContent=`${scene().name} · ${time()} · ${state.mistakes} mistakes · ${state.score} points`;
 $('next').textContent=state.scene===3?'Back to the quay →':'Next scene →';audio.play('complete');
 }
 function mark(x,y){
 if(state.screen!=='play')return;
 // Both the original and moved position count. Repeated finds are harmless.
 const hits=active().filter(d=>Math.hypot(x-d.x,y-d.y)<=d.r||Math.hypot(x-(d.change.x??d.x),y-(d.change.y??d.y))<=d.r);
 const d=hits.find(d=>!state.found.includes(d.id));
 if(d){state.found.push(d.id);state.streak++;state.score+=100*(1+Math.floor(state.streak/3));state.hint=null;audio.play('find');if(state.found.length===count())finish();}
 else if(!hits.length){state.mistakes++;state.streak=0;state.score=Math.max(0,state.score-35);state.wrong={x,y,until:performance.now()+650};audio.play('wrong');$('pictures').classList.remove('shake');void $('pictures').offsetWidth;$('pictures').classList.add('shake');}
 hud();draw();
 }
 function hint(){if(state.screen!=='play'||!state.hints)return;const d=active().find(d=>!state.found.includes(d.id));if(!d)return;state.hints--;state.score=Math.max(0,state.score-60);state.hint={x:d.x<300?150:450,y:d.y<300?150:450,until:performance.now()+4500};audio.play('hint');hud();draw();}
 function lens(){state.lens=!state.lens;audio.play('click');hud();draw();}
 function mute(){audio.toggle();hud();}
 function draw(now=0){
 canvases.forEach((canvas,i)=>{
 const c=canvas.getContext('2d');c.clearRect(0,0,600,600);c.drawImage(bases[i],0,0);
 if(state.hint&&(shot||state.hint.until>now)){c.save();c.strokeStyle='#ffe0a0';c.lineWidth=5;c.globalAlpha=.65+(shot?0:Math.sin(now/160)*.25);c.setLineDash([15,12]);c.beginPath();c.arc(state.hint.x,state.hint.y,135,0,Math.PI*2);c.stroke();c.restore();}
 for(const id of state.found){const d=scene().differences[id];marker(c,d.x,d.y);}
 if(state.wrong&&state.wrong.until>now){const {x,y}=state.wrong;c.save();c.globalAlpha=Math.min(1,(state.wrong.until-now)/300);c.strokeStyle='#ef7e66';c.lineWidth=6;c.beginPath();c.moveTo(x-10,y-10);c.lineTo(x+10,y+10);c.moveTo(x+10,y-10);c.lineTo(x-10,y+10);c.stroke();c.restore();}
 if(state.keyboard){const {x,y}=state.cursor;c.save();c.globalAlpha=i?.45:1;c.strokeStyle='#fff5cc';c.lineWidth=2;c.beginPath();c.arc(x,y,12,0,Math.PI*2);c.moveTo(x-20,y);c.lineTo(x+20,y);c.moveTo(x,y-20);c.lineTo(x,y+20);c.stroke();c.restore();}
 const pt=state.pointer||(state.keyboard?{...state.cursor,panel:0}:null);
 if(state.lens&&pt&&pt.panel===i){const {x,y}=pt,r=67;c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();c.drawImage(bases[i],x-r/1.8,y-r/1.8,2*r/1.8,2*r/1.8,x-r,y-r,2*r,2*r);c.restore();c.strokeStyle='#193e43';c.lineWidth=9;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();c.strokeStyle='#f4d08c';c.lineWidth=4;c.stroke();}
 });
 }
 TITLES.forEach((name,i)=>{const b=document.createElement('button');b.textContent=`${i+1} ${['Quay','Conservatory','Lantern Row','Observatory'][i]}`;b.title=name;b.onclick=()=>{audio.play('click');reset(i,state.level,state.screen==='title'?'title':'play');};$('tabs').append(b);const o=document.createElement('option');o.value=i;o.textContent=name;$('start-scene').append(o);});
 $('start').onclick=start;$('hint').onclick=hint;$('lens').onclick=lens;$('mute').onclick=mute;$('restart').onclick=()=>reset();$('next').onclick=()=>reset((state.scene+1)%scenes.length);$('again').onclick=()=>reset();
 $('difficulty').onchange=e=>reset(state.scene,e.target.value,state.screen==='title'?'title':'play');$('start-difficulty').onchange=e=>reset(state.scene,e.target.value,'title');$('start-scene').onchange=e=>reset(Number(e.target.value),state.level,'title');
 canvases.forEach((canvas,i)=>{
 const position=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*600/r.height,panel:i};};
 canvas.onpointerdown=e=>{state.pointer=position(e);state.keyboard=false;mark(state.pointer.x,state.pointer.y);};canvas.onpointermove=e=>{state.pointer=position(e);state.keyboard=false;draw(performance.now());};canvas.onpointerleave=()=>{state.pointer=null;draw(performance.now());};
 });
 window.addEventListener('keydown',e=>{
 if(e.target instanceof HTMLSelectElement)return;
 const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown','a','w','s','d'].includes(k)){e.preventDefault();if(state.screen!=='play')return;state.keyboard=true;state.pointer=null;const step=e.shiftKey?4:12;state.cursor.x=Math.max(12,Math.min(588,state.cursor.x+(['arrowleft','a'].includes(k)?-step:['arrowright','d'].includes(k)?step:0)));state.cursor.y=Math.max(12,Math.min(588,state.cursor.y+(['arrowup','w'].includes(k)?-step:['arrowdown','s'].includes(k)?step:0)));draw(performance.now());return;}
 if(k==='enter'||k===' '){if(e.target instanceof HTMLButtonElement)return;e.preventDefault();if(state.screen==='title')start();else if(state.screen==='complete')reset((state.scene+1)%4);else mark(state.cursor.x,state.cursor.y);}
 else if(k==='h')hint();else if(k==='l')lens();else if(k==='m')mute();else if(k==='r')reset();else if('1234'.includes(k)&&k.length===1)reset(Number(k)-1,state.level,state.screen==='title'?'title':'play');
 });
 if(shot)stageShot(shot,state);cache();hud();draw();
 // Deep-copy snapshots for browser checks. No mutation endpoint or executable input.
 Object.defineProperty(window,'__quay',{get:()=>JSON.parse(JSON.stringify({state,differences:active(),counts:{scenes:scenes.length,details:totalDetails,differences:totalDiff},sceneCounts:scenes.map(s=>s.elements.length)}))});
 let last=performance.now(),displaySecond=-1;
 function frame(now){const dt=(now-last)/1000;last=now;if(state.screen==='play'&&!document.hidden){state.elapsed+=Math.min(dt,1);if(Math.floor(state.elapsed)!==displaySecond){displaySecond=Math.floor(state.elapsed);$('timer').textContent=time();}}draw(now);requestAnimationFrame(frame);}
 if(!shot)requestAnimationFrame(frame);else requestAnimationFrame(()=>{draw();window.__shotReady=true;});
 return {state};
}
