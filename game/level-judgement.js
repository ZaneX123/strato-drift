const tolerance=.28
function onCourse(){return Math.abs(flight.x)<=tolerance && flight.height===2}
function finish(reason){
  flight.phase=reason?'lost':'won'
  flight.reason=reason
  flight.speed=0
  chime(reason?93:660,.55)
}
function judgeFlight(){
  const f=flight
  if(!f.ballast)return finish('Ballast depleted. Save a load for the climb.')
  if(!f.lift)return finish('Lift exhausted. Stay out of the red margins.')
  if(f.distance>=wall && f.distance<clear){
    if(Math.abs(f.height-2)<.8)return finish('Squall impact. Hold L1 or L3 until clear.')
    f.bypass=f.layer
  }
  if(f.distance>=gate && !f.ringPassed){
    if(!onCourse())return finish('Missed ring. Reach L2 and center the marker.')
    f.ringPassed=true
    chime(523,.4)
  }
  if(f.distance>=dock){
    if(!onCourse())return finish('Missed mast. Stay centered at L2.')
    if(f.cable<1)return finish('Line slipped. Hold SPACE after the ring.')
    finish('')
  }
}
