import {looks} from './looks.js?v=night7'
import {portrait} from './portrait.js?v=night7'
import * as T from './three.js'
const skin=['#ffd09b','#bc7143','#70371d'],hair=['#53403a','#211a1a','#0d0b0a'],pants=['#636774','#2c313e','#131420'],orange=['#ffa459','#fb5620','#a7290b'],white=['#ffffff','#ebded0','#ab978b'],black=['#503527','#241819','#0e0b0e']
export function guide(c){
 const face=portrait(),navy=['#4765aa','#183572','#102144'],brown=['#d3a375','#a7724c','#65402b']
 const root=new T.Group(),head=new T.Group();root.add(head)
 const {sin,cos}=Math
 return (x,y,H,t,walk,wave,dx,dy,side,namaste,id=0)=>{
 const [,,base,trim,kind]=looks[id]
 const shade=hex=>[1.45,1,.55].map(k=>'rgb('+hex.match(/../g).map(a=>Math.min(255,Math.round(k*parseInt(a,16)))).join(',')+')')
 const coat=shade(base.slice(1)),edge=shade(trim.slice(1))
 c.save();c.translate(x,y);c.scale(H/300,H/300)
 let step=sin(t*14)*walk,jump=Math.abs(step)*10+wave*8*Math.abs(sin(t*7))
 function ellipse(px,py,rx,ry,fill,rotation=0){
 c.beginPath();c.ellipse(px,py,rx,ry,rotation,0,Math.PI*2);c.fillStyle=fill;c.fill()
 }
 ellipse(0,-2,72-jump,.055*H+4,'#0007')
 c.translate(0,-jump)
 root.rotation.y=-.25+side*.5+dx*.28
 head.position.set(0,-216+sin(t*2.5)*2,4);head.rotation.set(dy*-.26,dx*.32,.045*sin(t*1.78)-wave*.13)
 root.updateMatrixWorld(true)
 const vec=(x,y,z,g=root)=>new T.Vector3(x,y,z).applyMatrix4(g.matrixWorld)
 function orb(g,x,y,z,r,h,col,angle=0){
 let v=vec(x,y,z,g)
 c.save();c.translate(v.x,v.y);c.rotate(angle);c.scale(r,h)
 let f=c.createRadialGradient(-.38,-.51,.01,-.09,-.08,1.14)
 f.addColorStop(0,col[0]);f.addColorStop(.65,col[1]);f.addColorStop(1,col[2]);ellipse(0,0,1,1,f);c.restore()
 }
 function limb(a,b,w,col){
 const angle=Math.atan2(b.y-a.y,b.x-a.x)
 c.save();c.translate(a.x,a.y);c.rotate(angle)
 let g=c.createLinearGradient(0,-w/2,0,w/2);col.forEach((v,i)=>g.addColorStop(i/2,v))
 c.strokeStyle=g;c.lineCap='round';c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(Math.hypot(b.x-a.x,b.y-a.y),0);c.stroke();c.restore()
 }
 for(let j of [-1,1]){
 let X=22*j+step*14*j,Y=-24-Math.max(0,j*step*20)
 limb(vec(18*j,-87,0),vec(X,Y,step*23*j),32,kind==="space"?coat:pants)
 orb(root,X,Y+11,7,25,12,white);orb(root,X,Y+4,7,24,13,pants)
 limb(vec(X-9,Y+4,26),vec(X+9,Y+4,26),4,id?edge:orange)
 }
 const lift=!namaste&&wave>0?Math.min(1,wave*7):0
 for(let j of [-1,1]){
 const a=j===1?lift:0,v=.16+step*.45*j+a*(2.18+.37*sin(t*12))
 const arm=vec(j*39,-132,0),elbow=vec(j*(44+25*sin(v)),-130+27*cos(v),0)
 const hand=vec(j*(47+27*sin(v)+30*sin(v+.28)),-130+27*cos(v)+35*cos(v+.28),11)
 limb(arm,elbow,29,kind!=="polo"?coat:brown);if(namaste&&wave>0)continue
 limb(elbow,hand,18,kind!=="polo"?coat:skin)
 orb(root,(hand.x-3)/cos(root.rotation.y),hand.y,10,13,16,skin,v*j)
 if(a>.45)for(let i=-1;i<=1;i++)limb({x:hand.x+i*6,y:hand.y-6},{x:hand.x+i*9,y:hand.y-19+Math.abs(i)*4},6,skin)
 }

 if(id||kind!=="polo"){
 limb(vec(0,-128,0),vec(0,-90,0),85,coat)
 const stripe=(x,y,X,Y,w,col=edge)=>limb(vec(x,y,27),vec(X,Y,27),w,col)
 stripe(0,-140,0,-59,3)
 if(kind==='hat'||kind==='space'){
 for(let j of [-1,1])stripe(22*j,-137,22*j,-79,9)
 stripe(-36,-82,36,-82,9)
 stripe(-12,-110,12,-110,21,pants)
 for(let j of [-1,0,1])orb(root,j*8,-110,33,3,4,j?edge:orange)
 }else if(kind==='tie'||kind==='grad'){
 for(let j of [-1,1])stripe(32*j,-143,0,-104,12,kind==='grad'?edge:white)
 stripe(0,-132,0,-90,11,edge)
 }else{
 for(let j of [-1,1])stripe(12*j,-140,10*j,-105,4)
 stripe(-33,-78,33,-78,5)
 if(kind==='band'){for(let j of [-1,1])stripe(29*j,-132,0,-96,7,white);orb(root,0,-90,32,14,14,edge)}
 else stripe(-15,-92,15,-92,10)
 }
 }else{
 limb(vec(0,-128,0),vec(0,-90,0),85,navy)
 c.save();c.beginPath();c.rect(-5, -162, 56, 130);c.clip()
 limb(vec(0,-128,0),vec(0,-90,0),85,white);c.restore()
 limb(vec(0,-146,21),vec(0,-61,21),10,brown)
 for(let j of [-1,1]){
 limb(vec(29*j,-148,8),vec(13*j,-128,15),18,navy)
 limb(vec(33*j,-144,10),vec(18*j,-126,15),2,white)
 }
 for(let n=0;n<3;n++)orb(root,0,-116+n*16,22,2.5,2.5,white)
 const logo=vec(23,-103,16);c.fillStyle='#203669';c.font='bold 11px Inter';c.fillText('RM',logo.x-7,logo.y)
 const left=vec(-22,-104,14);c.strokeStyle='#eee8da';c.lineWidth=1.5
 for(const offset of [-5,5]){c.beginPath();c.arc(left.x+offset,left.y,4,0,7);c.stroke()}
 }
 if(namaste&&wave>0){
 for(let j of [-1,1]){
 limb(vec(j*48,-103,6),vec(j*6,-103,12),19,skin)
 orb(root,j*6,-118,14,7,21,skin,j*.13)
 }
 head.rotation.x-=.18*Math.sin(wave*Math.PI);head.updateMatrixWorld(true)
 }
 c.translate(0,-216+sin(t*2.5)*2)
 face(c,head.matrixWorld,t%3.8>3.65,kind)
 c.restore()
 }
}
