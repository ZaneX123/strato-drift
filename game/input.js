let pointer={x:-1,y:-1},pressed='',sound
const keys=new Set(), bindings={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'moor',
  KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',Enter:'restart',KeyR:'restart'}
function chime(hz,duration){
  if(!sound)return
  const osc=sound.createOscillator(),volume=sound.createGain()
  osc.frequency.value=hz
  volume.gain.value=.08
  volume.gain.exponentialRampToValueAtTime(.001,sound.currentTime+duration)
  osc.connect(volume).connect(sound.destination)
  osc.start();osc.stop(sound.currentTime+duration)
}
function held(name){return pressed===name||keys.has(name)}
function aim(e){
  const b=canvas.getBoundingClientRect()
  pointer={x:(e.clientX-b.left)*768/b.width,y:(e.clientY-b.top)*480/b.height}
  canvas.style.cursor=button()?'pointer':'default'
}
function over(x,y,w,h){return pointer.x>=x&&pointer.x<=x+w&&pointer.y>=y&&pointer.y<=y+h}
function button(){
  if(ended())return over(271,266,226,43)?'restart':''
  if(flight.phase==='choose'){
    if(over(17,45,290,40))return 'up'
    if(over(17,86,290,40))return 'down'
    return ''
  }
  if(flight.ringPassed && over(17,44,290,37))return 'moor'
  for(let i=0;i<4;i++)if(over(18+73*i,88,69,32))return ['up','down','left','right'][i]
  return ''
}
function action(name){
  if(!sound && window.AudioContext)sound=new AudioContext()
  if(ended()){
    if(name==='restart'){keys.clear();pressed='';launch()}
    return
  }
  if(name==='up')changeLayer(1)
  if(name==='down')changeLayer(-1)
}
window.addEventListener('keydown',e=>{
  const key=bindings[e.code]
  if(!key||e.repeat)return
  e.preventDefault();keys.add(key);action(key)
})
window.addEventListener('keyup',e=>keys.delete(bindings[e.code]))
window.addEventListener('blur',()=>{keys.clear();pressed=''})
canvas.onpointermove=aim
canvas.onpointerdown=e=>{
  aim(e);canvas.setPointerCapture(e.pointerId)
  pressed=button();action(pressed)
}
canvas.onpointerup=canvas.onpointercancel=()=>{pressed=''}
