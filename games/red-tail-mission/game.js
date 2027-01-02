/* Red Tail Mission. three.js (MIT license, lib/three.js) draws the scene. Nothing is sent or saved. */
import * as T from '/games/red-tail-mission/lib/three.js';
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,u)=>a+(b-a)*u,V=(x,y,z)=>new T.Vector3(x,y,z),R=Math.random;
let mute=false;const sfx=(n,d)=>{if(!mute&&window.Snd)Snd.play(n,d)};
const HUBS={p51:[[1.46,0,0,.62]],b24:[[1.402,-2.75,.462,.5],[1.47,-1.4,.422,.5],[1.47,1.4,.422,.5],[1.402,2.75,.462,.5]],b17:[[1.442,-2.6,.041,.52],[1.611,-1.3,-.07,.52],[1.611,1.3,-.07,.52],[1.442,2.6,.041,.52]],b25:[[1.4,-1.05,.14,.56],[1.4,1.05,.14,.56]],jet:[]};
const FACTS={
 p51:['P-51 Mustang','The Red Tails flew this fighter from Italy. With extra fuel tanks it could fly all the way to Berlin and back.','Crew: 1'],
 b17:['B-17 Flying Fortress','A four-engine bomber with a crew of about ten. The Red Tails escorted B-17s to Berlin on March 24, 1945.','Crew: about 10'],
 b24:['B-24 Liberator','Look for the two oval tails. The Red Tails escorted these bombers from Italy, too.','Crew: about 10'],
 b25:['B-25 Mitchell','The bomber the Tuskegee Airmen flew themselves. Crews of the 477th Bombardment Group trained in it, but the war ended before they were sent overseas.','Crew: about 6']};
/* Each part of the trip: sky top, sky low, land kind (sea, hills, snow), sun height. */
const LOOK={dawn:['#3b5fa8','#ffb98a',1,0,0,.12],alps:['#2767c4','#cfe6f7',0,7.5,1,.6],berlin:['#3a74bd','#d7e2ea',0,2.2,.0,.55],home:['#3a3f86','#ff9a5c',1,0,0,.08],train:['#2f7fd0','#dff1fb',.0,2.8,0,.7]};
const MISSION=[
 {k:'rings',look:'dawn',t:28,name:'Ramitelli, Italy. Takeoff.',say:'Take off! Steer through the gold rings.'},
 {k:'escort',look:'alps',t:36,name:'Over the Alps',say:'There are the bombers. Stay inside the blue circle to guard them.'},
 {k:'jets',look:'berlin',t:78,name:'Near Berlin',say:'German jets! Fly into a red circle to turn a jet away.'},
 {k:'rings',look:'home',t:28,name:'Heading home',say:()=>(S.safe>2?'The bombers are on their way home.':'That was a hard fight.')+' Follow the rings back to Italy.'}];
const TRAIN=[{k:'rings',look:'train',t:36,name:'Training day',say:'You’re flying a B-25. It is big, so turn early!'},{k:'rings',look:'dawn',t:36,name:'Evening practice',say:'Now keep it steady over the water.'}];
const cv=$('cv');let gl;
try{gl=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){$('menu').hidden=true;$('sorry').hidden=false;throw e}
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.1,900);scene.fog=new T.Fog('#cfe6f7',70,330);
const hemi=new T.HemisphereLight('#dcecff','#6b6a58',1.5),sun=new T.DirectionalLight('#fff0d8',3.2);sun.position.set(-40,50,30);scene.add(hemi,sun);
const SKY={top:{value:new T.Color()},low:{value:new T.Color()},sun:{value:V(0,.2,-1)},glow:{value:1}};
const sky=new T.Mesh(new T.SphereGeometry(600,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:SKY,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform vec3 top,low,sun;uniform float glow;void main(){float h=clamp(d.y*1.7,0.,1.);vec3 c=mix(low,top,pow(h,.62));float s=max(0.,dot(normalize(d),normalize(sun)));c+=vec3(1.,.72,.42)*(pow(s,7.)*.28+pow(s,900.)*1.6)*glow;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));scene.add(sky);
/* One sheet of ground that rolls by: sea, green hills or snowy mountains. */
const LAND={go:{value:0},sea:{value:1},amp:{value:0},snow:{value:0},low:{value:new T.Color()},sun:SKY.sun,tm:{value:0}};
const gg=new T.PlaneGeometry(640,420,150,120);gg.rotateX(-Math.PI/2);gg.translate(0,0,-150);
const land=new T.Mesh(gg,new T.ShaderMaterial({uniforms:LAND,vertexShader:`uniform float go,amp,snow;varying vec3 w;varying float hh;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 p=position;vec2 q=vec2(p.x,p.z-go)*.022;float r=1.-abs(2.*n(q*1.2)-1.);float e=n(q)*.5+n(q*2.3)*.3+n(q*5.)*.12;e=mix(e,(r*r*.75+n(q*3.)*.3),snow);hh=e;float side=smoothstep(6.,90.,abs(p.x));p.y=e*amp*(1.+side*(1.5+snow*1.2))-amp*.5;w=vec3(p.x,p.y,p.z-go);hh=p.y;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;}`,
fragmentShader:`uniform float sea,amp,snow,tm,go;uniform vec3 low,sun;varying vec3 w;varying float hh;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 nn=normalize(cross(dFdx(w),dFdy(w)));if(nn.y<0.)nn=-nn;float l=clamp(dot(nn,normalize(vec3(-.5,.75,.35))),0.,1.);
vec2 f=w.xz*.05;float pt=n(f)*.6+n(f*3.)*.4;vec3 g=mix(vec3(.10,.24,.07),vec3(.38,.36,.13),smoothstep(.3,.75,pt));g=mix(g,vec3(.06,.15,.06),step(.66,n(f*2.2+7.)));
vec3 rock=mix(vec3(.13,.14,.17),vec3(.9,.94,1.),smoothstep(.42,.60,nn.y+(pt-.5)*.35));vec3 ld=mix(g,rock,snow)*(.35+1.0*l);
float wv=n(w.xz*.35+vec2(0.,tm*.7))*.6+n(w.xz*1.1-vec2(tm*.5,0.))*.4;vec3 se=mix(vec3(.01,.10,.22),vec3(.06,.30,.46),wv);se+=low*(.20+.9*smoothstep(.72,.9,wv)*.5);
vec3 c=mix(ld,se,sea);float d=length(vec2(w.x,w.z+go));c=mix(c,low,smoothstep(70.,330.,d));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}`}));land.position.y=-24;scene.add(land);
/* Soft clouds */
const soft=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.62)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const clouds=[],cm=new T.SpriteMaterial({map:soft,depthWrite:false,opacity:.72,fog:true});
function setCloud(g,z){const s=R()<.5?-1:1,low=R()<.55;g.position.set(s*(low?R()*90:30+R()*90),low?-21+R()*7:4+R()*26,z)}
for(let k=0;k<30;k++){const g=new T.Group();for(let j=0;j<6;j++){const s=new T.Sprite(cm),z=7+R()*8;s.scale.set(z*1.5,z,1);s.position.set((j-2.5)*4.2,R()*3-Math.abs(j-2.5),R()*4);g.add(s)}setCloud(g,-R()*330);scene.add(g);clouds.push(g)}
/* Airplanes */
const prop=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);x.strokeStyle='rgba(20,22,26,.16)';x.lineWidth=46;x.beginPath();x.arc(0,0,38,0,7);x.stroke();x.fillStyle='rgba(20,22,26,.5)';for(let k=0;k<3;k++){x.rotate(2.0944);x.beginPath();x.moveTo(0,0);x.arc(0,0,61,-.16,.16);x.fill()}x.strokeStyle='rgba(245,197,66,.8)';x.lineWidth=3;x.beginPath();x.arc(0,0,60,0,7);x.stroke();return new T.CanvasTexture(c)})();
const SHAPE={},shape=(k,f)=>SHAPE[k]||(SHAPE[k]=f());
const pm=new T.MeshBasicMaterial({map:prop,transparent:true,side:T.DoubleSide,depthWrite:false}),SRC={},spin=[];
function plane(n,s){const g=new T.Group(),b=SRC[n].clone(true);b.rotation.y=Math.PI/2;g.add(b);HUBS[n].forEach(h=>{const d=new T.Mesh(shape('c'+n+h[3],()=>new T.CircleGeometry(h[3]*(n==='p51'?1.5:1.12),28)),pm);d.position.set(h[1]*-1,h[2],-h[0]-.06);d.position.x=h[1];g.add(d);spin.push(d)});g.scale.setScalar(s);g.userData.n=n;return g}
/* Glowing circles */
const ringM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,fog:false,depthWrite:false,side:T.DoubleSide,toneMapped:false});
function target(c,r){const g=new T.Group();g.add(new T.Mesh(shape('a'+r,()=>new T.TorusGeometry(r,.16,10,60)),ringM(c,.95)),new T.Mesh(shape('b'+r,()=>new T.TorusGeometry(r,.5,8,60)),ringM(c,.22)),new T.Mesh(shape('d'+r,()=>new T.CircleGeometry(r,48)),ringM(c,.10)));const a=new T.Mesh(new T.RingGeometry(r+.5,r+1.05,48,1,0,.01),ringM('#ffffff',.95));g.add(a);g.userData={r,arc:a,p:-1};return g}
function fill(g,p){const u=g.userData,q=Math.round(clamp(p,0,1)*24);if(q===u.p)return;u.p=q;u.arc.geometry.dispose();u.arc.geometry=new T.RingGeometry(u.r+.5,u.r+1.05,48,1,Math.PI/2,Math.max(.01,q/24*Math.PI*2))}
/* Game state */
let S=null,me=null,bombers=[],jets=[],rings=[],zone=null,smoke=[],P={x:0,y:0,vx:0,vy:0},want={x:0,y:0},keys={},drag=null,last=0,eng=0,show=null,cur={},paused=false;
function look(n,u){const L=LOOK[n],c=a=>new T.Color(a),k=u===undefined?1:u;const A=cur;A.top=(A.top||c(L[0])).lerp(c(L[0]),k);A.low=(A.low||c(L[1])).lerp(c(L[1]),k);['sea','amp','snow','h'].forEach((q,j)=>{A[q]=A[q]===undefined?L[2+j]:mix(A[q],L[2+j],k)});
 SKY.top.value.copy(A.top);SKY.low.value.copy(A.low);LAND.low.value.copy(A.low);scene.fog.color.copy(A.low);LAND.sea.value=A.sea;LAND.amp.value=A.amp*1.6;LAND.snow.value=A.snow;SKY.sun.value.set(.25,A.h,-1);SKY.glow.value=1.25-A.h;sun.color.copy(A.low).lerp(c('#ffffff'),.55);hemi.color.copy(A.top).lerp(c('#ffffff'),.6);cm.color.copy(A.low).lerp(c('#ffffff'),.62)}
const SV=p=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>',SP='<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>',ICON={pause:SV('<path d="M8 5v14M16 5v14" stroke-width="4"/>'),on:SV(SP+'<path d="M17 8.500q3 3.500 0 7"/>'),off:SV(SP+'<path d="M17 9l5 6M22 9l-5 6"/>'),quit:SV('<path d="M6 6l12 12M18 6L6 18"/>')};$('snd').innerHTML=ICON.on;$('pause').innerHTML=ICON.pause;$('q').innerHTML=ICON.quit;
const line=L=>typeof L.say==='function'?L.say():L.say;
let hide=0;function say(t){const m=$('msg');m.textContent=t;m.classList.remove('gone');clearTimeout(hide);hide=setTimeout(()=>{if(!paused)m.classList.add('gone')},3600)}
/* Take something out of the scene and free what only it used. Shared shapes and airplanes stay. */
function drop(o){scene.remove(o);const u=o.userData;if(u.arc){u.arc.geometry.dispose();o.children.forEach(m=>m.material.dispose())}else if(o.isSprite)o.material.dispose();else o.traverse(m=>{const k=spin.indexOf(m);if(k>=0)spin.splice(k,1)})}
function clear(){[me,zone,...bombers,...jets.flatMap(j=>[j.g,j.c]),...rings,...smoke].forEach(o=>o&&drop(o));bombers=[];jets=[];rings=[];smoke=[];zone=me=null;spin.length=0}
function start(kind){clear();if(show){scene.remove(show);show=null}const tr=kind==='train';S={kind,legs:tr?TRAIN:MISSION,i:-1,t:0,ok:0,all:0,turned:0,jets:0,guard:0,gt:0,safe:5};P={x:0,y:-3,vx:0,vy:0};want={x:0,y:0};me=plane(tr?'b25':'p51',tr?1.25:1.35);scene.add(me);
 document.body.className='fly';['menu','done','hangar'].forEach(x=>$(x).hidden=true);$('hud').hidden=false;$('home').hidden=tr;paused=false;pl();cur={};look(S.legs[0].look);leg();eng=0;cv.focus({preventScroll:true})}
function leg(){S.i++;S.t=0;const L=S.legs[S.i];if(!L)return finish();$('where').textContent=L.name;say(line(L));S.next=0;sfx('yes');
 if(L.k==='rings'){const n=S.kind==='train'?13:11;for(let k=0;k<n;k++){const g=target('#ffc93c',S.kind==='train'?4.4:3.8);g.position.set(Math.sin(k*1.9+S.i*2)*9,Math.sin(k*1.3+S.i)*4.2+1,-70-k*(S.kind==='train'?62:56));g.userData.ring=true;scene.add(g);rings.push(g);S.all++}}
 if(L.k==='escort'){[[0,6.5,-25],[-13,8,-33],[13,8,-33],[-25,10,-43],[25,10,-43]].forEach((q,k)=>{const b=plane('b17',1.75);b.userData.home=V(...q);b.position.set(q[0],q[1]+4,q[2]-190);scene.add(b);bombers.push(b)});zone=target('#5cc8ff',4.6);scene.add(zone)}
 else if(zone){drop(zone);zone=null}
 if(L.look==='home'){jets.forEach(j=>{drop(j.g);drop(j.c)});jets=[]}}
function jet(){const up=bombers.filter(b=>!b.userData.out&&!jets.some(j=>j.b===b));if(!up.length)return;const b=up[Math.floor(R()*up.length)],g=plane('jet',2.3),c=target('#ff4b3e',3.7),sx=(R()<.5?-1:1)*(3+R()*8),sy=-3+R()*8;g.rotation.y=Math.PI;c.visible=false;scene.add(g,c);jets.push({g,c,b,t:0,hold:0,T:S.jets<2?9.5:8,a:V(sx*3,20+R()*12,-170),m:V(sx,sy,0),off:null});S.jets++;sfx('whoosh',2);say(S.jets<3?'A jet! Fly into the red circle and hold it there.':'Another one! Protect the bombers.')}
function puff(p,s,c){const q=new T.Sprite(new T.SpriteMaterial({map:soft,color:c||'#8d9096',transparent:true,opacity:.6,depthWrite:false}));q.position.copy(p);q.scale.setScalar(s);q.userData.l=1.6;scene.add(q);smoke.push(q)}
function finish(){const tr=S.kind==='train',s=S;S=null;document.body.className='';$('hud').hidden=true;$('done').hidden=false;sfx('win');
 $('dt').textContent=tr?'Training complete!':s.safe>2?'Mission complete!':'You made it home. Want another try?';
 $('ds').textContent=`You flew through ${s.ok} of ${s.all} rings`+(tr?'.':`, turned away ${s.turned} of ${s.jets} jets, and ${s.safe} of 5 bombers stayed with the group.`);
 $('df').textContent=tr?'The 477th Bombardment Group trained hard in the B-25, but the war ended before its crews were sent overseas. At Freeman Field, Indiana, in 1945, its officers also stood up against an unfair rule that kept Black officers out of the officers’ club.':'On March 24, 1945, the Red Tails escorted B-17s about 1,600 miles, from Italy to Berlin and back. Roscoe Brown, Earl Lane and Charles Brantley each shot down a German jet. Not every crew came home. The group earned one of the Army’s highest unit awards.';
 $('dt').focus({preventScroll:true})}
function hangar(n){clear();if(show)scene.remove(show);cur={};look('train');const s={p51:2.5,b17:1.35,b24:1.2,b25:1.75}[n];show=plane(n,s);show.position.set(0,.6,-9);scene.add(show);$('hn').textContent=FACTS[n][0];$('hf').textContent=FACTS[n][1];$('hc').textContent=FACTS[n][2];document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===n));$('menu').hidden=$('done').hidden=true;if($('hangar').hidden){$('hangar').hidden=false;$('hn').focus({preventScroll:true})}}
function menu(){const from=document.activeElement;if(window.Snd)Snd.hush();S=null;paused=false;clear();if(show)scene.remove(show);show=null;cur={};look('home');document.body.className='';['hud','done','hangar'].forEach(x=>$(x).hidden=true);$('menu').hidden=false;
 show=new T.Group();[[0,0,0],[-5,1.1,-5],[5,1.3,-6]].forEach(q=>{const p=plane('p51',1.5);p.position.set(...q);show.add(p)});show.position.set(0,1.4,-9);show.rotation.y=-.5;show.userData.fly=1;scene.add(show);if(from&&from.classList.contains('quit'))$('go').focus({preventScroll:true})}
function step(dt,now){
 const L=S.legs[S.i],heavy=S.kind==='train';S.t+=dt;look(L.look,1-Math.pow(.35,dt));
 const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowUp||keys.w?1:0)-(keys.ArrowDown||keys.s?1:0);
 if(kx||ky){want.x=clamp(P.x+kx*(heavy?5.5:7),-14,14);want.y=clamp(P.y+ky*(heavy?4.5:5.5),-7.5,9.5)}else if(keys.used&&!drag){want.x=P.x+P.vx*.15;want.y=P.y+P.vy*.15}
 const a=heavy?2.1:3.3;P.vx+=((want.x-P.x)*a-P.vx)*Math.min(1,dt*(heavy?3.2:5));P.vy+=((want.y-P.y)*a-P.vy)*Math.min(1,dt*(heavy?3.2:5));const mx=heavy?13:19;P.vx=clamp(P.vx,-mx,mx);P.vy=clamp(P.vy,-mx,mx);P.x=clamp(P.x+P.vx*dt,-14,14);P.y=clamp(P.y+P.vy*dt,-7.5,9.5);
 me.position.set(P.x,P.y+Math.sin(now*.0021)*.12,0);me.rotation.set(P.vy*.028,-P.vx*.018,-P.vx*(heavy?.045:.052));
 const near=(o,r)=>Math.hypot(o.x-P.x,o.y-P.y)<r;
 for(let k=rings.length;k--;){const g=rings[k];g.position.z+=dt*25;g.scale.setScalar(1+Math.sin(now*.005+k)*.03);if(g.position.z>0){const hit=near(g.position,g.userData.r+.7);drop(g);rings.splice(k,1);if(hit){S.ok++;sfx('match');say(['Great flying!','Right through the middle!','Nice and steady!','You’ve got it!'][S.ok%4]);flash('#ffe27a')}else say('Close! Line up early for the next ring.')}}
 bombers.forEach((b,k)=>{const h=b.userData.home,o=b.userData.out;if(o){b.userData.out+=dt;b.position.y-=dt*(1.2+o*.8);b.position.x+=dt*(h.x<0?-3:3);b.rotation.z+=dt*(h.x<0?.05:-.05);if(R()<dt*14)puff(b.position.clone().add(V(2,0,3)),2.5);if(o>6)b.visible=false}
  else if(L.look==='home'){b.position.lerp(V(h.x,h.y+5,h.z-60),Math.min(1,dt*.35))}
  else b.position.lerp(V(h.x+Math.sin(now*.0004+k)*.7,h.y+Math.sin(now*.0007+k*2)*.5,h.z),Math.min(1,dt*.7))});
 if(zone){const u=S.t;zone.position.set(Math.sin(u*.42)*9.5,Math.sin(u*.63+1)*4,-3);if(u>2.5){S.gt+=dt;const inn=near(zone.position,5);if(inn)S.guard+=dt;fill(zone,S.guard/26);if(inn!==S.in){S.in=inn;say(inn?'Good! You’re guarding the bombers.':'Get back into the blue circle.')}zone.children[2].material.opacity=inn?.24:.09}}
 if(L.k==='jets'){S.next-=dt;if(S.t<L.t-9&&S.next<=0&&jets.filter(j=>!j.off).length<(S.t>30?2:1)){jet();S.next=S.t>30?5.4:6.6}
  for(let k=jets.length;k--;){const j=jets[k];j.t+=dt;
   if(j.off){j.v+=dt*26;j.g.position.add(V(j.off.x*dt*j.v*.8,j.off.y*dt*j.v*.7,j.off.z*dt*j.v));j.g.rotation.z+=dt*j.off.x*2.4;if(j.smk&&R()<dt*24)puff(j.g.position,2.2,'#77797d');if(j.t>j.end){drop(j.g);jets.splice(k,1)}continue}
   const u=j.t/j.T,near1=clamp(u/.3,0,1),q=near1*near1*(3-2*near1),w=clamp((u-.3)/.7,0,1);j.c.visible=u>.26;const tx=j.m.x+Math.sin(j.t*.9)*1.6,ty=j.m.y+Math.cos(j.t*.8)*1.1;j.c.position.set(tx,ty,-3);
   j.g.position.set(mix(j.a.x,mix(tx,j.b.position.x,w*w),q),mix(j.a.y,mix(ty+3,j.b.position.y+1,w*w),q),mix(-170,mix(-27,j.b.position.z-6,w*w),q));j.g.rotation.z=Math.sin(j.t*2)*.3+(1-q)*(j.a.x>0?.9:-.9);
   const inn=j.c.visible&&near(j.c.position,4.4);j.hold+=inn?dt:-dt*.25;j.hold=Math.max(0,j.hold);fill(j.c,j.hold/1.05);j.c.scale.setScalar(1+Math.sin(now*.012)*.05);j.c.children[2].material.opacity=inn?.3:.1;
   if(j.hold>=1.05){S.turned++;j.off=V(j.g.position.x<P.x?-1:1,.75,.35);j.v=14;j.end=j.t+2.6;j.smk=S.turned%3===0;drop(j.c);sfx('win');flash('#9fe3ff');say(S.turned===1?'You turned it away! The bombers are safe.':'It turned away! '+S.turned+' so far.')}
   else if(u>=1){drop(j.c);j.off=V(j.g.position.x<0?-.5:.5,.8,1);j.v=30;j.end=j.t+2.2;j.b.userData.out=.01;S.safe--;sfx('no');say('A bomber was hit and has to leave the group. Stay close to the others!')}}
  if(S.safe<1)S.t=Math.max(S.t,L.t)}
 $('home').textContent=S.i||S.kind==='train'?'Bombers together: '+S.safe+' of 5':'Going to meet the bombers';const tot=S.legs.reduce((s,l)=>s+l.t,0),dn=S.legs.slice(0,S.i).reduce((s,l)=>s+l.t,0)+Math.min(S.t,L.t);$('bar').firstChild.style.width=dn/tot*100+'%';
 eng-=dt;if(eng<=0){sfx('prop',9);eng=8.3}
 if(S.t>=L.t&&!rings.length&&!jets.some(j=>!j.off))leg()}
function flash(c){$('flash').style.background=c;$('flash').classList.remove('go');void $('flash').offsetWidth;$('flash').classList.add('go')}
function size(){const w=cv.clientWidth,h=cv.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,w<700?1.6:1.5)*low);gl.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?74:56;cam.updateProjectionMatrix();if(paused)gl.render(scene,cam)}
let low=1,slow=0;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000||0,dt=Math.min(.05,raw);last=now;if(document.hidden||paused)return;
 if(raw>.034&&raw<.5)slow++;else if(slow)slow-=.5;if(slow>50&&low>.55){low-=.22;slow=0;size()}
 const sp=S?25:show&&show.userData.fly?14:7;LAND.go.value=(LAND.go.value+dt*sp)%4000;LAND.tm.value=now/1000%600;clouds.forEach(c=>{c.position.z+=dt*sp;if(c.position.z>20)setCloud(c,-310-R()*20)});
 spin.forEach(d=>d.rotation.z+=dt*(calm?6:31));
 for(let k=smoke.length;k--;){const q=smoke[k],u=q.userData;u.l-=dt;q.scale.addScalar(dt*3);q.position.z+=dt*9;q.material.opacity=Math.max(0,u.l*.38);if(u.l<=0){scene.remove(q);q.material.dispose();smoke.splice(k,1)}}
 if(S){step(dt,now);if(S){const por=cam.aspect<1;cam.position.set(P.x*(por?.86:.66),P.y*.7+3.1,por?14:11.5);cam.rotation.set(-.11,0,calm?0:-P.vx*.0035)}}
 else if(show){cam.position.set(0,2,cam.aspect<1?9:3.5);cam.rotation.set(-.05,0,0);if(show.userData.fly){show.position.y=(cam.aspect<1?3.2:2.6)+Math.sin(now*.0009)*.25;show.position.x=cam.aspect<1?0:4.4;show.rotation.z=.1+Math.sin(now*.0006)*.08}else{show.rotation.y+=calm?0:dt*.5;show.position.y=cam.aspect<1?3.4:1.9;show.position.z=cam.aspect<1?-12:-11;show.position.x=cam.aspect<1?0:-2.9}}
 gl.render(scene,cam)}
/* Controls: drag or move the pointer, or use the arrow keys or W A S D. */
cv.onpointerdown=e=>{if(!S)return;keys.used=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:want.x=P.x,b:want.y=P.y};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!S)return;const k=34/Math.min(cv.clientWidth,760);if(drag&&drag.id===e.pointerId){want.x=clamp(drag.a+(e.clientX-drag.x)*k,-14,14);want.y=clamp(drag.b-(e.clientY-drag.y)*k,-7.5,9.5)}else if(e.pointerType==='mouse'&&!drag){keys.used=0;want.x=clamp((e.clientX/cv.clientWidth-.5)*32,-14,14);want.y=clamp(-(e.clientY/cv.clientHeight-.55)*22,-7.5,9.5)}};
cv.onpointerup=cv.onpointercancel=()=>{drag=null};
const K=e=>e.key.length===1?e.key.toLowerCase():e.key;
addEventListener('keydown',e=>{const k=K(e);if(!S)return;if(/^Arrow|^[wasd]$/.test(k)){keys[k]=1;keys.used=1;e.preventDefault()}if(k==='p'||k==='Escape')pause()});
addEventListener('keyup',e=>{keys[K(e)]=0});addEventListener('blur',()=>{keys={used:keys.used}});
function pl(){$('pause').innerHTML=paused?'Keep flying':ICON.pause;$('pause').setAttribute('aria-label',paused?'Keep flying':'Pause');document.body.classList.toggle('held',paused)}
function pause(v){if(!S)return;paused=v===undefined?!paused:v;pl();if(paused){window.Snd&&Snd.hush();say('Paused.')}else{eng=0;say(line(S.legs[S.i]));cv.focus({preventScroll:true})}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
$('pause').onclick=()=>pause();document.querySelectorAll('.quit').forEach(b=>b.onclick=menu);
$('snd').onclick=()=>{mute=!mute;$('snd').innerHTML=mute?ICON.off:ICON.on;$('snd').setAttribute('aria-label','Sound: '+(mute?'off':'on'));if(mute)window.Snd&&Snd.hush();else{sfx('pick');eng=0}};
$('go').onclick=()=>start('red');$('tr').onclick=()=>start('train');$('see').onclick=()=>hangar('p51');$('again').onclick=()=>start(lastKind);let lastKind='red';$('go').addEventListener('click',()=>lastKind='red');$('tr').addEventListener('click',()=>lastKind='train');
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>hangar(b.dataset.p));
new ResizeObserver(size).observe(cv);size();
const ld=new T.GLTFLoader();
Promise.all(Object.keys(HUBS).map(n=>ld.loadAsync('/games/red-tail-mission/lib/'+n+'.glb').then(g=>{g.scene.traverse(o=>{if(o.material){o.material.metalness=Math.min(o.material.metalness,.35);o.material.roughness=Math.max(.3,o.material.roughness)}});SRC[n]=g.scene}))).then(()=>{$('load').hidden=true;$('pick').hidden=false;menu();requestAnimationFrame(frame)}).catch(()=>{$('menu').hidden=true;$('sorry').hidden=false});
if(location.hostname==='localhost')window.RTM={get s(){return S},get jets(){return jets},get rings(){return rings},get zone(){return zone},want,P:()=>P,gl,aim:(x,y)=>{keys.used=0;want.x=x;want.y=y},errs:0};
