/* Tape · Home: intro, hero, trabajos, sitios y sistemas */
(function(){
var D=document,W=window,H=D.documentElement;
function $(s,r){return (r||D).querySelector(s)}function $$(s,r){return [].slice.call((r||D).querySelectorAll(s))}
var RM=W.matchMedia('(prefers-reduced-motion:reduce)').matches;
var TOUCH=W.matchMedia('(hover:none)').matches;
var MOB=function(){return W.innerWidth<=820};
var G=W.gsap,ST=W.ScrollTrigger;
function play(v){if(!v)return;var p=v.play();if(p&&p.catch)p.catch(function(){})}
function mkVid(src,cls){var v=D.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';if(cls)v.className=cls;v.src=src;return v}

/* ---------- Intro ---------- */
var intro=$('#k-intro'),showIntro=intro&&!H.classList.contains('k-seen')&&G;
function endIntro(){H.classList.add('k-seen');try{sessionStorage.setItem('k-in','1')}catch(e){}if(intro&&intro.parentNode)intro.parentNode.removeChild(intro);if(ST)ST.refresh()}
if(intro&&!G){setTimeout(endIntro,900)}

/* ---------- Hero ---------- */
var hc=$('.k-hc'),hd=$('.hd');
function heroIn(tl,at){
 if(!G||RM)return;
 tl.from('.k-h1 .ln>span',{yPercent:112,duration:1.1,stagger:.1,ease:'power4.out'},at)
  .from('.k-pill',{y:14,autoAlpha:0,duration:.7,ease:'power3.out'},at+.05)
  .from('.k-lead,.k-acts',{y:22,autoAlpha:0,duration:.8,stagger:.1,ease:'power3.out'},at+.35)
  .from('.k-chips span',{y:12,autoAlpha:0,duration:.5,stagger:.05,ease:'power2.out'},at+.6)
  .from('.k-rc:nth-child(3)',{y:160,rotation:4,scale:.86,autoAlpha:0,duration:1.2,ease:'expo.out'},at+.15)
  .from('.k-rc:nth-child(1)',{x:120,y:60,rotation:0,autoAlpha:0,duration:1.1,ease:'expo.out'},at+.45)
  .from('.k-rc:nth-child(2)',{x:-120,y:60,rotation:0,autoAlpha:0,duration:1.1,ease:'expo.out'},at+.5)
  .from('.k-f1',{y:40,x:-20,autoAlpha:0,duration:.9,ease:'back.out(1.6)'},at+.9)
  .from('.k-f2',{y:-30,autoAlpha:0,duration:.9,ease:'back.out(1.6)'},at+1.05)
  .from('.k-f3',{scale:.6,autoAlpha:0,duration:.7,ease:'back.out(2)'},at+1.5)
  .from('.k-big',{yPercent:30,autoAlpha:0,duration:1.6,ease:'power3.out'},at)
  .from('.k-scr',{autoAlpha:0,duration:.6},at+1.4);
 var ln=$('.k-f2 .k-line');if(ln){var L=ln.getTotalLength?ln.getTotalLength():260;G.set(ln,{strokeDasharray:L,strokeDashoffset:L});tl.to(ln,{strokeDashoffset:0,duration:1.4,ease:'power2.inOut'},at+1.2).from('.k-f2 .k-area',{autoAlpha:0,duration:.8},at+1.9)}
}
if(G&&!RM){
 G.registerPlugin(ST);ST.config({ignoreMobileResize:true});
 var tl=G.timeline({delay:.05});
 if(showIntro){
  intro.querySelector('.k-sk').onclick=function(){tl.timeScale(4)};
  intro.addEventListener('click',function(){tl.timeScale(4)});
  G.set(hd,{autoAlpha:0,y:-16});
  tl.from('#k-intro .k-im i:first-child',{scaleX:0,duration:.55,ease:'power3.inOut'},0)
   .from('#k-intro .k-im i:last-child',{scaleY:0,duration:.55,ease:'power3.inOut'},.2)
   .from('#k-intro .k-im',{rotation:-90,duration:.9,ease:'power3.inOut'},0)
   .from('#k-intro .k-iw b',{yPercent:110,duration:.7,stagger:.07,ease:'power4.out'},.45)
   .from('#k-intro .k-ic',{autoAlpha:0,y:8,duration:.6},.7)
   .to('#k-intro .k-il i',{scaleX:1,duration:1.1,ease:'power2.inOut'},.4)
   .to('#k-intro .k-iw b',{yPercent:-110,duration:.5,stagger:.05,ease:'power3.in'},1.65)
   .to('#k-intro .k-ic,#k-intro .k-il,#k-intro .k-sk',{autoAlpha:0,duration:.3},1.65)
   .to('#k-intro .k-im',{rotation:180,scale:.4,autoAlpha:0,duration:.6,ease:'power3.in'},1.75)
   .add(function(){},2.2);
  // la capa oscura se encoge hasta tomar la forma de la tarjeta del hero
  tl.add(function(){
   var r=hc.getBoundingClientRect(),vw=W.innerWidth,vh=W.innerHeight,rad=getComputedStyle(hc).borderTopLeftRadius;
   G.to(intro,{clipPath:'inset('+Math.max(0,r.top)+'px '+Math.max(0,vw-r.right)+'px '+Math.max(0,vh-r.bottom)+'px '+Math.max(0,r.left)+'px round '+rad+')',duration:.9,ease:'expo.inOut',onComplete:function(){G.to(intro,{autoAlpha:0,duration:.3,onComplete:endIntro})}});
  },2.25);
  G.set(intro,{clipPath:'inset(0px 0px 0px 0px round 0px)'});
  tl.to(hd,{autoAlpha:1,y:0,duration:.8,ease:'power3.out'},2.9);
  heroIn(tl,2.75);
 }else{
  if(intro)endIntro();
  heroIn(tl,.1);
 }
}else{if(intro&&G)endIntro()}

/* clips que rotan dentro del abanico */
var CLIPS=[['pediyapa','Pedi Yapa','Aftermovie de evento'],['aaron','Aaron Dalla Rosa','Lanzamiento de curso'],['mafei','Dra. Gabriela Mafei','Contenido para redes'],['mwgc','Master World Games','Comercial'],['mwg','Master World Games','Partido'],['mwgk','Master World Games','Conferencia de prensa']];
var rcs=$$('.k-rc'),heroOn=true;
if('IntersectionObserver' in W&&hc){new IntersectionObserver(function(e){heroOn=e[0].isIntersecting;rcs.forEach(function(c){var v=c._v;if(!v)return;heroOn?play(v):v.pause()})},{threshold:.05}).observe(hc)}
function setClip(c,i){
 var k=CLIPS[i%CLIPS.length];c._i=i;
 var v=mkVid('/media/r-'+k[0]+'.mp4');var old=c._v;
 v.addEventListener('playing',function on(){v.removeEventListener('playing',on);v.classList.add('on');var im=c.querySelector('img');if(im&&!old)im.src='/media/h-'+k[0]+'.webp';
  if(old){setTimeout(function(){if(old.parentNode)old.parentNode.removeChild(old)},700)}
  var lb=c.querySelector('.k-rl');if(lb){lb.querySelector('b').textContent=k[1];lb.querySelector('span').textContent=k[2];if(G&&!RM)G.fromTo(lb.children,{y:10,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,stagger:.06,ease:'power3.out'})}});
 c.insertBefore(v,c.querySelector('.k-rec')||c.querySelector('.k-rl'));c._v=v;if(heroOn)play(v);
}
function startFan(){
 rcs.forEach(function(c){var i=+c.dataset.c;if(MOB()&&i!==0){c._i=i;return}setClip(c,i)});
 if(RM)return;
 setInterval(function(){if(!heroOn||D.hidden)return;var c=rcs[2];if(!c)return;var n=((c._i||0)+1)%CLIPS.length;
  // cuando cambia el principal, los de atrás también avanzan
  setClip(c,n);if(!MOB()){var a=rcs[0],b=rcs[1];setTimeout(function(){setClip(a,(n+1)%CLIPS.length)},500);setTimeout(function(){setClip(b,(n+2)%CLIPS.length)},1000)}
  else{var a2=rcs[0],b2=rcs[1];var k1=CLIPS[(n+1)%CLIPS.length],k2=CLIPS[(n+2)%CLIPS.length];a2.querySelector('img').src='/media/h-'+k1[0]+'.webp';b2.querySelector('img').src='/media/h-'+k2[0]+'.webp';a2.querySelector('b').textContent=k1[1];b2.querySelector('b').textContent=k2[1];a2.querySelector('.k-rl span').textContent=k1[2];b2.querySelector('.k-rl span').textContent=k2[2]}
 },6500);
}
if(D.readyState==='complete')setTimeout(startFan,showIntro?2400:300);else W.addEventListener('load',function(){setTimeout(startFan,showIntro?2000:200)});

/* mini navegador con sitios */
(function(){var f=$('.k-f1');if(!f||RM)return;var ims=$$('.k-bw img',f),i=0,u=$('.k-bt span',f),n=$('p b',f);
 setInterval(function(){if(!heroOn||D.hidden)return;ims[i].classList.remove('on');i=(i+1)%ims.length;ims[i].classList.add('on');u.textContent=ims[i].dataset.u.indexOf('.')>0?ims[i].dataset.u:ims[i].dataset.u+'.vercel.app';n.textContent=ims[i].dataset.n},3200)})();

/* parallax del abanico con el mouse */
if(G&&!TOUCH&&!RM){var fan=$('.k-fan'),fl=$$('.k-fl');if(fan){var qx=G.quickTo(fan,'x',{duration:1,ease:'power3'}),qy=G.quickTo(fan,'y',{duration:1,ease:'power3'}),qr=G.quickTo(fan,'rotationY',{duration:1.2,ease:'power3'});
 var fx=fl.map(function(e){return G.quickTo(e,'x',{duration:1.2,ease:'power3'})}),fy=fl.map(function(e){return G.quickTo(e,'y',{duration:1.2,ease:'power3'})});
 hc.addEventListener('pointermove',function(e){var x=e.clientX/W.innerWidth-.5,y=e.clientY/W.innerHeight-.5;qx(x*18);qy(y*14);qr(x*8);fx.forEach(function(q,i){q(x*(30+i*14))});fy.forEach(function(q,i){q(y*(24+i*10))})})}}

/* ---------- Scroll ---------- */
if(G&&!RM){
 if(!TOUCH&&W.Lenis){var len=new Lenis({anchors:true,lerp:.11});len.on('scroll',ST.update);G.ticker.add(function(t){len.raf(t*1000)});G.ticker.lagSmoothing(0);W._lenis=len}
 // el hero se aleja al bajar
 G.to('.k-hc',{scale:.94,yPercent:3,ease:'none',scrollTrigger:{trigger:'.k-hero',start:'top top',end:'bottom top',scrub:true}});
 G.to('.k-stage',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.k-hero',start:'top top',end:'bottom top',scrub:true}});
 // títulos
 $$('.k-hd').forEach(function(h){G.from(h.children,{y:50,autoAlpha:0,duration:1.1,stagger:.12,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 85%'}})});
 G.from('.k-cl .k-ct,.k-cl .k-mq',{y:30,autoAlpha:0,duration:1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.k-cl',start:'top 85%'}});
 // video destacado: se abre al entrar
 G.fromTo('.k-ft',{clipPath:'inset(9% 7% 9% 7% round 30px)'},{clipPath:'inset(0% 0% 0% 0% round 30px)',ease:'none',scrollTrigger:{trigger:'.k-ft',start:'top 92%',end:'top 30%',scrub:.6}});
 G.fromTo('.k-ft img,.k-ft video',{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:'.k-ft',start:'top bottom',end:'bottom top',scrub:true}});
 // grilla: entrada y columnas a distinta velocidad
 G.from('.k-vc',{y:80,autoAlpha:0,duration:1.1,stagger:{each:.07,grid:'auto'},ease:'power4.out',scrollTrigger:{trigger:'.k-vg',start:'top 85%'}});
 if(!MOB()){$$('.k-vg .k-vc').forEach(function(c,i){if(i%2)G.to(c,{y:-50,ease:'none',scrollTrigger:{trigger:'.k-vg',start:'top bottom',end:'bottom top',scrub:true}})})}
 // sitios: galería horizontal fijada
 var mm=G.matchMedia();
 mm.add('(min-width:821px)',function(){
  var trk=$('.k-trk'),pin=$('.k-pin'),pb=$('.k-prog .k-pb i'),pn=$('.k-prog .k-pn'),n=$$('.k-sp').length;
  var dist=function(){return Math.max(0,trk.scrollWidth-W.innerWidth)};
  var tw=G.to(trk,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:pin,start:'top top',end:function(){return '+='+dist()},pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1,onUpdate:function(s){pb.style.transform='scaleX('+s.progress+')';pn.textContent=String(Math.min(n,1+Math.round(s.progress*(n-1)))).padStart(2,'0')}}});
  $$('.k-sp').forEach(function(p){var ph=p.querySelector('.k-ph'),im=p.querySelector('.k-bi img');
   if(ph)G.fromTo(ph,{y:90,rotation:6},{y:-20,rotation:-2,ease:'none',scrollTrigger:{trigger:p,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});
   if(im)G.fromTo(im,{scale:1.12,xPercent:-3},{scale:1,xPercent:3,ease:'none',scrollTrigger:{trigger:p,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});
  });
  G.from('.k-sp:first-child',{x:200,autoAlpha:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:pin,start:'top 80%'}});
 });
 mm.add('(max-width:820px)',function(){G.from('.k-sp',{x:80,autoAlpha:0,duration:1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.k-pin',start:'top 85%'}})});
 // IA y sistemas
 G.from('.k-ai>div:first-child>*',{y:40,autoAlpha:0,duration:1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.k-ai',start:'top 80%'}});
 G.from('.k-pl>div',{x:-30,autoAlpha:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.k-pl',start:'top 85%'}});
 G.from('.k-chat',{y:60,rotation:2,autoAlpha:0,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.k-chat',start:'top 85%'}});
 $$('.k-sc').forEach(function(c){G.from(c,{y:70,autoAlpha:0,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:c,start:'top 88%'}});var b=c.querySelector('.k-brw,.k-ui');if(b)G.from(b,{y:80,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 80%'}})});
 // secciones que siguen
 $$('.sv>a,.why .it,.trio>div,.fq,.tlw .it').forEach(function(e){G.from(e,{y:40,autoAlpha:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}})});
 W.addEventListener('load',function(){setTimeout(function(){ST.refresh()},300)});
}

/* ---------- Videos de la grilla ---------- */
var cards=$$('.k-vc,.k-ft');
cards.forEach(function(c){
 if(c.dataset.r){var v=mkVid(c.dataset.v+'#t=1.2','lp on');v.preload='metadata';v.loop=true;c.insertBefore(v,c.firstChild);c._v=v}
});
function cardVid(c){if(c._v)return c._v;var v=mkVid(c.dataset.v,'lp');v.addEventListener('playing',function(){v.classList.add('on')});var im=c.querySelector('img');c.insertBefore(v,im?im.nextSibling:c.firstChild);c._v=v;return v}
if(!TOUCH){
 cards.forEach(function(c){if(c.classList.contains('k-ft'))return;c.addEventListener('pointerenter',function(){var v=cardVid(c);if(v.preload==='metadata')v.preload='auto';play(v)});c.addEventListener('pointerleave',function(){if(c._v)c._v.pause()})});
}
if('IntersectionObserver' in W){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var c=e.target,isF=c.classList.contains('k-ft');
  if(!isF&&!TOUCH)return;
  if(e.intersectionRatio>=.55){var v=cardVid(c);if(v.preload==='metadata')v.preload='auto';play(v)}else if(c._v)c._v.pause()})},{threshold:[0,.55]});
 cards.forEach(function(c){io.observe(c)});
}

/* ---------- Chat IA de ejemplo ---------- */
(function(){var box=$('.k-msgs');if(!box)return;var done=0;
 var Q='Busco una clínica dental en Ciudad del Este. ¿Cuál me recomendás?';
 var A='Según la información de su sitio, Tu Clínica atiende en el centro de Ciudad del Este, tiene planes para toda la familia y agenda turnos por WhatsApp.';
 function run(){if(done)return;done=1;
  var q=D.createElement('div');q.className='k-q';box.appendChild(q);var cur=D.createElement('span');cur.className='k-cur';
  if(RM){q.textContent=Q;fin();return}
  var i=0;(function t(){q.textContent=Q.slice(0,i);q.appendChild(cur);if(i++<Q.length)setTimeout(t,26+Math.random()*30);else{setTimeout(function(){cur.remove();ans()},350)}})();
  function ans(){var a=D.createElement('div');a.className='k-a';a.innerHTML='<div class="k-typ"><i></i><i></i><i></i></div>';box.appendChild(a);
   setTimeout(function(){a.innerHTML='';var w=A.split(' '),j=0;(function t2(){a.textContent=w.slice(0,j).join(' ');if(j++<w.length)setTimeout(t2,55);else fin(a)})()},1100)}
  function fin(a){if(!a){a=D.createElement('div');a.className='k-a';a.textContent=A;box.appendChild(a)}
   var r=D.createElement('div');r.className='k-res';r.innerHTML='<span class="k-rt"></span><span><b>Tu Clínica</b><span>tuclinica.com.py</span></span>';a.appendChild(r);
   if(G&&!RM)G.from(r,{y:16,scale:.95,autoAlpha:0,duration:.6,ease:'back.out(1.8)'})}
 }
 if('IntersectionObserver' in W){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){setTimeout(run,400);o.disconnect()}},{threshold:.5});o.observe(box)}else run();
})();

/* enlace "Ver trabajos" con scroll suave */
$$('a[href="#trabajos"]').forEach(function(a){a.addEventListener('click',function(e){var t=$('#trabajos');if(!t)return;e.preventDefault();if(W._lenis)W._lenis.scrollTo(t,{offset:-20,duration:1.4});else t.scrollIntoView({behavior:'smooth'})})});
})();
