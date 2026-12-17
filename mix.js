import {disk} from './disk.js?v=night7'
const $=q=>document.querySelector(q)
const base=['10001010','10001000','00100010','01010101']
const bonus=['11010011','10010110','01011010','10111011']
const voices=['Chime','Kick','Bass','Keys']
const sr=24000,tau=Math.PI*2
// Generate one seamless loop. The player and WAV encoder share the same samples.
export function synth(pattern,muted,bpm){
 const step=Math.round(sr*30/bpm),buf=new Float32Array(step*8)
 for(let v=0;v<4;v++)if(!muted[v])for(let b=0;b<8;b++){
 if(pattern[v][b]!=='1')continue
 let hz=[523.25,659.25,783.99,880,659.25,523.25,440,392][b]
 for(let j=0;j<sr*.65;j++){
 let t=j/sr,a=tau*t*hz,fade=Math.min(1,t*250)*Math.min(1,(.65-t)*30)
 let value=v===0?.16*Math.exp(-7*t)*(Math.sin(a)+.3*Math.sin(a*2.01)):
 v===1?.44*Math.exp(-13*t)*Math.sin(tau*(49*t+2.4*(1-Math.exp(-40*t)))):
 v===2?.24*Math.exp(-7*t)*Math.sin(tau*t*(b<4?65.406:55)):
 .12*Math.exp(-10*t)*(Math.sin(a/2)+.45*Math.sin(a*.75))
 buf[(step*b+j)%buf.length]+=value*fade
 }
 }
 return buf
}
export function wav(buf){
 const data=new ArrayBuffer(44+buf.length*2),view=new DataView(data)
 function str(i,s){for(let j=0;j<s.length;j++)view.setUint8(i+j,s.charCodeAt(j))}
 const u32=(i,v)=>view.setUint32(i,v,true),u16=(i,v)=>view.setUint16(i,v,true)
 str(0,'RIFF');u32(4,data.byteLength-8);str(8,'WAVEfmt ');u32(16,16);u16(20,1);u16(22,1);u32(24,sr);u32(28,sr*2);u16(32,2);u16(34,16);str(36,'data');u32(40,buf.length*2)
 buf.forEach((x,i)=>view.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,x))*32767),true))
 return data
}
export function install({games,go,projects,colors,current,reduce,music}){
 const dlg=$('#mix'),pads=$('#pads'),rack=$('#rack'),msg=$('#mixMsg'),tempo=$('#bpm')
 let pattern=base.slice(),muted=[false,false,false,false],ctx,source,epoch=0,step=-1,playing=false
 const pics=[]
 const data=()=>synth(pattern,muted,+tempo.value)
 const key='rm.mix.1'
 try{
 const old=JSON.parse(localStorage.getItem(key))
 if(old?.p?.length===4&&old.p.every(s=>/^[01]{8}$/.test(s))&&old.m?.length===4&&old.m.every(a=>typeof a==='boolean')){
 pattern=old.p;muted=old.m;tempo.value=old.t
 }
 }catch{}
 function save(){try{localStorage.setItem(key,JSON.stringify({p:pattern,m:muted,t:tempo.value}))}catch{}}
 function pause(){
 if(source){source.stop();source.disconnect();source=null}
 playing=false;$('#listen').textContent='Play mix';step=-1
 pads.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'))
 }
 function play(keep=false){
 ctx??=new AudioContext();ctx.resume()
 let pct=source&&keep?((ctx.currentTime-epoch)/source.buffer.duration)%1:0
 pause()
 let samples=data(),buf=ctx.createBuffer(1,samples.length,sr);buf.copyToChannel(samples,0)
 source=ctx.createBufferSource();source.buffer=buf;source.loop=true;source.connect(ctx.destination)
 epoch=ctx.currentTime-pct*buf.duration;source.start(0,pct*buf.duration);playing=true
 $('#listen').textContent='Stop mix'
 }
 function refresh(){
 $('#rate').textContent=tempo.value+' BPM'
 for(let r=0;r<4;r++){
 const row=pads.children[r],disc=rack.children[r]
 disc.querySelector('button').setAttribute('aria-pressed',!muted[r])
 disc.classList.toggle('muted',muted[r]);row.classList.toggle('muted',muted[r])
 row.querySelectorAll('button').forEach((el,b)=>el.setAttribute('aria-pressed',pattern[r][b]==='1'))
 const alt=disc.querySelector('.alt')
 alt.textContent=!games.done(r+2)?'Play to unlock':pattern[r]===bonus[r]?'Use original':'Use bonus'
 }
 let silent=pattern.every((p,r)=>muted[r]||!p.includes('1'))
 $('#bounce').disabled=silent;$('#listen').disabled=silent
 msg.textContent=silent?'Switch on a disk and at least one beat to hear the mix.':''
 if(silent)pause()
 else if(playing)play(true)
 save()
 }
 function build(){
 rack.replaceChildren();pads.replaceChildren()
 for(let r=0;r<4;r++){
 const name=projects[r+2][0],tone=colors[r+2]
 let disc=document.createElement('div');disc.style.setProperty('--col',tone)
 disc.innerHTML='<button aria-label="'+name+' '+voices[r]+'"><span class="media"></span>'+name+'</button><button class="alt"></button>'
 if(!pics[r]){
 const canvas=disk(name,r+1,[tone,tone,'#19171c']),c=canvas.getContext('2d')
 let g=c.createLinearGradient(262,0,790,210)
 ;['#989ba3','#fffcf4','#999ba0','#dbdce0'].forEach((a,i)=>g.addColorStop(i/3,a))
 c.fillStyle=g;c.fillRect(280,0,540,351);c.fillStyle='#252426';c.fillRect(645,28,119,292);pics.push(canvas)
 }
 disc.querySelector('.media').append(pics[r]);rack.append(disc)
 disc.firstChild.onclick=()=>{muted[r]=!muted[r];refresh()}
 disc.lastChild.onclick=()=>{
 if(!games.done(r+2)){dlg.close();go(r+2);return}
 pattern[r]=pattern[r]===bonus[r]?base[r]:bonus[r];muted[r]=false;refresh()
 }
 const row=document.createElement('div');row.style.setProperty('--col',tone);row.innerHTML='<span>'+voices[r]+'</span>'
 for(let b=0;b<8;b++){
 const pad=document.createElement('button');pad.ariaLabel=voices[r]+' beat '+(b+1);pad.dataset.step=b
 pad.onclick=()=>{const p=pattern[r];pattern[r]=p.slice(0,b)+(p[b]==='1'?'0':'1')+p.slice(b+1);muted[r]=false;refresh()}
 row.append(pad)
 }
 pads.append(row)
 }
 refresh()
 }
 $('#listen').onclick=()=>playing?pause():play()
 $('#resetMix').onclick=()=>{muted.fill(false);pattern=base.slice();tempo.value=100;refresh()}
 tempo.oninput=()=>$('#rate').textContent=tempo.value+' BPM';tempo.onchange=refresh
 $('#bounce').onclick=()=>{
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([wav(data())],{type:'audio/wav'}));a.download='RM-archive-'+tempo.value+'bpm.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);msg.textContent='Your eight-step loop is ready.'
 }
 $('#studioBtn').onclick=()=>{build();dlg.showModal();dlg.scrollTop=0;music.play('index')}
 $('#leaveMix').onclick=()=>dlg.close()
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=pause
 let active=false,paused=false,last=0,elapsed=0,destination=0,arrived=false
 const bar=$('#transport')
 function stop(){active=false;bar.hidden=true;document.body.classList.remove('touring')}
 function hold(){if(active){paused=true;$('#pause').textContent='Resume'}}
 $('#tour').onclick=()=>{
 active=true;paused=false;elapsed=0;destination=0;arrived=true;last=performance.now()
 bar.hidden=false;document.body.classList.add('touring');$('#pause').textContent='Pause';$('#pause').focus({preventScroll:true})
 }
 $('#pause').onclick=()=>{if(paused){paused=false;last=performance.now();$('#pause').textContent='Pause'}else hold()}
 $('#end').onclick=stop
 for(const event of ['wheel','touchmove'])window.addEventListener(event,stop,{passive:true})
 document.addEventListener('click',e=>{if(active&&!bar.contains(e.target)&&!e.target.closest('#tour,#sound,#guide'))stop()},true)
 window.addEventListener('keydown',e=>{if(['Escape','ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End','PageUp','PageDown'].includes(e.key))stop()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){hold();pause()}})
 return {update(t,pos){
 if(playing){
 const b=Math.floor((ctx.currentTime-epoch)/source.buffer.duration*8)%8
 if(b!==step){step=b;pads.querySelectorAll('button').forEach(el=>el.classList.toggle('playing',+el.dataset.step===b))}
 }
 if(!active||paused)return
 const delta=Math.max(0,Math.min(140,t-last));last=t
 if(!arrived){arrived=Math.abs(pos-destination)<.035;return}
 elapsed+=delta
 const duration=destination===0?2500:destination===12?5600:5650
 $('#elapsed').value=(destination+elapsed/duration)/projects.length
 if(elapsed>=duration){
 if(current()===projects.length-1){stop();return}
 elapsed=0;arrived=false;go(++destination)
 }
 }}
}
