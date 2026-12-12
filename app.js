(function(){var d=document,b=d.body;
addEventListener('load',function(){setTimeout(function(){b.classList.add('ready')},60)});
setTimeout(function(){b.classList.add('ready')},900);
var bar=d.getElementById('bar'),nv=d.querySelector('.nav'),st=d.querySelector('.steps');
function sc(){var h=d.documentElement,y=h.scrollTop||b.scrollTop,t=h.scrollHeight-h.clientHeight;
if(bar)bar.style.width=(t>0?y/t*100:0)+'%';if(nv)nv.classList.toggle('s',y>20);
if(st){var r=st.getBoundingClientRect(),p=(innerHeight*.6-r.top)/r.height;st.style.setProperty('--p',Math.max(0,Math.min(1,p)))}}
addEventListener('scroll',sc,{passive:true});sc();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
d.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
d.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});
var mb=d.querySelector('.mb'),nav=d.querySelector('nav');
if(mb)mb.addEventListener('click',function(){nav.classList.toggle('o')});
if(nav)nav.addEventListener('click',function(){nav.classList.remove('o')});
d.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');
if(!h||h[0]=='#'||h.indexOf('http')==0||h.indexOf('mailto')==0||h.indexOf('#')>-1||a.target)return;
a.addEventListener('click',function(e){e.preventDefault();b.classList.add('leaving');setTimeout(function(){location.href=h},250)})});
addEventListener('pageshow',function(e){if(e.persisted)b.classList.remove('leaving')});
var rw=d.getElementById('rw');if(rw){var W=['oncology research','hematology research','systematic reviews','posters and papers'],i=0;
setInterval(function(){rw.classList.add('o');setTimeout(function(){i=(i+1)%W.length;rw.textContent=W[i];rw.classList.remove('o')},350)},2600)}
var c=d.getElementById('cv');if(c&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var x=c.getContext('2d'),P=[],Wd,H;
function r(){Wd=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];for(var k=0;k<(Wd<700?26:58);k++)P.push({x:Math.random()*Wd,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
r();addEventListener('resize',r);
(function f(){x.clearRect(0,0,Wd,H);P.forEach(function(p,k){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>Wd)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
x.fillStyle='rgba(216,180,254,.7)';x.beginPath();x.arc(p.x,p.y,1.8,0,7);x.fill();
for(var j=k+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,dd=dx*dx+dy*dy;if(dd<14000){x.strokeStyle='rgba(155,92,246,'+(1-dd/14000)*.35+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
requestAnimationFrame(f)})()}
})();
