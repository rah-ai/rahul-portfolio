import {studio} from './studio.js?v=night7'
import {guide} from './guide.js?v=night7'
import {current} from './looks.js?v=night7'

export function playground(dialog,music,projects,colors,index){
 const canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d')
 const surface=document.createElement('canvas')
 surface.width=surface.height=196
 const paint=surface.getContext('2d'),render=studio(paint),mini=guide(ctx)
 let cursor=0
 const flip=dialog.querySelector('#reverse')
 let w,h,r,items,held,last,frame,gravity=1
 function resize(){
  const rect=canvas.getBoundingClientRect()
  w=rect.width;h=rect.height
  const d=Math.min(1.6,devicePixelRatio)
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
  const cols=Math.max(2,Math.min(9,Math.round(Math.sqrt(17*w/h))))
  const rows=Math.ceil(17/cols)
  r=Math.min(72,w/cols*.43,h/rows*.43)
  items=Array.from({length:17},(_,k)=>({k,x:(k%cols+.5)*w/cols,y:(Math.floor(k/cols)+.5)*h/rows,vx:Math.sin(k*8)*92,vy:-80*Math.random(),a:0,spin:Math.cos(k)*1.6}))
  held=null
 }
 function toss(){
  items.forEach(b=>{b.vx=(Math.random()-.5)*640;b.vy=-gravity*(240+Math.random()*420);b.spin=b.vx/90})
  music.play('point',2)
 }
 function step(dt){
  for(let b of items)if(b!==held){
   b.vy+=gravity*680*dt;b.x+=dt*b.vx;b.y+=dt*b.vy;b.a+=b.spin*dt
  }
  for(let j=0;j<items.length;j++)for(let k=0;k<j;k++){
   const a=items[j],b=items[k],x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y)
   if(d>=2*r)continue
   const nx=d?x/d:1,ny=d?y/d:0,invA=+(held!==a),invB=+(held!==b),sum=invA+invB
   const overlap=(2*r-d)/sum,impulse=Math.min(0,((b.vx-a.vx)*nx+(b.vy-a.vy)*ny)*1.73/sum)
   a.x-=overlap*nx*invA;a.y-=overlap*ny*invA;b.x+=overlap*nx*invB;b.y+=overlap*ny*invB
   a.vx+=impulse*nx*invA;a.vy+=impulse*ny*invA;b.vx-=impulse*nx*invB;b.vy-=impulse*ny*invB
   if(impulse<-50){a.spin=ny*2;b.spin=-nx*2}
  }
  for(let b of items){
   if(b.x<r||b.x>w-r){b.vx*=-.78;b.x=Math.max(r,Math.min(w-r,b.x))}
   if(b.y<r||b.y>h-r){
    b.vy*=-.69;b.vx*=.96;b.spin*=.92;b.y=Math.max(r,Math.min(h-r,b.y))
    if(Math.abs(b.vy)<12)b.vy=0
   }
  }
 }
 function tick(t){
  if(!dialog.open)return
  frame=requestAnimationFrame(tick)
  if(t-last<25)return
  const dt=Math.min(.05,(t-last)/1000);last=t
  for(let i=0;i<5;i++)step(dt/5)
  ctx.clearRect(0,0,w,h)
  const refresh=cursor++%8
  for(let b of items){
   const k=b.k
   ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a)
   if(b===held){ctx.strokeStyle='#8afcff';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke()}
   if(k===16)mini(0,r,2*r,t/1000,0,.7,0,0,.5,false,current(index()))
   else {
    if(!b.texture||k%8===refresh||held===b){
     paint.clearRect(0,0,196,196)
     render(k,t/1000,98,98,k===1?85:124,Math.sin(b.a)*.7,0,0,colors[k%13],0,0,0,196,196,projects[k]?.[0],true)
     if(!b.texture){b.texture=document.createElement('canvas');b.texture.width=b.texture.height=196}
     const tex=b.texture.getContext('2d');tex.clearRect(0,0,196,196);tex.drawImage(surface,0,0)
    }
    ctx.drawImage(b.texture,-1.33*r,-1.33*r,2.66*r,2.66*r)
   }
   ctx.restore()
  }
 }
 canvas.onpointerdown=e=>{
  if(held)return
  held=items.findLast(b=>Math.hypot(e.offsetX-b.x,e.offsetY-b.y)<r*1.2)
  if(!held){toss();return}
  canvas.setPointerCapture(e.pointerId);held.pointer=e.pointerId;held.vx=held.vy=0;held.at=e.timeStamp
 }
 canvas.onpointermove=e=>{
  if(!held||e.pointerId!==held.pointer)return
  const dt=Math.max(.016,(e.timeStamp-held.at)/1000)
  for(const [key,v] of [['x',e.offsetX],['y',e.offsetY]]){
   held['v'+key]=Math.max(-850,Math.min(850,(v-held[key])/dt));held[key]=v
  }
  held.at=e.timeStamp;held.spin=held.vx/100
 }
 canvas.onlostpointercapture=e=>{if(held?.pointer===e.pointerId){if(e.timeStamp-held.at>100)held.vx=held.vy=0;held=null;music.play('drag')}}
 flip.onclick=()=>{gravity*=-1;flip.textContent=gravity===1?'Gravity ↓':'Gravity ↑';music.play('index')}
 dialog.querySelector('#scatter').onclick=toss
 dialog.querySelector('#arrange').onclick=resize
 const observer=new ResizeObserver(()=>{if(dialog.open)resize()})
 dialog.onclose=()=>{cancelAnimationFrame(frame);observer.disconnect();held=null}
 return ()=>{dialog.showModal();gravity=1;flip.textContent='Gravity ↓';resize();observer.observe(canvas);last=performance.now();frame=requestAnimationFrame(tick)}
}
