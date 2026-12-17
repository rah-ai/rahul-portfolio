import * as T from './three.js'
import {part,profile,circle,drawMesh,disk,assembly} from './disk.js?v=night7'
const tau=Math.PI*2, cos=Math.cos,sin=Math.sin
let C,time,accent,id,phase
const coal='#201f20',ink='#141416',ivory='#efe7d4',red='#ff5922'
function box(x,y,w,h,color,r=0){C.beginPath();C.roundRect(x,y,w,h,r);C.fillStyle=color;C.fill()}
function dot(x,y,r,color){C.fillStyle=color;C.beginPath();C.arc(x,y,r,0,tau);C.fill()}
function line(points,color,w=2){C.beginPath();for(let p of points)C.lineTo(...p);C.strokeStyle=color;C.lineWidth=w;C.stroke()}
function text(s,x,y,sz,color=ink,font='Mono',align='left'){C.fillStyle=color;C.textAlign=align;C.font=sz+'px '+font;C.fillText(s,x,y);C.textAlign='left'}
function grad(x,y,u,v,...colors){let g=C.createLinearGradient(x,y,u,v);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
const plastic=()=>grad(-400,-350,390,420,'#fff9e9','#e2d9c9','#b9ac9b')
const metal=()=>grad(-405,-340,402,360,'#59575a','#fefcf4','#9d9488','#e0dccf','#565454')
function group(){return new T.Group()}
function add(parent,mesh,x,y,z){parent.add(mesh);mesh.position.set(x,y,z);return mesh}
function slab(parent,x,y,z,w,h,depth,r,col,fn,tint=2){
 return add(parent,part(profile(-w/2,-h/2,w,h,r),depth,()=>{box(-w/2,-h/2,w,h,typeof col==='function'?col():col);if(fn)fn()},tint),x,y,z)
}
function wheel(parent,x,y,z,r,depth,col,fn){return add(parent,part(circle(r),depth,()=>{dot(0,0,r,typeof col==='function'?col():col);if(fn)fn()},1.6),x,y,z)}
function vent(x,y,n,w=9,h=60){for(let i=0;i<n;i++){box(x+i*w*1.8,y,w,h+3,'#fff8',4);box(x+i*w*1.8,y,w,h,'#292421',4)}}
function screw(x,y){dot(x,y,10,'#0008');dot(x,y,8,'#b6a99b');line([[x-5,y+3],[x+5,y-3]],coal,3)}
function display(){
 box(-285,-204,570,408,'#090b0d',62)
 C.save();C.beginPath();C.roundRect(-277,-198,554,396,58);C.clip()
 const screen=C.createRadialGradient(0,0,5,0,0,313)
 screen.addColorStop(0,id===0?'#6c2914':'#174244');screen.addColorStop(1,'#101113');box(-280,-200,560,400,screen)
 if(!id){
 for(let i=0;i<27;i++){
 const x=(i*173+time*10)%530-265,y=(i*31%350)-175
 if(Math.abs(x)<150&&Math.abs(y)<132)continue
 const a=4+3*sin(time*2+i);box(x-a,y,2*a,3,'#ffad6a');box(x-1,y-a,3,2*a,'#ffad6a')
 }
 C.save();C.translate(0,-7+10*sin(time*2));C.shadowColor='#ff5718';C.shadowBlur=18
 let smile=['00011111111000','00100000000100','01000000000010','10000000000001','10001100110001','10001100110001','10001100110001','10000000000001','10010000001001','10001111110001','01000000000010','00100000000100','00011111111000']
 smile.forEach((s,j)=>[...s].forEach((b,i)=>{if(b==='1'&&!(time%4>3.82&&j<6&&i>2&&i<11))box(i*19-133,j*19-124,20,20,'#ff914c')}))
 C.restore()
 }else{
 let lines=id===5?['> prompt.run()','  revision '+String(Math.floor(time%5+1)).padStart(2,'0'),'  score(candidate)','  refine(prompt)','> stream()']:['> deploy --live','  booking.confirm()','  payment.verified','  sms.sent','> online']
 lines.forEach((s,i)=>text(s.slice(0,Math.max(0,Math.floor(time%7*26-i*21))),-230,-130+i*65,33,'#83ffd6'))
 }
 for(let j=-200;j<200;j+=6)box(-280,j,560,2,'#0005')
 box(-280,-202,560,400,grad(-86,-200,20,100,'#ffffff25','#ffffff00','#0001'))
 C.restore()
}
function workstation(){
 const p=group()
 slab(p,10,252,-176,640,163,328,26,'#756f66')
 slab(p,0,-75,-240,666,670,396,54,'#aea391',null,2.95)
 slab(p,0,-68,150,738,740,32,47,'#39302b')
 slab(p,0,-68,176,740,736,67,43,plastic,()=>{
 box(-330,-350,660,490,'#fffbed',65);box(-330,-352,660,491,grad(0,-395,0,100,'#74695f','#b3a899','#fff7e1'),65)
 box(-313,-339,626,455,'#3a332d',58)
 box(4,159,301,22,'#fff8',10);box(2,153,301,21,ink,10)
 box(228,202,76,23,'#72675e',7);box(228,198,76,21,red,6)
 box(-303,143,85,84,'#353331',11);text('RM',-294,203,44,ivory,'Inter')
 text('ARCHIVE',-193,185,24);text('SYSTEMS',-193,215,20)
 dot(-36,164,9,'#abff63')
 vent(-289,249,36,9,18)
 },2.9)
 slab(p,0,-187,244,586,420,12,57,'#141419',display,1)
 let board=slab(p,-30,332,385,844,298,55,19,plastic,()=>{
 box(-400,-129,800,257,'#494037',9)
 for(let j=0;j<5;j++)for(let i=0;i<16;i++){
 if(j===4&&i>3&&i<11)continue
 const x=-393+i*49.5,y=-123+j*50,w=j===4&&i===3?389:45
 box(x,y,w,47,'#998a7e',6);box(x+2,y,w-4,39,i===0&&!j||i===15&&j===2?red:i>12?'#aca397':'#fff9e9',5)
 if(w<50)text('1234567890+=ZXCVQWERTYUIOP[]ASDFGHJKL;,.'.charAt((i+j*16)%40),x+8,y+21,12)
 }
 },2.5)
 board.rotation.x=1.13
 let mouse=slab(p,514,319,380,130,202,61,52,plastic,()=>{box(-48,-76,96,62,'#ada696',21);box(-46,-74,92,54,ivory,19);box(-4,-69,8,42,coal,4)})
 mouse.rotation.set(1.12,.1,.11)
 return p
}
function chip(){
 const p=group()
 for(let k=0;k<3;k++){
 let under=slab(p,0,0,k*175-200,800-k*65,800-k*65,52,25,k===2?metal:'#152425',()=>{
 for(let j=0;j<4;j++){
 for(let i=-10;i<=10;i++){
 let x=i*28;box(x,-390+k*32,17,59,'#fabe70',3)
 line([[x,-320+k*32],[x,-278+k*32],[x*.79,-233+k*32],[x*.79,-132]],'#bd9856',3)
 dot(x*.79,-220+k*32,5,'#e8bd68')
 }
 C.rotate(Math.PI/2)
 }
 if(k===2){box(-194,-194,388,388,coal,22);text('RM',0,23,138,ivory,'Inter','center');text('AI  /  ML',0,103,32,accent,'Mono','center')}
 else for(let i=0;i<7;i++)for(let j=0;j<7;j++)dot(i*44-132,j*44-132,13,metal())
 });under.userData.stack=k-1
 }
 return p
}
function coin(){
 let p=group()
 for(let i=-1;i<2;i++)wheel(p,0,0,i*66,406,62,()=>grad(-350,-340,260,450,'#fffbd2','#eb9b25','#ffd890','#994813'),()=>{
 dot(0,0,375,'#8b481b');dot(0,0,365,'#eeb251')
 for(let j=0;j<90;j++){box(-5,-352,10,28,'#9b5822');C.rotate(tau/90)}
 dot(0,0,305,'#8a4717');dot(0,0,299,'#ffc563')
 text(id===11?'★':'₹',0,152,458,'#ac6521','Inter','center');text(id===11?'★':'₹',-6,141,458,'#fff5b7','Inter','center')
 text(id===11?'R M':'P A I S A',0,232,37,'#8f4b18','Mono','center')
 })
 return p
}
function turbine(){
 const p=group()
 wheel(p,0,0,-131,466,133,metal,()=>{dot(0,0,425,ink);for(let i=0;i<16;i++){screw(0,-445);C.rotate(tau/16)}})
 for(let i=0;i<18;i++){
 let a=tau*i/18,m=add(p,part([[0,-80],[79,-277],[48,-410],[-62,-404],[-9,-258],[-35,-80]].map(([x,y])=>new T.Vector2(x,y)),26,()=>box(-80,-430,170,460,grad(-42,-322,62,-290,'#3b4145','#e2e3dd','#626a71','#171c22'))),0,0,4)
 m.rotation.z=a;m.userData.spin=a
 }
 wheel(p,0,0,34,130,88,metal,()=>{dot(0,0,104,ink);dot(0,0,82,red);text('H',0,38,110,ivory,'Inter','center')})
 return p
}
function satellite(){
 const p=group()
 for(let j of [-1,1]){
 slab(p,221*j,0,-55,284,32,45,4,metal)
 slab(p,j*382,0,-37,369,361,32,6,metal,()=>{
 for(let i=0;i<6;i++)for(let k=0;k<7;k++)box(-173+i*58,-169+k*49,54,45,grad(-150,-122,170,180,'#42519c','#151846','#455fbf'),5)
 })
 }
 slab(p,0,0,-120,296,432,235,27,()=>grad(-150,-180,152,192,'#ffd685','#8e4d04','#eb941b','#83510d'),()=>{
 for(let i=0;i<90;i++){let x=sin(i*101)*130,y=cos(i*45)*208;line([[x,y],[x+12,y-16],[x+20,y+3]],'#fff4',3)}
 })
 wheel(p,0,0,136,167,63,metal,()=>{dot(0,0,136,coal);dot(0,0,121,grad(-44,-55,80,94,'#65cafa','#0c234a','#160828'));dot(-42,-53,24,'#fffc')})
 return p
}
function badge(){
 const p=group()
 slab(p,0,-479,-55,91,224,30,10,red,()=>{for(let i=-40;i<46;i+=8)box(i,-122,3,244,'#0002')})
 slab(p,0,0,-40,617,842,65,56,plastic,()=>{
 box(-62,-378,124,29,ink,12)
 text('ENGINEERING',-240,-265,42);text('SYSTEMS  /  AI',-240,-219,24)
 box(-245,-174,490,292,ink,8)
 for(let i=0;i<20;i++){box(-238+i*25,-170,12,283,'#ffffff13')}
 text('RM',0,65,231,accent,'Inter','center')
 text('Rahul',-239,216,58,ink,'Inter');text(id===8?'AI/ML INTERN':'COMPUTER ENGINEERING',-235,263,26)
 for(let j=0;j<52;j++)box(-235+j*9,310,2+j%6,54,coal)
 })
 return p
}
function globe(k,rx,ry){
 let rot=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,-.29)),pts=[]
 const proj=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(rot)
 if(k===4){
 for(let i=0;i<62;i++){
 let a=i*2.39996,y=i/31-1,r=Math.sqrt(1-y*y),f=426+27*sin(time*2+i*.79)
 pts.push(proj(f*r*cos(a),f*y,f*r*sin(a)))
 }
 for(let p of pts)for(let q of pts)if(p.distanceTo(q)<253)line([[p.x,p.y],[q.x,q.y]],accent+'69',2)
 pts.sort((p,q)=>p.z-q.z).forEach(({x,y,z},i)=>{let r=15+z*.023;dot(x,y,r,grad(x-r,y-r,x+r,y+r,'#fff',accent,'#1b1422'))})
 }else{
 for(let j=-25;j<=25;j++){
 let theta=j*.06,r=424*cos(theta)
 for(let i=0;i<124;i++){
 const a=i*tau/124,p=proj(r*cos(a),424*sin(theta),r*sin(a))
 if(p.z<0)continue
 let mask=sin(5*a+4*theta)+cos(11*a-2*theta)+sin(8*theta-a)+cos(19*a+13*theta)*.36
 dot(p.x,p.y,(mask>.13?6:2.4)*(.62+p.z/900),mask>.13?accent:'#ffffff75')
 }
 }
 for(let i=0;i<3;i++){
 C.save();C.rotate(i*1.31+time*.07);C.beginPath();C.ellipse(0,0,530,210,0,0,Math.PI);C.strokeStyle=accent;C.lineWidth=2;C.stroke()
 const a=(time*.84+i)%Math.PI;dot(530*cos(a),210*sin(a),11,ivory);C.restore()
 }
 }
}
export function studio(ctx){
 C=ctx
 const machine=workstation(),modules=chip(),pass=badge(),money=coin(),models=[machine,null,money,turbine(),null,machine,satellite(),machine,pass,modules,pass,money,null]
 const legends=['</> AI ML','01 ? !','₹ % +','Hz Δ °C','AI → ƒ','Aa >_ ↵','☾ 01 ✦','UI UX JS','ML 01 ✓','Py JS AI','CS π Σ','★ 01 +','@ → ✉']
 const keys=[0,1,2].map(j=>slab(group(),0,0,0,113,110,37,18,()=>j===1?accent:ivory,()=>{
 box(-49,-49,98,95,j===1?accent:plastic(),14)
 text(legends[id].split(' ')[j],0,15,j===0&&id===0?36:45,ink,'Mono','center')
 }))
 function orbit(front,s,angle,tilt,action){
 keys.forEach((key,j)=>{
 const a=j*tau/3-.54+time*.155+angle*.51
 const z=sin(a)*.55+cos(a)*.34
 if((z>0)!==front)return
 const radius=706+action*64+Math.abs(phase)*290
 key.position.set(radius*cos(a)+tilt*140,radius*.74*sin(a+.15)+sin(time*1.6+j)*28,z*420)
 key.scale.setScalar(.9+.28*z)
 key.rotation.set(-.35+tilt+.22*cos(a),.48*sin(time*.9+j)+.32,.36*cos(a*2)+angle*.45)
 key.updateMatrixWorld(true);drawMesh(C,key,s)
 })
 }
 const files=assembly(),arts={}
 let stars=Array.from({length:185},()=>[Math.random(),Math.random(),Math.random()])
 return function render(k,clock,x,y,size,angle,tilt,action,color,tween,dx,dy,w,h,title,loose=false){
 C=ctx
 time=clock;accent=color;id=k;phase=tween
 const s=size/1000
 if(loose&&k>=13){let key=keys[k-13];id=0;key.position.set(0,0,0);key.rotation.set(-.45,angle,.15);key.scale.setScalar(7);key.updateMatrixWorld(true);C.save();C.translate(x,y);C.scale(s,s);drawMesh(C,key,s);C.restore();return}
 if(!loose){
 C.save()
 C.translate(x,y)
 let light=C.createRadialGradient(0,0,0,0,0,size*.98)
 light.addColorStop(0,accent+(id===0?'8f':'61'));light.addColorStop(.58,accent+'21');light.addColorStop(1,accent+'00')
 box(-size,-size,size*2,size*2,light)
 C.scale(s,s)
 for(let i=0;i<3;i++){
 C.save();C.rotate(-.49+time*.026+i*.22+tween*.42)
 C.beginPath();C.ellipse(0,0,674+i*64,418+i*75,0,0,tau);C.strokeStyle=i===0?accent+'85':'#fff2';C.lineWidth=1.3;C.stroke()
 let a=time*.19+i*4;dot((674+i*64)*cos(a),(418+i*75)*sin(a),i===0?6:4,i===0?accent:ivory)
 C.restore()
 }
 C.restore()
 for(let [u,v,q] of stars){
 const sx=((u+time*.001*q+.2+dx*q*.025+phase*.03)%1)*w,sy=((v+10-time*.005*q+dy*.04*q+phase*.085)%1+1)%1*h
 const m=q*(1.25+.75*sin(time+u*52))
 if(q>.96){box(sx-3*m,sy,6*m,.8,accent);box(sx,sy-3*m,.8,6*m,accent)}
 else dot(sx,sy,.3+q*.84,'#fff9')
 }
 }
 C.save();C.translate(x,y+sin(time*1.38)*size*.022);C.scale(s,s)
 if(!loose)orbit(false,s,angle,tilt,action)
 let p=models[k]
 let rx=-.33+tilt+.055*sin(.97*time),ry=-.52+angle+.10*sin(time*.69),rz=-.115+.048*sin(time*.85)
 if(k===0||k===5||k===7){
 rx=Math.min(-.09,Math.max(-.54,rx));ry=Math.min(.74,Math.max(-1.04,ry))
 C.save();C.rotate(rz)
 C.beginPath();C.moveTo(234,56);C.bezierCurveTo(735,-185,747,260,287,427)
 C.lineWidth=21;C.strokeStyle='#322720';C.stroke();C.strokeStyle=plastic();C.lineWidth=13;C.stroke();C.restore()
 }
 if(k===1){
 let spread=k===1?.88+sin(time)*.1:action*.85
 const {pivot,front,rear,platter,hub,shutter}=files
 front.art=arts[k]??=disk(title,k,['#595961','#27262b','#0d0d10'])
 pivot.rotation.set(rx+.22,ry-.55*spread,rz+.32*spread,'ZXY')
 rear.position.z=-65-465*spread;platter.position.z=-12;hub.position.z=10+123*spread
 front.position.z=14+447*spread
 shutter.position.set(46-133*action,-323-148*spread,64+675*spread)
 hub.rotation.z=platter.rotation.z=time*1.64
 pivot.updateMatrixWorld(true)
 let list=[rear,platter,hub,front,shutter]
 if(front.matrixWorld.elements[10]<0)list.reverse()
 for(let m of list)drawMesh(C,m,s)
 }else if(!p)globe(k,rx,ry+time*.32)
 else{
 if(k===9)rx=-.91+tilt*.48
 if(k===2||k===11){ry+=sin(time*.78)*.46;rz+=.14}
 if(k===6){rz=-.56+time*.11;rx+=.28}
 
 if(k===8||k===10){ry+=.22;rz+=.28}
 p.rotation.set(rx,ry,rz,'ZXY')
 for(let m of p.children){
 let {spin,stack}=m.userData
 if(spin!==undefined)m.rotation.z=spin+time*(k===3?1.36:1.08)+action*1.4
 if(stack!==undefined){m.position.z=stack*(208+sin(time*1.3)*39+action*73);m.rotation.z=stack*.16+time*.14}
 }
 p.updateMatrixWorld(true)
 for(let m of p.children)drawMesh(C,m,s)
 }
 if(!loose)orbit(true,s,angle,tilt,action)
 C.restore()
 }
}
