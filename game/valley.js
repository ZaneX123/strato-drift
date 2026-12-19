function storm(d,h){
  const pass=clamp((flight.distance-wall+100)/370,0,1)
  move(-d*148-pass*940,h*45,0,1+d*.36)
  poly([411,107,903,38,903,313,344,250],grad(0,115,0,268,'#19214b','#414779','#67799d00'))
  const clusters=[[746,58,156],[650,52,111],[555,81,87],[483,103,62],[430,135,45],[675,144,78],[583,145,64],[497,156,52],[437,163,32]]
  for(const [x,y,r] of clusters){
    move(x,y,0,r/100)
    curve('M-95 57 Q-119 12 -86 -10 Q-89 -59 -42 -62 C-19 -122 73 -115 88 -49 Q135 -34 125 28 L90 79 Q39 96 -14 66 Q-67 80 -95 57Z',grad(-58,-83,10,50,'#fff0db','#8196be','#414d7b','#252e5a','#222844'))
    curve('M-93 60 Q-106 17 -68 3 Q-82 -45 -24 -38 Q-1 -91 51 -64 Q92 -45 84 6 Q87 49 32 39 Q-18 85 -51 61Z',grad(0,-64,0,52,'#435585','#263258','#1b2344'))
    pop()
  }
  for(let i=0;i<107;i++){
    let x=398+i*3.7,y=148+((i*83+flight.elapsed*34)%99)
    line([x,y,x-11,y+20],'#afccf033')
  }
  glow('#96bfff',9)
  poly([548,48,533,85,548,81,511,129,537,89,525,92],'#e8feff')
  line([539,82,518,95,514,110,494,124],'#bbdaff',1.2)
  line([718,11,688,54,700,52,659,114,683,60,678,60,718,11],'#d2edff',2)
  glow(ink,0)
  pop()
}
function valley(){
  const f=flight,h=f.height-2,d=clamp((f.distance-60)/gate,0,1)
  const final=clamp((f.distance-clear)/(gate-clear),0,1)
  const moor=clamp((f.distance-gate)/(dock-gate),0,1)
  landscape(h,d)
  const mastX=629-d*43-moor*155-f.x*82
  const mastY=152+h*47+d*20+moor*38
  move(mastX,mastY,0,1+d*.23+moor*.88)
  tower(0,0);pop()
  if(f.ringPassed){
    if(f.cable>0){
      let end=285+(mastX-285)*f.cable
      curve('M285 225 Q'+((285+end)/2)+' '+(277-30*f.cable)+' '+end+' '+(mastY+48),null,gold,3)
      oval(end,mastY+48,5,5,ink,gold,2)
    }
    return
  }
  const x=556-d*52-final*175-f.x*(70+final*50), y=207+h*74+d*13
  const r=39+d*17+final*86
  const chosen=f.phase!=='choose'
  for(let n of [3,2,1]){
    if(chosen && n!==f.layer && (n!==2||f.distance<clear))continue
    c.save()
    c.globalAlpha=1-final
    let shift=chosen?50*h:0
    if(n===3)stream(3,315,151+shift,478,113+shift*.28,x,y-r-7)
    if(n===2)stream(2,334,235,423,205,x-7,y)
    if(n===1)stream(1,277,354+shift,460,303+shift*.35,x,y+r+7)
    pop()
  }
  ring(x,y,r)
}
function tower(x,y){
  move(x,y)
  poly([-28,41,32,41,21,65,0,88,-19,67],'#24354b',ink,2)
  poly([-27,41,-4,42,0,87,-15,64],'#b26d42')
  for(let side of [-1,1]){
    line([side*10,-21,side*31,40],ink,1.5)
    line([side*6,-39,side*15,-23],ink)
    line([side*28,40,side*28,31,side*15,31],ink,1.5)
    oval(side*28,30,2,2,'#ffce5b')
  }
  box(-11,-54,22,99,1,'#c4c7bc',ink,2)
  for(let i=-46;i<41;i+=25)box(-11,i,22,11,0,'#df4228')
  box(0,-54,10,98,0,'#06163277')
  for(let y=-45;y<22;y+=18)box(-8,y,5,8,2,'#172842')
  for(let y=-15;y<24;y+=4)line([1,y,7,y],'#ffc46a')
  line([1,-18,1,25],ink,1)
  line([7,-18,7,25],ink,1)
  for(let y=49;y<67;y+=6)line([-12,y,11,y],'#c39154')
  for(let i of [-56,-23,27,40])box(i===40?-34:-17,i,i===40?68:34,6,1,'#eda95c',ink,2)
  glow(gold,9)
  box(-14,-71,28,15,2,'#ffd968',ink,3)
  glow(ink,0)
  for(let i=-12;i<14;i+=8)line([i,-70,i,-56],ink,2)
  poly([-19,-71,0,-82,19,-71],'#cd3a27',ink,2)
  line([0,-80,0,-101],ink,2)
  poly([1,-101,26,-98+Math.sin(flight.elapsed*5)*2,18,-94,26,-90,1,-91],'#ff5035')
  pop()
}
function ring(x,y,r){
  move(x,y,0,r/40)
  glow('#ffae13',16)
  oval(0,0,34,40,null,'#ff9215',9)
  oval(0,0,34,40,null,'#ffffaf',4)
  glow(ink,0)
  c.save()
  c.scale(.85,1)
  c.setLineDash([4,6])
  c.lineDashOffset=-flight.elapsed*6
  oval(0,0,31,31,null,'#fff9ac',1.3)
  c.restore()
  for(let i=0;i<4;i++){
    move(0,0,i*Math.PI/2)
    let u=i%2?34:40
    poly([-6,-u-10,6,-u-10,0,-u+1],gold,ink,1.5);pop()
  }
  pop()
}
function stream(n,x,y,m,k,a,b){
  const L=layers[n], off=0
  function point(t,dy){
    let u=1-t
    return [u*u*x+2*t*u*m+t*t*a,u*u*y+2*t*u*k+t*t*b+off+dy*(1-.75*t)]
  }
  let pts=[]
  for(let j=0;j<=30;j++)pts.push(...point(j/30,-20))
  for(let j=30;j>=0;j--)pts.push(...point(j/30,20))
  move(0,5);poly(pts,L.dark,ink,4);pop()
  poly(pts,L.color,ink,2.5)
  line(pts.slice(0,62).map((v,i)=>v+(i%2?2:0)),'#ffffffa0',2)
  c.save();c.clip(new Path2D('M'+pts.join(' ')+'Z'))
  for(let j=0;j<6;j++){
    let t=(j+.12+(flight.elapsed*L.wind*.036%1)*(n===2?-1:1)+6)%6/6
    let p=point(t,0),q=point(t+.01,0)
    move(...p,Math.atan2(q[1]-p[1],q[0]-p[0])+(n===2?Math.PI:0),1-.75*t)
    poly([-14,-15,0,-15,15,0,0,15,-14,15,0,0],ink);pop()
  }
  pop()
}
