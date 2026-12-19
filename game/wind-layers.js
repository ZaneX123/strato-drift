const layers = [
  null,
  {alt:600, color:'#52E588', dark:'#007052', wind:8, arrow:'↗', speed:34, heading:57},
  {alt:1200, color:'#FF4D4F', dark:'#a20e30', wind:16, arrow:'←', speed:40, heading:42},
  {alt:1800, color:'#22E5FF', dark:'#006fa5', wind:28, arrow:'➜', speed:68, heading:30}
]
const wall = 1680, clear = 1850, gate = 2220, dock = 2550
const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))
