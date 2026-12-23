(function(){
var stage=document.getElementById('setup3d-stage');if(!stage)return;
var W=20.5,H=43.5,D=42,B=1.2,FX=-2.2,FY=H-11,GZ1=D/2-3.2;
function load(){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=function(){try{init();}catch(e){console.warn('3D case: fallback to CSS model',e);}};document.head.appendChild(s);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){if(a[0].isIntersecting){io.disconnect();load();}},{rootMargin:'500px'});io.observe(stage);}else load();

function init(){
var T=THREE,rd;
try{rd=new T.WebGLRenderer({antialias:true,alpha:true});}catch(e){return;}
rd.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,500),pit=new T.Group(),rig=new T.Group(),g=new T.Group();
var S=new T.Group();sc.add(pit);pit.add(rig);rig.add(S);S.add(g);S.position.y=-8;g.position.set(52,0,-6);g.rotation.y=.55;
sc.add(new T.HemisphereLight(0xdfe6ff,0x0a0a10,.8));
var kl=new T.DirectionalLight(0xffffff,.8);kl.position.set(-30,45,50);sc.add(kl);
var rl=new T.DirectionalLight(0x7f8cff,.5);rl.position.set(45,15,-40);sc.add(rl);
var sp=new T.PointLight(0xffffff,.9,0);sp.position.set(-50,30,45);sc.add(sp);
var M=function(c,r,m){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});};
var blk=M(0x121215,.5,.35),pla=M(0x0d0d10,.75,.05),met=M(0x1b1b20,.65,.5),cab=M(0x050506,.9,0),
gls=new T.MeshPhongMaterial({color:0x06060a,specular:0xffffff,shininess:160,transparent:true,opacity:.14,depthWrite:false}),
bm=new T.MeshStandardMaterial({color:0xd5d9e8,roughness:.3,metalness:.1,transparent:true,opacity:.5,side:T.DoubleSide}),
ledM=new T.MeshBasicMaterial({color:0xdfe6ff});
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.anisotropy=8;return t;}
function bx(w,h,d,m,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;}
var mid=(H+B)/2,hh=H-B;var hot=[];function tg(o,n){o.userData.n=n;hot.push(o);return o;}

/* shell */
bx(.5,hh,D,pla,W/2-.25,mid,0);bx(W,.5,D,pla,0,H-.25,0);bx(W,.5,D,pla,0,B+.25,0);
bx(W,hh,2.4,pla,0,mid,D/2-1.2);bx(.9,hh,3.2,blk,-W/2+.45,mid,D/2-1.6);
bx(.7,1.1,D-3,blk,-W/2,H-.55,-1.5);bx(.7,1.1,D-3,blk,-W/2,B+.55,-1.5);bx(.7,hh,.8,blk,-W/2,mid,-D/2+.4);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){var f=new T.Mesh(new T.CylinderGeometry(1.5,1.7,B,16),pla);f.position.set(p[0]*(W/2-3),B/2,p[1]*(D/2-4.5));g.add(f);});

/* tinted glass, screws, glare streak */
var gc=(GZ1-D/2+.8)/2;
bx(.35,hh-2.2,GZ1+D/2-.8,gls,-W/2,mid,gc);
[[B+1.1,-D/2+1.2],[B+1.1,GZ1-.8],[H-1.1,-D/2+1.2],[H-1.1,GZ1-.8]].forEach(function(p){var c=new T.Mesh(new T.CylinderGeometry(.55,.55,.8,16),pla);c.rotation.z=Math.PI/2;c.position.set(-W/2-.4,p[0],p[1]);g.add(c);});
var st=new T.Mesh(new T.PlaneGeometry(D-4.5,hh-2.2),new T.MeshBasicMaterial({map:cv(64,64,function(x,w,h){var gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(.25,'rgba(255,255,255,0)');gr.addColorStop(.42,'rgba(255,255,255,.13)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(.62,'rgba(255,255,255,.07)');gr.addColorStop(.7,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);}),transparent:true,depthWrite:false}));
st.rotation.y=-Math.PI/2;st.position.set(-W/2-.25,mid,gc);g.add(st);

/* front: isometric cube pattern */
var K=25.5,PW=W-.9,PH=H-B-1;
var cube=cv(Math.round(PW*K),Math.round(PH*K),function(x,w,h){
var s=2.5*K,hw=s*.866,hg=s*1.5;
x.fillStyle='#050506';x.fillRect(0,0,w,h);x.lineJoin='round';x.lineWidth=3.5;x.strokeStyle='#030304';
function P(cx,cy,a){a*=Math.PI/180;return[cx+s*Math.cos(a),cy+s*Math.sin(a)];}
function poly(a,c){x.beginPath();for(var k=0;k<a.length;k++)k?x.lineTo(a[k][0],a[k][1]):x.moveTo(a[k][0],a[k][1]);x.closePath();x.fillStyle=c;x.fill();x.stroke();}
for(var j=-1;j<h/hg+1;j++)for(var i=-1;i<w/(2*hw)+1;i++){
var cx=i*2*hw+(((j%2)+2)%2?hw:0),cy=j*hg,c=[cx,cy],u=P(cx,cy,-90),ur=P(cx,cy,-30),lr=P(cx,cy,30),b=P(cx,cy,90),ll=P(cx,cy,150),ul=P(cx,cy,210);
poly([c,ul,u,ur],'#2e2e34');poly([c,ul,ll,b],'#19191d');poly([c,ur,lr,b],'#0f0f12');}
});
var fp=new T.Mesh(new T.PlaneGeometry(PW,PH),new T.MeshStandardMaterial({map:cube,bumpMap:cube,bumpScale:2.5,roughness:.55,metalness:.15}));
fp.position.set(.45,mid,D/2+.02);g.add(fp);

/* zig-zag light strip along the honeycomb edges */
var q=[[-5.6,H-2.4]],ax=-5.6,ay=H-2.4,dr=1;
for(var i=0;i<20;i++){if(i%2==0){ay-=2.5;}else{ax+=dr*2.165;ay-=1.25;dr=-dr;}q.push([ax,ay]);}
for(var k=1;k<q.length;k++){var a=q[k-1],b=q[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new T.Mesh(new T.BoxGeometry(L+.45,.5,.35),ledM);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,D/2+.15);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(m);}

/* rear panel with fan / I-O / PSU openings */
var rp=new T.Shape();rp.moveTo(-W/2,B);rp.lineTo(W/2,B);rp.lineTo(W/2,H);rp.lineTo(-W/2,H);rp.closePath();
function hole(x0,y0,x1,y1){var p=new T.Path();p.moveTo(x0,y0);p.lineTo(x0,y1);p.lineTo(x1,y1);p.lineTo(x1,y0);p.closePath();rp.holes.push(p);}
hole(-9.4,1.9,3.4,9.2);hole(4.4,24.5,8.8,38.2);
var fh0=new T.Path();fh0.absarc(FX,FY,5.5,0,Math.PI*2,true);rp.holes.push(fh0);
var rear=new T.Mesh(new T.ExtrudeGeometry(rp,{depth:.25,bevelEnabled:false,curveSegments:32}),blk);rear.position.z=-D/2;g.add(rear);

/* PCI slot covers */
var slotTex=cv(256,320,function(x,w,h){x.fillStyle='#0c0c0f';x.fillRect(0,0,w,h);var rh=h/6;for(var i=0;i<6;i++){var y=i*rh+rh/2;x.fillStyle='#16161a';x.fillRect(8,y-rh*.34,w-16,rh*.68);x.strokeStyle='#b9bcc6';x.lineWidth=3;x.setLineDash([14,5]);[-6,6].forEach(function(o){x.beginPath();x.moveTo(24,y+o);x.lineTo(w-24,y+o);x.stroke();});}});
var sl=new T.Mesh(new T.PlaneGeometry(9,11.8),new T.MeshBasicMaterial({map:slotTex}));sl.position.set(1.75,15.7,-D/2+.3);g.add(sl);

/* PSU shroud + dangling cables */
bx(W-.8,.4,22,met,0,9.4,-D/2+11.3);
[-6.5,-4.2,-1.8].forEach(function(x,i){var c=new T.CatmullRomCurve3([new T.Vector3(x,7,-D/2+4),new T.Vector3(x+.6,4.5,-D/2+.2),new T.Vector3(x+1+i*.5,2.6,-D/2-3),new T.Vector3(x+.6,2.2,-D/2-7)]);g.add(new T.Mesh(new T.TubeGeometry(c,24,.28,6,false),cab));});

/* motherboard tray with CPU cut-out */
var ts=new T.Shape();ts.moveTo(-(D/2-2.4),B+.5);ts.lineTo(D/2-.4,B+.5);ts.lineTo(D/2-.4,H-.6);ts.lineTo(-(D/2-2.4),H-.6);ts.closePath();
function th(x0,y0,x1,y1){var p=new T.Path();p.moveTo(x0,y0);p.lineTo(x0,y1);p.lineTo(x1,y1);p.lineTo(x1,y0);p.closePath();ts.holes.push(p);}
th(6,28,16,39);th(8,12,10,24);th(-14,14,-12,24);
var tr=new T.Mesh(new T.ExtrudeGeometry(ts,{depth:.3,bevelEnabled:false}),met);tr.rotation.y=Math.PI/2;tr.position.x=W/2-.8;g.add(tr);

/* internals: colour-coded parts */
var bX=W/2-1.1,bY0=H-1.5-24.4,bZ0=-D/2+.8,cpZ=bZ0+9.5,cpY=H-10.5,al=M(0xc9ced8,.3,.85),cop=M(0xd2743a,.25,.95),orange=M(0xff7a1a,.45,.4),red=M(0xe63946,.45,.3),fury=M(0x0a0a0c,.4,.6);
tg(bx(.25,24.4,30.5,M(0xc9ced8,.85,0),bX,bY0+12.2,bZ0+15.25),'Материнская плата Machinist X99');
tg(bx(.5,6,6,M(0xd8dce3,.3,.9),bX-.4,cpY,cpZ),'Процессор Xeon E5-2690 v3');
tg(bx(12,15,5,al,bX-6.2,cpY,cpZ),'Кулер процессора');
for(var hp=0;hp<4;hp++){var pp=new T.Mesh(new T.CylinderGeometry(.35,.35,3,10),cop);pp.position.set(bX-6.2,cpY+8.9,cpZ-1.8+hp*1.2);g.add(pp);}
tg(bx(12.4,12.5,2.6,blk,bX-6.2,cpY,cpZ+3.9),'Вентилятор кулера');bx(12.4,.5,7.6,blk,bX-6.2,cpY+7.7,cpZ+1.2);
tg(bx(3,3,10,orange,bX-1.6,H-3.6,cpZ+1),'Радиатор питания процессора');tg(bx(3,10,2.5,orange,bX-1.6,cpY,cpZ-5.4),'Радиатор питания процессора');tg(bx(2,4,4,red,bX-1.1,21,bZ0+22),'Чипсет');
for(var rk=0;rk<4;rk++){var rz=cpZ+7.5+rk*.9;bx(.9,13.5,.8,M(0x1a1a1f,.6,.2),bX-.5,cpY,rz);if(rk%2){tg(bx(3.2,13.3,.7,fury,bX-1.9,cpY,rz),'Kingston Fury 8 ГБ DDR4 (2 из 2 = 16 ГБ)');bx(.12,12,.28,M(0xb3212b,.5,.3),bX-3.53,cpY,rz);}}
var finTex=cv(256,64,function(x,w,h){x.fillStyle='#16171b';x.fillRect(0,0,w,h);x.fillStyle='#8d93a3';for(var i=4;i<w;i+=5)x.fillRect(i,6,2,h-12);x.fillStyle='#ff7a1a';x.fillRect(0,0,w,4);});
tg(bx(11.5,5,29.4,M(0x1c1d22,.4,.4),bX-6.6,15.6,bZ0+14.7),'Видеокарта GTX 1080 Ti GameRock');
var gf=new T.Mesh(new T.PlaneGeometry(29.4,4.6),new T.MeshBasicMaterial({map:finTex}));gf.rotation.y=-Math.PI/2;gf.position.set(bX-12.36,15.6,bZ0+14.7);g.add(gf);
bx(11.5,.4,29.4,M(0xb7bcc7,.3,.8),bX-6.6,18.3,bZ0+14.7);bx(.3,.9,12,ledM,bX-12.4,17.6,bZ0+22);bx(2,1,3,blk,bX-5,18.9,bZ0+27);bx(2,1,3,blk,bX-8,18.9,bZ0+27);
tg(bx(10,.8,7,M(0x1d4ed8,.35,.5),-3,10.1,-D/2+9),'SSD 1 ТБ');
tg(bx(12.8,7.2,15,M(0x0d0d10,.6,.4),-3,5.6,-D/2+8.1),'Блок питания');
[0xffd400,0xe63946,0xff7a1a,0x1a1a1a].forEach(function(c,i){g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(bX-.9,30,10.1+i*.45),new T.Vector3(bX-1.6,22,11+i*.45),new T.Vector3(bX-2.2,13,11.4+i*.45),new T.Vector3(bX-2.5,9.9,10.5+i*.45)]),24,.22,6,false),new T.MeshBasicMaterial({color:c})));});
/* perforated top */
var vent=cv(256,256,function(x,w,h){x.fillStyle='#17171b';x.fillRect(0,0,w,h);x.fillStyle='#050507';for(var i=0;i<16;i++)for(var j=0;j<16;j++){x.beginPath();x.arc(i*16+8+(j%2?8:0),j*16+8,4.2,0,7);x.fill();}});
vent.wrapS=vent.wrapT=T.RepeatWrapping;vent.repeat.set(3,6);
var tv=new T.Mesh(new T.PlaneGeometry(W-1.6,D-6),new T.MeshBasicMaterial({map:vent}));tv.rotation.x=Math.PI/2;tv.position.set(0,H-.52,-1.5);g.add(tv);

/* rear 120 mm fan */
var fan=new T.Group();fan.position.set(FX,FY,-D/2+.25);g.add(fan);
var fs=new T.Shape();fs.moveTo(-6,-6);fs.lineTo(6,-6);fs.lineTo(6,6);fs.lineTo(-6,6);fs.closePath();
var fh=new T.Path();fh.absarc(0,0,5.6,0,Math.PI*2,true);fs.holes.push(fh);
fan.add(new T.Mesh(new T.ExtrudeGeometry(fs,{depth:2.5,bevelEnabled:false,curveSegments:32}),blk));
var ring=new T.Mesh(new T.TorusGeometry(5.2,.2,8,48),ledM);ring.position.z=2.2;fan.add(ring);
var rot=new T.Group();rot.position.z=1.25;fan.add(rot);
var hub=new T.Mesh(new T.CylinderGeometry(1.9,1.9,1.4,24),blk);hub.rotation.x=Math.PI/2;rot.add(hub);
for(var n=0;n<9;n++){var bg=new T.Group();bg.rotation.z=n/9*Math.PI*2;var bl=new T.Mesh(new T.BoxGeometry(3.7,1.9,.12),bm);bl.position.x=3.7;bl.rotation.x=.65;bg.add(bl);rot.add(bg);}
var fl=new T.PointLight(0xdfe6ff,.8,45);fl.position.set(FX,FY-3,-D/2+6);g.add(fl);var il=new T.PointLight(0xffffff,.55,70);il.position.set(-3,H*.55,4);g.add(il);var il2=new T.PointLight(0xff7a1a,.35,40);il2.position.set(0,16,0);g.add(il2);

/* floor shadow */
var sh=new T.Mesh(new T.PlaneGeometry(200,130),new T.MeshBasicMaterial({map:cv(128,128,function(x,w,h){var gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.8)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,h);}),transparent:true,depthWrite:false}));
sh.rotation.x=-Math.PI/2;sh.position.y=-27.9;S.add(sh);

/* ===== whole desk setup ===== */
var deskM=M(0x2a2531,.7,.1),matM=M(0x14111d,.95,0),dk=M(0x17171c,.5,.3),sg=M(0x24202e,.6,.2),
pur=new T.MeshBasicMaterial({color:0xa855f7}),gold=new T.MeshBasicMaterial({color:0xfacc15});
function sb(w,h,d,m,x,y,z,p){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||S).add(o);return o;}
function cy(r1,r2,h,m,x,y,z,p,rz){var o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,24),m);o.position.set(x,y,z);if(rz)o.rotation.z=rz;(p||S).add(o);return o;}
sb(130,2,76,deskM,8,-1,1);var matL=new T.MeshBasicMaterial({color:0xa855f7});tg(sb(76,.3,32,matM,-2,.15,14),'Чёрный коврик с RGB-подсветкой');sb(76,.35,.5,matL,-2,.2,-1.75);sb(76,.35,.5,matL,-2,.2,29.75);sb(.5,.35,32,matL,-39.75,.2,14);sb(.5,.35,32,matL,35.75,.2,14);
/* monitor DEXP DF24H1 + webcam */
var mon=new T.Group();mon.position.set(-8,0,-24);S.add(mon);
tg(sb(54.5,32,1.8,dk,0,23,0,mon),'Монитор DEXP DF24H1 · 24″');sb(3,14,1.6,dk,0,9,-1.6,mon);sb(24,.8,15,dk,0,.4,-1,mon);
var who='';try{var se=JSON.parse(localStorage.getItem('leon_session'));who=se&&se.name||'';}catch(e){}
var scr=new T.Mesh(new T.PlaneGeometry(52.6,29.6),new T.MeshBasicMaterial({map:cv(512,288,function(x,w,h){
var gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#1d0f38');gr.addColorStop(1,'#07060d');x.fillStyle=gr;x.fillRect(0,0,w,h);
x.fillStyle='#0d0a18';x.fillRect(24,24,300,196);x.strokeStyle='#a855f7';x.lineWidth=2;x.strokeRect(24,24,300,196);x.fillStyle='#a855f7';x.fillRect(24,24,300,16);
x.font='13px monospace';x.fillStyle='#4ade80';['$ neofetch','OS: Windows 10 + Ubuntu','CPU: Xeon E5-2690 v3','GPU: GTX 1080 Ti','MB: Machinist X99-H9','RAM: 16 GB DDR4','','$ whoami: '+(who||'guest')].forEach(function(l,i){x.fillText(l,36,62+i*22);});
x.fillStyle='#facc15';x.font='bold 24px sans-serif';x.fillText('leon5512',332,112);x.fillStyle='#a855f7';x.font='13px monospace';x.fillText('kick: leon55121',332,138);x.fillText('tiktok: @leotechrealme',332,158);
x.fillStyle='#100d1c';x.fillRect(0,h-22,w,22);x.fillStyle='#a855f7';x.fillRect(8,h-16,10,10);x.fillStyle='#facc15';x.fillRect(26,h-16,10,10);x.fillStyle='#38bdf8';x.fillRect(44,h-16,10,10);})}));
scr.position.set(0,23,.95);mon.add(scr);
sb(7,2.4,2.2,dk,0,40.3,.4,mon);var lens=cy(.8,.8,.4,M(0x050510,.2,.8),0,40.3,1.6,mon);lens.rotation.x=Math.PI/2;
/* keyboard AULA F75 */
var kb=new T.Group();kb.position.set(-14,1.3,14);kb.rotation.x=-.07;S.add(kb);
tg(sb(33,2.2,13,sg,0,0,0,kb),'Клавиатура AULA F75');sb(33,.3,.3,pur,0,.1,6.6,kb);
var rows=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,2,1],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5,1],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25,1],[2.25,1,1,1,1,1,1,1,1,1,1,1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]];
var kp=new T.Mesh(new T.PlaneGeometry(32,12.6),new T.MeshStandardMaterial({roughness:.6,map:cv(660,260,function(x,w,h){x.fillStyle='#1a1722';x.fillRect(0,0,w,h);var y=6;rows.forEach(function(r,i){var px=6;r.forEach(function(k,j){var kw=k*40-4;x.fillStyle=(i==0&&j==0)||(i==3&&j==r.length-1)?'#a855f7':'#322d3f';x.fillRect(px,y,kw,36);x.fillStyle=(i==0&&j==0)||(i==3&&j==r.length-1)?'#c084fc':'#45405a';x.fillRect(px+3,y+3,kw-6,26);px+=k*40;});y+=42;});})}));
kp.rotation.x=-Math.PI/2;kp.position.y=1.12;kb.add(tg(kp,'Клавиатура AULA F75'));
/* mouse Inphic B1 + cable */
var ms=new T.Mesh(new T.SphereGeometry(1,24,16),M(0x15151a,.4,.2));ms.scale.set(3.2,1.7,5.4);ms.position.set(14,1.5,14);S.add(tg(ms,'Мышь Inphic B1'));sb(.5,.3,1.6,pur,14,3.1,11.5);
S.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(14,.5,8.6),new T.Vector3(15,.3,0),new T.Vector3(8,.3,-16),new T.Vector3(-4,.3,-30)]),32,.22,6,false),cab));
var ml=new T.PointLight(0xa855f7,.6,70);ml.position.set(-8,22,-6);S.add(ml);
/* light button: white / RGB / off */
var mode=0,ledHex=[0xdfe6ff,0,0x23232a],names=['белая','RGB','выкл'];
var bt=document.createElement('button');bt.type='button';bt.className='s3d-btn';
function lab(){bt.textContent='Подсветка: '+names[mode];}lab();
bt.onclick=function(){mode=(mode+1)%3;lab();};
var so=document.querySelector('.setup3d-social');(so||stage.parentNode).appendChild(bt);
var vb=document.createElement('button');vb.type='button';vb.className='s3d-btn';vb.textContent='🔍 Внутри ПК';
vb.onclick=function(){pc=!pc;auto=false;vb.textContent=pc?'🖥 Весь стол':'🔍 Внутри ПК';};(so||stage.parentNode).appendChild(vb);
var tip=document.createElement('div');tip.style.cssText='position:absolute;pointer-events:none;z-index:5;background:rgba(10,8,20,.94);border:1px solid #a855f7;color:#fff;font:12px ui-monospace,monospace;padding:6px 9px;border-radius:8px;display:none';stage.appendChild(tip);
var ray=new T.Raycaster(),mv=new T.Vector2();
stage.addEventListener('pointerup',function(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;var r=stage.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));ray.setFromCamera(mv,cam);var h=ray.intersectObjects(hot,false)[0];if(h){tip.textContent=h.object.userData.n;tip.style.left=Math.max(4,Math.min(e.clientX-r.left+10,r.width-230))+'px';tip.style.top=Math.max(4,e.clientY-r.top-34)+'px';tip.style.display='block';clearTimeout(tt);tt=setTimeout(function(){tip.style.display='none';},3500);}else tip.style.display='none';});


/* view, drag, loop */
var yaw=.25,pt=.2,auto=true,drag=false,lx=0,ly=0,vis=true,clock=new T.Clock(),pc=false,cur=0,DA=100,DP=60,down=null,tt=0;
function rs(){var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;var f=Math.tan(cam.fov*Math.PI/360),DA=Math.max(24*1.15/f,(cam.aspect<1?44:64)/(f*cam.aspect));DP=Math.max(18*1.15/f,24/(f*cam.aspect));if(!cur)cur=DA;cam.updateProjectionMatrix();}
stage.addEventListener('pointerdown',function(e){drag=true;auto=false;down=[e.clientX,e.clientY];lx=e.clientX;ly=e.clientY;});
window.addEventListener('pointermove',function(e){if(!drag)return;yaw+=(e.clientX-lx)*.01;pt=Math.max(-.45,Math.min(.6,pt+(e.clientY-ly)*.006));lx=e.clientX;ly=e.clientY;});
['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,function(){drag=false;});});
stage.addEventListener('dblclick',function(){yaw=.25;pt=.2;});
if('IntersectionObserver' in window)new IntersectionObserver(function(a){vis=a[0].isIntersecting;}).observe(stage);
window.addEventListener('resize',rs);if(window.ResizeObserver)new ResizeObserver(rs).observe(stage);
function frame(){requestAnimationFrame(frame);if(!vis)return;var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
if(pc&&!drag)yaw+=(.55-yaw)*.06;else if(auto)yaw=.25+Math.sin(t*.4)*.5;
rig.rotation.y=yaw;pit.rotation.x=pt;S.position.x+=((pc?-52:-8)-S.position.x)*.08;S.position.y+=((pc?-24:-20)-S.position.y)*.08;S.position.z+=((pc?6:0)-S.position.z)*.08;cur+=((pc?DP:DA)-cur)*.08;cam.position.set(0,pc?6:12,cur);cam.lookAt(0,0,0);rot.rotation.z-=dt*8;
if(mode==1)ledM.color.setHSL((t*.12)%1,.85,.58);else ledM.color.setHex(ledHex[mode]);if(mode==2)matL.color.setHex(0x15151a);else matL.color.setHSL((t*.15)%1,.9,.55);
fl.color.copy(ledM.color);fl.intensity=mode==2?0:.8;
rd.render(sc,cam);}
stage.appendChild(rd.domElement);stage.classList.add('gl');rs();frame();
}
})();
