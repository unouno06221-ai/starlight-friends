const $=id=>document.getElementById(id), rand=Math.random, tau=Math.PI*2
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const canvas=$('winterLight'),ctx=canvas.getContext('2d'),album=$('album'),slip=$('slip'),balls=$('baubles')
let w,h,tree,controls,sound,lastFrame=0,opening=false,finish=0,slipTimer,starWish=0,particles=[],which=0
const gold='#ffe2a1',warm='#fff6d9'
const pin=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x))
const notes=[
  "今天也要记得开心呀！",
  "好运正在偷偷向你靠近。",
  "希望你喜欢这份小惊喜。",
  "今天的快乐不用攒，想笑就笑出声。",
  "新的一年，也请多多关照。",
  "圣诞老人临时工完成任务啦！",
  "希望下一次一起听陶喆，是在万人合唱的现场。",
  "愿你喜欢的那首歌，刚好是安可曲。",
  "今天的烦恼，临时工下班顺路带走。",
  "希望明年的合照里，有我们笑场的那一张。",
  "愿你每次说“改天见”，都能很快定下哪一天。",
  "恭喜抽中一次光明正大发呆的机会。",
  "获得一次指定圣诞老人临时工跑腿的机会。",
  "检测到一位幸运观众正在拆礼物。",
  "圣诞老人临时工申请五星好评。",
  "很高兴今年的回忆里有你。",
  "愿你喜欢的人和事，都值得你的喜欢。"
]
let bag=[]
const phrases=['冬天的小惊喜','今天也要开心呀','被好运偏爱','一颗闪烁的星星','圣诞快乐呀！','只属于你的圣诞树']
const caption=i=>phrases[i%phrases.length]
function resize(){
 w=innerWidth;h=innerHeight
 const d=Math.min(devicePixelRatio,1.6)
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 if(finish)makeWords()
}
resize();addEventListener('resize',resize)

// Needle clusters are laid out along curved twigs. Keep them outside the letter.
const fir=document.createElement('canvas');fir.className='fir';$('parcel').prepend(fir)
function greenery(){
 if(!fir.isConnected)return
 const d=Math.min(devicePixelRatio,2),c=fir.getContext('2d')
 fir.width=w*d;fir.height=h*d;c.scale(d,d)
 let seed=2512
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 function twig(x,y,a,len){
  c.save();c.translate(x,y);c.rotate(a)
  c.lineWidth=2;c.strokeStyle='#9f824c';c.beginPath();c.moveTo(0,0);c.lineTo(len,0);c.stroke()
  for(let i=0;i<115;i++){
   const u=i/115,l=(1-u*.53)*(14+23*rng()),s=i%2?1:-1
   c.beginPath();c.moveTo(len*u,0);c.quadraticCurveTo(len*u+6,s*l*.6,len*u+12+rng()*14,s*l)
   c.strokeStyle=['#134c3e','#24705a','#458769','#80a371','#c7c286'][Math.floor(rng()**1.7*5)]
   c.lineWidth=.6+rng()*1.3;c.stroke()
  }
  c.restore()
 }
 for(let n=0;n<4;n++){
  c.save();c.translate(n%2?w:0,n>=2?h:0)
  const s=Math.min(w/650,h/650,1.18)
  c.scale(n%2?-s:s,n>=2?-s:s)
  for(let j=0;j<6;j++)twig(-9,-9,.05+j*.29,112+rng()*60)
  for(let j=0;j<4;j++)twig(32+j*18,39+j*8,1.18-j*.34,68)
  for(const [x,y,r] of [[52,44,13],[37,68,10],[73,59,12],[59,78,8],[91,42,6]]){
   const g=c.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r)
   g.addColorStop(0,'#fff0ba');g.addColorStop(.23,'#ff5c41');g.addColorStop(.7,'#a2142c');g.addColorStop(1,'#560b1f')
   c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  for(let j=0;j<30;j++){c.fillStyle='#ffe09a';c.beginPath();c.arc(rng()*196,rng()*156,rng()*2,0,tau);c.fill()}
  c.restore()
 }
}
greenery();addEventListener('resize',greenery)
// A small repeating grain tile gives the wrapping a fabric texture.
const grain=document.createElement('canvas')
grain.width=grain.height=96
const cg=grain.getContext('2d')
for(let j=0;j<2400;j++){
 cg.fillStyle=j%2?'#fff0b333':'#39091933';cg.fillRect(rand()*96,rand()*96,.5,1.6)
}
document.querySelector('#unwrap defs').insertAdjacentHTML('beforeend','<pattern id="fabric" width="54" height="54" patternUnits="userSpaceOnUse"><image width="54" height="54" href="'+grain.toDataURL()+'"/></pattern>')
for(const path of document.querySelectorAll('path[fill="url(#wine)"]')){
 const layer=path.cloneNode(false);layer.setAttribute('fill','url(#fabric)');path.after(layer)
}
function coverGlow(t){
 if(!$('parcel'))return
 const r=$('unwrap').getBoundingClientRect()
 for(let i=0;i<40;i++){
  let p=i*2.4+t*.00028,x=r.width*(.5+.44*Math.cos(p)),y=r.height*(.4+.29*Math.sin(p*2+i))
  if(i>=24)y*=.48
  const a=.55+.4*Math.sin(i*17+t*.002)
  const light=document.getElementById('ember'+i)
  light.style.transform='translate('+x+'px,'+y+'px) scale('+a+')';light.style.opacity=a
 }
 if(!reduce)requestAnimationFrame(coverGlow)
}
for(let i=0;i<40;i++){const dot=document.createElement('i');dot.id='ember'+i;dot.className='ember';$('unwrap').append(dot)}
requestAnimationFrame(coverGlow)
const icons={
 'btn-mode':['星云散开','M5 5h4M7 3v4M16 16h5M18.5 13.5v5M11 10a3 3 0 1 0 3 4M4 18C-1 11 20-1 21 7S6 24 4 18Z'],
 'btn-photo-fireworks':['烟花秀','M12 1v5M12 15v7M3 10H1m22 0h-4M5 3l3 3m8 8 3 3M5 17l3-3m8-8 3-3M12 9v2'],
 'btn-cam':['手势','M5 13V7a1.6 1.6 0 0 1 3.2 0v4-7a1.6 1.6 0 0 1 3.2 0v7-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v10l2-3q3-2 2 2l-4 6q-2 3-7 2-4 0-6-4l-3-5q-1-3 2-2Z'],
 'btn-photos':['照片','M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM3 17l6-6 4 4 3-3 6 6M16 7a1.4 1.4 0 1 0 .1 0'],
 heart:['比心','M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6Z'],
 'more-tools':['更多','M5 12h.1m6.8 0h.1m6.8 0h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0']
}
for(const [id,[label,path]] of Object.entries(icons)){
 const b=$(id)
 function paint(){
  if(id==='more-tools'&&b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-label','返回');return}
  if(b.querySelector('svg'))return
  const text=id==='btn-photo-fireworks'?b.textContent:label
  b.setAttribute('aria-label',text);if(!b.title)b.title=text
  for(const n of [...b.childNodes])if(n.nodeType===3)n.remove()
  b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(text==='停止烟花'?'M5 5H19V19H5Z':path)+'"/></svg>')
 }
 paint()
 if(id==='more-tools'||id==='btn-photo-fireworks')new MutationObserver(paint).observe(b,{childList:true})
}
new MutationObserver(()=>$('btn-mode').setAttribute('aria-label',$('mode-label').textContent)).observe($('mode-label'),{childList:true})
export function paper(c,img,i){
 const size=c.width;c.height=Math.round(size*1.16)
 const g=c.getContext('2d'),side=Math.min(img.width,img.height)
 g.fillStyle='#fff9e8';g.fillRect(0,0,size,c.height)
 g.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,size*.05,size*.05,size*.9,size*.9)
 g.font=(size*.082)+'px "Ma Shan Zheng",KaiTi,serif';g.fillStyle='#553224';g.textAlign='center';g.fillText(caption(i),size*.5,size*1.078,size*.9)
}
function displayPhoto(i){
 const a=tree.photoWall.items
 if(!a.length)return
 which=(i+a.length)%a.length
 const image=album.querySelector('img')
 image.src=a[which].dataUrl;image.alt='照片 '+(which+1)
 album.querySelector('figcaption').textContent=caption(which)
 album.querySelector('span').textContent=(which+1)+' / '+a.length
 for(const k of ['backPhoto','nextPhoto'])$(k).disabled=a.length<2
 if(!album.open)album.showModal()
 if(!reduce)album.querySelector('figure').animate([{opacity:.1,transform:'scale(.7) rotate(-6deg)'},{opacity:1,transform:'scale(1) rotate(-1.5deg)'}],{duration:440,easing:'ease-out'})
 sound.playSfx('flip')
}
export function showPhoto(id){
 const index=tree.photoWall.items.findIndex(x=>x.id===id)
 if(index<0)return false
 displayPhoto(index);return true
}
$('browse').onclick=()=>tree.photoWall.items.length?displayPhoto(0):$('btn-photo-upload').click()
$('closeAlbum').onclick=()=>album.close()
$('backPhoto').onclick=()=>displayPhoto(which-1)
$('nextPhoto').onclick=()=>displayPhoto(which+1)
let swipe
album.onpointerdown=e=>{swipe=[e.clientX,e.clientY]}
album.onpointerup=e=>{
 if(!swipe)return
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy))displayPhoto(which-Math.sign(dx))
 else if(e.target===album)album.close()
}
album.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))displayPhoto(which+(e.key==='ArrowRight'?1:-1))}
album.querySelector('img').ondragstart=()=>false
function note(text,delay=3700){
 clearTimeout(slipTimer);slip.textContent=text;slip.hidden=false
 slipTimer=setTimeout(()=>slip.hidden=true,delay)
}
function wish(){
 if(starWish)return
 starWish=performance.now()
 sound.playSpark()
 note('听说在圣诞树下许的愿望，\n都会偷偷实现。\n闭上眼睛，许个愿吧。',3150)
}
function drawNote(){
 if(starWish)return
 if(!bag.length)bag=[...notes]
 note(bag.splice(Math.floor(rand()*bag.length),1)[0],4000)
 sound.playSfx('flip')
}
const jewels=[[0,9.93],[-.64,7.1],[.98,5.62],[-1.48,4.24],[1.86,2.85],[-.65,1.89]]
const buttons=jewels.map((p,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',i?'抽祝福 '+i:'点星星许愿')
 b.title=i?'抽一张祝福':'许个愿吧'
 b.style.setProperty('--ruby',i%2?'#df233b':'#d98b2b')
 b.style.setProperty('--glint',i%2?'#ff8477':'#fff5ae')
 b.onclick=i?drawNote:wish;balls.append(b);return b
})
let world,right,front
function project(x,y,z=0){
 world.set(0,y,0).addScaledVector(right,x).addScaledVector(front,z).project(tree.camera)
 return [(world.x+1)*w/2,(1-world.y)*h/2]
}
function aura(x,y,r,col,alpha){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,col);grad.addColorStop(1,col+'00')
 ctx.globalAlpha=pin(alpha);ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function sparkle(x,y,r){
 ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+.54*r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-.54*r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fill()
}
function garland(now,unit){
 const t=reduce?0:now*.001
 ctx.save()
 ctx.globalCompositeOperation='lighter'
 ctx.fillStyle='#ffcb66'
 for(let i=0;i<230;i++){
  const u=i/230,theta=u*25+t*.12,face=Math.cos(theta)
  if(face<0)continue
  const radius=3.81*Math.pow(1-u,.9)
  const [x,y]=project(radius*Math.sin(theta),1.08+8.22*u,radius*face)
  const light=(.5+.5*Math.cos(u*16-t*1.42))**8
  ctx.globalAlpha=(.33+light*.62)*Math.sqrt(face)
  ctx.beginPath();ctx.arc(x,y,pin(unit*.018,.52,1.65)*(1+light*.7),0,tau);ctx.fill()
  if(i%9===0&&light>.34)sparkle(x,y,unit*.14)
 }
 ctx.restore()
}
function treeLights(now){
 right.setFromMatrixColumn(tree.camera.matrixWorld,0)
 front.setFromMatrixColumn(tree.camera.matrixWorld,2);front.y=0;front.normalize()
 const [x,y]=project(0,9.93),[bx,by]=project(0,.48)
 const unit=pin(Math.abs(by-y)/9.45,12,106),glow=reduce ? .5 : .52+.32*Math.sin(now*.0025)
 ctx.save();ctx.globalCompositeOperation='lighter'
 garland(now,unit);aura(x,y,unit*1.52,gold,.12+glow*.17)
 ctx.fillStyle=warm;ctx.globalAlpha=.25+glow*.45;sparkle(x,y,unit*(.56+glow*.4))
 ctx.save();ctx.translate(bx,by);ctx.scale(1,.135)
 aura(0,0,unit*5.1,'#ffb95e',.28)
 ctx.restore()
 for(let i=0;i<45;i++){
  const u=i/45
  ctx.globalAlpha=.15*(1-u);ctx.fillStyle=gold
  ctx.fillRect(bx+unit*(Math.sin(i*175)*2.5+Math.sin(now*.001+i)*.17),by+u*unit*1.75,unit*.56,1.2)
 }
 ctx.restore()
 if(!balls.hidden)jewels.forEach(([dx,dy],i)=>{
  const [px,py]=project(dx,dy,i?(9.5-dy)*.27:0)
  buttons[i].style.transform='translate('+(px-22)+'px,'+(py-22)+'px)'
  if(i)buttons[i].style.setProperty('--ball',pin(unit*.49,15,26)+'px')
 })
 if(starWish){
  const a=(now-starWish)/1000
  if(a<3.2)aura(x,y,unit*(1.3+a*.42),gold,a*.23)
  else{
   if(!wish.lit){sound.playFireworkEvent('burst',{big:true});tree.treeParticles.triggerPulse(tree._crownVec);wish.lit=true}
   const t=a-3.2
   for(let i=0;i<154;i++){
    const r=(1-Math.exp(-t*3.4))*unit*(1.1+2.9*((i*77%151)/151))
    const theta=i*2.4
    ctx.fillStyle=i%4===0?'#ff9470':gold;ctx.globalAlpha=pin(1-t*.64)
    sparkle(x+Math.cos(theta)*r,y+Math.sin(theta)*r+51*t*t,2.8+i%4)
   }
   if(t>1.6){starWish=0;wish.lit=false}
  }
 }
}
function makeWords(){
 const surface=document.createElement('canvas'),g=surface.getContext('2d',{willReadFrequently:true})
 const size=Math.min(w*.86,h*1.35,680)
 surface.width=840;surface.height=430;g.textAlign='center';g.fillStyle='white'
 for(const [str,font,y] of [['Merry Christmas','110px "Great Vibes",serif',115],['鲁淑瑞','126px "Ma Shan Zheng",serif',273],['May all your wishes come true.','italic 46px Georgia,serif',390]]){
  g.font=font;g.fillText(str,420,y,805)
 }
 const data=g.getImageData(0,0,840,430).data
 particles=[]
 for(let y=0;y<430;y+=3)for(let x=0;x<840;x+=3)if(data[4*(y*840+x)+3]>92){
  const phi=rand()*tau
  particles.push({x:(x-420)*size/840,y:(y-215)*size/840,r:rand(),dx:Math.cos(phi)*w*.5,dy:Math.sin(phi)*h*.48,c:y>146&&y<310?gold:warm})
 }
}
function endFrame(now){
 const t=(now-finish)/1000
 ctx.globalAlpha=.91*pin(t*1.8)*pin(8.5-t);ctx.fillStyle='#040919';ctx.fillRect(0,0,w,h)
 for(const p of particles){
  const a=reduce?0:pin(1-t*.82+p.r*.34)**2,b=reduce?0:pin((t-7.3)*.86)**2
  ctx.globalAlpha=pin(t*2)*pin(6-t)*(.8+.2*Math.sin(p.r*37+t*3));ctx.fillStyle=p.c
  const r=Math.min(2.95,Math.max(1.45,w/239))
  ctx.fillRect(w/2+p.x+a*p.dx+b*(p.dx*p.r*.45-p.x),h*.409+p.y+p.dy*a+b*((p.r-.5)*h*.53-p.y),r,r)
 }
 if(t>1.5&&$('afterword').hidden)$('afterword').hidden=false
 if(t>=8.5)finishShow()
}
function finishShow(){
 finish=0;opening=false;particles=[]
 $('afterword').hidden=true;document.body.classList.remove('finishing')
 if(tree.mode==='TREE'&&!controls.openingPlaying&&!tree.photoFireworks.playing){
  if(!finishShow.once){finishShow.once=true;note('点树顶星星许愿，点彩球抽祝福。',2900)}
 }
}
function closing(){
 if(finish||!opening)return
 opening=false;makeWords();finish=performance.now();document.body.classList.add('finishing')
 sound.playSfx('gather')
}
export function restart(){
 finish=0;opening=false;starWish=0;wish.lit=false;particles=[]
 $('afterword').hidden=true;slip.hidden=true;document.body.classList.remove('finishing')
}
export function afterLetter(a){
 if(a.mode!=='TREE')return
 opening=true
 if(!a.photoWall.items.length||!a.startPhotoFireworks())closing()
}
export function complete(a,info){
 if(opening){a.setMode('TREE');closing()}
 else {if(info.hadPhotos)a.scatterFactor=1;a.setMode('SCATTER')}
}
function loop(now){
 requestAnimationFrame(loop)
 if(document.hidden||now-lastFrame<30)return
 lastFrame=now;ctx.clearRect(0,0,w,h)
 if(opening&&!tree.photoFireworks.playing)closing()
 const active=tree.mode==='TREE'&&tree.introCompleted&&!tree.photoFireworks.playing&&!finish
 balls.hidden=!active||controls.openingPlaying||!$('blessing-finale').hidden||document.body.classList.contains('gesture-active')||!$('photo-modal').classList.contains('hidden')
 if(finish)endFrame(now)
 else if(active&&!controls.openingPlaying)treeLights(now)
 else if(starWish){starWish=0;wish.lit=false;slip.hidden=true}
 ctx.globalAlpha=1
}
export function attach(a,c,e){
 tree=a;controls=c;sound=e
 world=a.camera.position.clone();front=world.clone();right=world.clone()
 requestAnimationFrame(loop)
 for(const id of ['btn-mode','btn-photos','btn-photo-fireworks','heart','btn-cam','btn-replay']){
  $(id).addEventListener('click',()=>{if(finish||opening)restart();slip.hidden=true},true)
 }
 $('scene').addEventListener('pointerdown',()=>{slip.hidden=true;if(finish)restart()})
}

