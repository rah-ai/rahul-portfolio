// A moving contour field below the model, with depth and cursor parallax.
export function horizon(c,w,h,t,center,accent,mobile){
 const span=mobile?w*.67:w*.505,top=h*(mobile?.414:.744),height=h*(mobile?.102:.235)
 c.save()
 c.translate(center,top)
 let glow=c.createLinearGradient(-span,0,span,0)
 for(const [p,a] of [[0,'00'],[.28,'45'],[.64,'84'],[1,'00']])glow.addColorStop(p,accent+a)
 c.strokeStyle=glow;c.lineWidth=.8
 const lines=[]
 for(let k=0;k<17;k++){
 let v=((k+t*.92)%17)/17,z=v*v,pts=[]
 for(let n=0;n<=68;n++){
 let u=n/34-1,x=u*span*(.83+.17*z),a=4*u+v*2.1+t*.22
 let y=height*(z+.035+(.25+.26*Math.cos(6*u+v))*(.32*Math.sin(a*2)+.22*Math.cos(3*a)-.32))
 pts.push([x,y])
 }
 lines.push({v,pts})
 }
 lines.sort((a,b)=>a.v-b.v)
 lines.forEach(({v,pts},j)=>{
 c.globalAlpha=Math.sin(Math.PI*v)*.6
 c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.stroke()
 if(j){
 c.beginPath()
 for(let i=0;i<pts.length;i+=2){c.moveTo(...pts[i]);c.lineTo(...lines[j-1].pts[i])}
 c.stroke()
 }
 })
 c.restore()
}
