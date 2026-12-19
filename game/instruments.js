function decision(){
  let f=flight
  if(f.phase!=='choose')return navigation()
  box(11,10,302,123,10,'#061424f5','#fff6d2',1.4)
  box(17,16,290,26,5,grad(16,0,306,0,'#ffca4b','#ff6a36'))
  poly([27,37,36,20,45,37],ink)
  label('!',36,31,13,gold,'center')
  label('SQUALL WALL',54,30,17,ink)
  label(clockText(wall),295,30,20,ink,'right',900)
  for(let n of [3,1]){
    let up=n===3,L=layers[n].color,y=up?46:87
    box(17,y,290,37,5,over(17,y,290,37)?'#284862':'#11283b',L,1.2)
    box(23,y+5,30,27,4,L)
    label(up?'W':'S',38,y+19,18,ink,'center',900)
    label(up?'DROP BALLAST → L3 TAILWIND':'VENT GAS → L1 CANYON SHELTER',61,y+12,13,L,'left',700)
    label(up?'+28kt  |  −15% LIFT':'SAFE  |  SLOW',61,y+27,11.5,paper)
  }
}
function instruments(){
  const f=flight,L=layers[f.layer]
  decision()
  box(621,10,136,26,5,'#07172abf')
  label('STRATO DRIFT',689,24,15,paper,'center',900)
  box(327,11,200,26,5,'#07172ade')
  label('SPD  '+f.speed+' kt     ◆     HDG  0'+f.heading+'°',427,25,13,paper,'center',700)
  box(672,69,86,274,9,'#061628df','#97b3c6')
  label('ALT LAYER',715,87,12,paper,'center')
  for(let i=3;i>=1;i--){
    const y=106+76*(3-i),l=layers[i],active=f.layer===i,a=active?ink:l.color
    box(678,y,74,67,5,active?l.color:'#102339',l.color,active?3:1)
    label('L'+i,686,y+23,23,a)
    label(l.arrow,734,y+22,22,a,'center')
    label(l.alt+'m',715,y+47,14,a,'center')
    if(active)poly([665,y+34,652,y+25,652,y+43],l.color,ink,2)
  }
  if(f.phase==='fly')courseGuide()
  consolePanel()
}
function consolePanel(){
  let f=flight,L=layers[f.layer]
  box(-5,389,778,100,12,grad(0,389,0,480,'#46586a','#142333','#071624'),ink,4)
  line([0,392,768,392],'#e5b16b',2)
  for(let x of [15,145,269,384,499,623,753]){
    for(let y of [407,467]){
      oval(x,y,4,4,'#647582',ink,1.5)
      line([x-2,y+2,x+2,y-2],ink,1.5)
    }
  }
  for(let [i,x] of [82,208,326,442,560,686].entries()){
    move(x,431)
    let big=i===0||i===1||i===5,r=big?47:40
    let tint=i===1?gold:L.color
    oval(0,0,r,r,grad(0,-r,0,r,'#ffe3a9','#a97b42','#543c30','#c79b60'),ink,4)
    oval(0,0,r-4,r-4,grad(0,-r,0,r,'#24394a','#071525','#030f1b'),ink,2)
    for(let j=-14;j<=14;j++){
      if(big&&Math.abs(Math.abs(j)-9)<=1)continue
      move(0,0,j*.18)
      line([0,6-r,0,(j%3===0?11:8)-r],big?tint:'#afc3c6',j%3===0?1.6:1)
      pop()
    }
    if(big){
      label(i===0?'ALT  L'+f.layer:i===1?'BALLAST':'WIND',0,-17,12,tint,'center')
      label(i===0?Math.round(f.height*600):i===1?f.ballast+'%':L.arrow+' '+L.wind,0,5,26,'white','center',900)
      if(i===1){
        for(let j=0;j<5;j++)box(-19+8*j,22,6,6,1,f.ballast/20>j?gold:'#374556')
      }else label(i===0?'m':'kt',0,25,13,tint,'center')
    }else if(i===2){
      label('LIFT',0,-15,12,paper,'center')
      let col=f.lift>30?'#52E588':'#ff5540'
      for(let j=0;j<10;j++){
        box(-24+j*5,-2,4,18,1,'#374556')
        box(-24+j*5,-2,4,18*clamp(f.lift/10-j,0,1),1,col)
      }
      line([-12,21,0,25,12,21],col,2)
    }else if(i===3){
      oval(0,0,29,29,'#40aff1')
      c.clip()
      move(0,f.bank*7,.17+f.bank*.35)
      box(-40,0,80,45,0,'#b75b32','white',2)
      for(let j of [-18,-9,9,18])line([-8,j,8,j],paper)
      pop()
      line([-22,-6,-8,-6,0,3,8,-6,22,-6],ink,5)
      line([-22,-6,-8,-6,0,3,8,-6,22,-6],gold,3)
    }else{
      label('SHEAR',0,-13,12,paper,'center')
      let active=f.layer===2&&f.distance<clear
      for(let j=-1;j<=1;j++){
        if(active)glow('#ff4933',6)
        oval(17*j,7,7,7,active?'#ff4236':'#314151',ink)
        glow(ink,0)
        oval(17*j-1,5,3,2,active?'#ffbc89':'#506576')
      }
    }
    pop()
  }
}
