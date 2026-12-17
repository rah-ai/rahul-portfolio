import {dress} from './looks.js?v=night7'
import {playground} from './gravity.js?v=night7'
import {vault} from './vault.js?v=night7'

export function modes({games,music,projects,colors,index,say,go}){
 const $=s=>document.querySelector(s)
 document.body.insertAdjacentHTML('beforeend',`
 <dialog id="modes" class="lab" aria-label="Playground">
 <div class="labTop">RM / Playground<button aria-label="Close playground">×</button></div>
 <button class="option" id="gravity"><b>Gravity mode</b><span>Throw the archive into orbit ↗</span></button>
 <button class="option" id="boss"><b>Signal Vault</b><span></span></button>
 <div id="disks"></div>
 <button class="option" id="secret"><b>After hours</b><span>Tap the RM logo three times to reveal</span></button>
 </dialog>
 <dialog id="field" class="lab" aria-label="Gravity mode">
 <div class="labTop">Gravity mode<button aria-label="Exit gravity">×</button></div>
 <canvas aria-label="Drag and throw objects, or tap empty space to launch"></canvas>
 <div class="tools"><button id="reverse">Gravity ↓</button><button id="scatter">Launch</button><button id="arrange">Reset</button></div>
 <div class="hint">Drag to throw · Tap empty space to launch</div>
 </dialog>
 <dialog id="vault" class="lab" aria-label="Signal Vault">
 <div class="labTop">Signal Vault<button aria-label="Exit challenge">×</button></div>
 <h2 id="stage"></h2><div id="prompt" role="status"></div>
 <div id="signals">${projects.slice(2,6).map(([name],j)=>'<button style="--tone:'+colors[j+2]+'">'+(j+1)+' · '+name+'</button>').join('')}</div>
 <button id="watch">Start challenge</button>
 </dialog>`)
 const menu=$('#modes'),field=$('#field'),original=colors.slice()
 const launch=playground(field,music,projects,colors,index)
 let night=false,found=false,taps=0,stamp=0
 try{found=!!localStorage.getItem('rm-after-hours')}catch{}
 function toggle(value){
  night=value;found=true
  try{localStorage.setItem('rm-after-hours','1')}catch{}
  document.body.classList.toggle('night',night);dress(night)
  colors.forEach((_,i)=>colors[i]=night?['#59f9fe','#ff73dc','#c79bff'][i%3]:original[i])
  $('main').style.setProperty('--accent',colors[index()])
  say(night?'Midnight unlocked!':'Back to the archive!');music.play(night?'clear':'close')
 }
 const challenge=vault($('#vault'),music,()=>toggle(true))
 const wins=()=>[2,3,4,5].filter(games.done).length
 document.addEventListener('vault',()=>{if(wins()===4)challenge()})
 $('#home').onclick=()=>{
  const now=performance.now();taps=now-stamp<750?taps+1:1;stamp=now
  if(taps===3){taps=0;toggle(!night)}else if(taps===1)go(0)
 }
 $('#modesBtn').onclick=()=>{
  const count=wins()
  $('#boss').disabled=count!==4;$('#boss span').textContent=count===4?'All disks collected · Start challenge ↗':count+' / 4 disks · Win each game below to unlock'
  $('#secret').disabled=!found
  if(found){$('#secret b').textContent=night?'Return to classic':'Midnight mode';$('#secret span').textContent=night?'Restore the original colours':'Neon skyline and alternate crew outfits'}
  $('#disks').replaceChildren()
  for(let i=2;i<6;i++){
   const b=document.createElement('button')
   b.textContent=(games.done(i)?'✓ ':'')+projects[i][0]
   b.onclick=()=>{menu.close();go(i);games.start(i)}
   $('#disks').append(b)
  }
  menu.showModal();music.play('index')
 }
 $('#gravity').onclick=()=>{menu.close();launch();music.play('open',3)}
 $('#boss').onclick=()=>{menu.close();if(wins()===4)challenge()}
 $('#secret').onclick=()=>{menu.close();toggle(!night)}
 document.querySelectorAll('.lab').forEach(d=>{d.querySelector('.labTop button').onclick=()=>d.close()})
 return {field,sky(c,w,h,t,mobile,x){
  if(!night)return
  c.save()
  const y=h*(mobile?.42:.76),r=Math.min(h,w)*.145
  c.translate(x,y)
  const g=c.createLinearGradient(0,-2.1*r,0,-.1*r)
  g.addColorStop(0,'#7bfaff');g.addColorStop(1,'#ff33aa')
  c.save();c.globalAlpha*=.48;c.fillStyle=g;c.beginPath();c.arc(0,-1.14*r,r,0,7);c.clip()
  for(let j=0;j<22;j++)c.fillRect(-r,-2.14*r+j*r/11,2*r,r/11*(1-j*.037))
  c.restore()
  for(let layer=0;layer<2;layer++){
   const width=Math.max(16,w/44),speed=t*(4+layer*5)
   for(let j=0;j<Math.ceil(w*2/width)+2;j++){
    const k=j-Math.floor(speed/width),left=j*width-w+speed%width
    const high=r*(.24+.68*Math.abs(Math.sin(k*73.26+layer)))/(1+layer*.65)
    c.fillStyle=layer?'#090822':'#25144a';c.fillRect(left,-high,width+1,high)
    c.fillStyle=layer?'#5cfbffa0':'#ff58ce88';c.fillRect(left,-high,width-2,1)
    for(let n=7;n<high;n+=7)if(Math.cos(k*n+layer)>0)c.fillRect(left+4,-n,3,2)
   }
  }
  c.restore()
 }}
}
