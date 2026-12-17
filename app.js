import {modes} from './modes.js?v=night7'
import {tunnel} from './tunnel.js?v=night7'
import {crew} from './crew.js?v=night7'
import {looks,current} from './looks.js?v=night7'
import {horizon} from './horizon.js?v=night7'
import {arcade} from './arcade.js?v=night7'
import {track} from './track.js?v=night7'
import {studio} from './studio.js?v=night7'
const projects=[
['Home','Hi, I’m<br>Rahul','AI/ML & Full-Stack Engineer<br>building interactive software.','Portfolio  /  2026','','','Start the story'],
['My story','Inside the<br>archive','I’m Rahul, a final-year computer engineering student. I turn machine learning experiments into tools people can use.','About me','','','Explore my work'],
['PAISA','PAISA','Two mutual funds can hold the same stocks. I built PAISA to show investors where their portfolios overlap.','Financial AI  /  2026','PAISA reads portfolio PDFs and compares holdings using AMFI and NSE data. I built pipelines to measure overlap and calculate XIRR, an annualised return that accounts for the timing of investments.\nThe interface streams answers as they arrive. Gemini, DeepSeek and Llama 3 sit behind the same chat experience.','React · FastAPI · SciPy · Llama 3'],
['Harbinger','Harbinger','A machine can start failing long before it stops. Harbinger looks for warning signs up to 72 hours ahead.','Industrial AI  /  2025–26','A reading from one sensor only tells part of the story. I combined sensor histories, machine logs and images of defects in a predictive maintenance platform.\nAn LSTM flags unusual patterns over time. The dashboard receives live updates through WebSockets, and the pipeline can fall back to another model.','PyTorch · FastAPI · WebSocket'],
['CogniFloe','CogniFloe','I built a map of legacy workflows to see which steps an AI agent could take on.','Agent systems  /  2025','CogniFloe uses natural language processing to identify tasks and a graph to represent their dependencies. It proposes an agent architecture that a team can review in a dashboard.\nI built access controls and multi-factor authentication into the dashboard. The project reached the semi-finals of L&T TECHgium.','LangChain · NetworkX · React'],
['PARINAMA AI','PARINAMA<br>AI','What changed between a weak prompt and a useful one? I built an interface that keeps every revision visible.','Prompt engineering  /  2025','Each iteration scores the prompt on multiple dimensions, proposes a correction and streams the result back to the browser.\nThe lineage view connects each version to its parent. It lets a user trace a score change back to the edit that produced it.','Python · React · Groq · Gemini'],
['Leadership','Leading<br>Navgrah AI','I lead a team of four investigating how to detect ice beneath the lunar surface.','Team leadership  /  2026','For ISRO’s Bharatiya Antariksh Hackathon, our team is developing a physics-informed approach to lunar subsurface ice detection.\nThe question guiding the project is how to use physical constraints to distinguish possible ice signatures from other explanations. This work is ongoing.','Team lead · Physics-informed AI','Read about my role'],
['Client work','From brief<br>to launch','I build websites for clients, from the first requirements call to live payments and production hosting.','Freelance  /  2026–present','For a resort, I connected the booking flow to Razorpay payments and MSG91 for SMS and one-time passwords. I deployed the site to Ubuntu Server 24.04 LTS.\nFor a dry fruit business, I worked directly with the client to turn their requirements into an online storefront and took it through launch.','Razorpay · MSG91 · Ubuntu','View client work'],
['Infosys Springboard','Infosys<br>Springboard','During my AI/ML internship, I built a pipeline for two questions. Will a visa be approved, and how long might the decision take?','Dec 2025 – Feb 2026','The pipeline used more than 2,000 records. I cleaned missing values and derived processing times from application dates. The pipeline handles approval as a classification problem and duration as a regression problem.\nEarlier, I completed Forage job simulations with Tata, British Airways, Deloitte and Accenture covering analytics, risk profiling and software development.','2,000+ records · Predictive ML','Read experience'],
['Skills','The tools<br>I use','My projects usually start in Python. I use React for the interface and FastAPI to connect models to the people using them.','Engineering toolkit','','','Explore skills'],
['Education','Computer<br>Engineering','I’m a final-year B.Tech student with a minor in Artificial Intelligence.','Education','','Computer Engineering · AI minor','View education'],
['Recognition','Beyond the<br>classroom','Hackathons taught me to explain what a model does, where it can fail and why someone would use it.','Competitions & certifications','','TECHgium · ET AI · SIH','See milestones'],
['Contact','Let’s build<br>together.','I’m looking for AI/ML and software engineering roles. I’m also happy to talk about a project you have in mind.','Contact','','','Get in touch']
]
const skills=[['Programming','Python, JavaScript, TypeScript, Java, SQL, C++'],['AI and ML','PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, LangChain, NLP, computer vision, RAG and multi-agent orchestration'],['Web engineering','FastAPI, Flask, React, REST APIs, WebSocket, Razorpay and MSG91'],['Data and deployment','MongoDB, MySQL, Firebase, IBM Cloud, Render, Ubuntu Server, Git, Docker and CI/CD'],['Analysis and visualisation','Pandas, NumPy, D3.js, Recharts and Power BI']]
const training=[['SAP · July 2026','SAP Certified Back-End Developer, ABAP Cloud'],['Harvard University · edX','CS50’s Introduction to Programming with Python'],['IBM SkillsBuild','Agentic AI, Multi-Agent AI & AI Agents Program'],['Forage · May–August 2025','Virtual job simulations with Tata, British Airways, Deloitte and Accenture.']]
const awards=[['ET AI Hackathon · 2026','Semi-finalist'],['L&T TECHgium · 2025','Semi-finalist with CogniFloe'],['Smart India Hackathon · 2025','First-round selection'],['Bharatiya Antariksh Hackathon · 2026','Leading the four-person Navgrah AI team.']]
const colors=['#ff6c35','#ff8750','#ffbe56','#ff7344','#b797ff','#65f1bf','#96c4ff','#68f6c9','#9acaff','#ff8358','#ffa45c','#ffca69','#ff7245']
const $=q=>document.querySelector(q),dlg=$('dialog'),copy=$('#copy'),mobile=matchMedia('(max-aspect-ratio:4/5)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let index=0,pos=0,mx=0,my=0,dx=0,dy=0,audio,sound=false
const go=i=>scrollTo({top:Math.max(0,Math.min(projects.length-1,i))*innerHeight,behavior:reduce.matches?'instant':'smooth'})
projects.forEach(([name],i)=>{
 let a=document.createElement('div');a.style='height:100vh;scroll-snap-align:start';document.body.append(a)
 let b=document.createElement('button');b.ariaLabel='Open '+name;b.onclick=()=>go(i);$('#progress').append(b)
})
import {instrument} from './sound.js?v=night7'
const music=instrument()
function toggle(){ $('#sound').innerHTML='<b>'+ '<s></s>'.repeat(5)+'</b>Sound '+(sound?'on':'off');$('#sound').setAttribute('aria-pressed',sound)}
toggle();$('#sound').onclick=()=>{sound=music.toggle();toggle()}
const flip=i=>[2,3,6,7,10,11].includes(i)
const pad=i=>String(i).padStart(2,'0')
const games=arcade(music,open,go,projects,colors)
import {install} from './mix.js?v=night7'
const extras=install({games,go,projects,colors,current:()=>index,reduce,music})
function change(i){
 $('#tour').hidden=i!==0

 $('#play').hidden=i<2||i>5
 $('#play span').textContent=games.done(i)?'Play again':'Play game'


 if(index!==i)music.play(index<i?"down":"up",i)
 index=i;let [name,title,desc,cat,detail,tech,button]=projects[i]
 $('main').classList.toggle('flip',flip(i));$('main').style.setProperty('--accent',colors[i])
 copy.classList.toggle('project',!!i);$('h1').innerHTML=title;$('#bio').innerHTML=desc;$('#tag').textContent=cat
 $('#meta').innerHTML=tech?tech.split(' · ').slice(0,4).map(v=>'<span>'+v+'</span>').join(''):''
 $('#action span').textContent=button||'View project'
 $('#pick').ariaLabel='Explore '+name
 $('#chapters span').textContent=pad(i+1)+' / '+projects.length
 $('#scroll').innerHTML='<i></i>'+(i===projects.length-1?'Back to top':'Scroll to explore')
 $('#caption').textContent='Drag to rotate'
 Array.from($('#progress').children).forEach((el,k)=>{el.className=k<i?'past':k===i?'active':'';el.title=projects[k][0]})
 if(!reduce.matches){
 copy.getAnimations({subtree:true}).forEach(a=>a.cancel())
 Motion.animate([...copy.children],{opacity:[.12,1],y:[25,0],filter:['blur(6px)','blur(0px)']},{duration:.48,delay:Motion.stagger(.038),ease:[.16,1,.3,1]})
 }

}
$('#play').onclick=()=>{if(index>=2&&index<=5)games.start(index)}
change(0)
function show(title,body){$('#heading').textContent=title;$('article').innerHTML=body;dlg.showModal();if(!reduce.matches)Motion.animate(dlg,{opacity:[0,1],y:[36,0],scale:[.93,1]},{type:'spring',stiffness:240,damping:25});dlg.scrollTop=0;music.play(title==='Contact'?'contact':title==='Selected projects'||title==='All chapters'?'index':'open',index)}
dlg.onclose=()=>music.play('close')
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
$('#home').onclick=()=>go(0);$('#scroll').onclick=()=>go((index+1)%projects.length)
function directory(work){
 const groups={0:'Introduction',2:'Selected projects',6:'Leadership & experience',9:'Skills & education',12:'Get in touch'}
 show(work?'Selected projects':'All chapters',projects.map(([name],i)=>work&&(i<2||i>5)?'':((!work&&groups[i]?'<div class="section">'+groups[i]+'</div>':'')+'<button data-jump="'+i+'"><small>'+pad(work?i-1:i+1)+'</small>'+name+'</button>')).join(''))
}
$('#chapters').onclick=()=>directory(false);$('#work').onclick=()=>directory(true)
$('#menuBtn').onclick=()=>show('Navigation',['Work','About','Contact','Playground','Mini crew','Disk studio','Chapters'].map((name,j)=>'<button data-link="'+['work','about','contact','modesBtn','closet','studioBtn','chapters'][j]+'">'+name+'</button>').join(''))
$('#about').onclick=()=>go(1)
$('#contact').onclick=()=>show('Contact','<h2>Let’s talk.</h2><p>For work or collaboration, email me at <a href="mailto:rah.mak1922@gmail.com">rah.mak1922@gmail.com</a>.</p><button id="clip">Copy email</button>')
$('article').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.link){dlg.close();$('#'+b.dataset.link).click();return}
 if(b.id==='clip'){try{await navigator.clipboard.writeText('rah.mak1922@gmail.com');b.textContent='Email copied';music.play('copy')}catch{b.textContent='Select the email above to copy'};return}
 if(b.dataset.jump){dlg.close();go(Number(b.dataset.jump))}
}
function rows(list){return list.map(([label,desc])=>'<div class="detail"><small>'+label+'</small><p>'+desc+'</p></div>').join('')}
function open(){
 if(index===12)return $('#contact').click()
 if(index<2)return go(index+1)
 const [name,title,desc,cat,detail,stack]=projects[index]
 let body='<h2>'+name+'</h2><p>'+desc+'</p>'
 if(index===9)body+=rows(skills)
 else if(index===10)body+=rows([['B.Tech','Computer Engineering with an Artificial Intelligence minor.'],...training])
 else if(index===11)body+=rows(awards.concat(training.slice(0,3)))
 else body+=detail.split('\n').map(s=>'<p>'+s+'</p>').join('')+rows([['Overview',stack]])
 show(cat,body+'<button id="next" data-jump="'+(index+1)+'">Next · '+projects[index+1][0]+'</button>')
}
$('#action').onclick=open
onkeydown=e=>{if(document.querySelector("dialog[open]"))return;let dir={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(dir){e.preventDefault();go(index+dir)}}
import {guide} from './guide.js?v=night7'
const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),pick=$('#pick'),buddy=$('#guide')
$('#scene').append(canvas)
let W,H,S,D,drag=null,turn=0,moved=false,hover=0,target=0
function resize(){
 const chapter=H?Math.round(scrollY/H):null,oldH=H;W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio,1.65)
 canvas.width=W*D;canvas.height=H*D;canvas.style.width=W+'px';canvas.style.height=H+'px'
 S=mobile.matches?Math.min(W*.65,H*.285):Math.min(W*.355,H*.515)
 document.querySelectorAll('body>div').forEach(a=>a.style.height=H+'px')
 if(chapter!==null&&oldH!==H)scrollTo({top:chapter*H,behavior:'instant'})
}
resize();addEventListener('resize',resize)
onpointermove=e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5
 if(drag!==null){let dist=e.clientX-drag;turn=Math.max(-.86,Math.min(1.47,dist*.009));if(Math.abs(dist)>6&&!moved){moved=true;music.play('drag')}}}
pick.onpointerdown=e=>{drag=e.clientX;moved=false;pick.setPointerCapture(e.pointerId)}
pick.onpointerup=pick.onpointercancel=()=>drag=null
pick.onclick=e=>{if(!moved||!e.detail)open()}
pick.onpointerenter=()=>target=1;pick.onpointerleave=()=>target=0
const remarks=['Hey, I’m Rahul!','Tap Work for my projects.','Try turning the coin.','Look at those blades!','Each dot is a task.','Watch the prompt evolve.','I lead a team of four.','We’re live!','2,000+ records.','Python was my starting point.','Class of 2027!','Teamwork matters.','Let’s talk!']
let wave=-10,replies=0,hide,prev=0,first=null,previous=-1,velocity=0
function say(msg){
 wave=performance.now();clearTimeout(hide);buddy.firstElementChild.textContent=msg;buddy.classList.add('speaking')
 hide=setTimeout(()=>buddy.classList.remove('speaking'),3400)
}
buddy.onclick=()=>{say([remarks[index],'Namaste!','Try dragging the model.',index===12?'My email is in Contact.':'Keep scrolling!'][replies++%4]);music.play('hello',replies-1)}
await Promise.all(['700 200px Pen','30px Mono','900 64px Inter'].map(f=>document.fonts.load(f)))
crew(()=>index,music,say)
const labs=modes({games,music,projects,colors,index:()=>index,say,go})
const render=studio(c),mini=guide(c),run=track($('#track'),projects.length)
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x)
function frame(t){
 requestAnimationFrame(frame)
 if(labs.field.open)return
 let dt=Math.min(100,t-prev);if(dt<((document.querySelector("dialog[open]"))?55:16))return;prev=t
 if(first===null){first=t;if(scrollY<20)say(remarks[0])}
 let no=reduce.matches,goal=Math.min(projects.length-1,Math.max(0,scrollY/H))
 const f=no?1:1-Math.exp(-dt/115),old=pos
 pos+=(goal-pos)*f;if(Math.abs(pos-goal)<.001)pos=goal
 run(pos,old,t,no,looks[current(Math.round(pos))][2]);extras.update(t,pos)
 velocity+=(Math.min(1,Math.abs(pos-old)*900/dt)-velocity)*f
 const i=Math.round(pos),a=Math.floor(pos),b=Math.ceil(pos),frac=pos-a,u=ease(frac)
 if(i!==index){change(i);buddy.classList.remove('speaking');replies=0;turn=0}
 let time=no?0:(t-first)/1000,entry=no?1:1-(1-clamp(time/1.35))**4
 dx+=(mx-dx)*f;dy+=(my-dy)*f;hover+=(target-hover)*f;if(drag===null)turn*=1-f*.6
 const mobileNow=mobile.matches,arc=Math.sin(frac*Math.PI),side=Number(flip(a))*(1-u)+Number(flip(b))*u
 const x=W*(mobileNow?.5:.713-.426*side),y=H*(mobileNow?.292:.482)
 const size=S*([0,5,7].includes(i)?.91:i===1?.75:1)
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H)
 const pan=no?0:pos-i
 if(!no)tunnel(c,W,H,pos,arc,colors[i],dx,dy)
 c.save();c.globalAlpha=1-arc**7*.97
 labs.sky(c,W,H,time,mobileNow,x)
 horizon(c,W,H,time,x,colors[i],mobileNow)
 render(i,time,x,y,size*(1+.065*hover+arc*.29+(1-entry)*.53),turn+(no?0:dx*.42)+pan*2.72+(1-entry)*1.32,no?0:dy*.28,hover,colors[i],pan,dx,dy,W,H,projects[i][0])
 c.restore()
 let h=mobileNow?Math.min(W*.32,H*.166):Math.min(H*.284,W*.164)
 const bx=mobileNow?W*(.835-.074*arc):W*(.884-.768*side-.046*arc*(1-2*side)),by=mobileNow?H*.46:H*.837
 mini(bx,by-h*.09*arc,h,time,velocity,no?0:clamp(1-(t-wave)/2200),dx,dy,side,replies%4===2,current(i))
 buddy.style.left=bx+'px';buddy.style.top=(by-h*.09*arc)+'px';buddy.style.width=h*.74+'px';buddy.style.height=h+'px';buddy.classList.toggle('left',side>.5&&!mobileNow)
}
requestAnimationFrame(frame)
