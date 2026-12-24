const el=id=>document.getElementById(id)
const canvas=el('flakes'),g=canvas.getContext('2d'),parcel=el('parcel'),button=el('unwrap')
const random=Math.random,tau=Math.PI*2,less=matchMedia('(prefers-reduced-motion:reduce)').matches
let w,h,last=0,heart=0,burst=0,origin,hold=0,latched=false
const snow=Array.from({length:less?25:124},(_,i)=>({x:random(),y:random(),r:.45+random()**3*2.1,z:random()*tau}))
const stars=Array.from({length:1350},(_,i)=>{
 const a=random()*tau,b=random()**.18
 return {x:16*Math.sin(a)**3*b/32,y:-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*b/32,dx:random()-.5,dy:random()-.5,delay:random()*.34,r:random()*1.7+.45}
})
function size(){
 w=innerWidth;h=innerHeight
 const d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0)
}
size();addEventListener('resize',size)
function spark(x,y,r){
 g.beginPath();g.arc(x,y,r,0,tau);g.fill()
}
const frost=document.createElement('canvas');frost.width=frost.height=32
const fg=frost.getContext('2d'),glow=fg.createRadialGradient(16,16,0,16,16,16)
glow.addColorStop(0,'#fff');glow.addColorStop(1,'#fff0');fg.fillStyle=glow;fg.fillRect(0,0,32,32)
function draw(now){
 requestAnimationFrame(draw)
 if(document.hidden||now-last<(heart||burst?15:32))return
 const dt=Math.min(.065,(now-last)/1000);last=now
 g.clearRect(0,0,w,h)
 g.fillStyle='#fff9e5'
 for(const [i,f] of snow.entries()){
  if(!parcel.isConnected&&i>68)break
  if(!less)f.y=(f.y+dt*(7+f.r*11)/h)%1
  const x=f.x*w+12*Math.sin(f.z+now*.00048),y=f.y*h
  g.globalAlpha=(.42+.22*Math.sin(f.z+now*.001))*(parcel.isConnected?1:.58)
  if(i%9===1&&!less){g.globalAlpha*=.52;g.drawImage(frost,x-7,y-7,14,14)}else spark(x,y,f.r)
  if(i%9===0&&parcel.isConnected){g.fillRect(x-.45,y-6,.9,12);g.fillRect(x-4,y-.45,8,.9)}
 }
 if(burst){
  const t=(now-burst)/1000
  for(const p of stars.slice(0,175)){
   g.globalAlpha=Math.max(0,1-t*.7);g.fillStyle='#ffdb8a'
   spark(origin.x+t*p.dx*660,origin.y-t*(280+460*p.dy)+190*t*t,p.r)
  }
  if(t>1.45)burst=0
 }
 if(heart){
  const t=(now-heart)/1000,k=Math.min(w*.78,h*.72,550)*(1+.037*Math.sin(7*t))
  g.globalAlpha=Math.min(1,t*3,Math.max(0,4.6-t))*.73;g.fillStyle='#090517';g.fillRect(0,0,w,h)
  for(const p of stars){
   const q=Math.max(0,1-(t-p.delay))**3+Math.max(0,t-3.4)**2
   g.globalAlpha=Math.max(0,Math.min(1,(t-p.delay)*3,4.55-t))
   g.fillStyle=p.r>1.65?'#ffe6ad':p.r>1?'#ff7481':'#ffbdc4'
   spark(w*.5+p.x*k+p.dx*w*q,h*.47+p.y*k+p.dy*h*q,p.r)
  }
  if(t>4.6)heart=0
 }
 g.globalAlpha=1
}
requestAnimationFrame(draw)
function showHeart(){if(!heart)heart=performance.now()}
el('heart').onclick=showHeart
export function matchHeart(hands,now){
 let pose=false
 if(hands?.length===2){
  const [a,b]=hands,d=(p,q)=>Math.hypot((p.x-q.x)*1.33,p.y-q.y)
  const span=(d(a[0],a[9])+d(b[0],b[9]))/2
  pose=span>.035&&d(a[8],b[8])<span*.69&&d(a[4],b[4])<span*.76&&
   d(a[0],b[0])>span*1.25&&a[4].y-a[8].y>span*.32&&b[4].y-b[8].y>span*.32
 }
 if(!pose){hold=0;latched=false;return false}
 if(!hold)hold=now
 if(!latched&&now-hold>=420){showHeart();latched=true}
 return true
}
export function unwrap(sound){
 return new Promise(resolve=>{
  button.disabled=false
  button.onclick=()=>{
   button.disabled=true;button.onclick=null
   sound.unlock({fromGesture:true});sound.markSceneReady()
   const box=button.querySelector('svg').getBoundingClientRect()
   origin={x:box.left+box.width/2,y:box.top+box.height*.43}
   parcel.classList.add('opened')
   setTimeout(()=>{burst=performance.now();sound.playSfx('gather')},less?30:1160)
   setTimeout(()=>{resolve()},less?50:2480)
   setTimeout(()=>parcel.remove(),less?180:3060)
  }
 })
}
