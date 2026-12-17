// A tiny side-view sprite with a separate running cycle for the chapter rail.
export function track(canvas,count){
 const c=canvas.getContext('2d')
 let facing=1,elapsed=0,last=0,remain=0
 return (pos,old,t,quiet,color)=>{
 const width=innerWidth,unit=innerHeight<600?1.15:width<620?1.4:2,dpr=Math.min(2,devicePixelRatio)
 if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(60*dpr)){
 canvas.width=Math.round(width*dpr);canvas.height=Math.round(60*dpr)
 }
 const distance=pos-old
 if(Math.abs(distance)>.00004){facing=distance>0?1:-1;remain=t+105}
 const moving=t<remain&&!quiet
 if(moving)elapsed+=Math.min(t-last,70)*.022
 last=t
 const f=pos/(count-1),x=unit*9+(width-unit*18)*f
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,width,60)
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(Math.round(x),Math.round(y),w,h)}
 rect(0,56,width,4,'#ffffff26');rect(0,56,x,4,'#ff713e')
 for(let j=0;j<count;j++)rect(unit*9+(width-unit*18)*j/(count-1)-1,54,3,6,j<=pos?'#ffbf8b':'#827f7c')
 c.translate(Math.round(x),56);c.scale(facing*unit,unit)
 const stride=moving?Math.sin(elapsed):0,hop=Math.round(Math.abs(stride)*2)
 const skin='#ce8c63',sole='#fff1d8',navy=color
 if(moving)for(let i=0;i<4;i++)rect(-11-i*2,-2-((i*3+Math.floor(t/70))%7),2+i%2,1,i%2?'#ff844b':'#ffffff8c')
 c.translate(0,-hop)
 for(let j of [-1,1]){
 let step=Math.round(stride*j*4),r=Math.round(Math.max(0,-j*stride)*3)
 rect(-1+j+step*.45,-7,3,4,'#51576a');rect(-1+j+step,-4-r,3,4,'#292e40')
 rect(-1+j+step,-2-r,4,2,sole)
 rect(-2+j*2-step,-11,3,4,'#ad7247');rect(-2+j*2-step,-8-r,3,2,skin)
 }
 rect(-3,-13,7,7,navy);rect(1,-13,3,7,sole);rect(0,-13,1,7,'#a96c44')
 rect(-4,-21,10,8,skin);rect(-5,-20,2,5,skin);rect(-5,-22,10,4,'#242331');rect(-3,-23,7,2,'#423b40')
 rect(-5,-20,3,4,'#242331');rect(3,-21,4,2,'#282735')
 rect(4,-18,1,2,'#141317');rect(5,-16,2,1,skin);rect(3,-15,2,1,'#733c2a')
 }
}
