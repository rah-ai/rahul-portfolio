import {guide} from './guide.js?v=night7'
import {looks,current,pin} from './looks.js?v=night7'
export function crew(index,music,say){
 const d=document.createElement('dialog')
 d.id='wardrobe'
 d.setAttribute('aria-label','Mini crew')
 d.innerHTML=`<div class="clTop"><b>RM / MINI CREW</b><button aria-label="Close wardrobe">×</button></div>
 <canvas width="1080" height="730" aria-label="Mini Rahul fitting room"></canvas><img alt="Eight Mini Rahul outfits">
 <div class="clTop"><button id="prior" aria-label="Previous outfit">←</button><div aria-live="polite"><strong></strong><small></small></div><button id="nextFit" aria-label="Next outfit">→</button></div>
 <div id="swatches"></div><div class="clActions"><a id="saveCrew" download="mini-crew.png">Save PNG</a><button id="wear">Wear this</button><button id="autoFit">Match chapter</button><button id="photo">Crew photo</button></div>`
 document.body.append(d)
 const $=s=>d.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d'),mini=guide(c)
 let n=0,group=false,angle=0,drag=null,last=0,frame,pose=0
 const quiet=matchMedia('(prefers-reduced-motion:reduce)')
 function draw(t){
 const time=quiet.matches?0:t/1000,accent=looks[n][3]
 const bg=c.createRadialGradient(540,320,10,540,340,630)
 bg.addColorStop(0,looks[n][2]);bg.addColorStop(1,'#100f15')
 c.fillStyle=bg;c.fillRect(0,0,1080,730)
 c.strokeStyle='#ffffff22';c.lineWidth=2
 c.beginPath()
 for(let i=-13;i<=13;i++){c.moveTo(540+i*40,462);c.lineTo(540+i*155,730)}
 for(let i=0;i<10;i++){c.moveTo(0,462+i*i*4);c.lineTo(1080,462+i*i*4)}
 c.stroke()
 c.textAlign='center';c.font='900 156px Inter';c.fillStyle='#ffffff16';c.fillText(group?'CREW':'RM / 0'+(n+1),540,270)
 c.font='bold 23px Mono';c.fillStyle='#fff3df';c.fillText(group?'THE MINI CREW    /    PORTFOLIO 2026':looks[n][0].toUpperCase()+'    /    '+looks[n][1].toUpperCase(),540,57)
 c.save()
 if(group){
 for(let i=0;i<8;i++){
 let x=160+252*(i%4)
 mini(x,i<4?369:680,265,i*.42,0,i%3===0?.72:0,(540-x)/1300,0,.5,i===6,i)
 }
 }else{
 for(let i=0;i<4;i++){
 c.beginPath();c.ellipse(540,586,242+i*30,45+i*9,0,0,Math.PI*2);c.strokeStyle=accent+(i?'60':'ff');c.stroke()
 }
 mini(540,590,466,time,0,quiet.matches?0:Math.max(0,1-(t-pose)/1650),angle+.27*Math.sin(time),0,.5,false,n)
 c.fillStyle='#fff';c.font='21px Mono';c.fillText('DRAG TO TURN   /   TAP TO WAVE',540,697)
 }
 c.restore()
 }
 function tick(t){if(!d.open||group)return;if(t-last>42){draw(t);last=t}if(!quiet.matches)frame=requestAnimationFrame(tick)}
 function select(i){
 cancelAnimationFrame(frame);n=(i+8)%8;angle=0;pose=performance.now()
 $('strong').textContent=group?'The full crew':looks[n][0]
 $('small').textContent=group?'All eight looks':'0'+(n+1)+' / 08   ·   '+looks[n][1]
 for(const b of $('#swatches').children)b.setAttribute('aria-pressed',+b.value===n)

 $('#photo').textContent=group?'Back':'Crew photo'
 d.classList.toggle('group',group)
 draw(pose)
 if(group){
 const photo=canvas.toDataURL('image/png')
 $('img').src=photo;$('#saveCrew').href=photo
 }
 if(!group&&!quiet.matches)frame=requestAnimationFrame(tick)
 }
 looks.forEach(([label,,base,trim],i)=>{
 const b=document.createElement('button');b.value=i;b.title=label;b.ariaLabel=label
 b.style.background='linear-gradient(125deg,'+base+' 55%,'+trim+' 56%)'
 b.onclick=()=>{select(i);music.play('drag',i)};$('#swatches').append(b)
 })
 $('#prior').onclick=()=>select(n-1);$('#nextFit').onclick=()=>select(n+1)
 d.onkeydown=e=>{if(!group&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(n+(e.key==='ArrowRight'?1:-1))}}
 $('#photo').onclick=()=>{group=!group;select(n);music.play('open',n)}
 $('#wear').onclick=()=>{
 pin(n);d.close();say(looks[n][0]+' mode!');music.play('hello',n%4)
 }
 $('#autoFit').onclick=()=>{pin(null);d.close();say('Ready for each chapter!');music.play('close')}
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag===null||group)return;angle=Math.max(-2.6,Math.min(2.6,angle+(e.clientX-drag)*7/canvas.clientWidth));drag=e.clientX;if(quiet.matches)draw(performance.now())}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 canvas.onclick=()=>{if(!group){pose=performance.now();music.play('hello',n%4)}}
 $('.clTop button').onclick=()=>d.close()
 d.onclose=()=>cancelAnimationFrame(frame)
 document.querySelector('#closet').onclick=()=>{group=false
 Array.from($('#swatches').children).forEach((b,i)=>{
 const [label,,base,trim]=looks[i]
 b.title=label;b.ariaLabel=label;b.style.background='linear-gradient(125deg,'+base+' 55%,'+trim+' 56%)'
 })
 d.showModal();select(current(index()));music.play('open',n)}
}
