// Synthesized sounds; the audio graph is only created after a genuine gesture.
export function createAudio(silent=false){let ctx=null,muted=false;return {
 get muted(){return muted;},toggle(){muted=!muted;return muted;},
 play(kind){if(silent||muted)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();const notes={find:[523,659,784],wrong:[120,80],hint:[660,880,990,1320],complete:[523,659,784,1046,1318],click:[440]}[kind]||[440];notes.forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.09;o.type=kind==='wrong'?'triangle':'sine';o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.23);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.25);});}catch{/* Sound is optional; play remains available. */}}
 };}
