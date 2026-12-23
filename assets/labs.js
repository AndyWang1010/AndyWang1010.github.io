window.labs=(()=>{
const {PI,sin,cos,sqrt,hypot,atan2,abs}=Math,T=PI*2,M='#68e5d0',B='#78a8ff',G='#ffd27b',R='#ff806f',P='#c1a3ff',W='#edf4ff',mut='#a8bbd5',colors=[M,B,G,R,P]
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),f=(x,p=2)=>Number(x.toFixed(p)),mix=(a,b,t)=>a+(b-a)*t
function line(a,b,col=W,w=2,d=''){return '<path d="M'+a+' L'+b+'" stroke="'+col+'" stroke-width="'+w+'" '+d+'/>'}
function path(d,col,w=2,fill='none',op=1){return '<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" fill="'+fill+'" opacity="'+op+'" stroke-linejoin="round"/>'}
function poly(arr,col,op=.25,stroke=col){return '<polygon points="'+arr.join(' ')+'" fill="'+col+'" fill-opacity="'+op+'" stroke="'+stroke+'" stroke-width="1.7" stroke-linejoin="round"/>'}
function dot(x,y,r,col,op=1){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" opacity="'+op+'" fill="'+col+'"/>'}
function handle(x,y,c,k){return '<g data-drag="'+k+'">'+dot(x,y,23,c,.16)+dot(x,y,9,c)+dot(x,y,3,'#10192e')+'</g>'}
function txt(x,y,s,c=W,size=19,align='middle'){return '<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+align+'">'+s+'</text>'}
const dash='stroke-dasharray="6 6"',svg=(inner,v='0 0 720 460')=>'<svg viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'
function cover(trace){
 let art=''
 if(!trace){
 for(let j=0;j<19;j++){
 let r=165-j*8.5,y=341-j*14.7
 art+='<ellipse cx="297" cy="'+y+'" rx="'+r+'" ry="'+r*.31+'" fill="'+M+'" fill-opacity=".018" stroke="'+M+'" stroke-opacity="'+(.82-j*.025)+'" stroke-width="1.5"/>'
 }
 for(let j=0;j<31;j++){let a=j*T/31;art+=line([297,60],[297+165*cos(a),341+51*sin(a)],B,1.2,'opacity=".43"')}
 art+=path('M297 60 L132 341 A165 51 0 0 0 462 341 Z',M,2,M,.17)+line([297,60],[462,341],G,3)+line([297,60],[297,341],W,1.5,dash)+line([297,341],[462,341],G,2)+txt(399,196,'ℓ',G,29)+txt(377,330,'r',G,23)+txt(278,245,'h',W,23)+dot(297,60,5,G)
 for(let j=0;j<=18;j++){let a=-1.24+j*.089;art+=line([513,317],[513+151*cos(a),317+151*sin(a)],G,1.4,'opacity=".65"')}
 art+=path('M562 174 A151 151 0 0 1 654 370',G,3)+txt(546,135,'πrℓ',G,26)
 }else{
 for(let j=0;j<3;j++){
 let y=[90,218,346][j],c=[B,M,R][j]
 for(let i=-9;i<=9;i++){
 let k=i*2.8
 art+=path('M48 '+(218+k*.36)+' C185 '+(218+k*3)+' 190 '+(y-k*2)+' 300 '+(y+k)+' S520 '+(218+k*(j+1))+' 650 '+(218+k*.32),c,1.5,'none',.6)
 }
 art+=dot(300,y,11,c)+dot(300,y,5,'#102039')
 }
 art+=dot(48,218,9,G)+dot(650,218,10,G)+txt(300,42,'2x + 6 = 14',B,24)+txt(300,174,'x + 3 = 7',M,24)+txt(300,410,'2x + 3 = 14',R,24)+txt(628,175,'x = 4',G,23)
 }
 return '<div class="art">'+svg(art,'0 0 720 448')+'</div>'
}
function covers(){return '<div class="project-grid tools-grid">'+[
 {href:'#/projects/lab',category:'Visual mathematics',title:'Interactive Geometry Lab',description:'Explore nine interactive mathematics experiments, from geometric proofs to calculus, designed to make mathematical ideas visible.',action:'Enter the lab',theme:'geometry',visual:cover(0)},
 {href:'#/projects/trace',category:'Learning analytics',title:'MathTrace',description:'Explore step-by-step equation solving and simulated revision pathways, a prototype for studying mathematical reasoning and feedback.',action:'Trace a solution',theme:'trace',visual:cover(1)}
 ].map(projectCard).join('')+'</div>'}
function open(tool){
 let lab=tool==='lab',name=lab?'Interactive Geometry Lab':'MathTrace'
 document.title=name+' — Andy Wang'
 main.innerHTML='<article class="lab"><div class="crumb"><a href="#/projects">← Projects</a><a href="#/research">Research proposals ↗</a></div><h1>'+name+'</h1><p class="subhead">'+(lab?'Change one quantity at a time. What moves, and what stays the same?':'How many ways can you solve 2(x + 3) = 14? Follow a path or enter your own steps.')+'</p><div id="experiment"></div><div class="footline"><a href="#/projects/'+(lab?'trace':'lab')+'">'+(lab?'Try MathTrace':'Explore the Geometry Lab')+' →</a><a href="#/research">View study design ↗</a></div></article>'
 if(lab)geometry();else trace()
}
const modules=[
 ['Cone net','Unroll the surface','The slant height ℓ becomes the sector radius. The arc stays as long as the circumference of the base. The circular base is excluded.','Why is half the arc length times ℓ equal to πrℓ?',[['Unfold (%)',0,100,1,28],['Radius r',1,6,.5,3],['Height h',2,10,.5,4]]],
 ['Pythagoras','Four triangles, two gaps','Move the four congruent triangles inside the same square. Compare the uncovered regions at each endpoint.','Why must the two smaller squares cover the same total area as the tilted square?',[['Rearrange (%)',0,100,1,0],['Leg a',1,8,1,3],['Leg b',1,8,1,4]]],
 ['Cone volume','Fill a matching cylinder','Each pour adds the volume of one full cone. The surfaces show the same radius and height. This is a volume model, not a proof.','A slice at fraction t of the height from the tip has area πr²t². How does integrating from 0 to 1 explain the factor ⅓?',[['Cones poured',0,3,.01,1],['Radius r',1,5,.5,3],['Height h',3,9,.5,6]]],
 ['Circle area','From sectors to strips','Rearrange alternating sectors, then increase their number. The top and bottom edges each contain half the circumference.','As the curved edge flattens, which lengths approach πr and r?',[['Rearrange (%)',0,100,1,0],['Sectors',4,100,2,12],['Radius r',1,5,.5,3]]],
 ['Similarity','One shape, two scales','Drag the gold vertex. The second triangle is built from the same coordinates multiplied by k.','If every side doubles, what happens to the area?',[['Scale k',.5,2,.05,1.4],['Apex x',0,6,.1,2],['Apex y',1,6,.1,5]]],
 ['Linear functions','Rise over run','Drag the mint point to move the intercept. Drag the gold point two units to the right of the y-axis up or down to change the slope.','Can two parallel lines have different intercepts?',[['Slope m',-2,2,.1,1],['Intercept b',-2,2,.1,0]]],
 ['Derivatives','A secant becomes a tangent','For f(x) = x², bring the second point toward the first. At a gap of zero the gold line shows the limiting slope.','What changes when the gap approaches zero from the other side?',[['Gap Δx',-1.5,1.5,.01,1.2],['Point x',-1.5,1.5,.05,.9]]],
 ['Integration','Approximate the area','Estimate the area under y = x² on [0, 2]. Use the left endpoint, midpoint or right endpoint for each rectangle.','Which sums are always above the exact area of 8/3?',[['Rectangles',1,100,1,8],['Sample (0 left · 1 right)',0,1,.5,0]]],
 ['Probability','Estimate π by sampling','Uniform points land inside a square. The fraction in its inscribed circle estimates π/4. Mint dots are hits.','Does quadrupling the sample size always make this particular estimate closer?',[['Sample size',10,4000,10,500]]]
]
function geometry(){
 let condition=2,idx=0,vals,anim,seed=381,drag='',board,inputs,epoch
 const host=$('#experiment')
 host.innerHTML='<div class="tabs">'+modules.map((m,i)=>'<button data-i="'+i+'">'+m[0]+'</button>').join('')+'</div><div id="panel"></div>'
 let initial=Number(location.hash.split('/')[3]);if(initial>=1&&initial<=9&&Number.isInteger(initial))idx=initial-1
 function stop(){cancelAnimationFrame(anim);anim=0;let play=$('#play');if(play)play.textContent=idx===8?'Sample again':'▷ Play'}
 life.signal.addEventListener('abort',stop)
 function switchMode(i){
 condition=i;select(0)
 }
 function select(n){
 stop();if(n!==0)condition=2;idx=n;let [name,title,info,q,ranges]=modules[n];vals=ranges.map(r=>r[4])
 all('.tabs button').forEach((b,i)=>{b.classList.toggle('on',n===i);b.setAttribute('aria-pressed',i===n)})
 $('#panel').innerHTML='<div class="layout"><div><div class="board"><div id="visual"></div><div class="math"></div></div><div class="prompt"><small>Think about it</small>'+q+'</div></div><div class="settings"><small>EXPERIMENT '+pad(n+1)+' / 09</small><h2>'+title+'</h2><p>'+info+'</p>'+ranges.map(([label,min,max,step,v])=>'<label>'+label+'<output></output><input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join('')+'<div class="tools"><button class="primary" id="play">Play</button><button id="reset">Reset</button><button id="next">Next →</button></div></div></div>'
 if(n===0){
 let mode=document.createElement('div');mode.className='conditions'
 mode.innerHTML='<small>Study preview</small>'+['A · Still images','B · Animation','C · Interactive'].map((label,i)=>'<button aria-pressed="'+(condition===i)+'" class="'+(condition===i?'on':'')+'">'+label+'</button>').join('')
 $('#panel').prepend(mode);mode.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>switchMode(i))
 }
 board=$('#visual');inputs=all('.settings input')
 inputs.forEach((el,i)=>el.oninput=()=>{stop();vals[i]=+el.value;draw()})
 $('#reset').onclick=()=>{seed=381;select(idx)}
 $('#next').onclick=()=>switchTo((idx+1)%9)
 $('#play').onclick=()=>{
 if(idx===8){seed+=719;draw();return}
 if(anim){stop();return}
 let [,min,max,step]=ranges[0],start=vals[0],end=idx===6?0:max
 if(start===end)start=idx===6?1.5:min
 epoch=performance.now();$('#play').textContent='Ⅱ Pause'
 function tick(t){let u=clamp((t-epoch)/3600);vals[0]=f(Math.round(mix(start,end,(1-cos(PI*u))/2)/step)*step,4);draw();if(u<1)anim=raf(tick);else stop()}
 anim=raf(tick)
 }
 board.onpointerdown=e=>{let el=e.target.closest('[data-drag]');if(!el)return;stop();drag=el.dataset.drag;board.setPointerCapture(e.pointerId)}
 board.onlostpointercapture=()=>drag=''
 board.onpointermove=e=>{
 if(!drag)return
 let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.firstChild.getScreenCTM().inverse())
 if(idx===4){vals[1]=clamp(f((p.x-80)/25,1),0,6);vals[2]=clamp(f((350-p.y)/25,1),1,6)}
 if(idx===5){let y=(230-p.y)/32;if(drag==='b')vals[1]=clamp(f(y,1),-2,2);else vals[0]=clamp(f((y-vals[1])/2,1),-2,2)}
 draw()
 }
 stop()
 if(!idx&&condition<2){
 inputs.forEach(el=>el.parentElement.hidden=true)
 $('.settings p').textContent=(condition===0?'Compare three views of the same surface.':'Play a fixed sequence for the same cone.')+' The slant height becomes the radius of the sector. Its arc equals the circumference of the cone’s base.'
 $('#reset').hidden=true
 vals[0]=0
 if(condition===0){
 $('#play').hidden=true
 let snapshots=[0,50,100].map(v=>{
 vals[0]=v;draw()
 let el=board.firstChild.cloneNode(true)
 el.setAttribute('viewBox','18 0 384 376')
 return '<div>'+el.outerHTML+'<span>'+v+'%</span></div>'
 })
 board.innerHTML='<div class="stills">'+snapshots.join('')+'</div>'
 }else{
 draw();$('#play').textContent='▷ Watch animation'
 $('#play').onclick=()=>{
 if(anim)return
 vals[0]=0;epoch=performance.now();$('#play').disabled=true;$('#play').textContent='Playing…'
 function replay(t){vals[0]=f(50*(1-cos(PI*clamp((t-epoch)/5000))),2);draw()
 if(vals[0]<100)anim=raf(replay)
 else{anim=0;$('#play').disabled=false;$('#play').textContent='▷ Replay'}}
 anim=raf(replay)
 }
 }
 }else draw()
 }
 function switchTo(i){history.replaceState(null,'','#/projects/lab/'+(i+1));select(i)}
 all('.tabs button').forEach((b,i)=>b.onclick=()=>switchTo(i))
 function draw(){
 inputs.forEach((el,i)=>{el.value=vals[i];el.parentElement.querySelector('output').textContent=vals[i]})
 let [a,b,c]=vals,t=a/100,d='',eq=''
 if(idx===0){
 let L=hypot(b,c),q=b/L,u=sin(mix(Math.asin(q),PI/2,t)),tilt=mix(.27,PI/2,t),scale=174
 function pt(angle,z=1){let v=angle*q/u,x=u*sin(v),y=sqrt(Math.max(0,1-u*u)),w=u*cos(v);return [210+z*scale*x,190+z*scale*(y*cos(tilt)+w*sin(tilt))]}
 let pts=Array.from({length:81},(_,i)=>pt((i/40-1)*PI))
 for(let i=0;i<80;i++){let k=i%2?M:B;d+=poly([[210,190],pts[i],pts[i+1]],k,.12,'none')+line(pts[i],pts[i+1],G,2.6);if(i%3===0)d+=line([210,190],pts[i],M,1,'opacity=".6"')}
 for(let j=1;j<=7;j++)d+=path('M'+pts.map(([x,y])=>[mix(210,x,j/8),mix(190,y,j/8)]).join(' L'),B,.85,'none',.55)
 d+=line([210,190],pts[0],W)+line([210,190],pts[80],W)+dot(210,190,5,G)
 let arc=Array.from({length:101},(_,i)=>{let ang=(i/50-1)*PI*q;return [554+116*sin(ang),193+116*cos(ang)]})
 d+=poly([[554,193],...arc],G,.14,G)+path('M'+arc.join(' L'),G,4)+dot(554,193,4,G)+txt(551,342,'arc = 2πr',G,21)+txt(210,397,'ℓ = √(r² + h²) = '+f(L),M,21)+txt(550,397,'θ = '+f(360*q,1)+'°',G,21)
 eq='A = ½ × 2πr × ℓ = πrℓ ≈ '+f(PI*b*L)
 }else if(idx===1){
 let s=b+c,k=348/s,A=b*k,D=c*k,S=348
 d+='<g transform="translate(186 55)">'+poly([[0,0],[S,0],[S,S],[0,S]],G,.09,G)
 let poses=[[0,0,0,0,0],[S,0,S,D,90],[S,S,A,D,180],[0,S,A,S,270]]
 poses.forEach(([x,y,X,Y,r],i)=>{d+='<g transform="translate('+mix(x,X,t)+' '+mix(y,Y,t)+') rotate('+r+')">'+poly([[0,0],[A,0],[0,D]],colors[i],.56)+line([12,0],[12,12],W,1)+line([12,12],[0,12],W,1)+'</g>'})
 if(!t)d+=poly([[A,0],[S,A],[D,S],[0,D]],G,.16)+txt(174,185,'c²',G,36)
 if(t===1)d+=poly([[A,0],[S,0],[S,D],[A,D]],B,.25)+poly([[0,D],[A,D],[A,S],[0,S]],M,.23)+txt(A+D/2,D/2+6,'b²',G,24)+txt(A/2,D+A/2+6,'a²',G,24)
 d+='</g>'+txt(360,33,'a + b = '+s,mut)
 eq=b+'² + '+c+'² = '+(b*b+c*c)+' = c²'
 }else if(idx===2){
 let k=Math.min(270/c,126/b),r=b*k,h=c*k,y=225+h/2,z=y-h,j=y-h*a/3
 const oval=(x,y,r,col,op)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.25+'" fill="'+col+'" fill-opacity="'+op+'" stroke="'+col+'" stroke-width="1.8"/>'
 d+=oval(177,y,r,M,.15)+poly([[177-r,y],[177,z],[177+r,y]],M,.15)+line([177,z],[177,y],mut,1.5,dash)+line([177,y],[177+r,y],G)+txt(160,(y+z)/2,'h',mut)+txt(177+r/2,y-9,'r',G)
 d+=oval(540,y,r,B,.18)+poly([[540-r,y],[540-r,j],[540+r,j],[540+r,y]],B,.38,'none')+oval(540,j,r,M,.45)+oval(540,z,r,mut,.08)
 for(let i of [-1,1])d+=line([540+i*r,y],[540+i*r,z],mut)
 for(let i=1;i<=2;i++)d+=line([540-r,y-h*i/3],[540+r,y-h*i/3],W,1,dash)
 d+=txt(177,430,'V = πr²h / 3',M,22)+txt(540,430,f(100*a/3,1)+'% full',B,22)+txt(360,230,'→',G,35)
 eq=f(a)+' × ('+f(b*b*c)+'π / 3) ≈ '+f(a*b*b*c*PI/3)+' cubic units'
 }else if(idx===3){
 let r=58+21*c,ang=PI/b,w=2*r*sin(ang),H=r*cos(ang),cx=360-(b-1)*w/4
 for(let i=0;i<b;i++){
 let start=T*i/b,end=i%2?-PI/2:PI/2,rot=start+atan2(sin(end-start),cos(end-start))*t
 let x=mix(360,cx+i*w/2,t),y=mix(226,226+(i%2?1:-1)*H/2,t)
 let points=Array.from({length:16},(_,j)=>[x+r*cos(rot-ang+j*2*ang/15),y+r*sin(rot-ang+j*2*ang/15)])
 d+=poly([[x,y],...points],i%2?B:M,.52)+path('M'+points.join(' L'),G,2.4)
 }
 d+=txt(360,435,b+' sectors   ·   '+f(360/b,1)+'° each',mut)
 eq='A = πr × r = '+c*c+'π ≈ '+f(PI*c*c)
 }else if(idx===4){
 for(let j=0;j<2;j++){
 let x=j?380:80,k=j?25*a:25,y=350,ap=[x+b*k,y-c*k],col=j?B:M
 d+=poly([[x,y],[x+6*k,y],ap],col,.23)+line(ap,[x+b*k,y],col,1.5,dash)+txt(x+3*k,387,'base '+f(6*k/25),col)+txt(x+3*k,425,'area '+f(3*c*(k/25)**2),col)
 if(!j)d+=handle(...ap,G,'vertex')
 }
 eq='Side ratio = '+a+'   ·   Area ratio = '+f(a*a,4)
 }else if(idx<8){
 let linear=idx===5,integral=idx===7,sx=linear?56:integral?260:92,sy=linear?32:integral?84:39,ox=integral?96:360,oy=linear?230:399
 const xy=(x,y)=>[ox+sx*x,oy-sy*y]
 for(let i=-6;i<=6;i++)if(ox+i*sx>12&&ox+i*sx<708){d+=line(xy(i,-10),xy(i,20),mut,i?.6:1.6,'opacity=".45"');if(i)d+=txt(ox+i*sx,oy+25,i,mut,16)}
 for(let j=-6;j<=10;j++)if(oy-j*sy>12&&oy-j*sy<448){d+=line(xy(-20,j),xy(20,j),mut,j?.6:1.6,'opacity=".45"');if(j)d+=txt(ox-18,oy-j*sy+5,j,mut,15)}
 if(linear){
 d+=line(xy(-8,b-8*a),xy(8,b+8*a),B,4)+line(xy(0,b),xy(2,b),M,2,dash)+line(xy(2,b),xy(2,b+2*a),G,2,dash)+handle(...xy(0,b),M,'b')+handle(...xy(2,b+2*a),G,'m')
 eq='y = '+(a===0?b:(a===1?'':a===-1?'−':a)+'x'+(b===0?'':(b<0?' − ':' + ')+abs(b)))
 }else{
 if(integral){
 let sum=0
 for(let i=0;i<a;i++){let x=i*2/a,w=2/a,h=(x+b*w)**2;sum+=w*h;d+=poly([xy(x,0),xy(x,h),xy(x+w,h),xy(x+w,0)],i%2?B:M,.35)+dot(...xy(x+b*w,h),3,G)}
 eq='Σ f(xᵢ) Δx = '+f(sum,5)+'   ·   ∫₀² x² dx = 8/3'
 }else{
 let m=2*b+a
 function slope(v,col,w,attr){return line(xy(-5,b*b+v*(-5-b)),xy(5,b*b+v*(5-b)),col,w,attr)}
 d+=slope(2*b,M,2,dash)+slope(m,G,3,'')+dot(...xy(b,b*b),7,M)+dot(...xy(b+a,(b+a)**2),6,G)+txt(22,38,'Tangent',M,18,'start')+txt(22,66,a?'Secant':'Limit',G,18,'start')
 eq=(a?'Δy / Δx = '+f(m)+'   ·   ':'')+'f′('+b+') = '+f(2*b)
 }
 d+=path('M'+Array.from({length:201},(_,i)=>{let x=integral?i/100:i/25-4;return xy(x,x*x)}).join(' L'),B,3.4)
 }
 }else{
 let hits=0,s=seed,rand=()=>((s=imul32(s))>>>0)/4294967296
 function imul32(v){return (Math.imul(1664525,v)+1013904223)|0}
 d=poly([[170,36],[550,36],[550,416],[170,416]],R,.06)+'<circle cx="360" cy="226" r="190" fill="#68e5d011" stroke="'+M+'" stroke-width="2"/>'
 for(let i=0;i<a;i++){let x=2*rand()-1,y=2*rand()-1,inCircle=x*x+y*y<=1;hits+=+inCircle;d+=dot(360+x*190,226+y*190,a>1500?1.7:2.8,inCircle?M:R,.84)}
 d+=txt(82,218,'Inside',M)+txt(82,254,hits,M,28)+txt(633,218,'Outside',R)+txt(633,254,a-hits,R,28)
 eq='π ≈ 4 × '+hits+' / '+a+' = '+f(4*hits/a,5)
 }
 board.innerHTML=svg(d);$('.math').textContent=eq
 }
 select(idx)
}
// Parse affine expressions into coefficient and constant without executing input.
function affine(expr){
 let input=expr.replace(/\s+/g,'').replace(/−/g,'-').replace(/×/g,'*').toLowerCase()
 let tokens=input.match(/\d+(?:\.\d+)?|\.\d+|[x()+*/-]/g)||[],p=0
 if(/\d\s+\d/.test(expr)||!tokens.length||tokens.join('')!==input||input.length>80)throw Error()
 function factor(){
 let z=tokens[p++]
 if(z==='('){let r=sum();if(tokens[p++]!==')')throw Error();return r}
 if(z==='+'||z==='-')return factor().map(x=>z==='-'?-x:x)
 if(z==='x')return [1,0]
 if(!z||!Number.isFinite(+z))throw Error()
 return [0,+z]
 }
 function term(){
 let r=factor()
 while(['*','/','(','x'].includes(tokens[p])){
 let op=tokens[p];if(op==='*'||op==='/')p++
 let a=factor()
 if(op==='/'){if(a[0]||!a[1])throw Error();r=r.map(v=>v/a[1])}
 else{if(r[0]&&a[0])throw Error();r=[r[0]*a[1]+a[0]*r[1],r[1]*a[1]]}
 }
 return r
 }
 function sum(){let r=term();while(['+','-'].includes(tokens[p])){let sign=tokens[p++]==='+'?1:-1,a=term();r=r.map((v,j)=>v+sign*a[j])}return r}
 let result=sum();if(p!==tokens.length||result.some(x=>!Number.isFinite(x)||abs(x)>1e8))throw Error()
 return result
}
function trace(){
 let host=$('#experiment')
 const nodes=[
 [87,226,'2(x + 3) = 14','Start with the whole equation. Which operation would you undo first?'],
 [310,74,'x + 3 = 7','Divide both sides by 2. The expression inside the brackets stays together.'],
 [310,222,'2x + 6 = 14','Multiply both terms by 2. The constant becomes 6.'],
 [535,222,'2x = 8','Subtract 6 from both sides. This preserves equality.'],
 [762,109,'x = 4','Substitute 4 into the original equation. Twice the sum of 4 and 3 is 14.'],
 [310,373,'2x + 3 = 14','Only the variable was doubled. Check whether 2 multiplies the constant too.'],
 [535,373,'2x = 11','Subtracting 3 here is consistent with the previous line, but that line already changed the solution.'],
 [762,373,'x = 5.5','A check exposes the error. Substitution gives 17 on the left and 14 on the right.']]
 const paths=[[0,1,4],[0,2,3,4],[0,5,2,3,4],[0,5,6,7]],counts=[38,34,18,10],names=['Divide first','Expand first','Self-correction','Unresolved error'],inks=[M,B,G,R]
 let route=-1,chosen=0,stage=0,timer,steps=[]
 host.innerHTML=`<div class="tabs"><button data-route="-1">All 100 paths</button>${names.map((n,i)=>'<button data-route="'+i+'">'+n+' · '+counts[i]+'</button>').join('')}</div>
 <div class="layout"><div><div class="board traceview"></div><p class="note">Simulated examples · 100 paths across four strategies. Wider lines represent more paths. Select an equation to inspect the step.</p><div class="tools"><button class="primary" id="replay">▷ Replay path</button><button id="step">Step forward →</button><button id="start">Restart</button></div><div class="prompt" id="explain" aria-live="polite"></div></div>
 <div class="settings"><small>YOUR SOLUTION</small><h2>2(x + 3) = 14</h2><p>Enter one equation per step. Try dividing both sides by 2 or expanding the brackets.</p>
 <form><input type="text" aria-label="Equation" maxlength="80" autocomplete="off" placeholder="e.g. x + 3 = 7" required><div class="tools"><button class="primary">Check step</button><button type="button" id="undo">Undo</button><button type="button" id="clear">Clear</button></div></form>
 <div id="feedback" role="status"></div><div class="trail"></div><p class="note">Supports linear equations in x with numbers, parentheses and + − * /. Your steps stay in this tab and clear when you leave.</p></div></div>`
 let board=$('.traceview'),status=$('#feedback'),input=$('form input')
 function halt(){clearInterval(timer);timer=0;$('#replay').textContent='▷ Replay path'}
 life.signal.addEventListener('abort',halt)
 function paint(){
 let edges='',dots='',ids=new Set(),cnt=0
 let vertical=board.clientWidth<580
 let coords=vertical?[[254,53],[89,183],[254,183],[254,315],[171,449],[419,183],[419,315],[419,449]]:nodes
 all('[data-route]').forEach(el=>{el.classList.toggle('on',+el.dataset.route===route);el.setAttribute('aria-pressed',+el.dataset.route===route)})
 paths.forEach((arr,i)=>{
 if(arr.includes(chosen))cnt+=counts[i]
 let on=route===-1||route===i
 if(on)arr.forEach(v=>ids.add(v))
 arr.slice(1).forEach((v,j)=>{
 let u=arr[j],[x,y]=coords[u],[X,Y]=coords[v],offset=(i===2?9:i===3?-8:0)
 let curve=x===X?'M'+x+' '+(y-20)+' L'+x+' '+(Y+20):'M'+(x+68)+' '+(y+offset)+' C'+((x+X)/2)+' '+(y+offset)+' '+((x+X)/2)+' '+(Y+offset)+' '+(X-68)+' '+(Y+offset)
 if(vertical){
 if(y===Y)curve='M'+(x-72)+' '+y+' L'+(X+72)+' '+Y
 else curve='M'+(x+offset)+' '+(y+25)+' C'+(x+offset)+' '+((y+Y)/2)+' '+(X+offset)+' '+((y+Y)/2)+' '+(X+offset)+' '+(Y-25)
 }
 let op=!on?.058:route<0?.65:j<stage?.98:.19
 edges+=path(curve,inks[i],counts[i]*.42,'none',op)
 if(on&&route>=0&&j===stage-1&&!reduce)edges+='<circle r="4" fill="white"><animateMotion dur="1.1s" repeatCount="indefinite" path="'+curve+'"/></circle>'
 })
 })
 nodes.forEach(([x,y,label],i)=>{
 ;[x,y]=coords[i];let color=i===chosen?G:i>=5?R:i===4?M:B
 dots+='<g tabindex="0" role="button" data-node="'+i+'" aria-label="'+label+'" opacity="'+(ids.has(i)||i===chosen?1:.43)+'"><rect x="'+(x-74)+'" y="'+(y-26)+'" width="148" height="52" rx="13" fill="#101d34" stroke="'+color+'" stroke-width="'+(i===chosen?3:1.4)+'"/>'+txt(x,y+6,label,color,19)+'</g>'
 })
 board.innerHTML=svg(edges+dots,vertical?'0 0 508 500':'0 0 850 448')
 $('#explain').innerHTML='<small>'+cnt+' / 100 simulated paths · '+nodes[chosen][2]+'</small>'+nodes[chosen][3]
 if(board.scrollWidth>board.clientWidth)board.scrollLeft=nodes[chosen][0]*board.scrollWidth/850-board.clientWidth/2
 }
 listen(window,'resize',paint,true)
 function choose(i){halt();route=i;stage=i===-1?0:paths[i].length-1;chosen=i===-1?0:paths[i][stage];paint()}
 all('[data-route]').forEach(b=>b.onclick=()=>choose(+b.dataset.route))
 function inspect(e){let n=e.target.closest('[data-node]');if(!n)return;halt();chosen=+n.dataset.node;if(route>=0&&!paths[route].includes(chosen))route=-1;stage=route<0?0:paths[route].indexOf(chosen);paint();if(e.type==='keydown')board.querySelector('[data-node="'+chosen+'"]').focus()}
 board.onclick=inspect;board.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inspect(e)}}
 function next(){if(route<0)route=2;stage=(stage+1)%paths[route].length;chosen=paths[route][stage];paint();if(stage===paths[route].length-1)halt()}
 $('#step').onclick=()=>{halt();next()}
 $('#start').onclick=()=>{halt();stage=chosen=0;paint()}
 $('#replay').onclick=()=>{if(timer)return halt();if(route<0)route=2;stage=chosen=0;paint();$('#replay').textContent='Ⅱ Pause';timer=setInterval(next,1550)}
 function update(){
 let last=steps.at(-1)
 status.textContent=last?.msg||''
 $('.trail').replaceChildren()
 steps.forEach(({raw,ok},j)=>{let span=document.createElement('span');span.className=ok?'good':'bad';span.textContent=(j+1)+'. '+raw;$('.trail').append(span)})
 $('#undo').disabled=!steps.length
 if(last?.node>=0){
 halt();let trail=[0,...steps.map(v=>v.node)].filter((v,i)=>v!==0||i===0)
 route=paths.findIndex(arr=>trail.every((n,i)=>arr[i]===n)&&arr.length===trail.length)
 chosen=last.node;stage=route<0?0:paths[route].length-1;paint()
 }else choose(-1)
 }
 $('#undo').onclick=()=>{steps.pop();update()}
 $('#clear').onclick=()=>{steps=[];input.value='';update()}
 $('form').onsubmit=e=>{
 e.preventDefault()
 try{
 let raw=input.value.trim(),s=raw.split('=');if(s.length!==2)throw Error()
 let [a,b]=affine(s[0]),[c,d]=affine(s[1]),coef=a-c
 if(abs(coef)<1e-10){status.textContent='This equation has no unique solution. Check both sides.';return}
 let answer=(d-b)/coef,ok=abs(answer-4)<1e-9
 let norm=t=>t.replace(/[\s*×]/g,'').toLowerCase()
 let node=nodes.findIndex(n=>norm(n[2])===norm(raw))
 let done=ok&&(norm(s[0])==='x'&&!c||norm(s[1])==='x'&&!a)
 let msg=done?'Solved. Substituting x = 4 gives 14 on both sides.':ok?'Equivalent equation. What operation will isolate x?':node===5?nodes[5][3]:'This changes the solution. Try substituting 4 into both sides, then revise your step.'
 if(done){
 let match=paths.findIndex(arr=>JSON.stringify(arr)===JSON.stringify([0,...steps.map(v=>v.node),node]))
 if(match>=0)msg+=' Your route matches “'+names[match]+'” ('+counts[match]+' of 100 simulated paths).'
 }
 steps.push({raw,ok,msg,node});input.value='';update();input.focus()
 }catch{status.textContent='Enter a linear equation such as 2x + 6 = 14. Use one equals sign.'}
 }
 update()
}
return {open,covers}
})()

window.fifth=(()=>{
const M='#6ef1cf',H='#ffd080',R='#ff897c',W='#eff7ff',D='#a9bfdf',V='#cebcff'
const col={C:M,H:H,M:R,'?':V,N:R},sym={C:'✓',M:'×',H:'H','?':'?',N:'×'},word={C:'Correct',M:'Miss',H:'Hint','?':'Hidden',N:'Not solo'}
const path=(d,c,w=1,o=1,css='')=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" opacity="'+o+'" class="'+css+'" stroke-linecap="round"/>'
const dot=(x,y,r,c,stroke='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const txt=(x,y,t,c=W,n=18,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-size="'+n+'" fill="'+c+'">'+t+'</text>'
const svg=(d,w,h)=>'<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+d+'</svg>'
const pct=x=>(x*100).toFixed(1)+'%',num=n=>n.toLocaleString('en-US')
const legend='<div class="legend"><span style="color:'+M+'">✓ Correct</span><span style="color:'+R+'">× Miss without hint</span><span style="color:'+H+'">H Used a hint</span></div>'
function wave(hist,last='?',cover=false){
 let codes=hist+last,d='',coords=[...codes].map((c,j)=>[65+j*145+(j===4?19:0),j===4?166:{C:95,M:221,H:157}[c]])
 for(let i=0;i<95;i++)d+=dot((i*157.8)%738,(i*i*45.29)%315,.6+i%3*.26,'#ffffff38')
 for(let j=0;j<4;j++){
 let [x,y]=coords[j],[u,v]=coords[j+1]
 for(let k=-15;k<=15;k++){
 let amp=k*(j%2?6:-6)
 let curve='M'+x+' '+(y+k*.53)+' C'+(x+57)+' '+(y+amp)+' '+(u-52)+' '+(v-amp*.84)+' '+u+' '+(v+k*.53)
 d+=path(curve,k<0?col[codes[j]]:col[codes[j+1]],k===0?2:1.1,k===0?.98:.42,k===0?'ply':'')
 }
 }
 coords.forEach(([x,y],j)=>{
 let c=codes[j],color=col[c],r=j===4?48:31
 if(j===4)for(let k=0;k<48;k++){
 let a=k*Math.PI/24,b=k%4?67:77
 d+=path('M'+(x+60*Math.cos(a))+' '+(y+60*Math.sin(a))+' L'+(x+b*Math.cos(a))+' '+(y+b*Math.sin(a)),color,1.7,.65)
 }
 d+=dot(x,y,r+12,color+'10')+dot(x,y,r+5,color+'24')+dot(x,y,r,'#101b32',color,2.4)+txt(x,y+(j===4?17:11),sym[c],color,j===4?50:34)
 if(!cover)d+=txt(x,301,'Q'+(j+1),D,21)+txt(x,331,word[c],color,21)
 })
 return svg(d,750,cover?310:354)
}
function card(){return projectCard({href:'#/projects/fifth',category:'Learning analytics / Live challenge',title:'The Fifth Question',description:'Predict a fifth mathematics response using the first four. Compare your predictions with a model trained on 12,105 practice sequences.',action:'Play five rounds',theme:'fifth',visual:wave('CHMC','?',true)})}
const source='https://sites.google.com/site/assistmentsdata/home/2009-2010-assistment-data/skill-builder-data-2009-2010'
function open(tab){
 document.title='The Fifth Question — Andy Wang'
 main.innerHTML=`<article class="lab five"><div class="crumb"><a href="#/projects">← Projects</a><a href="#/research">Research ↗</a></div><h1>The Fifth Question</h1><p class="subhead">You see the first four responses in a real math practice session. Will the learner get the fifth problem right on the first attempt without a hint?</p>
 <div class="tabs"><button>01　You vs. model</button><button>02　Pattern lab</button><button>03　Model check</button></div>
 <div id="arena"></div>
 <section style="margin:28px 0 16px;border-top:1px solid var(--hair);padding-top:20px;max-width:850px"><small>RESEARCH SUMMARY</small><h2 style="font-size:25px;margin:10px 0">Does the order of practice help us predict success?</h2><p>Using 15,269 five-problem sequences from the ASSISTments mathematics tutor, I compared four probability forecasts on 3,164 held-out learner windows. Adding counts of correct answers and hints reduced Brier error from 0.2123 to 0.1655. The position-specific model ranked responses slightly better (AUC 0.7657 versus 0.7642), but its Brier error was slightly higher (0.1671). In this exploratory split, retaining the entire four-answer sequence provided little additional predictive benefit over counts. These models predict recorded outcomes, not mastery or a causal effect of hints.</p></section>
 <details><summary>Where did the data come from?</summary>
 <p>I used the corrected, collapsed 2009–10 <a class="u" href="${source}" target="_blank" rel="noopener">ASSISTments Skill Builder dataset ↗</a>. Each example uses the first five original tutor-mode problems in a learner’s assignment, ordered by order ID. All five must be different problems with one common skill label. This leaves 15,269 sequences across 73 skills from 2,899 learners.</p>
 <p>A hint takes precedence over the score. A miss without a recorded hint may include other tutoring help. The fifth outcome combines hints and misses into one category. Topics and responses are recorded data. The connecting curves are illustrative and do not encode time or ability.</p>
 <p>Practice can end after a streak of correct answers. Requiring a fifth observation changes who appears here. A hint may signal that a problem was difficult. These comparisons cannot establish what would have happened without the hint.</p>
 <p>System reference · Feng, Heffernan & Koedinger (2009). Addressing the assessment challenge in an intelligent tutoring system that tutors as it assesses. User Modeling and User-Adapted Interaction, 19, 243–266.</p></details>
 <div class="links"><a href="assets/study/Fifth_Question_Python.zip" download="Fifth_Question_Python.zip">Python + data ↓</a><a href="assets/study/sequences.csv" download="sequences.csv">Sequences CSV ↓</a><a href="assets/study/figure.png" download="figure.png">Analysis figure ↓</a></div>
 <div class="footline"><a href="#/projects/trace">MathTrace →</a><a href="#/projects/lab">Geometry Lab →</a></div></article>`
 const arena=$('#arena'),tabs=all('.five .tabs button'),keys=['play','patterns','evidence']
 let deck=[],round=0,guess=50,revealed=false,scores=[],finished=false
 function reset(){
 let pool=NEXT.cases.slice()
 deck=Array.from({length:5},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 round=0;guess=50;revealed=finished=false;scores=[]
 }
 reset()
 function choose(i){
 history.replaceState(null,'','#/projects/fifth/'+keys[i])
 tabs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
 ;[play,patterns,evidence][i]()
 }
 function play(){
 if(finished)return recap()
 let [topic,hist,p,truth]=deck[round],outcome=truth?'C':'N'
 let prob=guess/100
 arena.innerHTML=`<div class="workbench"><div class="night"><div class="eyebrow"><small>REAL PRACTICE LOG</small><span>ROUND ${round+1} / 5</span></div><div class="topic">${topic}</div>${wave(hist,revealed?outcome:'?')}${legend}</div>
 <div class="asidebox" aria-live="polite">${revealed?`
 <small>ACTUAL FIFTH RESPONSE</small><h2>${truth?'Correct without a hint.':'A miss or a request for help.'}</h2>
 <div class="results"><div class="result">Your forecast<b>${guess}%</b></div><div class="result">Sequence model<b>${pct(p)}</b></div><div class="result">Your error · model error<b>${((truth-prob)**2).toFixed(3)} · ${((truth-p)**2).toFixed(3)}</b></div></div>
 <p>${truth===1?prob>p?'Your forecast was closer.':'The model was closer.':prob<p?'Your forecast was closer.':'The model was closer.'} Lower squared error wins.</p>
 <button class="primary" id="advance">${round===4?'See results':'Next round'} →</button>`:`
 <small>YOUR FORECAST</small><h2>Chance of independent success?</h2>
 <div class="forecast">${guess}%</div><input type="range" min="0" max="100" value="${guess}" aria-label="Your predicted probability"><div class="balance"><span>0% · unlikely</span><span>100% · certain</span></div>
 <button class="primary" id="reveal">Reveal the fifth answer →</button>
 <p>The model sees the same four outcomes and the math topic. Its forecast stays hidden until you commit.</p>`}</div></div>
 <p class="footnote">Five randomly selected test sequences. These are recorded outcomes, not simulated students. The model predicts a probability. Your guesses stay in this tab.</p>`
 if(!revealed){
 let slider=arena.querySelector('input')
 slider.oninput=()=>{guess=+slider.value;$('.forecast').textContent=guess+'%'}
 $('#reveal').onclick=()=>{scores.push([prob,p,truth]);revealed=true;play()}
 }else $('#advance').onclick=()=>{if(round===4)finished=true;else round++;revealed=false;guess=50;play()}
 }
 function recap(){
 let avg=i=>scores.reduce((s,v)=>s+(v[i]-v[2])**2,0)/scores.length,a=avg(0),b=avg(1)
 let d=''
 scores.forEach(([u,m,y],i)=>{
 let h=i*55+52
 d+=txt(40,h+6,'Q'+(i+1),D,17)+path('M86 '+h+' H574','#52637f',1.2)+dot(86+488*y,h,10,'none',W,2)+dot(86+488*u,h-6,7,M)+dot(86+488*m,h+6,7,H)
 })
 arena.innerHTML=`<div class="workbench"><div class="night"><div class="eyebrow">FIVE FORECASTS</div>${svg(d+txt(85,316,'0%',D)+txt(575,316,'100%',D),650,342)}<div class="legend"><span style="color:${M}">● You</span><span style="color:${H}">● Model</span><span>○ Actual outcome</span></div></div><div class="asidebox"><small>MEAN SQUARED ERROR</small><h2>${a<b?'You edged out the model.':a>b?'The model edged ahead.':'A tie.'}</h2><div class="result">You<b>${a.toFixed(4)}</b></div><div class="result">Model<b>${b.toFixed(4)}</b></div><p>Lower is better. Five examples make a game, not a reliable comparison. Explore all 3,164 held-out forecasts in Model check.</p><div class="tools"><button id="again">Play again</button><button id="check" class="primary">Model check →</button></div></div></div>`
 $('#again').onclick=()=>{reset();play()};$('#check').onclick=()=>choose(2)
 }
 function patterns(){
 let compare=['MMCC','CCMM'],armed=0,topic='All topics'
 let pairs=[...'CMH'].flatMap(a=>[...'CMH'].map(b=>a+b))
 arena.innerHTML=`<div class="workbench"><div class="night"><div class="eyebrow">81 POSSIBLE HISTORIES<small>Q1–2 ↓　Q3–4 →</small></div><div id="matrix"></div>${legend}<div class="linekey">0% <div class="keybar"></div>100%</div><div class="nightnote">Color shows success on question five. Larger circles mean more observations. A dash marks an unseen pattern.</div></div>
 <div class="asidebox"><small>COMPARE TWO PATHS</small><h2>Same score, different story?</h2>
 <p>Choose a topic, then select a circle or tap an answer to cycle through the three outcomes.</p>
 <select aria-label="Math topic">${Object.keys(NEXT.patterns).map(n=>'<option>'+n+'</option>').join('')}</select>
 <div id="pair"></div><p id="gap"></p></div></div>
 <p class="footnote">Descriptive view · All eligible sequences, including the training set. Small samples can produce extreme rates. Differences are not estimates of the effect of hints or question order.</p>`
 function update(){
 let table=NEXT.patterns[topic],max=Math.max(...Object.values(table).map(r=>r.size)),d=''
 function color(v){let a=v<.5?[255,137,124]:[206,188,255],b=v<.5?[206,188,255]:[110,241,207],t=v<.5?v*2:2*v-1;return 'rgb('+a.map((s,i)=>Math.round(s*(1-t)+b[i]*t)).join(',')+')'}
 for(let i=0;i<9;i++){
 let p=pairs[i],v=86+i*54
 for(let j=0;j<2;j++)d+=txt(v-10+20*j,29,sym[p[j]],col[p[j]],20)+txt(17+20*j,v+6,sym[p[j]],col[p[j]],20)
 for(let j=0;j<9;j++){
 let k=p+pairs[j],x=86+j*54,g=table[k],val=g?g.sum/g.size:0,label=k+' · '+(g?pct(val)+' of '+g.size:'no records')
 d+='<g role="button" tabindex="0" data-key="'+k+'" aria-label="'+label+'"><title>'+label+'</title><rect x="'+(x-26)+'" y="'+(v-26)+'" width="52" height="52" fill="transparent"/>'
 d+=g?dot(x,v,6+16*Math.sqrt(g.size/max),color(val)):txt(x,v+5,'–','#8992ae',14)
 if(compare.includes(k))d+=dot(x,v,24,'none',W,1.7)+txt(x+19,v-15,compare[0]===compare[1]?'=':compare[0]===k?'A':'B',W,14)
 d+='</g>'
 }
 }
 $('#matrix').innerHTML=svg(d,559,558)
 let rates=[]
 $('#pair').innerHTML=compare.map((h,i)=>{
 let g=table[h],v=g?g.sum/g.size:null;rates.push(v)
 return '<div class="history"><button data-arm="'+i+'" style="border:2px solid '+(armed===i?M:'transparent')+';color:white" aria-label="Select history '+(i?'B':'A')+'">'+(i?'B':'A')+'</button>'+[...h].map((c,j)=>'<button data-pos="'+i+j+'" aria-label="Question '+(j+1)+' '+word[c]+'" style="color:'+col[c]+'">'+sym[c]+'</button>').join('')+'<p>'+(g?'<strong>'+pct(v)+'</strong>　'+num(g.sum)+' / '+num(g.size):'No matching records')+'</p></div>'
 }).join('')
 $('#gap').textContent=rates.includes(null)?'Change a response or select another topic.':'A minus B · '+((rates[0]-rates[1])*100).toFixed(1)+' percentage points.'
 all('[data-arm]').forEach(b=>b.onclick=()=>{armed=+b.dataset.arm;update()})
 all('[data-pos]').forEach(b=>b.onclick=()=>{let [i,j]=b.dataset.pos.split('').map(Number),a=[...compare[i]];a[j]={C:'M',M:'H',H:'C'}[a[j]];compare[i]=a.join('');armed=i;update()})
 }
 function pick(e){let b=e.target.closest('[data-key]');if(!b)return;compare[armed]=b.dataset.key;armed=1-armed;update();if(e.type==='keydown')$('#matrix [data-key="'+b.dataset.key+'"]').focus()}
 $('#matrix').onclick=pick;$('#matrix').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}}
 arena.querySelector('select').onchange=e=>{topic=e.target.value;update()};update()
 }
 function evidence(){
 arena.innerHTML=`<div class="workbench"><div class="night"><div class="eyebrow"><small>CALIBRATION</small>3,164 TEST WINDOWS</div><div id="cal"></div><div id="caltext"></div><input type="range" min="0" max="9" value="8" aria-label="Probability bin"><div class="nightnote">Select a dot. Its size reflects the number of predictions. The diagonal marks perfect agreement between forecasts and outcomes.</div></div>
 <div class="asidebox"><small>HELD-OUT LEARNERS</small><h2>Did order help?</h2><p>Counting correct answers and hints alongside the topic gave the lowest probability error. The sequence model ranked cases slightly better.</p>
 <table><thead><tr><th>Model</th><th>Brier ↓</th><th>AUC ↑</th></tr></thead><tbody>${NEXT.metrics.map((r,i)=>'<tr class="'+(i===3?'picked':'')+'"><td>'+r.model+'</td><td>'+r.brier.toFixed(4)+'</td><td>'+r.auc.toFixed(4)+'</td></tr>').join('')}</tbody></table>
 <p>The challenge uses the sequence model. Its four input positions distinguish a miss followed by a success from the reverse.</p><p>Brier measures squared probability error. AUC measures how often a success is ranked above a non-success, with half credit for ties.</p></div></div>
 <p class="footnote">Python · pandas · scikit-learn · Logistic regression with one-hot categorical inputs. A learner-level split kept all 580 test learners out of the 2,319-learner training set. The base rate uses the training mean. This is one split, with repeated assignments per learner. Small score differences may reflect sampling variation.</p>`
 function draw(idx){
 let d='',x=t=>68+455*t,y=t=>401-351*t
 for(let j=0;j<=5;j++){
 let z=j/5
 d+=path('M68 '+y(z)+' H523 M'+x(z)+' 50 V401','#324160')+txt(55,y(z)+6,j*20+'%',D,15,'end')+txt(x(z),432,j*20+'%',D,15)
 }
 d+=txt(68,26,'Observed success',W,18,'start')+txt(296,469,'Mean forecast',W,18)+path('M68 401 L523 50',D,1.5,.7)
 NEXT.cal.forEach(([n,u,v],j)=>{d+='<g role="button" tabindex="0" data-bin="'+j+'" aria-label="Bin '+(j+1)+', '+n+' predictions">'+dot(x(u),y(v),5+.46*Math.sqrt(n),idx===j?H:M,'#0b1428',1.3)+dot(x(u),y(v),21,'transparent')+'</g>'})
 $('#cal').innerHTML=svg(d,567,480)
 let [n,p,q]=NEXT.cal[idx]
 $('#caltext').innerHTML='<small>'+idx*10+'–'+(idx+1)*10+'% BIN　/　n = '+n+'</small><div class="topic">'+pct(p)+' forecast　·　'+pct(q)+' observed</div>'
 arena.querySelector('input').value=idx
 }
 function inspect(e){let n=e.target.closest('[data-bin]');if(n){draw(+n.dataset.bin);if(e.type==='keydown')$('#cal [data-bin="'+n.dataset.bin+'"]').focus()}}
 $('#cal').onclick=inspect;$('#cal').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inspect(e)}}
 arena.querySelector('input').oninput=e=>draw(+e.target.value);draw(8)
 }
 tabs.forEach((b,i)=>b.onclick=()=>choose(i));choose(Math.max(0,keys.indexOf(tab)))
}
return {card,open}
})()

window.pulse=(()=>{
const C=['#72e4d1','#ffc67c','#ff8798','#ada9e2'],W='#eff6fc',D='#afc5df',names=['Early','Deadline','Late','No submission by +7'],fmt=n=>Number(n).toLocaleString('en-US'),f=(v,k=1)=>Number(v).toFixed(k)
function line(x,y,X,Y,col,w=1,op=1){return '<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+col+'" stroke-width="'+w+'" opacity="'+op+'" fill="none"/>'}
function path(d,c,w=2,fill='none',op=1){return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" opacity="'+op+'" stroke-linejoin="round" stroke-linecap="round"/>'}
function textAt(x,y,t,c=W,size=17,align='middle'){return '<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+align+'">'+t+'</text>'}
function dot(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function svg(d,w,h){return '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+d+'</svg>'}
function coverArt(){
 let d=''
 for(let x=50;x<590;x+=30)d+=line(x,38,x,330,'#426282',.5,.44)
 for(let y=40;y<340;y+=28)d+=line(45,y,600,y,'#426282',.5,.44)
 let x=day=>42+(day+14)*25
 d+='<rect x="'+x(-2)+'" y="36" width="50" height="295" fill="#ffc67c15"/>'
 d+=line(x(0),25,x(0),343,C[1],2)+textAt(x(0),19,'DUE',C[1],14)
 for(let k=0;k<4;k++){
  let actual=[[12.5167,10.4581,10.4316,12.1682,13.5624,13.9071,12.7855,12.2213,11.5148,11.466,13.6625,14.6721,11.8285,10.9794,10.486,9.7754,9.0395,9.6714,10.4002,10.883,10.0005,9.6681],[13.0613,7.7462,7.1139,8.1804,9.3919,9.8622,10.247,9.3784,8.8244,8.4274,10.6503,13.4858,17.5578,19.5922,13.6605,7.6959,6.3663,6.9192,8.0986,8.2733,8.0189,7.4289],[12.4047,4.954,4.6687,4.4759,4.866,6.1385,5.4496,5.0516,4.8436,4.9137,5.7679,7.6648,8.9669,10.0942,9.7018,7.8991,6.8397,7.9591,7.9367,8.5981,8.1205,7.7237],[10.0094,2.6363,2.4195,2.2915,2.6474,3.142,2.9568,2.7042,2.5028,2.6757,2.2927,3.178,3.5607,3.8983,2.8773,2.085,1.8162,1.7153,2.285,2.8153,2.7247,2.5636]],baseline=84+k*79,pts=actual[k].map((v,j)=>[x(j-14),baseline-55*v/Math.max(...actual.flat())])
  let p='M'+pts.join(' L')
  d+=path(p+' L'+x(7)+' '+baseline+' L'+x(-14)+' '+baseline+' Z','none',0,C[k],.11)+path(p,C[k],2.5)
  pts.forEach(([x,y])=>d+=dot(x,y,2.9,C[k]))
 }
 return svg(d+textAt(x(-14),363,'−14',D,15)+textAt(x(-7),363,'−7',D,15)+textAt(x(7),363,'+7',D,15),640,380)
}
function card(){return projectCard({href:'#/projects/deadline',category:'Learning analytics / Open University',title:'The Deadline Effect',description:'Explore 26,803 assignment-aligned enrolment windows and compare study activity and grades across early, deadline-day, and late submitters.',action:'Explore the study',theme:'deadline',visual:coverArt()})}
function open(){
 document.title='The Deadline Effect — Andy Wang'
 main.innerHTML=`<article class="lab pulse"><div class="crumb"><a href="#/projects">← Projects</a><a href="#/research">Research ↗</a></div><h1>The Deadline Effect</h1><p class="subhead">What happens to online learning activity as an assignment deadline approaches? Explore real digital traces, then compare the marks received by early, deadline and late submitters.</p>
 <div class="tabs"><button>Activity timeline</button><button>Weekly comparison</button><button>Score distributions</button></div>
 <div class="layout"><div><div class="board"><div class="eyebrow"><small id="plotTitle"></small></div><div id="plot"></div><div id="controls"></div><div id="legend"></div></div></div>
 <div class="settings"><small>EXPLORE THE DATA</small><h2 id="finding"></h2><p id="interpret"></p><label for="module">Course</label><select id="module" class="sel">${Object.keys(PULSE.scopes).map((n,i)=>'<option value="'+n+'">'+(i?'Course '+i:'All courses')+'</option>').join('')}</select><p class="course-note">Course 1–7 are display labels for the original anonymous module codes (AAA–GGG).</p><div id="side"></div></div></div>
 <section class="report"><small>RESEARCH REPORT · SECONDARY DATA ANALYSIS</small><h2>Research question</h2><p>Are changes in digital activity around assignment deadlines associated with submission timing and grades? The study compares the first eligible tutor-marked assignment in each module presentation, aligning activity to its published due date.</p>
 <h2>Data and method</h2><p>The UK Open University Learning Analytics Dataset (OULAD) contains 10,655,280 resource-day activity records from 2013–14. Python reads the complete log in chunks, joins registration and assessment records, and sums clicks from day −14 to +7 around each scheduled deadline. The eligible cohort contains 26,803 enrolment windows from 24,605 learners, 22 module presentations, seven coded modules, and 5,344,447 logged clicks. Zero-click days are retained.</p>
 <p>Early submitters submitted at least three days before the deadline; the deadline cohort submitted during the final two days or on the due date; late submitters submitted within the following seven days. The remaining cohort had no submission recorded by day +7. Banked assessments and registrations not active over the window were excluded.</p>
 <h2>What did we find?</h2><p>The total activity of deadline submitters in days −2 to 0 was 1.72 times the activity in days −9 to −7, which are the corresponding weekdays one week earlier. For early submitters, the ratio was 0.86. Mean graded marks for early and deadline submitters were close (75.4 and 75.0 out of 100); late submitters averaged 67.4. These comparisons are observational. They suggest a reason to investigate engagement rhythms, but they cannot show that cramming or submitting late caused different marks.</p>
 <h2>Why this matters</h2><p>Online platforms give educators a record of activity, but a spike near a deadline need not mean deep learning. An instructor could investigate whether scheduling reminders or offering flexible practice changes activity and subsequent understanding, using a prospective study with appropriate consent.</p>
 <details><summary>Limitations and data definitions</summary><p>Click counts are resource-day summaries, not time spent or direct measures of attention. Offline learning is unobserved. Dates are relative days, not clock times, and individual extensions cannot be accounted for. Submission groups use information available after the deadline, so this analysis is not a live prediction. Mean marks exclude ungraded submissions. Eligibility excludes early withdrawals; learners may appear more than once. Course mix and prior attainment may confound comparisons; no equivalence or significance test has been conducted.</p></details>
 <p><a href="https://doi.org/10.24432/C5KK69" target="_blank" rel="noopener">Original OULAD dataset ↗</a> · CC BY 4.0<br>Kuzilek, Hlosta & Zdrahal (2017), <a href="https://doi.org/10.1038/sdata.2017.171" target="_blank" rel="noopener">Scientific Data 4, 170171 ↗</a></p>
 <div class="links"><a href="assets/deadline/Deadline_Python.zip" download="Deadline_Python.zip">Python + CSV ↓</a><a href="assets/deadline/deadline_windows.csv" download="deadline_windows.csv">26,803 windows ↓</a><a href="assets/deadline/deadline_analysis.png" download="deadline_analysis.png">Analysis figure ↓</a></div></section>
 <div class="footline"><a href="#/projects/fifth">The Fifth Question →</a><a href="#/projects/lab">Geometry Lab →</a></div></article>`
 let index=0,scope='All modules',day=0,enabled=[true,true,true,true],scoreBin=7,anim=0,last=0
 const tabs=all('.pulse .tabs button'),plot=$('#plot'),title=$('#plotTitle'),controls=$('#controls'),legend=$('#legend'),side=$('#side')
 function halt(){cancelAnimationFrame(anim);anim=0;let b=$('#runPulse');if(b)b.textContent='▷ Replay timeline'}
 life.signal.addEventListener('abort',halt)
 function select(i){halt();index=i;tabs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});draw()}
 tabs.forEach((b,j)=>b.onclick=()=>select(j))
 $('#module').onchange=e=>{scope=e.target.value;halt();draw()}
 function stat(label,value,col){return '<div class="stat"><span>'+label+'</span><strong style="color:'+col+'">'+value+'</strong></div>'}
 function legendDraw(rows){
 legend.innerHTML='<div class="dataLegend">'+rows.map((r,i)=>'<button data-i="'+i+'" aria-pressed="'+enabled[i]+'"><span class="line" style="background:'+C[i]+'"></span>'+names[i]+' · '+fmt(r.n)+'</button>').join('')+'</div>'
 all('.dataLegend button').forEach((b,i)=>b.onclick=()=>{if(enabled[i]&&enabled.filter(Boolean).length===1)return;enabled[i]=!enabled[i];draw()})
 }
 function draw(){
 let rows=PULSE.scopes[scope],d='',visible=rows.filter((r,i)=>enabled[i])
 legendDraw(rows)
 if(index===0){
 title.textContent='MEAN DAILY VLE CLICKS / ELIGIBLE ENROLMENT'
 let max=Math.ceil(Math.max(...visible.flatMap(r=>r.daily))/10)*10||10,x=j=>58+j*28,y=v=>320-v/max*260
 d+='<rect x="'+(x(12)-14)+'" y="48" width="84" height="272" rx="5" fill="#ffc67c10"/>'
 for(let k=0;k<=5;k++){let v=max*k/5;d+=line(58,y(v),x(21),y(v),'#5f7593',.7,.5)+textAt(48,y(v)+5,f(v,0),D,15,'end')}
 for(let j of [0,7,12,14,21])d+=textAt(x(j),347,j===14?'Due':(j>14?'+':'')+(j-14),j===14?C[1]:D,16)
 d+=line(x(14),42,x(14),320,C[1],1.5,.65)
 rows.forEach((r,i)=>{if(!enabled[i])return;let pts=r.daily.map((v,j)=>[x(j),y(v)]);d+=path('M'+pts.join(' L')+' L'+x(21)+' 320 L58 320 Z','none',0,C[i],.05)+path('M'+pts.join(' L'),C[i],3)+pts.map(([x,y],j)=>dot(x,y,j===day+14?6:2.6,C[i])).join('')})
 d+=line(x(day+14),39,x(day+14),320,W,1.6,.85)+textAt(Math.max(78,Math.min(625,x(day+14))),28,(day===0?'Deadline':'Day '+(day>0?'+':'')+day),W,17)
 plot.innerHTML=svg(d,690,370)
 controls.innerHTML='<div class="readout">Day '+(day>0?'+':'')+day+'</div><input id="daySlide" type="range" min="-14" max="7" value="'+day+'" aria-label="Day relative to deadline"><button id="runPulse">'+(anim?'Ⅱ Pause':'▷ Replay timeline')+'</button>'
 $('#daySlide').oninput=e=>{halt();day=Number(e.target.value);draw()}
 $('#runPulse').onclick=()=>{if(anim)return halt();day=-14;last=0;function tick(t){if(!last||t-last>225){last=t;draw();if(day>=7){halt();return}day++}anim=requestAnimationFrame(tick)}anim=requestAnimationFrame(tick)}
 plot.onpointerdown=e=>{halt();let r=plot.querySelector('svg').getBoundingClientRect();day=clamp(Math.round(((e.clientX-r.left)/r.width*690-58)/28)-14,-14,7);draw()}
 $('#finding').textContent='Where is the activity peak?';$('#interpret').textContent='Move the cursor to a day to compare mean clicks. Shaded days are the three-day deadline window.'
 side.innerHTML=rows.map((r,i)=>enabled[i]?stat(names[i],f(r.daily[day+14]),C[i]):'').join('')+'<p class="note">Clicks per enrolment, including zero-activity days.</p>'
 }else if(index===1){
 title.textContent='SAME WEEKDAYS · ONE WEEK APART'
 let max=Math.max(...visible.map(r=>Math.max(r.previous_3day_clicks,r.deadline_3day_clicks)/r.n))||1
 rows.forEach((r,i)=>{
 if(!enabled[i])return
 let y=70+i*86,a=r.previous_3day_clicks/r.n,b=r.deadline_3day_clicks/r.n,xa=210+a/max*390,xb=210+b/max*390
 d+=textAt(16,y+4,names[i],C[i],16,'start')+line(210,y,610,y,'#38526e',1)+line(xa,y,xb,y,C[i],4)
 d+='<circle cx="'+xa+'" cy="'+y+'" r="8" stroke="'+C[i]+'" stroke-width="2.5" fill="#132239"/>'+dot(xb,y,8,C[i])+textAt(xa,y-15,f(a),D,15)+textAt(xb,y+26,f(b),C[i],15)
 })
 plot.innerHTML=svg(d+textAt(210,26,'0',D,14)+textAt(610,26,f(max)+' clicks',D,14),650,402)
 controls.innerHTML='<div class="hint">○ Previous week (−9 to −7)　 ● Deadline window (−2 to 0)</div>'
 plot.onpointerdown=null
 $('#finding').textContent='A rush at the deadline?';$('#interpret').textContent='Both windows contain the same weekdays. Each marker is the group’s three-day total divided by its enrolment count.'
 side.innerHTML=rows.map((r,i)=>enabled[i]?stat(names[i],r.ratio===null?'—':f(r.ratio,2)+'×',C[i]):'').join('')+'<p class="note">Ratios compare aggregate activity in the final three days with the earlier window.</p>'
 }else{
 title.textContent='GRADED SUBMISSIONS · SCORE DISTRIBUTION'
 let max=Math.max(.01,...rows.flatMap((r,i)=>enabled[i]&&r.score_n?r.hist.map(n=>n/r.score_n):[]))
 let x=j=>72+j*60
 for(let k=0;k<3;k++){
 let r=rows[k],y=76+k*101;d+=textAt(15,y-28,names[k],C[k],18,'start')+line(72,y+28,620,y+28,'#475e7b',1)
 if(!enabled[k]||!r.score_n)continue
 r.hist.forEach((n,j)=>{let h=61*n/r.score_n/max;d+='<g role="button" tabindex="0" data-score="'+j+'" aria-label="Score bin '+j*10+'"><rect x="'+(x(j)-11)+'" y="'+(y+28-h)+'" width="35" height="'+h+'" rx="4" fill="'+C[k]+'" opacity="'+(scoreBin===j?1:.48)+'"/></g>'})
 d+=textAt(656,y-28,r.score_mean===null?'—':'mean '+f(r.score_mean),C[k],16,'end')
 }
 for(let j=0;j<=10;j++)if(j%2===0)d+=textAt(61+j*59,378,j*10,D,15)
 d+='<rect x="'+(x(scoreBin)-16)+'" y="39" width="45" height="305" fill="none" stroke="#ffffff70" rx="5" pointer-events="none"/>'
 plot.innerHTML=svg(d,690,400)
 controls.innerHTML='<div class="readout">Score '+scoreBin*10+'–'+(scoreBin===9?100:'&lt;'+(scoreBin+1)*10)+'</div><input id="scoreRange" type="range" min="0" max="9" value="'+scoreBin+'" aria-label="Select score range">'
 $('#scoreRange').oninput=e=>{scoreBin=+e.target.value;draw()}
 function scorePick(e){let g=e.target.closest('[data-score]');if(g){scoreBin=+g.dataset.score;draw()}}
 plot.onpointerdown=scorePick;plot.onkeydown=e=>{if(index===2&&(e.key==='Enter'||e.key===' ')){e.preventDefault();scorePick(e)}}
 $('#finding').textContent='Is late submission associated with marks?';$('#interpret').textContent='Compare the percentage of graded submissions in each ten-point score range. Missing grades are excluded.'
 side.innerHTML=rows.slice(0,3).map((r,i)=>enabled[i]?stat(names[i]+' · mean '+(r.score_mean===null?'—':f(r.score_mean)),r.score_n?f(r.hist[scoreBin]/r.score_n*100)+'%':'—',C[i]):'').join('')+'<p class="note">No-submission cohort has no grades in this analysis. Grade distributions do not establish a causal effect.</p>'
 }
 }
 select(0)
}
return {card,open}
})()
