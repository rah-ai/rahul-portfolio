// A flight through a stack of octagonal apertures. Depth follows scroll in both directions.
export function tunnel(c,w,h,pos,arc,color,dx,dy){
 if(arc<.07)return
 c.save();c.translate(w*(.5+dx*.12),h*(.5+dy*.1))
 const radius=Math.hypot(w,h)*.65
 c.strokeStyle=color;c.lineWidth=1.2
 let prev
 for(let i=19;i>=0;i--){
 const z=(i+1-(pos*8%1))/20,r=radius*.13/(z+.05)
 c.globalAlpha=.68*arc**5*Math.sin(Math.PI*z)
 let ring=[]
 c.beginPath()
 for(let j=0;j<=8;j++){
 const a=j*Math.PI/4+pos*.45+z*.65
 const p=[Math.cos(a)*r,Math.sin(a)*r]
 ring.push(p);c.lineTo(...p)
 }
 c.stroke()
 if(prev){
 c.beginPath()
 ring.forEach((p,j)=>{c.moveTo(...prev[j]);c.lineTo(...p)})
 c.stroke()
 }
 prev=ring
 }
 c.restore()
}
