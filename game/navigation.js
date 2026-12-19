function clockText(to){
  let seconds=Math.max(0,Math.ceil((to-flight.distance)/Math.max(1,flight.speed)))
  return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function navigation(){
  const f=flight,d=f.distance
  if(ended())return
  let bypass=d<clear,phase=d<wall?'SQUALL WALL':bypass?'IN THE WALL':!f.ringPassed?'TARGET RING':'MOORING MAST'
  let accent=bypass?layers[f.target].color:gold
  let message=f.target===2?'W / S   •   LEAVE THE RED LAYER':'Hold L'+f.target+' until the wall clears'
  if(!bypass)message=f.target!==2?(f.target===1?'W  •  CLIMB TO L2':'S  •  DESCEND TO L2'):'Center the marker to pass the ring'
  if(f.ringPassed)message='HOLD SPACE  •  '+(f.cable===1?'LINE SECURED':'CAST LINE')
  box(11,10,302,119,9,'#061424ee',accent,1.5)
  label(phase,24,30,16,accent)
  label(clockText(d<wall?wall:bypass?clear:f.ringPassed?dock:gate),298,30,18,accent,'right')
  box(18,46,288,34,4,'#243d51')
  if(f.ringPassed)box(18,46,288*f.cable,34,4,'#087755')
  label(message,162,64,14,paper,'center',700)
  ;['W ↑','S ↓','A ◀','D ▶'].forEach((s,i)=>{
    let x=18+73*i,t=['up','down','left','right'][i],a=held(t)||button()===t
    let col=i<2?layers[i===0?3:1].color:paper
    box(x,88,69,32,5,a?col:ink,col)
    label(s,x+34,105,15,a?ink:col,'center')
  })
}
function courseGuide(){
  let f=flight,x=f.x,edge=Math.abs(x)>.72
  box(223,330,322,49,8,'#061424ed',edge?'#ff6546':'#b6d3da')
  let guide=Math.abs(x)<.13?'ON COURSE':x<0?'D  ▶  STEER RIGHT':'◀  A  STEER LEFT'
  label(edge?'LIFT LOSS   /   '+guide:guide,384,344,12,edge?'#ff8063':paper,'center')
  box(240,358,288,10,3,'#a33238')
  box(280,358,208,10,0,'#405672')
  box(384-144*tolerance,358,288*tolerance,10,1,'#22ae83')
  line([384,355,384,371],ink,1.5)
  move(384+x*144,363)
  poly([-10,8,0,-10,10,8,0,5],gold,ink,1.7)
  pop()
}
function results(){
  const f=flight,won=f.phase==='won',col=won?'#52E588':'#ff754c'
  box(0,0,768,480,0,'#050f20a8')
  box(153,117,462,213,16,'#081b2ffb',col,2)
  label('WX-09     /     FLIGHT REPORT',384,145,13,col,'center')
  label(won?'MOORED':'FLIGHT LOST',384,183,34,paper,'center')
  label(won?'Ring cleared. Weather station secured.':f.reason,384,216,15,paper,'center',700)
  label((f.bypass?'VIA L'+f.bypass+'   /   ':'')+f.elapsed.toFixed(1)+' s    •    '+f.ballast+'% BALLAST    •    '+Math.ceil(f.lift)+'% LIFT',384,242,12,'#afd0dd','center')
  box(271,266,226,43,8,over(271,266,226,43)?paper:col)
  label('FLY AGAIN    [R]',384,288,16,ink,'center')
}
