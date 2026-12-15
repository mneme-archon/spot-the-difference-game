// No simulation, clock, audio or random calls: reproducible authored mid-game states.
export function stageShot(name,state){
 state.scene=name==='scene2'?1:name==='scene3'?2:name==='start'?3:0;
 state.level='Classic';state.screen=name==='start'?'title':'play';
 const n=name==='scene2'?3:name==='scene3'?5:name==='start'?0:4;
 state.found=Array.from({length:n},(_,i)=>i);state.elapsed=name==='start'?0:73;state.score=n*125;state.streak=n;state.hints=name==='start'?3:2;
 if(name==='scene3'){state.lens=true;state.pointer={x:465,y:385,panel:1};}
}
