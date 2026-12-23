
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], main=$('main'),pad=n=>String(n).padStart(2,'0'), clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),raf=requestAnimationFrame
const seal='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 40" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="square" fill="none"><rect x="1.6" y="1.6" width="48.8" height="36.8"/><path d="M7 30L14 10L21 30M10 23H18M23 10L28 30L34 15L39 30L45 10"/></svg>'
const icon=document.createElement('link');icon.rel='icon';icon.href='data:image/svg+xml,'+encodeURIComponent(seal.replace('currentColor','#D2462E'));document.head.append(icon)
const toggle='<button class="toggle" data-koi-ignore aria-label="Toggle theme"><svg viewBox="0 0 256 256" stroke="currentColor" stroke-width="23" stroke-linejoin="round" stroke-linecap="round" fill="none"><path class="moon" d="M224 149A99 99 0 0 1 107 32a90 90 0 0 0 117 117Z"/><g class="sun"><circle cx="128" cy="128" r="55"/><path d="M128 14v18m0 192v18M14 128h18m192 0h18M47 47l13 13m136 136 13 13M47 209l13-13M196 60l13-13"/></g></svg></button>'
const routes=['about','projects','research','cv'],labels=['About Me','Projects','Research','CV']
const links=labels.map((n,i)=>'<a style="--delay:'+(80+65*i)+'ms" href="#/'+routes[i]+'">'+n+'</a>').join('')
$('header').innerHTML='<a class="seal" href="#/" aria-label="Andy Wang home" data-koi-avoid>'+seal+'</a><nav data-koi-avoid>'+links+toggle+'</nav><button id="menu" class="mobile" aria-expanded="false" aria-controls="overlay" data-koi-avoid>'+seal+profile.name+'<i></i></button><div class="mobile" id="overlay"><a href="#/" style="--delay:0ms">Home</a>'+links+'<div>'+toggle+'</div></div>'
function menu(open=false){document.body.classList.toggle('menu',open);$('#menu').setAttribute('aria-expanded',open);main.inert=open}
$('#menu').onclick=()=>menu(!document.body.classList.contains('menu'))
$('#overlay').onclick=e=>{if(e.target.closest('a'))menu()}
let redraw=()=>{}
all('.toggle').forEach(el=>el.onclick=()=>{theme(root.classList.contains('dark')?'light':'dark');try{localStorage.theme=root.className}catch{}redraw()})
onkeydown=e=>{if(e.key==='Escape'){menu();}}
const cvFile='assets/Andy_Wang_CV.pdf';
let cvURL;
function cvHref(){
 if(!cvFile.startsWith('data:'))return cvFile;
 if(!cvURL){const bytes=Uint8Array.from(atob(cvFile.split(',')[1]),c=>c.charCodeAt(0));cvURL=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));}
 return cvURL;
}
function cvLink(cls='u'){return '<a class="'+cls+'" href="'+cvHref()+'" target="_blank" rel="noopener">View CV ↗</a>'}
const portrait='<img alt="Andy Wang" src="assets/andy.webp">'
let first=true
function pond(){
 main.innerHTML=`<section class="pond"><canvas aria-hidden="true"></canvas>
 <div class="copy profile-intro" data-koi-avoid>
 <a class="avatar" href="#/about" aria-label="About Andy Wang">${portrait}</a>
 <div class="lead">I’m Andy, a mathematics teacher.</div>
 <div class="profile-details">
 <p>I teach algebra and lead the AI Web Club at BASIS Bilingual School Guangzhou.</p>
 <p>My <a class="u" href="#/research">research interests</a> include AI feedback and mathematical reasoning.</p>
 <div class="social"><a class="u" href="#/about">About me</a> &nbsp;/&nbsp; <a class="u" href="${cvHref()}" target="_blank" rel="noopener">View CV</a></div>
 </div></div>
 <h1 data-koi-avoid>Andy Wang</h1><div class="count" aria-live="polite" data-koi-avoid><div>koi <span id="koi"></span></div><div>food <span id="food"></span></div></div>
 <button class="scroll-cue" type="button" data-koi-ignore data-koi-avoid aria-label="Scroll to About Me"><span>Explore below</span><span aria-hidden="true">↓</span></button></section>
 <div class="home-stack">
 <section class="home-section" id="home-about">${bioMarkup(0,true)}</section>
 <section class="home-section" id="home-projects">${window.labs?projectsMarkup(true):'<article class="bio projects"><h2 class="home-section-title">Projects</h2><p class="intro">'+pages[1][1]+'</p><div class="project-loading" role="status">Loading projects…</div></article>'}</section>
 <section class="home-section" id="home-research">${researchMarkup(true)}</section>
 <section class="home-section" id="home-cv">${bioMarkup(3,true)}</section>
 <footer class="home-end"><span>Andy Wang</span><button type="button" id="backTop">Back to top ↑</button></footer></div>`
 scrollTo({top:0,behavior:'instant'});
 $('.scroll-cue').onclick=()=>$('#home-about').scrollIntoView({behavior:reduce?'instant':'smooth'});
 $('#backTop').onclick=()=>scrollTo({top:0,behavior:reduce?'instant':'smooth'});
 loadLabs();
 if(first&&!reduce)all('.pond .copy,.pond h1').forEach((el,i)=>{let a=el.animate([{opacity:0},{opacity:1}],{duration:i?300:400,delay:i?200:0,easing:'ease-out',fill:'backwards'});setTimeout(()=>a.finish(),1500)})
 first=false;root.classList.remove('anim');engine()
}
let life
function listen(el,event,fn,passive=false){el.addEventListener(event,fn,{signal:life.signal,passive})}
function diagram(i){
 let d=''
 for(let j=0;j<22;j++){
 let t=j/21
 if(i===0)d+='<path d="M 4 '+(90-84*t)+' L '+(4+192*t)+' 6" />'
 if(i===1)d+='<ellipse cx="100" cy="50" rx="89" ry="38" transform="rotate('+(j-10)*1.75+' 100 50)" />'
 if(i===2)d+='<path d="M4 '+(5+4*j)+' Q100 '+(165-12*j)+' 196 '+(5+4*j)+'"/>'
 }
 return '<svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">'+d+'</svg>'
}
const pages=[
['About Me','I’m Jiazhi (Andy) Wang, a mathematics educator interested in the intersection of mathematics education, learning analytics, and AI in education.',[
 ['Teaching','BASIS Bilingual School Guangzhou','Mathematics teaching & AI Web Club','I teach mathematics to students in Grades 6–7. I use weekly tests, benchmark assessments, and exit tickets to identify learning difficulties and guide differentiated practice, feedback, and academic support. I also lead the AI Web Club (Grades 6–9), where students plan, develop, publish, and refine websites with AI tools.'],
 ['Education','Ithaca & Urbana','From mathematics to education','I earned an M.Eng. in Operations Research and Information Engineering from Cornell University (2025) and a B.S. in Mathematics and Statistics from the University of Illinois Urbana-Champaign (2024), graduating with Highest Honors and a Dean’s Scholarship.'],
 ['Research interests','Mathematics education · AI','Understanding learning through data','I am interested in how learning data and AI tools can help teachers identify and respond to students’ mathematical difficulties. My personal projects use Python, statistical modeling, and machine learning to investigate learning behavior, mathematical errors, and early signs of course withdrawal. <a class="u" href="#/research">Explore my research ↗</a>'],
 ['Research experience','UIUC · 2023–2024','Computational modeling','As a research assistant in the Taher Saif Lab, I developed a Python-based Motor-Clutch simulation to model cellular traction forces and analyzed cancer-cell responses to the extracellular matrix.']
]],
['Projects','Independent research projects using public learning datasets, Python, machine learning, and interactive data visualization, alongside prototypes for mathematics instruction.',[]],
['Research','How can we tell when a student understands why a mathematical method works?',[
 ['Public data analysis','Learning analytics · OULAD','The Deadline Effect','<a class="u" href="#/projects/deadline">Explore The Deadline Effect ↗</a><br><br>Using 10.7 million resource-day activity records from the Open University, I aligned 26,803 enrolment windows to published assignment deadlines. Activity for the deadline-day cohort rose to 1.72 times its previous-week level during the last three days, while the early and deadline cohorts had similar mean graded scores (75.4 and 75.0). These are descriptive associations, not causal effects of cramming. Methods, data and Python code are available in the project.'],
 ['Secondary analysis','Learning analytics · Python','Does the order of practice matter?','<a class="u" href="#/projects/fifth">The Fifth Question ↗</a><br><br>I used 15,269 five-problem windows from the ASSISTments math tutor to compare forecasts for learners excluded from training. A model using topic and counts had slightly lower Brier error than a position-by-position model (0.1655 vs. 0.1671). Their ranking performance was similar.<br><br>Only assignments reaching a fifth problem qualified. This matters because a correct streak can end practice early. These data cannot establish whether hints cause better or worse outcomes. <a class="u" href="#/projects/fifth/evidence">Inspect the models and data ↗</a>'],
 ['Study proposal 01','Geometry · No data collected','Does control over a model improve transfer?','<a class="u" href="#/projects/lab">Interactive Geometry Lab ↗</a><br><br>For a lesson on cone surface area, I would randomly assign students within each class to one of three formats after a short pretest. Each group would see the same examples, prompts and instructional time.<br><br><b>A · Static diagrams</b> — Study a sequence of still images showing a cone opening into a sector.<br><b>B · Animation</b> — Watch the same steps in a fixed animation.<br><b>C · Interactive model</b> — Control the unfolding and change the radius and height.<br><br>The primary outcome would be performance on a new problem one week later, without the model. For example, can students design a paper shade from a given arc length and slant height? A separate rubric would score their explanations of why the arc equals the base circumference. I would compare C with B and B with A, accounting for pretest scores and classroom grouping.'],
 ['Study proposal 02','Learning analytics · No data collected','What does a correction tell us?','<a class="u" href="#/projects/trace">MathTrace ↗</a><br><br>Two students can reach the same answer by different routes. I would compare students who revise a distribution error independently with those who revise after a hint. Can each group explain the correction and solve a structurally similar equation later?<br><br>I would pair step sequences with written explanations, check the agreement of two independent raters and account for prior attainment. The comparison would be observational. The routes alone cannot establish why a student made a choice.'],
 ['Study status','Planning stage','Data and participation','The demos use generated examples and do not submit student work. Any classroom study would begin only after the relevant ethics and school approvals, guardian consent and student assent. Participation would be voluntary and separate from grading.'],
 ['Research interests','Mathematics education','Explaining a solution','When students solve an algebra problem, what can their explanations tell us about how they understand each step? I’m especially interested in the reasoning behind a change of strategy.'],
 ['Questions I’m exploring','AI in education','When does a hint help?','If an AI tool points out a mistake, can the student explain the correction in their own words? Can they apply the same idea to a new problem without another hint?'],
 ['Methods of interest','Learning analytics','Learning from revisions','I’m interested in comparing a first attempt with a revised solution. Which changes suggest that a student has reconsidered an idea, and which simply reflect a corrected calculation?']
]],
['Curriculum Vitae','Jiazhi (Andy) Wang · Mathematics educator & independent researcher',[
 ['Education','2025','Cornell University','M.Eng. in Operations Research and Information Engineering. Coursework: optimization, machine learning engineering, natural language processing, and data science.'],
 ['','2024','University of Illinois Urbana-Champaign','B.S. in Mathematics and Statistics (double major). Highest Honors; Dean’s Scholarship. Coursework: statistical modeling, applied machine learning, probability, numerical methods, and real analysis.'],
 ['Research projects','2026','Independent research projects','<a class="u" href="#/projects/memory">The Memory Clock</a> · <a class="u" href="#/projects/atlas">The Wrong Answer Atlas</a> · <a class="u" href="#/projects/signal">The Early Warning Window</a>. Public-data studies using Python, clustering, PCA, logistic regression, and gradient boosting.'],
 ['Research experience','Oct 2023 – Aug 2024','Taher Saif Lab · University of Illinois Urbana-Champaign','Research Assistant, MechSE. Supervisor: Bashar Emon. Developed a Python-based Motor-Clutch simulation to model cellular traction forces and analyzed cancer-cell responses to the extracellular matrix.'],
 ['Publications','2023','Guangzhou Housing Price Prediction Based on Machine Learning Regression Models','Huang, Z.†, Li, K.†, Wang, C.†, &amp; Wang, J.† (2023). <i>Highlights in Science, Engineering and Technology, 44</i>, 307–317. <a class="u" target="_blank" rel="noopener" href="https://doi.org/10.54097/hset.v44i.7355">DOI ↗</a><br>† All authors contributed equally.'],
 ['Professional experience','Jul 2026 – Present','BASIS Bilingual School Guangzhou','Subject Expert Teacher – Mathematics; AI Web Club Instructor. Teach mathematics in Grades 6–7; use formative and summative assessments to guide instruction and support. Lead AI Web Club for Grades 6–9 and serve as a Grade 7 advisor.'],
 ['','Aug 2025 – Jul 2026','Minxin Hong Kong School','Mathematics Teacher and EdTech Team Member. Taught DSE Mathematics in Grades 7, 9, and 11. Led 8–10 AI integration workshops and demonstration lessons for 60+ teachers.'],
 ['','May 2024 – Aug 2025','Victory Education','Mathematics and Research Mentor (part-time). Delivered 300+ hours of AP Calculus BC and AP Statistics instruction to 20 students; mentored five students whose research was published and advised 10+ students on academic portfolio websites.'],
 ['','Jan 2022 – Aug 2025','Two More Steps Education','Mathematics Competition Teacher (part-time). Taught AMC 8, AMC 10, and Math Kangaroo in English to 50+ students; coached 30+ students to competition distinctions.'],
 ['','May 2022 – Jan 2024','University of Illinois Urbana-Champaign','Teaching Assistant. Conducted weekly calculus office hours in English and addressed more than 100 student questions; graded assignments and provided feedback on mathematical reasoning.'],
 ['','May 2023 – Aug 2023','Kuaishou Technology','Data Analyst Intern. Analyzed short-form drama advertising performance and built SQL-based business intelligence dashboards.'],
 ['Skills & languages','Programming · Analysis · Tools','Research and technical skills','Python (pandas, NumPy, scikit-learn, Matplotlib), R, SQL; regression, gradient boosting, K-means clustering, PCA, model evaluation; SPSS, Tableau, Excel, LaTeX. Mandarin Chinese (native), English (fluent), Spanish (basic).'],
 ['Certification','','Teaching qualification','Senior High School Mathematics Teacher Qualification Certificate (China).']
]]
]
function headingMarkup(title,home){return home?'<h2 class="home-section-title">'+title+'</h2>':'<h1>'+title+'</h1>'}
function pageFooter(i,home){return home?'<div class="home-section-link"><a href="#/'+routes[i]+'">Open '+labels[i]+' page ↗</a></div>':'<footer><a href="#/">← Home</a><a href="#/'+routes[(i+1)%4]+'">'+labels[(i+1)%4]+' →</a></footer>'}
function bioMarkup(i,home=false){
 let [heading,lead,entries]=pages[i];
 if(i===3&&home)heading='CV';
 return `<article class="bio ${i===3?'cv':''}">${i===0?'<div class="aboutTop"><div>':''}${headingMarkup(heading,home)}<p class="intro">${lead}</p>${i===0?'</div><div class="photo">'+portrait+'</div></div>':''}
 ${i===3?cvLink("view-cv"):''}
 ${entries.map(([label,date,title,copy],j)=>`<section class="entry"><div class="label">${label}<small>${date}</small>${i===1?diagram(j):''}</div><div><h2>${title}</h2><p>${copy}</p></div></section>`).join('')}
 ${pageFooter(i,home)}</article>`
}
function loadLabs(){
 if(window.labs||document.querySelector('#labcode'))return;
 let st=document.createElement('link');st.rel='stylesheet';st.href='assets/labs.css';document.head.append(st);
 let sc=document.createElement('script');sc.src='assets/labs.js';sc.id='labcode';
 sc.onload=()=>{if(location.hash.split('/')[1]==='projects')render();else if($('#home-projects'))$('#home-projects').innerHTML=projectsMarkup(true)};
 sc.onerror=()=>{let p=$('#home-projects .project-loading');if(p)p.innerHTML='Unable to load projects. <a class="u" href="#/projects">Open Projects ↗</a>';else if(location.hash.split('/')[1]==='projects')main.textContent='Please check that the assets folder is next to index.html.';sc.remove()};
 document.head.append(sc);
}
function render(){
 life?.abort();life=new AbortController();menu();redraw=()=>{};main.replaceChildren()
 let [,route,tool]=location.hash.split('/')
 let i=routes.indexOf(route)
 document.title=i<0?profile.name:labels[i]+' — '+profile.name
 all('nav a').forEach((el,j)=>j===i?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'))
 if(i<0){pond();return}
 if(i===2){researchPage();return}
 if(i===1){
  if(!window.labs){loadLabs();return}
  if(tool==='atlas'||tool==='signal'){
   const key=tool==='atlas'?'ATLAS':'SIGNAL';
   if(!window[key]){
    if(!document.querySelector('#'+tool+'Data')){
     const sc=document.createElement('script');sc.id=tool+'Data';sc.src='assets/'+tool+'/'+tool+'-data.js';sc.onload=render;sc.onerror=()=>main.textContent='Unable to load the study data.';document.head.append(sc);
    }return
   }
   if(!window.mlLab){
    if(!document.querySelector('#mlCode')){
     const sc=document.createElement('script');sc.id='mlCode';sc.src='assets/ml.js';sc.onload=render;sc.onerror=()=>main.textContent='Unable to load the machine-learning study.';document.head.append(sc);
    }return
   }
   scrollTo({top:0,behavior:'instant'});mlLab.open(tool);return
  }
  if(tool==='memory'){
   if(!window.memoryLab||!window.RECALL){
    if(!document.querySelector('#memoryCode')){
     const data=document.createElement('script');data.src='assets/memory/recall-data.js';data.id='memoryCode';
     data.onload=()=>{const script=document.createElement('script');script.src='assets/memory.js';script.onload=render;script.onerror=()=>main.textContent='Unable to load the memory study.';document.head.append(script)};
     data.onerror=()=>main.textContent='Unable to load the memory data.';document.head.append(data)
    }return
   }
   scrollTo({top:0,behavior:'instant'});memoryLab.open();return
  }
  if(tool==='deadline'){
   if(!window.PULSE){
    if(!document.querySelector('#pulseData')){
     let sc=document.createElement('script');sc.id='pulseData';sc.src='assets/pulse-data.js';sc.onload=render;sc.onerror=()=>main.textContent='Unable to load the deadline activity data.';document.head.append(sc)
    }
    return
   }
   scrollTo({top:0,behavior:'instant'});pulse.open();return
  }
  if(tool==='fifth'){
   if(!window.NEXT){
    if(!document.querySelector('#forecastData')){
     const sc=document.createElement('script');sc.id='forecastData';sc.src='assets/forecast.js';sc.onload=render;sc.onerror=()=>main.textContent='Unable to load the local forecast data.';document.head.append(sc)
    }
    return
   }
   scrollTo({top:0,behavior:'instant'});fifth.open(location.hash.split('/')[3]);return
  }
  if(tool==='lab'||tool==='trace'){scrollTo({top:0,behavior:'instant'});labs.open(tool);return}
  projectsPage();return
 }
 main.innerHTML=bioMarkup(i,false)
 scrollTo({top:0,behavior:'instant'})
 if(!reduce)main.animate({opacity:[0,1],transform:['translateY(8px)','none']},300)
}
history.scrollRestoration='manual'
onhashchange=render
function engine(){
 const canvas=$('.pond canvas'),c=canvas.getContext('2d'),{sin,cos,hypot,atan2,PI,random,exp,round,imul}=Math,U=(a,b)=>a+random()*(b-a),smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)},dist=(a,b)=>hypot(a.x-b.x,a.y-b.y),dt=1/60
 let W,H,cw,ch,C,R,boxes=[],fish=[],pellets=[],waves=[],bites=[],wake,buffer,now=0,lastFeed=-10,mouse={x:0,y:0,speed:0},last=0,acc=0,frames=0,id,visible=false
 const hash=(x,y,z)=>{let a=imul(x,0x165667b1)^imul(y,0x27d4eb2f)^imul(z,0x55fdc781);a^=a>>>13;a=imul(a,0x4bf19f61);return ((a^(a>>>16))>>>0)/4294967296}
 const mix=(a,b,t)=>a*(1-t)+b*t
 function noise(x,y,s){let a=Math.floor(x),b=Math.floor(y),t=smooth(0,1,x-a);return mix(mix(hash(a,b,s),hash(a+1,b,s),t),mix(hash(a,b+1,s),hash(a+1,b+1,s),t),smooth(0,1,y-b))}
 function measure(){
 boxes=[]
 const origin=canvas.getBoundingClientRect();
 for(let b of all('header [data-koi-avoid],.pond [data-koi-avoid],.pond .avatar').map(el=>{const r=el.getBoundingClientRect();return {left:r.left-origin.left,right:r.right-origin.left,top:r.top-origin.top,bottom:r.bottom-origin.top,width:r.width}}).filter(b=>b.width&&b.bottom>=0&&b.top<=H).sort((a,b)=>a.top-b.top)){
 let g=boxes.find(g=>g.b+160>b.top&&g.l<b.right+160&&g.r>b.left-160)
 if(g){g.l=Math.min(g.l,b.left);g.r=Math.max(g.r,b.right);g.b=Math.max(g.b,b.bottom)}
 else boxes.push({l:b.left,r:b.right,t:b.top,b:b.bottom})
 }
 }
 function seed(){
 let base=clamp(Math.min(W,H)*.5,170,420),N=phone()?profile.mobileKoi:profile.desktopKoi
 for(let j=0;j<N;j++){
 let small=j>=N-(phone()?1:2),L=base*(small?U(.32,.45):U(.6,1)),a=U(0,2*PI),max=small?.72:1,r=random(),marks=[],spots=[]
 let x,y,best=-1
 for(let k=0;k<60;k++){
 let X=U(.1,.9)*W,Y=U(.1,.9)*H,xx=X-.8*L*cos(a),yy=Y-.8*L*sin(a)
 let score=Math.min(X,Y,W-X,H-Y,xx,yy,W-xx,H-yy,...fish.flatMap(f=>f.nodes.filter((_,i)=>i%4===0).map(n=>Math.min(hypot(n.x-X,n.y-Y),hypot(n.x-xx,n.y-yy),hypot(n.x-(xx+X)/2,n.y-(yy+Y)/2))*.65)),...boxes.map(b=>hypot(Math.max(0,b.l-X,X-b.r),Math.max(0,b.t-Y,Y-b.b))))
 if(score>best){best=score;x=X;y=Y}
 }
 if(r>5/6)marks.push([.11,0,.05,.055])
 else{
 if(random()<.75)marks.push([.1,0,U(.055,.085),.11])
 for(let i=0,m=round(U(2,3));i<m;i++)marks.push([.28+i*.32/(m-1)+U(-.04,.04),U(-.05,.05),U(.05,.115),U(.05,.115)])
 if(r>.5)for(let k=0;k<round(U(4,6));k++)spots.push([U(.15,.68),U(-.06,.06),.022,.026])
 }
 fish.push({j,L,a,max,marks,spots,nodes:Array.from({length:20},(_,i)=>({x:x-i*L/19*cos(a),y:y-i*L/19*sin(a)})),speed:20,phase:U(0,6),fin:U(0,6),cur:U(.35,1),depth:U(.5,max),goal:U(.5,max),dive:U(6,18),surface:U(3,14),wake:U(0,2),burst:U(0,3),until:0,beat:0,turn:0,wander:0,rush:0,startle:0,gulp:0})
 }
 }
 function wave({x,y},s){waves.push({x,y,s,time:now,life:2.2+1.6*s})}
 function report(){
 if($('#koi').textContent!==pad(fish.length))$('#koi').textContent=pad(fish.length)
 let el=$('#food'),v=pad(pellets.length)
 if(el.textContent!==v){if(el.textContent&&!reduce)el.animate({opacity:[1,.5]},600);el.textContent=v}
 }
 listen(window,'pointermove',e=>{let b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;mouse.speed=mix(mouse.speed,Math.min(5000,hypot(x-mouse.x,y-mouse.y)*1000/Math.max(1,e.timeStamp-(mouse.time||0))),.5);Object.assign(mouse,{x,y,time:e.timeStamp,active:e.pointerType!=='touch'&&x>=0&&x<W&&y>=0&&y<H})},true)
 function leave(){mouse.active=false;mouse.speed=0}
 listen(root,'pointerleave',leave);listen(window,'blur',leave)
 listen(window,'click',e=>{
 if(!e.target.closest('.pond')||reduce||e.target.closest('a,button,input,textarea,select,label,[role=button],[data-koi-ignore],#overlay')||String(getSelection()))return
 let b=canvas.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;lastFeed=now;wave({x,y},.35)
 for(let n=Math.min(5+Math.floor(3*random()),24-pellets.length);n>0;n--){
 let a=U(0,2*PI),r=34*Math.sqrt(random())
 pellets.push({x:clamp(x+cos(a)*r*1.3,5,W-5),y:clamp(y+sin(a)*r,5,H-5),land:now+U(.15,.45),time:now,a,v:U(2,6)})
 }report()
 })
 function step(){
 now+=dt;mouse.speed*=exp(-8*dt)
 waves=waves.filter(w=>now-w.time<w.life);bites=bites.filter(b=>now-b.time<.45);pellets=pellets.filter(p=>now-p.land<14)
 for(let p of pellets)if(now>=p.land){
 if(!p.ready){p.ready=true;wave(p,.1);for(let f of fish)if(dist(f.nodes[0],p)<650)f.rush=1}
 p.v*=exp(-.2*dt);p.x=clamp(p.x+p.v*dt*cos(p.a),4,W-4);p.y=clamp(p.y+p.v*dt*sin(p.a),4,H-4)
 }
 for(let f of fish){
 let {L,a,nodes,rush}=f,h=nodes[0],d=dist(h,mouse),radius=Math.max(1.6*L+220,rush?650:0),target=f.target
 if(!pellets.includes(target)||dist(target,h)>radius*1.3)target=null
 let best=target?dist(h,target)*.5:radius
 for(let p of pellets)if(p.ready&&dist(h,p)<best){best=dist(h,p);target=p}
 f.target=target;f.wander=clamp(f.wander+U(-1.2,1.2)*dt,-.9,.9)
 let X=cos(a)+.6*cos(a+f.wander),Y=sin(a)+.6*sin(a+f.wander)
 function add(x,y,m){let k=m/(hypot(x,y)||1);X+=x*k;Y+=y*k}
 if(!target&&now-lastFeed>2&&mouse.active&&mouse.speed>1100&&d<.9*L){f.startle=1;f.flee={...mouse}}
 f.startle=Math.max(0,f.startle-.6*dt)
 let flee=!target&&f.startle>.3,cur=!target&&!flee&&mouse.active&&d<300,y=target?clamp(1-dist(h,target)/(1.2*L)):0
 if(flee)add(h.x-f.flee.x,h.y-f.flee.y,4*f.startle)
 else if(target)add(target.x-h.x,target.y-h.y,3)
 else if(cur){let r=f.cur*(1-d/300)*2.2,t=clamp(d/(.6*L)),dx=mouse.x-h.x,dy=mouse.y-h.y;add(dx,dy,r*t);add(-dy,dx,r*(1-t))}
 for(let g of fish)if(g!==f&&dist(h,g.nodes[0])<2*L)for(let i=0;i<20;i+=3){
 let b=g.nodes[i],r=dist(b,h),limit=(L+g.L)*.21
 if(r<limit)add(h.x-b.x,h.y-b.y,(1-r/limit)*(target?.22:1.7))
 }
 if(!target)for(let b of boxes){
 let dx=h.x-clamp(h.x,b.l,b.r),dy=h.y-clamp(h.y,b.t,b.b),r=hypot(dx,dy)
 if(r<.35*L)add(dx||0,dy||(!dx?(h.y<H/2?1:-1):0),1.9*(1-r/(.35*L)))
 }
 let margin=Math.min(h.x,h.y,W-h.x,H-h.y),edge=target?.035*L:.32*L
 if(margin<edge)add(W/2-h.x,H/2-h.y,3.5*clamp((edge-margin)/(.25*L)))
 let max=(1+.6*rush)*Math.min(flee?3:target?1.9+y:cur?1.2:.7,f.speed/L*4)*dt,da=atan2(Y,X)-a,turn=clamp(atan2(sin(da),cos(da)),-max,max)
 f.a+=turn;f.turn=mix(f.turn,turn/dt,3*dt)
 if(now>=f.burst){f.until=now+U(.7,1.6);f.burst=f.until+U(1.2,4)}
 let active=!!(flee||target||now<f.until),T=12+.05*L
 f.beat=mix(f.beat,+active,3*dt);f.speed=mix(f.speed,(1+.8*rush)*T*(flee?3.2:target?1.9+y:active?cur?1.6:1.35:.45),dt*(active?1.6+3*rush:.35))
 f.phase+=dt*(.6+f.beat*(2.2+f.speed/11));f.fin+=2.4*dt;f.gulp=mix(f.gulp,+(y>.55),6*dt);f.rush=Math.max(0,rush-.7*dt)
 if(now>f.dive){f.goal=U(.5,f.max);f.dive=now+U(8,20)}
 f.depth=mix(f.depth,target?1:f.goal,dt*(target?.8:.15))
 h.x+=cos(f.a)*f.speed*dt;h.y+=sin(f.a)*f.speed*dt
 let angle=f.a+PI
 for(let i=1;i<20;i++){let b=nodes[i-1],n=nodes[i],delta=atan2(n.y-b.y,n.x-b.x)-angle;angle+=clamp(atan2(sin(delta),cos(delta)),-.16,.16);n.x=b.x+cos(angle)*L/19;n.y=b.y+sin(angle)*L/19}
 let bite=pellets.findIndex(p=>p.ready&&dist(h,p)<.08*L+6)
 if(bite>=0){pellets.splice(bite,1);wave(h,.6);bites.push({...h,time:now});f.surface=now+U(6,16)}
 else if(now>f.surface){wave(h,.3);f.surface=now+U(8,20)}
 if(f.beat>.6&&f.depth>.65&&now>f.wake){wave(nodes[17],.25+.2*f.depth);f.wake=now+U(.8,1.6)/f.beat}
 }
 }
 function draw(delta=.016){
 c.clearRect(0,0,W,H)
 let dark=root.classList.contains('dark'),alpha=dark?.86:.96,water=dark?'#ede6d8':'#1f3a8a',fin=dark?'#96a8ec':'#586cac',eye=dark?'#080b16':'#0e1228',food=dark?'#e89660':'#c45c32',blue=dark?[92,124,255]:[31,58,138],black=dark?[237,230,216]:[12,20,62],reds=dark?[[116,26,18],[166,40,24],[210,66,40],[232,98,62],[244,138,96],[250,178,140]]:[[128,28,18],[168,40,24],[210,70,46],[228,102,64],[238,138,98],[244,172,136]]
 const key=(x,y)=>Math.floor(x/cw)+Math.floor(y/ch)*C,tiles=new Map,shadows=new Set
 function dim(x,y){let v=1;for(let b of boxes){let dx=Math.max(0,b.l-x,x-b.r),dy=Math.max(0,b.t-y,y-b.b);if(dx<4*cw&&dy<4*cw)v=Math.min(v,.15+.85*smooth(0,4*cw,hypot(dx,dy)))}return v}
 function glyph(x,y,s,color,a){if(a<=.005)return;c.fillStyle=color;c.globalAlpha=clamp(a);c.fillText(s,x,y+1)}
 function energize(p,q){if(p.x<0||p.x>=W||p.y<0||p.y>=H)return;let k=key(p.x,p.y);wake[k]=Math.min(1.5,wake[k]+q)}
 function rgb(arr,f){return 'rgb('+arr.map(v=>round(v*f)).join(',')+')'}
 for(let f of [...fish].sort((a,b)=>a.depth-b.depth)){
 let {L,beat,depth,nodes}=f,bank=clamp(.6*f.turn,-.35,.35),flap=.18*(1-beat)*sin(f.fin),I=alpha*mix(dark?.55:.72,1,depth)
 let spine=nodes.map((n,i)=>{let u=i/19,b=nodes[Math.max(0,i-1)],a=nodes[Math.min(19,i+1)],ang=atan2(a.y-b.y,a.x-b.x),r=.04*L*(.05+.95*u**2.2)*(.2+1.1*beat)*sin(f.phase-4.6*u);if(i>=16)energize(n,.035+.0012*f.speed);return {x:n.x-r*sin(ang),y:n.y+r*cos(ang)}})
 let samples=new Map,cell=cw/L
 for(let j=0;j<19;j++){
 let n=spine[j],b=spine[j+1],dx=b.x-n.x,dy=b.y-n.y,len=hypot(dx,dy),range=L*(j<6||j>12?.235:.15)
 for(let row=Math.max(0,Math.floor((n.y-range)/ch));row<Math.min(R,(n.y+range)/ch);row++)
 for(let col=Math.max(0,Math.floor((n.x-range)/cw));col<Math.min(C,(n.x+range)/cw);col++){
 let k=row*C+col,x=(col+.5)*cw,y=(row+.5)*ch,tx=x-n.x,ty=y-n.y,t=(tx*dx+ty*dy)/(len*len),z=clamp(t),d=(tx-z*dx)**2+(ty-z*dy)**2
 if(d>(range*.95)**2||samples.get(k)?.d<=d)continue
 samples.set(k,{x,y,d,u:(j+(j===0?Math.min(1,t):j===18?Math.max(0,t):z))/19,v:(ty*dx-tx*dy)/len/L})
 }}
 let eyes=[null,null]
 for(let [k,{x,y,u,v}] of samples){
 let V=Math.abs(v),side=v>0?1:0,flare=1-.25*beat+(side?1:-1)*(flap-bank),rnd=hash(k,5,f.j),F=u<.18?.106*Math.sqrt(Math.max(0,1-((u-.18)/.18)**2)):.106-.085*smooth(.18,.77,u)
 if(u<-.005){if(u>-.065&&Math.abs(V-(.025-u*.7))<cell*.48)tiles.set(k,{x,y,g:side?'/':'\\',ink:fin,a:I});continue}
 if(u>1)continue
 let coverage=clamp(.52+(F-V)/cell),tail=(.03+.15*smooth(.7,1,u)**.8)*flare
 function ellipse(a,b,r,s,ang){let dx=u-a,dy=V-b;return ((dx*cos(ang)+dy*sin(ang))/r)**2+((dy*cos(ang)-dx*sin(ang))/s)**2<1}
 let wing=ellipse(.225,.12,.075*flare,.04,.85+.5*(flare-1))||ellipse(.49,.064,.036,.018,.75)||u>.68&&V<tail&&u<=.86+V/tail*.14
 if(u>.73)coverage*=1-smooth(.73,.86,u)
 if(coverage<.18){if(wing)tiles.set(k,{x,y,tile:fin,o:I*.29,g:rnd>.5?'.':'',ink:fin,a:I*.55});continue}
 let n=noise(u*26,v*29,f.j),patch=arr=>arr.some(([s,b,r,q])=>((u-s)/r)**2+((v-b)/q)**2<.6+.8*n),spot=patch(f.spots),red=!spot&&patch(f.marks),color=spot?black:red?reds[clamp(round(1.5+2*n+v*6),0,5)]:blue
 let edge=coverage<.72,light=dark?.84+.16*n:1-.16*n,tw=hash(k,Math.floor(now*3),f.j)<.03
 let tile={x,y,tile:rgb(color,light),o:I*coverage*(edge?.55:tw?.66:1),ink:rgb(color,dark?.4:.45),g:edge?rnd<.4?'.':'':"'~vwnmW"[clamp(round(n*4+rnd*2),0,6)],a:I*(red||spot?1:.6)}
 if(f.gulp>.45&&u<.052&&V<cell*.55){tile.g='o';tile.ink=eye}
 tiles.set(k,tile)
 let distEye=(u-.082)**2+(V-.066)**2
 if(!eyes[side]||eyes[side].d>distEye)eyes[side]={d:distEye,tile}
 if(!edge)shadows.add(k+round(.07*L*depth/cw)+1+C*(round(.05*L*depth/ch)+1))
 }
 for(let e of eyes)if(e&&e.d<.006)Object.assign(e.tile,{g:'o',tile:eye,ink:'#f1ece3',o:I,a:1})
 }
 for(let k of shadows)if(!tiles.has(k)){let x=(k%C+.5)*cw,y=(Math.floor(k/C)+.5)*ch;glyph(x,y,':',dark?'black':'#2c3864',(dark?.55:.2)*dim(x,y))}
 if(mouse.active)energize(mouse,.12)
 let decay=exp(-1.1*delta)*.125
 for(let k=0;k<wake.length;k++){let e=buffer[k]=(4*wake[k]+(wake[k-1]||0)+(wake[k+1]||0)+(wake[k-C]||0)+(wake[k+C]||0))*decay
 if(e>=.22&&!tiles.has(k))glyph((k%C+.5)*cw,(Math.floor(k/C)+.5)*ch,e>.5?'-':'.',water,.35*clamp((e-.22)*1.4))}
 ;[wake,buffer]=[buffer,wake]
 for(let w of waves)for(let i=0;i<2;i++){
 let age=now-w.time,r=52*(age-.45*i)*(.7+.5*w.s),a=(1-age/w.life)**1.5*w.s*(i?.3:.55)
 if(r<=0)continue
 let used=new Set
 for(let t=0;t<2*PI;t+=cw/(2*r)){let k=key(w.x+r*cos(t),w.y+r*sin(t));if(tiles.has(k)||used.has(k))continue;used.add(k);glyph((k%C+.5)*cw,(Math.floor(k/C)+.5)*ch,i?'.':'|/-\\'[round(t*4/PI)%4],water,a)}
 }
 for(let p of pellets){let age=now-p.land,t=(now-p.time)/(p.land-p.time),fade=smooth(9,14,age)
 glyph(p.x,p.y-Math.max(0,1-t)*1.5*ch,age<0?t<.5?"'":'.':fade>.55?'.':'o',food,alpha*(age<0?.5+.4*t:(.8+.2*sin(3*age+p.x))*(1-.85*fade)))}
 for(let {x,y,tile,o,g,ink,a} of tiles.values()){let D=dim(x,y);if(tile){c.fillStyle=tile;c.globalAlpha=D*o;c.fillRect(x-cw/2+1,y-ch/2+1,cw-1,ch-1)}if(g)glyph(x,y,g,ink,D*a)}
 for(let b of bites){let r=(now-b.time)/.45;glyph(b.x,b.y,'*+.'[Math.floor(r*3)],food,1-r*r)}
 }
 function resize(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w===W&&h===H)return
 if(W)for(let f of fish){let dx=f.nodes[0].x*(w/W-1),dy=f.nodes[0].y*(h/H-1);for(let n of f.nodes){n.x+=dx;n.y+=dy}}
 W=w;H=h;let d=Math.min(2,devicePixelRatio)
 canvas.width=round(W*d);canvas.height=round(H*d);c.setTransform(d,0,0,d,0,0)
 cw=clamp(round(W/125),8,12);ch=cw+2;C=Math.ceil(W/cw);R=Math.ceil(H/ch);wake=new Float32Array(C*R);buffer=wake.slice()
 c.font='600 '+round(.72*ch)+'px ui-monospace,SFMono-Regular,Menlo,monospace';c.textAlign='center';c.textBaseline='middle'
 measure();if(fish.length!==(phone()?profile.mobileKoi:profile.desktopKoi))fish=[];if(!fish.length){seed();if(reduce)for(let i=0;i<240;i++)step()}draw();report()
 }
 function loop(t){if(!visible)return;let delta=Math.min(.1,(t-last)/1000);last=t;acc+=delta;let n=0;while(acc>=dt&&n<4){step();acc-=dt;n++}if(n===4)acc=0;if(!(++frames%30))measure();draw(delta);report();id=raf(loop)}
 let ro=new ResizeObserver(resize),io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(id);if(visible&&!reduce){last=performance.now();id=raf(loop)}})
 resize();ro.observe(canvas);io.observe(canvas);redraw=()=>draw()
 life.signal.onabort=()=>{visible=false;ro.disconnect();io.disconnect();cancelAnimationFrame(id)}
}
render()

function projectCard({href,category,title,description,action,visual,theme}){
 return `<a class="project-card project-${theme}" href="${href}"><div class="project-art" aria-hidden="true">${visual}</div><div class="project-content"><div class="project-category">${category}</div><h3>${title}</h3><p>${description}</p><span class="project-action"><span>${action}</span><span aria-hidden="true">↗</span></span></div></a>`
}
function memoryCover(){
 return projectCard({href:'#/projects/memory',category:'Learning science / Duolingo',title:'The Memory Clock',description:'Analyze 7.84M word-session traces and 14.11M exercise attempts across five languages. Recall was 91.7% within one hour versus 88.0% after 30+ days.',action:'Explore the study',theme:'memory',visual:'<div class="cover-clock"><span>1h</span><span>1d</span><span>1w</span><span>1m</span><i></i><b>RECALL<br><em>× TIME</em></b></div>'})
}
function atlasCover(){return projectCard({href:'#/projects/atlas',category:'Machine learning / Eedi',title:'The Wrong Answer Atlas',description:'Use K-means and PCA to identify four error profiles across 17,842 mathematics items drawn from 15.87M responses. Explore concentrated distractors and their instructional implications.',action:'Explore the error map',theme:'atlas',visual:'<img src="assets/atlas/cover.svg" alt="">'})}
function signalCover(){return projectCard({href:'#/projects/signal',category:'Machine learning / Open University',title:'The Early Warning Window',description:'Predict course withdrawal from the first 14 days of learning activity across 27,970 enrolments. Compare logistic regression and gradient boosting, then explore risk-threshold trade-offs.',action:'Explore the risk simulator',theme:'signal',visual:'<img src="assets/signal/cover.svg" alt="">'})}
function projectsMarkup(home=false){
 return `<article class="bio projects">${headingMarkup('Projects',home)}<p class="intro">${pages[1][1]}</p>
 <div class="project-section"><h2>Selected research projects</h2><div class="project-grid data-grid">${memoryCover()}${atlasCover()}${signalCover()}</div></div>
 <div class="project-section"><h2>Additional learning analytics studies</h2><div class="project-grid data-grid">${pulse.card()}${fifth.card()}</div></div>
 <div class="project-section project-tools"><h2>Interactive learning tools</h2>${labs.covers()}</div>
 ${pageFooter(1,home)}</article>`;
}
function projectsPage(){main.innerHTML=projectsMarkup();scrollTo({top:0,behavior:"instant"});if(!reduce)main.animate({opacity:[0,1],transform:["translateY(8px)","none"]},300)}
function researchMarkup(home=false){
 const entries=pages[2][2];
 const card=(title,field,metric,desc,href,detail)=>`<section class="research-card"><div class="research-field">${field}</div><h3>${title}</h3><div class="research-metric">${metric}</div><p>${desc}</p><a class="research-link" href="${href}">Explore project <span>↗</span></a>${detail?'<details><summary>Study methodology</summary><p>'+detail+'</p></details>':''}</section>`;
 return `<article class="bio research">${headingMarkup('Research',home)}<div class="research-intro"><div><p>How can learning data and AI tools help teachers identify and respond to students’ mathematical difficulties?</p><span>Mathematics education · Learning analytics · AI in education</span></div><aside>My interests connect classroom assessment, student reasoning, and computational analysis of learning behavior.</aside></div>
 <div class="research-heading"><h2>Selected research projects</h2><span>Independent projects · 2026</span></div>
 <div class="research-grid research-data">${card('The Memory Clock','Learning science / Duolingo','7.84M <small>word-session traces</small>','Processed 7.84M eligible traces and 14.11M exercise attempts across five languages using Python. Recall accuracy was 91.7% within one hour versus 88.0% after 30+ days. Interactive recall curves and heatmaps reveal descriptive review patterns.','#/projects/memory','')}${card('The Wrong Answer Atlas','Machine learning / Eedi','17,842 <small>mathematics items</small>','Applied K-means and PCA to question accuracy and wrong-option distributions from 15.87M responses. Four profiles were identified; held-out learner agreement was 66.5% (ARI = 0.36). Concentrated-distractor items had 71.5% average leading wrong-option share, versus 50.3% overall.','#/projects/atlas','')}${card('The Early Warning Window','Machine learning / Open University','27,970 <small>eligible enrolments</small>','Compared logistic regression and gradient boosting using first-14-day engagement and enrolment context to predict withdrawal. On 6,966 held-out enrolments, ROC–AUC was 0.675 and 0.671 respectively. An interactive threshold simulator illustrates trade-offs.','#/projects/signal','')}</div>
 <div class="research-heading"><h2>Research experience &amp; publication</h2></div>
 <section class="entry"><div class="label">Research assistant<small>Oct 2023 – Aug 2024</small></div><div><h2>Taher Saif Lab · UIUC</h2><p>Supervisor: Bashar Emon. Developed a Python-based Motor-Clutch simulation to model cellular traction forces and analyzed cancer-cell responses to the extracellular matrix, linking simulation results to biological mechanisms.</p></div></section>
 <section class="entry"><div class="label">Publication<small>2023 · Equal contribution</small></div><div><h2>Guangzhou Housing Price Prediction Based on Machine Learning Regression Models</h2><p>Huang, Z.†, Li, K.†, Wang, C.†, &amp; Wang, J.† (2023). <i>Highlights in Science, Engineering and Technology, 44</i>, 307–317. <a href="https://doi.org/10.54097/hset.v44i.7355" target="_blank" rel="noopener">Read publication ↗</a><br>† All authors contributed equally.</p></div></section>
 <div class="research-heading"><h2>Additional learning analytics studies</h2><span>Exploratory public-data analyses</span></div>
 <div class="research-grid research-data">${card('The Deadline Effect','Learning analytics / Open University','26,803 <small>enrolment windows</small>','How do study activity and grades vary around an assignment deadline? Deadline-day submitters recorded 1.72× as many clicks as the corresponding days a week earlier.','#/projects/deadline','')}${card('The Fifth Question','Math learning / ASSISTments','15,269 <small>five-problem windows</small>','Does the order of practice improve predictions of the next answer? In this analysis, the simpler count-based model had slightly lower Brier error.','#/projects/fifth','')}</div>
 <div class="research-heading"><h2>Research proposals</h2><span>Planned studies · No participant data collected</span></div>
 <div class="research-grid proposals">${card('Interactive Geometry Lab','Conceptual understanding','3 <small>instructional formats</small>','Does controlling an interactive model improve the transfer of mathematical understanding compared with static diagrams or animations?','#/projects/lab',entries[2][3].split('<br><br>').slice(1).join('<br><br>'))}${card('MathTrace','Reasoning and feedback','2 <small>revision pathways</small>','Can a learner explain a self-correction or apply it later without a hint? Explore the relationship between revision patterns and mathematical understanding.','#/projects/trace',entries[3][3].split('<br><br>').slice(1).join('<br><br>'))}</div>
 <p class="research-note">The independent learning-data projects are exploratory analyses, not causal or peer-reviewed findings. Proposed classroom studies would require appropriate approvals and consent before collecting any participant data.</p>
 ${pageFooter(2,home)}</article>`
}
function researchPage(){main.innerHTML=researchMarkup();scrollTo({top:0,behavior:"instant"})}
