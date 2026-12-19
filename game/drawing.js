const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
c.scale(2,2)
const ink='#07172a', paper='#fff7db', gold='#ffbd42', tau=Math.PI*2
function paint(fill,stroke,w=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function box(x,y,w,h,r,fill,stroke,b){
  c.beginPath();c.roundRect(x,y,w,h,r);paint(fill,stroke,b)
}
function oval(x,y,rx,ry,fill,stroke,b){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);paint(fill,stroke,b)
}
function poly(p,fill,stroke,b,close=true){
  c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  if(close)c.closePath()
  paint(fill,stroke,b)
}
function line(p,color,b=1){poly(p,null,color,b,false)}
function curve(s,fill,stroke,w=1){
  const p=new Path2D(s)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  return p
}
function grad(x,y,X,Y,...colors){
  let g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function label(s,x,y,size,color=paper,align='left',weight=800,font='Arial'){
  c.font=weight+' '+size+'px '+font
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)
}
function glow(color,blur){c.shadowColor=color;c.shadowBlur=blur*2}
function move(x,y,angle=0,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)}
function pop(){c.restore()}
c.lineJoin='round'
