let flight
function launch(){
  flight = {layer:2, target:2, height:2, ballast:100, lift:100, distance:0, phase:'choose',
    elapsed:0, bank:0, speed:40, heading:42, x:0, rudder:0, cable:0, bypass:0, ringPassed:false, pulse:0}
}
function ended(){return flight.phase==='won'||flight.phase==='lost'}
function changeLayer(dir){
  const f=flight
  if(ended()||f.height!==f.target || f.layer+dir>3 || f.layer+dir<1)return
  f.phase='fly'
  f.target+=dir
  if(dir>0)f.ballast=Math.max(0,f.ballast-20)
  f.lift=Math.max(0,f.lift-(dir>0?15:5))
  f.pulse=1
  chime(dir>0?310:196,.18)
  judgeFlight()
}
function fly(dt){
  const f=flight
  if(ended())return
  f.elapsed+=dt
  f.pulse=Math.max(0,f.pulse-dt)
  f.height+=clamp(f.target-f.height,-dt*.72,dt*.72)
  if(Math.abs(f.height-f.target)<.001)f.height=f.target
  f.layer=Math.round(f.height)
  const lane=layers[f.layer]
  const steering=Number(held('right'))-Number(held('left'))
  f.rudder+=(steering-f.rudder)*(1-Math.exp(-9*dt))
  f.bank=f.target-f.height+.62*f.rudder
  f.speed=lane.speed
  f.heading=Math.round(lane.heading+11*f.rudder)
  f.distance+=dt*f.speed
  if(f.phase==='fly'){
    const bend=Math.sin(f.distance/172)*.069
    const drift=f.layer===2?-.054:f.layer===1?.048:-.076
    f.x=clamp(f.x+dt*(drift+bend+.64*f.rudder),-1,1)
    if(Math.abs(f.x)>.72)f.lift=Math.max(0,f.lift-dt*8)
    if(f.ringPassed)f.cable=clamp(f.cable+dt*(held('moor')?.55:-.65),0,1)
  }
  judgeFlight()
}
launch()
