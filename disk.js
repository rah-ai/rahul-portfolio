import * as T from './three.js'
export function disk(title,id,theme){
 const group=new T.Group(),canvas=document.createElement('canvas')
 canvas.width=canvas.height=1000
 const c=canvas.getContext('2d'),[light,mid,dark]=theme
 function grad(colors,x=0,y=0,X=1000,Y=1000){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function box(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function label(s,x,y,font,color,max=850){c.font=font;c.fillStyle=color;c.fillText(s,x,y,max)}
 box(0,0,1000,1000,0,grad([light,mid,mid,dark]))
 box(96,-20,797,400,19,'#ffffff30');box(96,-27,798,401,19,dark)
 box(103,-40,783,410,18,grad([dark,mid]))
 for(let y=21;y<356;y+=13){box(121,y,145,6,2,'#08080bb0');box(121,y+5,145,2,1,'#ffffff55')}
 box(640,15,137,318,8,'#030303')
 label('HD',18,94,'italic 900 66px Inter','#ffffff88',70)
 for(let x of [55,945]){box(x-19,360,38,38,19,'#fff5');box(x-19,355,38,38,19,'#111');box(x-14,357,28,28,14,'#444');box(x-9,368,18,4,2,'#000')
 box(x-34,899,68,66,8,'#fff6');box(x-34,893,68,66,8,'#030303')
 for(let y=463;y<873;y+=12){box(x-32,y,64,6,2,'#0009');box(x-32,y+5,64,2,1,'#fff5')}}
 box(108,407,784,600,20,'#fff4');box(108,404,784,600,20,dark)
 box(126,426,748,549,16,grad(['#fffff6','#eeeadd']));c.shadowBlur=c.shadowOffsetY=0
 box(126,426,748,78,[16,16,0,0],id?'#d54016':'#ff4c22')
 label('RM  /  '+(id?'PROJECT ARCHIVE':'PERSONAL ARCHIVE'),155,478,'33px Mono','white')
 label('VOL. 0'+id,703,477,'29px Mono','white')
 for(let y of [603,700,797,874])box(151,y,698,2,0,'#9fa9b8')
 c.save();c.translate(173,768);c.rotate(-.095)
 label(title,0,0,'700 207px Pen','#1d1b19',635)
 c.strokeStyle='#1d1b19';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(38,40);c.quadraticCurveTo(308,5,583,37);c.quadraticCurveTo(531,36,467,50);c.stroke();c.restore()
 for(let i=0;i<185;){let w=2+(i*7%9);box(154+i,897,w,53,0,'#171921');i+=w+3+i%4}
 label('RM ARCHIVE',570,938,'32px Mono','#14182a')
 let d=c.getImageData(0,0,1000,1000);for(let i=0;i<d.data.length;i+=4){let n=(Math.random()-.5)*22;for(let k=0;k<3;k++)d.data[i+k]+=n}c.putImageData(d,0,0)
 return canvas
}
export function profile(x,y,w,h,r,cut=false){
 let a=[]
 for(let j=0;j<4;j++){
 if(j===1&&cut){a.push(new T.Vector2(x+w-88,y),new T.Vector2(x+w,y+88));continue}
 for(let i=0;i<=6;i++){
 let theta=(j-2+i/6)*Math.PI/2
 a.push(new T.Vector2(x+(j===0||j===3?r:w-r)+r*Math.cos(theta),y+(j<2?r:h-r)+r*Math.sin(theta)))
 }}
 return a
}
export function part(points,depth,paint,tint=1){
 const mesh=new T.Mesh(new T.ExtrudeGeometry(new T.Shape(points),{depth,bevelEnabled:false}),new T.MeshStandardMaterial())
 mesh.userData={points,depth,paint,tint}
 return mesh
}
export const circle=(r)=>Array.from({length:80},(_,i)=>new T.Vector2(r*Math.cos(i*Math.PI/40),r*Math.sin(i*Math.PI/40)))
export function assembly(){
 let pivot=new T.Group(),shell=profile(-500,-500,1000,1000,31,true)
 const front=part(shell,48,(c,obj)=>{
 c.drawImage(obj.art,-500,-500)
 let g=c.createLinearGradient(-500,-500,500,500)
 g.addColorStop(0,'#ffbe8580');g.addColorStop(.28,'#fff0');g.addColorStop(.7,'#0000');g.addColorStop(1,'#0005')
 c.fillStyle=g;c.fillRect(-500,-500,1000,1000)
 })
 const rear=part(shell,51,c=>{
 c.fillStyle='#202124';c.fillRect(-500,-500,1000,1000)
 c.fillStyle='#08080b';c.beginPath();c.arc(0,0,310,0,7);c.fill()
 c.strokeStyle='#707071';c.lineWidth=4;c.stroke()
 for(let i=-440;i<481;i+=22){c.fillStyle='#9994';c.fillRect(i,420,10,42)}
 })
 const platter=part(circle(476),20,c=>{
 let g=c.createConicGradient(.2,0,0)
 for(let i=0;i<=8;i++)g.addColorStop(i/8,['#121214','#626377','#191a21','#a47055'][i%4])
 c.fillStyle=g;c.fillRect(-480,-480,960,960)
 c.strokeStyle='#0004';c.lineWidth=3;for(let r=204;r<470;r+=10){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
 })
 const hub=part(circle(178),36,c=>{
 let g=c.createConicGradient(0,0,0)
 for(let i=0;i<=8;i++)g.addColorStop(i/8,i%2?'#ece5da':'#665f5b')
 c.fillStyle=g;c.fillRect(-180,-180,360,360)
 c.fillStyle='#141416';c.fillRect(-28,-28,56,56);c.fillRect(-20,96,75,38)
 },2)
 const shutter=part(profile(-268,-179,536,358,13),24,(c,obj,angle)=>{
 let g=c.createLinearGradient(-300,-100,290,10)
 ;['#716862','#fdf9ee','#949395','#eeeae9','#68686b','#dfd8d1'].forEach((v,i)=>g.addColorStop(i/5,v))
 c.fillStyle=g;c.fillRect(-270,-180,540,360)
 for(let i=-265;i<266;i+=2){c.fillStyle=i%3?'#0001':'#fff3';c.fillRect(i,-179,1,358)}
 c.fillStyle='#17181a';c.fillRect(96,-148,116,300)
 c.fillStyle='#28292c';c.fillRect(107,-136,96,277)
 c.fillStyle='#303032';c.font='30px Mono';c.fillText('1.44 MB',-224,134)
 let x=300*Math.sin(angle*4);let sheen=c.createLinearGradient(x-150,0,x+150,0)
 sheen.addColorStop(0,'#fff0');sheen.addColorStop(.5,'#fff8');sheen.addColorStop(1,'#fff0')
 c.fillStyle=sheen;c.fillRect(-270,-180,540,360)
 },2.4)
 pivot.add(rear,platter,hub,front,shutter)
 return {pivot,rear,front,platter,hub,shutter}
}
// Orthographic projection keeps every planar face affine, including at grazing angles.
export function drawMesh(ctx,mesh,scale){
 const {points,depth,paint,tint}=mesh.userData
 const m=mesh.matrixWorld.elements
 const a=m[0],b=m[1],d=m[4],e=m[5],vx=m[8],vy=m[9],vz=m[10]
 const z=vz>0?depth:0,tx=m[12]+vx*z,ty=m[13]+vy*z
 const pts=points.map(p=>[a*p.x+d*p.y+tx,b*p.x+e*p.y+ty])
 const dx=vx*(depth-2*z),dy=vy*(depth-2*z)
 for(let i=0;i<pts.length;i++){
 const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length]
 const nx=v-y,ny=x-u
 if((nx*dx+ny*dy)*vz<0)continue
 const len=Math.hypot(nx,ny)||1,k=Math.max(0,(-nx*.74-ny*.66)*Math.sign(vz)/len)
 let l=(19+51*k)*tint
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineTo(u+dx,v+dy);ctx.lineTo(x+dx,y+dy);ctx.closePath()
 ctx.fillStyle=ctx.strokeStyle='rgb('+[l+116*k**4,l+25*k**3,l+4]+')';ctx.lineWidth=1.25/scale;ctx.fill();ctx.stroke()
 }
 if(Math.abs(vz)<.004)return
 ctx.save();ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath()
 const rim=ctx.createLinearGradient(-500,-350,450,450);rim.addColorStop(0,'#ffb066');rim.addColorStop(.45,'#fff8');rim.addColorStop(1,'#151415')
 ctx.lineWidth=6;ctx.strokeStyle=rim;ctx.stroke();ctx.clip()
 ctx.transform(a,b,d,e,tx,ty)
 paint(ctx,mesh,vx)
 ctx.fillStyle='rgba(0,0,0,'+Math.min(.84,(1-Math.abs(vz))*.53)+')';ctx.fillRect(-1600,-1600,3200,3200)
 ctx.restore()
}
