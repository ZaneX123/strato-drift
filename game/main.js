let last=performance.now()
function draw(now){
  if(!document.hidden)fly(Math.min(.1,(now-last)/1000))
  last=now
  valley()
  airship()
  instruments()
  if(ended())results()
  requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
