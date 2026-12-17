import * as T from './three.js'
// Gouraud shaded Three.js meshes with a local depth buffer for the miniature.
export function portrait(){
 const group=new T.Group(),size=300,half=size/2,scale=1.28
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size
 const c=canvas.getContext('2d'),img=c.createImageData(size,size),rgba=img.data,zmap=new Float32Array(size*size)
 const skin=[201,137,100],hair=[22,24,30],eye=[44,25,19],brow=[40,29,24]
 function shape(x,y,z,w,h,d,color,rz=0,modify=null){
 const geo=new T.SphereGeometry(1,modify?36:18,modify?26:13)
 let a=geo.attributes.position
 for(let i=0;i<a.count;i++){
 let v=new T.Vector3().fromBufferAttribute(a,i)
 if(modify)modify(v)
 a.setXYZ(i,v.x*w,v.y*h,v.z*d)
 }
 geo.computeVertexNormals()
 let obj=new T.Mesh(geo,new T.MeshStandardMaterial())
 obj.position.set(x,y,z);obj.rotation.z=rz;obj.userData={color,verts:new Float32Array(a.count*4)};group.add(obj)
 return obj
 }
 shape(0,1,0,61,68,55,skin,0,p=>{
 const f=1+.085*Math.sin(3*p.y)-.05*p.y
 p.x*=f;p.z*=1+.07*p.y
 if(p.y>.5)p.y=.5+(p.y-.5)*.86
 })
 shape(0,-16,-11,66,63,54,hair)
 const lids=[]
 for(let j of [-1,1]){
 shape(j*61,8,0,10,16,8,skin)
 shape(j*64,9,6,4,9,2,[153,79,59])
 shape(j*54,-25,13,10,30,15,hair,j*.14)
 const ball=shape(j*23,6,51,8,9.5,6,eye);lids.push(ball)
 lids.push(shape(j*23-2,3,56.8,2.4,2.4,1.4,[255,255,255]))
 shape(j*23,-9,51,15,3.7,3,brow,.06*j,p=>p.y+=p.x*p.x*.81)
 }
 shape(0,17,54,6,6,6,[209,138,99])
 shape(0,33,51,14,2.2,3,[111,51,42],0,p=>p.y-=p.x*p.x*1.6)
 shape(0,36,50,10,1.9,2,[220,131,109])
 const fringe=group.children.length
 shape(0,-41,7,65,40,54,hair,-.06)
 shape(-16,-46,27,54,26,38,hair,-.29)
 shape(38,-45,26,26,29,27,hair,-.35)
 for(let j=0;j<7;j++){
 let grain=shape(-8+j*1.7,-35-j*4.2,47-j*1.6,46-j*1.25,11,14,[21+j*.8,23+j*.9,28+j],-.13,p=>p.y+=.46*Math.sin(p.x*4+.3))
 grain.rotation.y=.02*j
 }
 for(const obj of group.children.slice(fringe))obj.userData.fringe=true
 // Layer accessories in the same depth buffer as the hair and face.
 const gear=(kind,...args)=>{shape(...args).userData.kind=kind}
 const gold=[255,182,39],ice=[230,242,253],ink=[27,29,49],mint=[36,208,164]
 for(let j of [-1,1]){
  for(let i=0;i<22;i++){
   let a=i*Math.PI/11
   gear('tie',j*23+17*Math.cos(a),6+15*Math.sin(a),61,3,3,3,gold)
  }
  gear('phones',j*66,4,0,15,27,28,ink)
  gear('phones',j*72,4,4,11,21,23,[164,106,255])
  gear('space',j*68,3,2,14,28,33,ice)
  gear('space',j*76,2,4,7,18,20,[58,134,255])
  gear('hat',j*30,-59,8,6,31,55,[255,202,55])
 }
 gear('tie',0,4,61,7,2,3,gold)
 gear('phones',0,-29,-8,70,64,18,[187,143,255])
 gear('hat',0,-48,0,74,48,74,gold)
 gear('hat',0,-34,15,78,8,75,gold)
 gear('hat',0,-60,4,7,39,69,[255,214,80])
 gear('cap',0,-47,0,73,46,74,[14,128,106])
 gear('cap',-15,-32,57,65,7,49,mint,.06)
 gear('cap',0,-61,61,10,10,5,ice)
 gear('band',0,-28,0,67,10,68,[204,38,48])
 gear('band',0,-28,0,68,3,69,ice)
 gear('grad',0,-63,0,64,26,60,ink)
 gear('grad',0,-84,0,94,10,74,ink,-.07,p=>{p.x=Math.sign(p.x)*Math.abs(p.x)**.45;p.z=Math.sign(p.z)*Math.abs(p.z)**.45})
 gear('grad',70,-51,15,2,40,2,gold)
 gear('grad',70,-16,15,6,13,5,gold)
 gear('space',0,-9,-26,79,88,65,ice)
 gear('space',0,-60,1,71,35,66,ice)
 const v=new T.Vector3(),normal=new T.Vector3(),nmat=new T.Matrix3()
 function triangle(a,i,j,k,col){
 let x=a[i],y=a[i+1],dx=a[j]-x,dy=a[j+1]-y,ex=a[k]-x,ey=a[k+1]-y,det=dx*ey-ex*dy
 if(det<=.0001)return
 let x0=Math.max(0,Math.ceil(x+Math.min(0,dx,ex))),x1=Math.min(size-1,Math.floor(x+Math.max(0,dx,ex))),y0=Math.max(0,Math.ceil(y+Math.min(0,dy,ey))),y1=Math.min(size-1,Math.floor(y+Math.max(0,dy,ey)))
 for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){
 let u=((px-x)*ey-(py-y)*ex)/det,vv=((py-y)*dx-(px-x)*dy)/det,r=1-u-vv
 if(u<-.0001||vv<-.0001||r<-.0001)continue
 let z=r*a[i+2]+u*a[j+2]+vv*a[k+2],idx=py*size+px
 if(z<zmap[idx])continue
 zmap[idx]=z
 const l=r*a[i+3]+u*a[j+3]+vv*a[k+3],spec=Math.max(0,l-1)*103
 idx*=4;rgba[idx]=col[0]*l+spec;rgba[idx+1]=col[1]*l+spec*.91;rgba[idx+2]=col[2]*l+spec*.86;rgba[idx+3]=255
 }
 }
 return (ctx,matrix,blink,kind)=>{
 zmap.fill(-1000);rgba.fill(0)
 for(let obj of group.children){
 if(obj.userData.fringe&&['hat','cap'].includes(kind))continue
 if(obj.userData.kind&&obj.userData.kind!==kind)continue
 if(blink&&lids.includes(obj)&&obj.position.y===3)continue
 obj.scale.y=blink&&lids.includes(obj)?.12:1
 obj.updateMatrix();obj.matrixWorld.multiplyMatrices(matrix,obj.matrix);for(let axis=12;axis<15;axis++)obj.matrixWorld.elements[axis]-=matrix.elements[axis]
 let geo=obj.geometry,attr=geo.attributes,indices=geo.index.array
 let {verts:a,color}=obj.userData;nmat.getNormalMatrix(obj.matrixWorld)
 for(let i=0;i<attr.position.count;i++){
 v.fromBufferAttribute(attr.position,i).applyMatrix4(obj.matrixWorld)
 normal.fromBufferAttribute(attr.normal,i).applyNormalMatrix(nmat)
 const {x,y,z}=normal
 a[i*4]=half+v.x*scale;a[i*4+1]=half+v.y*scale;a[i*4+2]=v.z
 a[i*4+3]=.56+.57*Math.max(0,-x*.45-y*.55+z*.7)+.63*Math.max(0,x*.96-y*.25-z*.13)**4+.27*Math.max(0,-x*.26-y*.33+z*.91)**32
 }
 for(let i=0;i<indices.length;i+=3)triangle(a,indices[i]*4,indices[i+1]*4,indices[i+2]*4,color)
 }
 c.putImageData(img,0,0);ctx.drawImage(canvas,-half/scale,-half/scale,size/scale,size/scale)
 }
}
