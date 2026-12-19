function airship(){
  let f=flight
  move(185+f.x*30,237-(f.height-2)*24+Math.sin(f.elapsed*1.7)*2,-.31-.11*f.bank)
  if(f.pulse){
    c.save()
    c.globalAlpha=f.pulse
    for(let i=0;i<5;i++){
      let dir=f.target>f.height?1:-1
      let y=dir*(60+(1-f.pulse)*(50+10*i))
      if(dir>0)box(-41+i*16,y,9,10,2,'#c18942',ink)
      else oval(-33+i*10,y,5+i,9,'#fffbe9bc')
    }
    pop()
  }
  const red=grad(0,-65,0,64,'#ff6840','#d31725','#7d0a22')
  function fin(x,y,s){
    move(x,y);c.scale(1,s)
    poly([-85,15,-111,71,-147,71,-140,12],red,ink,2)
    poly([-102,51,-100,45,-144,43,-145,49],paper)
    line([-130,19,-135,71],ink,1)
    pop()
  }
  fin(0,0,-1);fin(0,0,1)
  line([10,20,21,64,78,62,90,16],ink,6)
  box(13,45,82,33,8,grad(0,43,0,68,'#a76e40','#233349','#081626'),ink,3)
  glow('#ff9918',5)
  for(let x=23;x<91;x+=12)box(x,55,10,13,2,grad(0,55,0,68,'#ffffd7','#ffb122'),ink)
  glow(ink,0)
  line([19,72,85,72],'#efa741',2)
  prop(72,78,.78)
  const hull='M-144 0 Q-101 -52 33 -55 C111 -57 147 -29 147 0 C147 38 93 57 25 53 Q-90 50 -144 0Z'
  c.save()
  c.clip(curve(hull,grad(0,-56,0,55,'#fffefa','#f9dda0','#eab567','#99734d','#334157','#0c1b32'),ink,4))
  for(let i=-3;i<=3;i++){
    const k=i*14
    curve('M-145 0 Q-45 '+(k*1.42)+' 60 '+k+' Q130 '+k+' 148 0',null,i===1?'#14283b':'#56342199',i===1?7:1.2)
  }
  for(let i=-130;i<150;i+=22){
    move(i,0)
    let d=i*.25
    curve('M'+d+' -60 Q'+(-d)+' 0 '+d+' 60',null,'#261f24a6',2)
    curve('M'+(d+2)+' -60 Q'+(2-d)+' 0 '+(d+2)+' 60',null,'#fff3bd88',1)
    pop()
  }
  curve('M100 -65 Q154 0 99 68 L160 60 L160 -69Z',red,ink,2)
  curve('M-110 -10 Q-75 -38 39 -42 Q72 -43 110 -29 Q-4 -41 -110 -10','#fffcdf9f')
  curve('M-113 8 Q20 40 134 11',null,'#ffbb46',1.6)
  for(let i=-102;i<122;i+=8){
    let y=19*(1-(i/142)**2)
    oval(i,y,1,1,'#f2c771')
  }
  box(-31,-20,94,28,3,grad(0,-20,0,8,'#fbd896','#dca25c'))
  for(let i of [-28,59])for(let j of [-17,5])oval(i,j,1,1,ink)
  label('WX-09',16,-5,26,ink,'center',1000)
  pop()
  curve(hull,null,ink,2.5)
  fin(-4,-8,-.55);fin(-4,9,.55)
  oval(-140,0,8,12,'#922829',ink,2)
  line([-28,29,-14,56,0,34,29,55,40,30],ink,4)
  prop(-32,59,1)
  pop()
}
function prop(x,y,s){
  move(x,y,0,s)
  box(0,-11,56,21,10,grad(0,-11,0,10,'#f5b95d','#c72526','#510c1e'),ink,2)
  for(let i=11;i<32;i+=5)line([i,-7,i,7],ink,2)
  oval(0,0,10,34,'#ddfbff26','#ffe9c78c',1.5)
  c.scale(.32,1)
  move(0,0,-.2+flight.elapsed*29)
  for(let j=0;j<3;j++){
    c.rotate(tau/3)
    oval(0,16,5,17,'#101a33c9')
    box(-3,27,6,4,1,gold)
  }
  pop()
  c.scale(1/.32,1)
  move(0,0)
  c.globalAlpha=1
  oval(0,0,6,7,gold,ink,2)
  oval(-1,-2,2,2,paper)
  pop();pop()
}
