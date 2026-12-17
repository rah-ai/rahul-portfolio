export function vault(d,music,unlock){
 const q=s=>d.querySelector(s),pads=[...d.querySelectorAll('#signals button')]
 const msg=q('#prompt'),start=q('#watch'),stage=q('#stage')
 let round,seq,cursor,ready,timer,won
 function light(i){
  pads.forEach((p,j)=>p.classList.toggle('on',j===i))
  if(i>=0)music.play('point',i)
 }
 function show(){
  clearTimeout(timer)
  ready=false;cursor=0;start.disabled=true;light(-1)
  stage.textContent='Round '+round+' / 3'
  let j=0;msg.textContent='Watch the signal…'
  function next(){
   if(!d.open)return
   if(j===seq.length){ready=true;start.disabled=false;start.textContent='Replay signal';msg.textContent='Your turn · 0 / '+seq.length;return}
   const i=seq[j++];light(i);msg.textContent='Watch · '+pads[i].textContent
   timer=setTimeout(()=>{light(-1);timer=setTimeout(next,240)},650)
  }
  timer=setTimeout(next,520)
 }
 function begin(){
  won=false;round=1;seq=[0,1,2,3].sort(()=>Math.random()-.5).slice(0,3);show()
 }
 pads.forEach((p,i)=>p.onclick=()=>{
  if(!ready)return
  clearTimeout(timer);light(i)
  if(i!==seq[cursor]){
   music.play('retry');ready=false;msg.textContent='Try this round again';timer=setTimeout(show,850);return
  }
  cursor++;msg.textContent='Your turn · '+cursor+' / '+seq.length
  timer=setTimeout(()=>light(-1),220)
  if(cursor<seq.length)return
  ready=false
  if(round===3){
   won=true;stage.textContent='Vault open';msg.textContent='Midnight mode unlocked!';music.play('clear')
   start.textContent='Enter midnight';return
  }
  start.disabled=true;round++;seq.push((i+1+Math.floor(Math.random()*3))%4)
  msg.textContent='Signal matched!';timer=setTimeout(show,820)
 })
 start.onclick=()=>{if(won){d.close();unlock()}else if(!round)begin();else show()}
 d.onclose=()=>{clearTimeout(timer);light(-1);ready=false}
 return ()=>{round=0;won=ready=false;start.disabled=false;start.textContent='Start challenge';stage.textContent='Final disk';msg.textContent='Watch the lights, then repeat the sequence.';d.showModal()}
}
