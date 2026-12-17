import {current} from './looks.js?v=night7'
import {guide} from './guide.js?v=night7'
const titles=['Spot the overlap','Signal watch','Route the work','Prompt lab']
const help=[
 'Pick the same company in both funds. Find all three pairs.',
 'Tap the sensor with the tall spike. The other two have a steady rhythm.',
 'Pick the agent that can handle the task on screen.',
 'Pick the edit that makes the prompt more precise.'
]
const insight=[
 'PAISA checks holdings across funds to reveal when two investments contain the same companies.',
 'Harbinger looks for unusual patterns in sensor data, then combines them with images and machine logs.',
 'CogniFloe maps tasks and their dependencies to suggest where agents can help.',
 'PARINAMA AI scores prompt revisions and keeps a history of what improved.'
]
const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const paths=[
 'M12 2 22 19H2Z M8 16h8l-4-7Z','M2 5h20v5H2zm0 9h20v5H2Z','M12 1 23 12 12 23 1 12Z M12 7l-5 5 5 5 5-5Z','M4 3h7v7H4zm10 0h7v7h-7zM4 13h7v7H4zm10 0h7v7h-7Z','M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8Z',
 'M4 2h11l5 5v15H4ZM7 8v2h7V8zm0 5v2h10v-2zm0 4v2h7v-2Z','M12 1 21 5v6q0 7-9 12-9-5-9-12V5ZM6 12l5 5 7-8-2-2-5 6-3-3Z','M2 3h20v15H10l-6 5v-5H2ZM6 8v2h12V8zm0 5v2h8v-2Z'
]
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+paths[i]+'"/></svg>'
const tasks=[['Read the total on an invoice.','Read the customer name on a form.'],['Check whether the amount exceeds the limit.','Check if an order meets the return policy.'],['Send a confirmation to the customer.','Notify the manager about the delay.']]
const prompts=[
 ['Summarise this report','Who will read it?',['For a first-time investor','For anyone'],['For a new teammate','For people']],
 ['','What should the answer cover?',['List the two biggest risks','Mention some things'],['Explain the main finding','Make it interesting']],
 ['','Choose a measurable format.',['Use three bullet points','Keep it nice'],['Use fewer than 60 words','Write a good answer']]
]
export function arcade(music,open,go,projects,colors){
 const $=s=>document.querySelector(s),dlg=$('#arcade'),board=$('#board'),advice=$('#advice'),advance=$('#advance')
 const ctx=$('#player').getContext('2d'),mini=guide(ctx),key='rm-arcade-v1'
 let cleared=new Set()
 try{cleared=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>[2,3,4,5].includes(i)))}catch{}
 let i,k,score,found,choice,funds,correct,sequence,prompt,locked,clock
 const done=id=>cleared.has(id)
 function coach(msg,win=false){
 advice.textContent=msg
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,128,128)
 mini(64,232,230,1.2,0,win?.94:0,.24,0,0,false,current(i))
 }
 function meter(){
 $('#mission').textContent=score===3?'Challenge complete':(k===0?'Pairs matched':'Progress')+'  '+score+' / 3'
 $('#lights').innerHTML=Array.from({length:3},(_,j)=>'<span class="'+(j<score?'lit':'')+'"></span>').join('')
 }
 function finish(){
 cleared.add(i);try{localStorage.setItem(key,JSON.stringify([...cleared]))}catch{}
 $('#play span').textContent='Play again'
 document.dispatchEvent(new CustomEvent('diskwon',{detail:i}))
 coach(cleared.size===4?'All four disks collected! Signal Vault unlocked.':'Nicely done! You earned the '+projects[i][0]+' disk and a new beat.',true)
 board.innerHTML='<div class="win"><svg viewBox="0 0 80 80" aria-hidden="true"><path fill="currentColor" d="M4 4h60l12 12v60H4z"/><path fill="#242329" d="M19 4h37v25H19zM13 38h54v34H13z"/><path fill="#fff9ed" d="M44 7h7v17h-7zM19 44h42v23H19z"/><path fill="none" stroke="#141412" stroke-width="4" d="m29 54 7 7 15-13"/></svg><div class="counter">'+cleared.size+' / 4 disks collected</div><h3>'+projects[i][0]+'</h3>'+(k===3?'<p class="focus">'+prompt+'.</p>':'')+'<p>'+insight[k]+'</p><button id="remixWin">Mix my disks</button></div>'
 if(cleared.size===4){const btn=document.createElement("button");btn.id="vaultWin";btn.textContent="Enter Signal Vault";btn.onclick=()=>{dlg.close();document.dispatchEvent(new Event("vault"))};board.querySelector(".win").append(btn)}
 $('#remixWin').onclick=()=>{dlg.close();document.querySelector('#studioBtn').click()}
 advance.textContent=i===5?'Continue':'Next project';$('#again').textContent='Replay';music.play('clear')
 advance.focus({preventScroll:true})
 }
 function next(msg){
 score++;meter();locked=true
 if(score===3){finish();return}
 music.play('point',score)
 coach(msg)
 if(k===0){pins();locked=false;return}
 clock=setTimeout(()=>{locked=false;round()},490)
 }
 function miss(btn,msg){
 music.play('retry');coach(msg);btn.classList.remove('shake');void btn.offsetWidth;btn.classList.add('shake')
 }
 const firms=['Peak','Lane','Kite','Grid','Plus']
 function pins(){
 board.innerHTML=funds.map((arr,f)=>'<div class="label">Fund '+(f?'B':'A')+'</div><div class="row">'+arr.map(n=>'<button data-f="'+f+'" data-id="'+n+'" class="'+(found.has(n)?'found':choice?.f===f&&choice.n===n?'selected':'')+'" '+(found.has(n)?'disabled':'')+' aria-label="Fund '+(f?'B':'A')+' '+firms[n]+'" aria-pressed="'+(choice?.f===f&&choice.n===n)+'">'+icon(n)+(found.has(n)?'✓ ':'')+firms[n]+'</button>').join('')+'</div>').join('')
 }
 function signals(){
 correct=sequence[score]
 board.innerHTML=['A','B','C'].map((label,j)=>{
 let spike=10+Math.floor(Math.random()*23)
 let points=Array.from({length:45},(_,a)=>[a*7,Math.round(31+6*Math.sin(a*1.42+j)+2*Math.sin(a*.7)-(j===correct&&a===spike?27:0))].join(',')).join(' ')
 return '<button class="trace" data-id="'+j+'" aria-label="Sensor '+label+(j===correct?', sudden spike':', steady signal')+'"><strong>'+label+'</strong><svg viewBox="0 0 308 52" preserveAspectRatio="none" aria-hidden="true"><path stroke="#ffffff29" d="M0 13h308M0 26h308M0 39h308"/><polyline fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" points="'+points+'"/></svg></button>'
 }).join('')
 }
 function route(){
 correct=sequence[score]
 board.innerHTML='<div class="label">Incoming task</div><div class="focus">'+tasks[correct][Math.floor(Math.random()*2)]+'</div><div class="row">'+['Extract data','Check rules','Send message'].map((s,j)=>'<button class="node" data-id="'+j+'">'+icon(j+5)+s+'</button>').join('')+'</div>'
 }
 function refine(){
 const step=prompts[score],answers=step[Math.random()<.5?2:3]
 correct=Math.random()<.5?0:1
 board.innerHTML='<div class="focus">'+prompt+'.</div><div class="label">'+step[1]+'</div>'+[0,1].map(j=>'<button class="answer" data-id="'+j+'">'+answers[j===correct?0:1]+'</button>').join('')
 }
 function round(){
 ;[pins,signals,route,refine][k]()
 if(score>0&&k!==0&&dlg.open)board.querySelector('button')?.focus({preventScroll:true})
 }
 board.onclick=e=>{
 const btn=e.target.closest('button');if(!btn||locked||btn.disabled)return
 const n=Number(btn.dataset.id)
 if(k===0){
 let f=Number(btn.dataset.f)
 if(!choice||choice.f===f){choice={f,n};pins();music.play('drag');coach(funds[1-f].includes(n)?'Now find '+firms[n]+' in Fund '+(f?'A':'B')+'.':'This one only appears once. Pick a different company.');board.querySelector('[data-f="'+(1-f)+'"]:not(:disabled)')?.focus({preventScroll:true});return}
 if(choice.n!==n){choice=null;pins();miss(board,'Different companies. Try matching the same name and symbol.');return}
 found.add(n);choice=null;next(firms[n]+' is in both funds. Find another pair.');return
 }
 if(n!==correct){miss(btn,['','Look for a peak much taller than its neighbours.','Read the action first. Is it reading, checking or sending?','Try the option that gives a more specific instruction.'][k]);return}
 btn.classList.add('selected')
 if(k===3)prompt+=(score===0?' '+btn.textContent.toLowerCase():'. '+btn.textContent)
 next(['','Spike found. Check the next readings.','Routed! Here comes the next task.','Good edit. Let’s refine it again.'][k])
 }
 function reset(){
 clearTimeout(clock);locked=false;score=0;choice=null;found=new Set();sequence=shuffle([0,1,2]);prompt=prompts[0][0]
 const order=shuffle([0,1,2,3,4]);funds=[shuffle(order.slice(0,4)),shuffle([...order.slice(0,3),order[4]])]
 advance.textContent='Skip game';$('#again').textContent='Restart';coach(help[k]);meter();round()
 }
 function start(id){
 i=id;k=i-2;dlg.style.setProperty('--tone',colors[i]);$('#cartridge').textContent=projects[i][0]+' / Arcade'
 $('#gameTitle').textContent=titles[k];reset();dlg.showModal();dlg.scrollTop=0;music.play('open',i)
 }
 $('#again').onclick=()=>{reset();music.play('index')}
 $('#exitGame').onclick=()=>dlg.close()
 dlg.onclose=()=>{clearTimeout(clock);music.play('close')}
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 $('#caseStudy').onclick=()=>{dlg.close();open()}
 advance.onclick=()=>{const won=score===3;dlg.close();if(won)go(i+1)}
 return {start,done,active:()=>dlg.open}
}
