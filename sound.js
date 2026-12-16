// A small, sample-free instrument built around a five-note scale.
export function instrument(){
 let ctx,bus,noise,enabled=false,last=-1000
 function start(){
 ctx=new AudioContext()
 bus=ctx.createGain();bus.gain.value=.45
 let limit=ctx.createDynamicsCompressor();limit.threshold.value=-17;limit.ratio.value=5
 bus.connect(limit).connect(ctx.destination)
 let echo=ctx.createDelay(),wet=ctx.createGain(),low=ctx.createBiquadFilter()
 echo.delayTime.value=.135;wet.gain.value=.16;low.frequency.value=2100
 bus.connect(echo).connect(low).connect(wet).connect(limit)
 noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.2),ctx.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 }
 function play(kind,n=0){
 if(!enabled)return
 const t=ctx.currentTime+.012
 const notes=[261.63,293.66,329.63,392,440,523.25,587.33,659.26,783.99,880,1046.5]
 function note(hz,delay,duration,vol=.14,type='sine',to=hz){
 const at=t+delay,o=ctx.createOscillator(),env=ctx.createGain()
 o.type=type;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(to,at+duration*.64)
 env.gain.setValueAtTime(.00001,at);env.gain.exponentialRampToValueAtTime(vol,at+.009);env.gain.exponentialRampToValueAtTime(.00001,at+duration)
 o.connect(env).connect(bus);o.start(at);o.stop(at+duration+.01)
 }
 function click(hz,delay=0,duration=.06,volume=.15){
 let at=t+delay,o=ctx.createBufferSource(),f=ctx.createBiquadFilter(),env=ctx.createGain()
 o.buffer=noise;f.type='bandpass';f.frequency.value=hz;f.Q.value=1.7
 env.gain.setValueAtTime(volume,at);env.gain.exponentialRampToValueAtTime(.00001,at+duration)
 o.connect(f).connect(env).connect(bus);o.start(at);o.stop(at+duration)
 }
 function melody(arr,spacing=.079){arr.forEach((j,i)=>{note(notes[j],i*spacing,.51,.17);note(notes[j]*2.003,i*spacing,.22,.035)})}
 switch(kind){
 case 'on':melody([0,3,5,7]);break
 case 'off':note(440,0,.16,.11,'sine',260);break
 case 'point':melody([3+n,5+n],.06);break
 case 'retry':note(210,0,.21,.1,'triangle',155);break
 case 'clear':melody([0,3,5,7,8,10],.085);break
 case 'hello':melody([[5,7,9,8],[3,5,7],[7,5,8],[5,8,10]][n%4],.094);break
 case 'open':
 if(n===2){click(4400);note(1318.51,0,.61,.092);note(1975.53,.062,.63,.063);note(987.77,.11,.43,.08);break}
 if(n===3){for(let i=0;i<6;i++)click(420+i*170,i*.034,.13,.11);note(90,0,.52,.19,'triangle',330);break}
 if(n===4){melody([0,4,7,9],.057);break}
 if(n===5){for(let i=0;i<4;i++){click(2600,i*.043);note(notes[i+3],i*.043,.105,.075,'triangle')}break}
 click(1000);click(3400,.05);note(190,0,.19,.22,'triangle',84);melody([n%4,5+n%4]);break
 case 'close':click(1100);note(360,0,.18,.13,'triangle',160);break
 case 'index':for(let i=0;i<4;i++)click(750+i*460,i*.036);note(392,.065,.27);break
 case 'contact':melody([4,6,8]);break
 case 'drag':click(640,0,.09,.12);note(110,0,.14,.11,'triangle',70);break
 case 'copy':melody([7,10],.055);break
 case 'down':case 'up':
 if(t-last<.17)return;last=t
 let hz=notes[n%5];note(kind==='up'?hz*1.5:hz,0,.26,.09,'sine',kind==='up'?hz:hz*1.5);click(650,0,.15,.08);break
 }
 }
 return {play,toggle(){
 if(!ctx)start()
 ctx.resume()
 if(enabled){play('off');enabled=false}else{enabled=true;play('on')}
 return enabled
 }}
}
