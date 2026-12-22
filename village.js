(()=>{
const T=THREE,R=new T.WebGLRenderer({antialias:true}),S=new T.Scene,C=new T.PerspectiveCamera(52,1,.05,110)
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const main=document.querySelector('main'),canvas=R.domElement
main.append(canvas)
main.insertAdjacentHTML('beforeend',`<nav id="route"><button hidden>✦ 소망나무</button><button hidden>▣ 추억미술관</button><button hidden>⛴ 오늘도 선착장</button><button hidden>🎫 매표소</button><button>📸 보리네컷</button><button class="mapNav">🌏 지도</button><button class="donNav">💝 후원하기</button></nav>
<div id="actions"><button id="talk">말풍선</button><button id="action">카드 달기</button><button id="home">마을 입구</button><button id="classic">2D 보기</button></div><div id="hint"></div><div id="speech" hidden></div>
<dialog id="say"><form method="dialog"><h3>오늘의 상황</h3><p class="sub">머리 위에 띄워 두면, 오늘 나를 만난 사람들이 내 하루를 알 수 있어요.</p><input id="words" maxlength="24" placeholder="예: 강아지를 보내주러 가는 길"><div class="statusEx"></div><button type="button" id="statusOff" class="quiet">내리기</button> <button>머리 위에 띄우기</button></form></dialog>
<dialog id="art"><h3 id="artTitle">추억미술관</h3><p id="artSub" class="sub"></p><img id="picture" hidden><div id="artView"><p id="artMeta"></p><div id="artReacts"></div><ul id="artComments"></ul><form id="artCmtForm"><input id="artCmt" maxlength="60" placeholder="작품에 한마디 (작품당 1번만 남길 수 있어요)"><button>남기기</button></form><p id="artCmtDone" class="sub" hidden>💬 이 작품에는 이미 댓글을 남겼어요.</p><div class="artTools"><button type="button" id="artReport" class="quiet">🚩 신고</button><button type="button" id="artApprove" hidden>✅ 승인</button><button type="button" id="artRemove" hidden>내리기</button></div></div><div id="artNew"><input id="upload" aria-label="전시 사진" type="file" accept="image/*"><input id="caption" placeholder="작품 이름" maxlength="24"><p id="artCost" class="sub"></p><label class="agree"><input type="checkbox" id="artAgree"> 올린 사진은 추억미술관 전시에만 쓰여요. 언제든 직접 내릴 수 있어요. (얼굴이 나온 다른 사람 사진은 올리지 말아 주세요)</label><button id="exhibit">💎 크레딧 쓰고 걸기</button></div><p id="msg"></p><button id="dismiss">닫기</button> <button type="button" id="artAdmin" class="quiet">🔑</button></dialog><dialog id="crDlg"><h3>💎 크레딧</h3><p id="crNow" class="sub"></p><ul id="crList"></ul><button type="button" id="crClose">닫기</button> <button type="button" id="crDonate">💝 후원하기</button></dialog><dialog id="donate"><h3>💝 후원은 곧 열려요</h3><p class="sub donSoon">후원은 앞으로 마을 확장을 위해 열릴 예정이에요.<br>오늘도 보냥은 개발자의 사비로 만들어지는 마을이에요.<br>대신 <b>보리와냥이 샵</b>을 많이 이용해 주세요! 🐾</p><button type="button" id="donShop">🛍 보리와냥이 샵 가기</button><div class="donOld" hidden><div id="donAmts"><button type="button" data-v="500">500원</button><button type="button" data-v="1000">1,000원</button><button type="button" data-v="3000">3,000원</button><button type="button" data-v="5000">5,000원</button><button type="button" data-v="10000">10,000원</button><button type="button" data-v="custom">직접 입력</button></div><input id="donCustom" type="number" min="100" step="100" placeholder="후원할 금액 (원)" hidden><p id="donMsg" class="sub"></p></div><button type="button" id="donClose">닫기</button> <button type="button" id="donGo">💝 후원하기</button></dialog>`)
const q=id=>document.getElementById(id)
// 🚀 정식 오픈: 테스트 때 이 브라우저에 남은 추모함·별·액자·헌화·풍선·메모 기록을 한 번만 비워요 (캐릭터·별명·크레딧·가방은 그대로)
try{if(localStorage.getItem('boriLaunch')!=='2026-12-20'){for(const k of ['onuldoSeats','onuldoStars','onuldoHalls','altarOffers','altarCandle','altarFlowerDay','boriBalloons','boriBalloonDay','memoBoard','picnicItems','wish2027','myWishSlot','onuldoLetters'])localStorage.removeItem(k);localStorage.setItem('boriLaunch','2026-12-20')}}catch{}
// 액자 테스트 사진도 기기 안에 따로 남아 있었어요: 한 번만 비우기 (안 비우면 다시 서버로 올라감)
try{if(localStorage.getItem('boriLaunch2')!=='1'){for(const k of Object.keys(localStorage))if(/^gallery\d+$/.test(k))localStorage.removeItem(k);localStorage.setItem('boriLaunch2','1')}}catch{}
// 추모함·별도 기기 사본이 남으면 다시 올라가요: 한 번 더 비우기 (서버에 있는 진짜 기록은 그대로 다시 받아와요)
try{if(localStorage.getItem('boriLaunch3')!=='1'){for(const k of ['onuldoSeats','onuldoStars'])localStorage.removeItem(k);localStorage.setItem('boriLaunch3','1')}}catch{}
function fit(){R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
fit();addEventListener('resize',fit)
S.background=new T.Color(0xffe2bf);S.fog=new T.FogExp2(0xffe8d0,.017)
const skyU={top:{value:new T.Vector3(.36,.6,.9)},mid:{value:new T.Vector3(.62,.8,.95)},hor:{value:new T.Vector3(1,.9,.78)}}
const sky=new T.Mesh(new T.SphereGeometry(85,32,24),new T.ShaderMaterial({side:T.BackSide,uniforms:skyU,vertexShader:'varying float v; void main(){v=position.y/85.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,mid,hor;varying float v; void main(){vec3 c=mix(hor,mix(mid,top,smoothstep(.2,.7,v)),smoothstep(-.04,.3,v));gl_FragColor=vec4(pow(c,vec3(2.2)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));S.add(sky)
const hemi=new T.HemisphereLight(0xeaf3ff,0xd9c99a,1.7);S.add(hemi)
let sun=new T.DirectionalLight(0xffe4bf,2.7);sun.position.set(-8,14,6);S.add(sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=5
Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:60})
let seed=55
const ran=()=> (seed=seed*16807%2147483647)/2147483647
function put(p,m,x,y,z){p.add(m);m.position.set(x,y,z);return m}
const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z),park=group(S),room=group(S),materials={}
const sphere=new T.SphereGeometry(1,24,18),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,20)
function shape(p,g,c,x,y,z,w,h,d){let m=put(p,new T.Mesh(g,materials[c]??=new T.MeshStandardMaterial({color:c,roughness:.86})),x,y,z);m.scale.set(w,h,d);return m}
const ball=(p,c,x,y,z,w,h=w,d=w)=>shape(p,sphere,c,x,y,z,w,h,d),box=(p,c,x,y,z,w,h,d)=>shape(p,cube,c,x,y,z,w,h,d),pole=(p,c,x,y,z,r,h)=>shape(p,cyl,c,x,y,z,r,h,r)
function label(p,s,x,y,z,w,o){let cn=document.createElement('canvas');cn.width=1024;cn.height=224;let ctx=cn.getContext('2d');ctx.fillStyle='#6a3f29';ctx.beginPath();ctx.roundRect(4,4,1016,216,72);ctx.fill();ctx.strokeStyle='#f3cf95';ctx.lineWidth=8;ctx.beginPath();ctx.roundRect(14,14,996,196,62);ctx.stroke();let fs=112;ctx.font='800 '+fs+'px "Pretendard","Malgun Gothic","Apple SD Gothic Neo",sans-serif';while(ctx.measureText(s).width>930&&fs>60){fs-=4;ctx.font='800 '+fs+'px "Pretendard","Malgun Gothic","Apple SD Gothic Neo",sans-serif'}ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#2a140a99';ctx.shadowBlur=10;ctx.shadowOffsetY=4;ctx.fillStyle='#fff7dc';ctx.fillText(s,512,118,940);let map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace;map.anisotropy=R.capabilities.getMaxAnisotropy();let m=put(p,new T.Mesh(labelGeo,new T.MeshBasicMaterial({map,transparent:true,alphaTest:.05,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})),x,y,z);m.scale.set(w,w*.22,1)
 if(o==='bb')faceStills.push(m);else if(typeof o==='number')m.rotation.y=o
 allLabels.push({m,w});
 return m}
const labelGeo=new T.PlaneGeometry(1,1),allLabels=[]
// ═════════ 🚪 유리 자동문 + 비상구 표시등 (추모관 · 샵 · 미술관 공통) ═════════
// 안쪽은 -z, 바깥은 +z. 가까이 가면 양옆으로 열리고, 문으로 걸어 나가면 밖으로 나간다
const autoDoors=[];let doorLeaving=false
const exitSignTex=(()=>{const c=document.createElement('canvas');c.width=512;c.height=200;const x=c.getContext('2d');x.fillStyle='#14a050';x.beginPath();x.roundRect(0,0,512,200,18);x.fill();x.strokeStyle='#e9fff0';x.lineWidth=8;x.strokeRect(10,10,492,180)
 x.fillStyle='#fff';x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=16;x.beginPath();x.arc(118,52,17,0,7);x.fill()
 x.beginPath();x.moveTo(108,78);x.lineTo(92,128);x.moveTo(108,78);x.lineTo(140,100);x.lineTo(160,90);x.moveTo(108,78);x.lineTo(80,96);x.lineTo(64,90);x.moveTo(92,128);x.lineTo(122,150);x.lineTo(118,176);x.moveTo(92,128);x.lineTo(70,160);x.lineTo(48,160);x.stroke()
 x.fillRect(176,48,10,110);x.fillRect(176,48,40,10);x.fillRect(176,148,40,10)
 x.font='800 66px "Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';x.fillText('비상구',360,100);x.font='800 40px sans-serif';x.fillText('EXIT',360,155)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
const outsideTex=(()=>{const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,384);gr.addColorStop(0,'#2c3570');gr.addColorStop(.55,'#6b6aa8');gr.addColorStop(.56,'#5f8f6a');gr.addColorStop(1,'#3f6a4c');x.fillStyle=gr;x.fillRect(0,0,512,384)
 x.fillStyle='#fff8d8';for(let i=0;i<60;i++){x.globalAlpha=Math.random()*.8+.2;x.fillRect(Math.random()*512,Math.random()*200,2,2)}x.globalAlpha=1;x.fillStyle='#e9e2cf';x.beginPath();x.moveTo(206,384);x.lineTo(306,384);x.lineTo(268,214);x.lineTo(244,214);x.fill()
 for(const lx of [150,362]){x.fillStyle='#5a4030';x.fillRect(lx-3,170,6,60);x.fillStyle='#ffe7a0';x.beginPath();x.arc(lx,168,10,0,7);x.fill()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
const doorGlassMat=new T.MeshStandardMaterial({color:0xc6e4f5,transparent:true,opacity:.34,roughness:.05,metalness:.1,depthWrite:false})
function autoDoor(M,o){const z=o.z,w=o.w,h=o.h,leaves=[]
 const bg=put(M,new T.Mesh(new T.PlaneGeometry(w*2.3,h*1.15),new T.MeshBasicMaterial({map:outsideTex,toneMapped:false})),0,h*.52,z+1.6);bg.rotation.y=Math.PI
 box(M,0xe9dccb,0,-.02,z+.7,w*2,.04,1.6)
 for(const sx of [-1,1])box(M,0xc9a582,sx*(w+.07),h/2,z,.14,h,.34)
 box(M,0xc9a582,0,h-.05,z,w*2+.28,.14,.34);box(M,0x9a9a9a,0,.03,z,w*2-.2,.05,.3)
 if(o.header)box(M,o.header,0,h+.55,z+.02,w*2+.28,1.1,.3)
 for(const sx of [-1,1]){const g=group(M,sx*w/2,0,z-.02);put(g,new T.Mesh(new T.BoxGeometry(w-.04,h-.2,.05),doorGlassMat),0,(h-.1)/2,0)
  box(g,0x8d939b,0,h-.18,0,w,.08,.1);box(g,0x8d939b,sx*(w/2-.03),(h-.1)/2,0,.08,h-.2,.1);box(g,0x8d939b,-sx*(w/2-.03),(h-.1)/2,0,.05,h-.2,.08);box(g,0x8d939b,0,.06,0,w,.08,.1);box(g,0xffffff,-sx*w*.12,1.2,.04,w*.22,.05,.01)
  g.userData.home=sx*w/2;g.userData.sx=sx;leaves.push(g)}
 box(M,0xdfe5e2,0,h+.55,z-.2,1.95,.8,.1);const sg=put(M,new T.Mesh(new T.PlaneGeometry(1.8,.7),new T.MeshBasicMaterial({map:exitSignTex,toneMapped:false})),0,h+.55,z-.26);sg.rotation.y=Math.PI
 const gl=new T.PointLight(0x3cff8a,6,4,2);gl.position.set(0,h+.4,z-.8);M.add(gl)
 const stop=put(M,new T.Mesh(cube,new T.MeshBasicMaterial()),0,h/2,z+.3);stop.scale.set(w*2,h,.05);stop.visible=false   // 보이지 않는 막: 카메라가 문 밖으로 빠져나가지 않게
 autoDoors.push({mode:o.mode,z,w,leaves,exit:o.exit,inZ:o.inZ??z-1.7})}
function doorTick(dt){for(const d of autoDoors){if(d.mode!==mode)continue;const near=Math.hypot(pos.x,pos.z-d.z)<4.2
  for(const g of d.leaves){const want=g.userData.home+(near?g.userData.sx*d.w*.95:0);g.position.x+=(want-g.position.x)*Math.min(1,dt*4)}
  if(near&&!doorLeaving&&!seated&&pos.z>d.inZ&&Math.abs(pos.x)<d.w*.95){doorLeaving=true;d.exit();setTimeout(()=>doorLeaving=false,2500)}}}
const wood=0x955939,cream=0xffedc3,dark=0x493337
// ── 8방향 그림 오브젝트 (건물·나무·배·직원): 카메라가 보는 각도에 맞는 그림을 골라 세운다
//   kind 'cam' : 그림 k = 정면에서 카메라가 (sign 방향으로) k×45° 돌아간 자리에서 본 모습
//   kind 'char': 캐릭터 시트 순서(정면·왼앞·왼쪽·왼뒤·뒤·오른뒤·오른쪽·오른앞)
const octos=[],octoLoader=new T.TextureLoader(),_wp=new T.Vector3()
function octo(parent,name,H,o={}){
 const holder=group(parent,o.x||0,0,o.z||0),views=[];let n=0
 const ob={holder,views,fixed:!!o.fixed,yaw:o.yaw||0,yawFn:o.yawFn,sign:o.sign??-1,kind:o.kind||'cam',ready:false,cur:-1,parentYaw:o.parentYaw}
 const one=o.fixed||o.single,N=o.fixed?1:8   // 건물은 정면 한 장만, 모든 방향 그림이 같으면 한 장만 받아서 같이 쓴다
 for(let k=0;k<(one?1:8);k++)octoLoader.load('assets/oct-'+name+'-'+k+'.png',t=>{
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy()
  const w=H*t.image.width/t.image.height,m=new T.Mesh(new T.PlaneGeometry(w,H).translate(0,H/2+(o.lift||0),0),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.3,toneMapped:false,side:T.DoubleSide}))
  m.visible=false;m.castShadow=!!o.shadow;Object.assign(m.userData,o.data||{});holder.add(m);views[k]=m
  if(one&&N===8)for(let j=1;j<8;j++){const c=m.clone();c.visible=false;holder.add(c);views[j]=c}
  if(++n===(one?1:8)){ob.ready=true;o.onReady&&o.onReady(ob)}},undefined,()=>{})
 octos.push(ob);return ob}
//   fixed : 건물처럼 땅에 고정. 정면 그림 한 장이 정해진 방향을 보고 서 있고 절대 돌지 않는다 (보는 각도는 걸어다니며 자연스럽게 변함)
//   그 외   : 나무·배·사람처럼 둥근/움직이는 것은 부드럽게 카메라를 보고, 각도에 맞는 그림을 고른다
// 정면 그림 한 장짜리 건물 (땅에 고정, 돌지 않음)
function still(parent,file,H,o={}){
 const holder=group(parent,o.x||0,0,o.z||0);holder.rotation.y=o.yaw||0
 octoLoader.load('assets/'+file+'.png',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy()
  const w=H*t.image.width/t.image.height,m=new T.Mesh(new T.PlaneGeometry(w,H).translate(0,H/2+(o.lift||0),0),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.3,toneMapped:false}))
  Object.assign(m.userData,o.data||{});holder.add(m)},undefined,()=>{})
 if(o.face)faceStills.push(holder)
 return {holder}}
const faceStills=[],_lc=new T.Vector3()
// 간판이 카메라 바로 앞에 오거나 캐릭터를 가리면 살짝 투명하게 (화면을 가리는 간판 방지)
const _lw=new T.Vector3(),_lh=new T.Vector3()
function labelFade(dt){_lh.set(pos.x,pos.y+1.1,pos.z);const cx=C.position.x,cy=C.position.y,cz=C.position.z,hx=_lh.x-cx,hy=_lh.y-cy,hz=_lh.z-cz,l2=hx*hx+hy*hy+hz*hz||1
 for(const L of allLabels){const m=L.m;if(!m.parent||!m.parent.visible)continue;m.getWorldPosition(_lw);const dx=_lw.x-cx,dy=_lw.y-cy,dz=_lw.z-cz,dist=Math.hypot(dx,dy,dz)
  let want=1;if(dist<3.2)want=0;else{const u=(dx*hx+dy*hy+dz*hz)/l2;if(u>0&&u<1){const px=dx-u*hx,py=dy-u*hy,pz=dz-u*hz;if(Math.hypot(px,py,pz)<L.w*.55+.35)want=.12}}
  const o=m.material.opacity;if(Math.abs(o-want)>.01){m.material.opacity=o+(want-o)*Math.min(1,dt*8);m.visible=m.material.opacity>.03}else if(!m.visible&&want>0)m.visible=true}}
function updateOctos(){for(const h of faceStills){if(!h.parent)continue;_lc.copy(C.position);h.parent.worldToLocal(_lc);h.rotation.y=Math.atan2(_lc.x-h.position.x,_lc.z-h.position.z)}for(const ob of octos){if(!ob.ready)continue
 const yaw=ob.yawFn?ob.yawFn():ob.yaw,py=ob.parentYaw?ob.parentYaw():0
 if(ob.fixed){ob.holder.rotation.y=yaw-py;if(ob.cur!==0){ob.views.forEach((m,i)=>m.visible=i===0);ob.cur=0}continue}
 ob.holder.getWorldPosition(_wp);const cx=C.position.x-_wp.x,cz=C.position.z-_wp.z
 ob.holder.rotation.y=Math.atan2(cx,cz)-py
 const fx=Math.sin(yaw),fz=Math.cos(yaw),step=Math.PI/4,th=Math.atan2(-cx*fz+cz*fx,cx*fx+cz*fz),n=Math.round(th/step)
 const k=ob.kind==='char'?((8-((n%8)+8)%8)%8):(((ob.sign*n)%8)+8)%8
 if(k!==ob.cur){ob.views.forEach((m,i)=>m.visible=i===k);ob.cur=k}}}
// ── 마을 배치 (스케치 기준, 북쪽 = 화면 안쪽 -z)
//   마을 = 지금을 살아가는 곳: 가운데 소망나무 · 북 오늘도 선착장 · 서 추억미술관 · 남서 놀이터/상점 · 남 마을 입구
//   추모 공간(기억의 전당, 별 추모관, 기억의 숲, 유리 추모함)은 배로 건너는 섬 '오늘도'에 있다
const R_WALK=23,blocks=[],rects=[]   // blocks: 원형 장애물 [x,z,r], rects: 사각 장애물 [x0,x1,z0,z1]
const SEA_Z=-27.2
box(park,0xa7c76e,0,-.15,SEA_Z+60,180,.3,120)                     // 땅 (북쪽 끝은 바다)
box(park,0xead5aa,0,-.13,SEA_Z+.9,180,.2,1.8)                      // 해변 모래
box(park,0x6cb6cf,0,-.18,SEA_Z-60.2,180,.16,118.4)                 // 바다
for(let i=0;i<30;i++){let t=i*2.4,x=Math.cos(t)*55,z=Math.sin(t)*55;if(z<SEA_Z+6)continue;ball(park,0x77ab86,x,-2,z,15,8+ran()*8,15)}
// 돌길
const stone=(x,z,w,d,rot=0)=>{ball(park,0xe8c99f,x,-.004,z,w,.02,d).rotation.y=rot}
for(let d=7.6;d<=24.2;d+=.92){const w=(ran()-.5)*.4
 if(d<=22)stone(w,d,2.25,.73)                   // 남: 입구
 if(d<=15.5)stone(-d,w,.73,2.1)                 // 서: 미술관
 stone(w,-d,2.25,.73)                           // 북: 선착장
 if(d<=15.2)for(const [sx,sz] of [[1,-1],[1,1],[-1,1]])stone(sx*d*.707+w,sz*d*.707,2.1,.73,Math.atan2(sx,sz))  // 대각: 숲·추모관·놀이터
}
const sway=[],pinkSpots=[]
function tree(x,z,r,pink=false,parent=park){let g=group(parent,x,0,z);sway.push([g,ran()*6.3]);if(pink&&parent===park)pinkSpots.push([x,z,r]);g.scale.setScalar(r);ball(g,0x799953,0,.015,0,1.55,.025,1.1);pole(g,wood,0,1.45,0,.31,2.9)
for(let j of [-1,1])pole(g,wood,j*.46,1.95,0,.17,1.7).rotation.z=-j*.76
for(let i=0;i<12;i++){let t=i*2.4;ball(g,(pink?[0xf295ab,0xffc4cf,0xffadb9]:[0x76aa54,0xa2c856,0xbdd864])[i%3],Math.cos(t)*1.13,2.65+ran()*1.2,Math.sin(t)*.77,1.05,.96,1.02)}
return g}
// (바깥 숲·장식 나무는 시야를 가려서 치움)
function plaza(x,z,r){
 for(let [radius,height,color] of [[r,.004,0xc99565],[r-.13,.009,0xffecc2],[r-.34,.014,0xe9cda3]]){
 const disk=shape(park,new T.CylinderGeometry(radius,radius,.004,96),color,x,height,z,1,1,1)
 }
}
plaza(0,0,7.2)
plaza(0,20.5,3.4)
plaza(0,-21.5,3)
// 소망나무(마을 중심): 그림을 세우고 카메라를 향해 돌린다. 카드도 나무와 함께 돈다
const big=group(park,0,0,0),billboards=[big];blocks.push([0,0,2.4])
const wishTree=octo(park,'tree8',13.6,{single:true,yaw:0,lift:-.3,shadow:true,data:{site:0}})
// 기억의 숲 (동쪽): 분홍 나무들
const sites=[]
function registerSite(group,id){
 group.traverse(obj=>{if(obj.isMesh||obj.isSprite)obj.userData.site=id})
 sites.push(group)
}
registerSite(big,0)
sites.push(wishTree.holder)
registerSite(label(big,'2027 소망나무',0,2.9,1.6,3.6,'bb'),0)
const cards3=group(big),pickable=[]
function refresh(){
 for(const m of pickable){m.material.map.dispose();m.material.dispose()}
 pickable.length=0;cards3.clear()
 spots.forEach((_,i)=>{
  if(!cards[i])return
  if(cards[i].at&&Date.now()-cards[i].at>7*864e5)return   // 일주일 지난 카드는 내려감
  const row=Math.floor(i/5),col=i%5,x=(col-2)*1.95+(row%2?.55:-.35),y=9.5-row*.72,z=1.15   // 나무 잎 사이(가운데~아래쪽)에 걸리게
  const anchor=group(cards3,x,y,z)
  pole(anchor,0xd89643,0,.72,0,.018,.42)
  const cn=document.createElement('canvas');cn.width=384;cn.height=416
  const ctx=cn.getContext('2d')
  ctx.fillStyle=['#ff866f','#56b5ac','#ab87da','#eca039'][i%4];ctx.fillRect(0,0,384,416)
  ctx.fillStyle='#fffae2';ctx.fillRect(12,108,360,296)
  ctx.textAlign='center';ctx.font='bold 49px sans-serif';ctx.fillText(cards[i].alias,192,74,348)
  ctx.fillStyle='#512e36';ctx.font='bold 43px sans-serif'
  const chars=Array.from(cards[i].hope.replace(/\s+/g,' '))
  for(let n=0;n<4;n++)ctx.fillText(chars.slice(n*7,n*7+7).join('')+(n===3&&chars.length>28?'…':''),192,175+n*61,340)
  const map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace
  const m=put(anchor,new T.Mesh(cube,new T.MeshBasicMaterial({map,toneMapped:false})),0,0,0)
  m.scale.set(.95,1.03,.05);m.userData.slot=i;pickable.push(m)
  ball(anchor,0xffc44d,0,.55,0,.07)
 })
}
refresh()
q('wishes').addEventListener('close',refresh)
window.addEventListener('storage',event=>{
 if(event.key==='wish2027'){cards=JSON.parse(event.newValue||'{}');refresh()}
})
let wishTry=null
q('wishForm').addEventListener('submit',e=>{const cur=[...document.querySelectorAll('#branches button')].findIndex(b=>b.getAttribute('aria-pressed')==='true');let my=null,all={};try{my=localStorage.getItem('myWishSlot');all=JSON.parse(localStorage.getItem('wish2027')||'{}')}catch{}
 if(cards[cur]&&cards[cur].mine===false){e.preventDefault();e.stopImmediatePropagation();q('statusLine').textContent='다른 분이 달아 둔 카드예요. 빈 가지(＋)를 골라 주세요.';wishTry=null;return}
 if(my!==null&&all[my]&&String(cur)!==my){e.preventDefault();e.stopImmediatePropagation();q('statusLine').textContent='소망 카드는 한 사람당 1장만 달 수 있어요. '+(+my+1)+'번 가지의 내 카드를 눌러 고쳐 주세요.';wishTry=null;return}
 wishTry={cur,isNew:!all[cur]}},true)
q('wishForm').addEventListener('submit',()=>{
 if(!q('statusLine').textContent.startsWith('★'))return
 if(wishTry){try{localStorage.setItem('myWishSlot',String(wishTry.cur))}catch{}netWishSave(wishTry.cur);if(dayCount('boriCrWish2',1))addCredits(2,'소망 카드 달기 (하루 1번)')}wishTry=null
 refresh();q('wishes').close()
})

function house(x,z,name,c,site,rot=0){let g=group(park,x,0,z);g.rotation.y=rot;box(g,0xffdaaa,0,1.6,0,5,3.2,4)
for(let j of [-1,1]){box(g,c,j*1.43,3.75,0,3.55,.28,4.9).rotation.z=-j*.55;box(g,wood,j*1.65,1.6,2.04,1.13,1.48,.14);box(g,0xffd37b,j*1.65,1.6,2.13,.92,1.26,.06);box(g,wood,j*1.65,1.6,2.2,.08,1.3,.05);box(g,wood,j*1.65,1.6,2.2,1,.08,.05)}
shape(g,new T.CylinderGeometry(0,2.5,1.6,4),0xffdaaa,0,3.99,0,1,1,1).rotation.y=Math.PI/4
box(g,wood,0,1,2.05,1.46,2,.15);const door=box(g,0x659d98,0,.97,2.15,1.23,1.9,.1);if(site===1)door.name="galleryDoor";ball(g,cream,.4,1,2.24,.09);label(g,name,0,2.73,2.29,2.85);registerSite(g,site)
const q=Math.abs(Math.sin(rot*2))<.01,sw=Math.abs(Math.sin(rot))>.5
if(q)rects.push(sw?[x-2.1,x+2.1,z-2.6,z+2.6]:[x-2.6,x+2.6,z-2.1,z+2.1]);else blocks.push([x,z,2.9])
return g}
const face=(x,z)=>Math.atan2(-x,-z)     // 마을 중심을 바라보는 방향
const galleryB=octo(park,'gallery',8,{x:-28.5,z:0,yaw:Math.PI/2,fixed:true,lift:-.15,data:{site:1}});sites.push(galleryB.holder)   // 서: 추억미술관 (문이 마을 중심을 봄)
// 연못 (동쪽)
ball(park,0x6bbfcb,19.5,.02,4.5,3.4,.05,2.3);rects.push([16.3,22.7,2.4,6.6])
for(let i=0;i<9;i++){let x=17+ran()*5,z=7+ran()*1.2;box(park,wood,x,.1,z,.4,.1,.4);box(park,0xffd373,x,.33,z,.31,.42,.31)}
// 놀이터 (북서쪽)
const playPicks=[],swings=[];let playG=null
const hitMat=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})
function hitBox(p,x,y,z,w,h,d,tag){const m=put(p,new T.Mesh(cube,hitMat),x,y,z);m.scale.set(w,h,d);m.userData.play=tag;playPicks.push(m);return m}
;(()=>{const g=playG=group(park,-14.5,0,-14.5);g.rotation.y=face(-14.5,-14.5)
 // 그네
 for(const sx of [-1.6,1.6]){const a=pole(g,0xe07a5f,sx,1.4,-1.2,.08,3);a.rotation.x=.18;const b=pole(g,0xe07a5f,sx,1.4,-2.2,.08,3);b.rotation.x=-.18}
 pole(g,0xe07a5f,0,2.85,-1.7,.07,3.4).rotation.z=Math.PI/2
 for(const sx of [-.7,.7]){const pv=group(g,sx,2.85,-1.7);for(const rx of [-.24,.24])pole(pv,0x8a7a6a,rx,-.9,0,.015,1.8);const seat=box(pv,0xffd166,0,-1.8,0,.55,.06,.3);seat.userData.play='swing'+swings.length;playPicks.push(seat);hitBox(pv,0,-1.4,0,.9,1.9,.8,'swing'+swings.length);swings.push({pv,seat})}
 // 미끄럼틀
 box(g,0x6fb7d6,2.8,.9,1.2,.9,1.8,.9);const sl=box(g,0xffb3c1,2.8,.75,2.65,.8,.08,2.4);sl.rotation.x=.62;sl.userData.play='slide';playPicks.push(sl);hitBox(g,2.8,1.1,2.2,1.5,2.4,3.6,'slide')
 for(let k=0;k<4;k++)box(g,0xe07a5f,2.8,.3+k*.42,.62,.7,.06,.08)   // 사다리
 // 모래밭
 box(g,0xc99565,-2.4,.06,1.4,2.6,.12,2.2);box(g,0xf3dfb4,-2.4,.1,1.4,2.3,.1,1.9)
 label(g,'놀이터',0,3.5,-1.7,2.2,'bb')
 // 🎈 풍선 가게 수레
 const bc=group(g,-2.9,0,3.9);box(bc,0xfff1d6,0,.7,0,1.5,.7,.8);box(bc,0xff9fb8,0,1.08,0,1.6,.06,.9);for(const sx of [-.6,.6])shape(bc,new T.CylinderGeometry(.22,.22,.08,16),0x8a5a3c,sx,.25,.42,1,1,1).rotation.x=Math.PI/2
 pole(bc,0xb88a5a,.62,1.6,-.3,.03,1.1);const BC=[0xff6b8a,0xffd166,0x7ec8f2,0x9be3b0,0xc8a6ff,0xffa66b]
 BC.forEach((c,i)=>{const a=i/BC.length*Math.PI*2,x=Math.cos(a)*.32,z=Math.sin(a)*.22-.1,y=2.45+(i%2)*.25;ball(bc,c,x,y,z,.24,.3,.24);pole(bc,0xffffff,x*.5,1.85+(y-2.45)/2,z*.5-.05,.006,y-1.4)})
 label(bc,'🎈 풍선 띄우기',0,3.3,0,1.9,'bb');hitBox(bc,0,1.4,0,1.9,2.8,1.4,'balloon')
 g.updateMatrixWorld(true);for(const [x,z,r] of [[-1.6,-1.2,.3],[-1.6,-2.2,.3],[1.6,-1.2,.3],[1.6,-2.2,.3],[2.8,1.2,.7],[-2.9,3.9,.9]]){const p=g.localToWorld(new T.Vector3(x,0,z));blocks.push([p.x,p.z,r])}})()
const staffMain=octo(park,'staff',1.8,{x:1.9,z:SEA_Z+4.1,yaw:0,kind:'char',data:{site:2}});blocks.push([1.9,SEA_Z+4.1,.5]);sites.push(staffMain.holder)
const shopB=octo(park,'shop',7,{x:-20.5,z:20.5,yaw:Math.atan2(20.5,-20.5),fixed:true,lift:-.15,data:{site:4}})   // 남서: 보리&냥이 상점
// 오늘도 선착장 (북쪽 바다) — 배를 타고 추모의 섬 오늘도로 건넌다
const pierZ0=SEA_Z+1.6,pierZ1=SEA_Z-6.5
box(park,0x8a5a3c,0,-.02,(pierZ0+pierZ1)/2,2.4,.1,pierZ0-pierZ1)
for(const z of [pierZ0-1,pierZ0-3.5,pierZ0-6,pierZ1+.3])for(const sx of [-1.3,1.3])pole(park,wood,sx,.15,z,.12,1)
// 매표소 (8방향 그림): 선착장 입구 오른쪽, 정면이 마을(남쪽)을 봄
const boothB=still(park,'dock-maeulro',6.4,{x:6.4,z:SEA_Z+2.4,yaw:0,lift:-.25,face:true,data:{site:3}});blocks.push([6.4,SEA_Z+2.4,3]);sites.push(boothB.holder)   // 마을로 선착장 매표소 (누르면 발권)
// 멀리 보이는 오늘도
;(()=>{const g=group(park,0,0,-78);ball(g,0x6f9a74,0,-.4,0,16,2.4,11);ball(g,0xe6d3ad,0,-.7,0,17.5,1.8,12.5)
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;pole(g,0xfbf3e3,Math.sin(a)*3.6,2.2,Math.cos(a)*3.6,.16,3.6)}
 for(let i=0;i<4;i++)shape(g,new T.TorusGeometry(3.6,.12,6,32,Math.PI),0xf6ead4,0,4,0,1,.6,1).rotation.y=i*Math.PI/4
 for(const [x,z] of [[-8,2],[7,-1],[-5,-4]])ball(g,0xf295ab,x,2.2,z,1.8)})()
// 꽃밭
for(let i=0;i<480;i++){const a=ran()*Math.PI*2,r=8+ran()*16.5,x=Math.sin(a)*r,z=Math.cos(a)*r
 const onPath=Math.abs(x)<2.2&&(z>0||z<0)||Math.abs(z)<2.2&&x<0||Math.abs(Math.abs(x)-Math.abs(z))<2.4&&!(x<0&&z<0)
 if(onPath||z<SEA_Z+3||Math.hypot(x,z-20.5)<3.8||rects.some(([a0,a1,b0,b1])=>x>a0-1&&x<a1+1&&z>b0-1&&z<b1+1)||blocks.some(([bx,bz,br])=>Math.hypot(x-bx,z-bz)<br+.8))continue
 ball(park,0x639354,x,.09,z,.17,.14,.17);ball(park,[0xffb0bc,0xffda64,0xfff6df][i%3],x,.23,z,.126)}
// 길가 가로등
const lamp=(x,z)=>{pole(park,wood,x,.5,z,.065,1);box(park,0xffda89,x,1,z,.32,.46,.32);pole(park,wood,x,1.25,z,.26,.08)}
for(const d of [9,14,19]){for(const s2 of [-1,1]){lamp(s2*2.3,d);lamp(s2*2.3,-d);if(d<16)lamp(-d,s2*2.3)}}
for(const [sx,sz] of [[1,-1],[1,1],[-1,1]])for(const s2 of [-1,1]){const d=11,px=sx*d*.707,pz=sz*d*.707,nx=sz*.707*s2*2,nz=-sx*.707*s2*2;lamp(px+nx,pz+nz)}
const hero=group(S),kid=group(hero),dog=group(S)
function shade(g){let m=ball(g,0,0,.02,0,.48,.01,.34);m.material=new T.MeshBasicMaterial({transparent:true,opacity:.18,color:0x43241c,depthWrite:false});m.renderOrder=-1}
shade(hero);shade(dog)
ball(kid,cream,0,.79,0,.34,.43,.25);ball(kid,dark,0,1.44,0,.535,.5,.5);ball(kid,0xffcb9d,0,1.38,-.21,.46,.4,.37)
pole(kid,0xf3b575,0,1.71,0,.68,.09);ball(kid,0xffce88,0,1.76,0,.55,.35,.55)
ball(kid,0xffac32,0,.82,.24,.29,.33,.15);box(kid,0xffda72,0,.74,.39,.32,.16,.045)
ball(dog,cream,0,.4,0,.32,.3,.41);ball(dog,cream,0,.78,-.2,.4,.37,.36);pole(dog,0xeb7953,0,.55,-.14,.312,.1);ball(dog,cream,0,.55,.37,.15)
let legs=[],ears=[]
for(let j of [-1,1]){let leg=group(kid,j*.15,.56,0);legs.push(leg);pole(leg,0x71867b,0,-.15,0,.138,.38);ball(leg,wood,0,-.39,-.045,.15,.13,.21)
ball(kid,cream,j*.33,.79,0,.133,.31,.15);ball(kid,dark,j*.42,1.33,.04,.15,.29,.31);ball(kid,dark,j*.16,1.4,-.56,.04)
ears.push(ball(dog,wood,j*.325,.76,-.18,.157,.27,.18));ball(dog,dark,j*.14,.8,-.524,.045)
for(let z of [-.19,.19])ball(dog,cream,j*.16,.2,z,.105,.17,.12)}
ball(dog,dark,0,.7,-.555,.06)
// 캐릭터: 정면/뒷모습/옆모습 PNG를 그대로 사용. 같은 그림에서 다리 부분만 잘라 걸음을 표현 (발끝 = 지면)
const avatar=(()=>{
 const H=1.9,root=new T.Group();hero.add(root);root.visible=false
 // 그림 크기(px), 다리가 시작되는 높이(hem), 정면/뒷면은 두 다리 사이 x, 옆면은 다리 영역 x
 const chars={
  girl:{file:'hero',label:'여자 캐릭터',views:{front:{w:752,h:1179,hem:958,split:390},back:{w:722,h:1191,hem:968,split:366},
   right:{w:671,h:1231,hem:1000,lx0:233,lx1:482,side:true},left:{w:660,h:1197,hem:961,lx0:160,lx1:398,side:true},
   fl:{w:279,h:486,hem:390,lx0:46,lx1:182,two:true},fr:{w:286,h:495,hem:398,lx0:91,lx1:235,two:true},
   bl:{w:268,h:482,hem:386,lx0:49,lx1:188,two:true},br:{w:266,h:488,hem:393,lx0:73,lx1:219,two:true}}},
  boy:{file:'boy',label:'남자 캐릭터',views:{front:{w:348,h:822,hem:595,split:176},back:{w:341,h:814,hem:592,split:172},
   right:{w:345,h:811,hem:588,lx0:101,lx1:271,side:true},left:{w:346,h:811,hem:588,lx0:76,lx1:246,side:true},
   fl:{w:231,h:521,hem:368,lx0:30,lx1:188,two:true},fr:{w:199,h:515,hem:368,lx0:18,lx1:165,two:true},
   bl:{w:217,h:520,hem:370,lx0:19,lx1:179,two:true},br:{w:222,h:519,hem:366,lx0:41,lx1:201,two:true}}}}
 let who='girl';try{if(chars[localStorage.getItem('heroChar')])who=localStorage.getItem('heroChar')}catch{}
 const views={},loader=new T.TextureLoader()
 let side='back',phase=0,amp=0
 function piece(group,mat,sp,x0,y0,x1,y1,top,z){
  const s=H/sp.h,pw=(x1-x0)*s,ph=(y1-y0)*s,g=new T.PlaneGeometry(pw,ph),uv=g.attributes.uv
  const u0=x0/sp.w,u1=x1/sp.w,v0=1-y1/sp.h,v1=1-y0/sp.h
  uv.setXY(0,u0,v1);uv.setXY(1,u1,v1);uv.setXY(2,u0,v0);uv.setXY(3,u1,v0)
  g.translate(0,top?-ph/2:ph/2,0)
  const m=new T.Mesh(g,mat);m.castShadow=true
  m.position.set(((x0+x1)/2-sp.w/2)*s,top?(sp.h-y0)*s:(sp.h-y1)*s,z);group.add(m);return m
 }
 function build(c,name,tex){
  const sp=chars[c].views[name],grp=new T.Group(),opt={map:tex.main||tex,transparent:true,alphaTest:.25,toneMapped:false,side:T.DoubleSide},mat=new T.MeshBasicMaterial(opt)
  const legTop=sp.hem-Math.round(sp.h*.038),body=piece(grp,mat,sp,0,0,sp.w,sp.hem,false,0)
  let legs
  if(sp.two){
   // 대각선: 미리 나눠 둔 앞다리/뒷다리 그림을 따로 움직인다 (멈추면 원래 그림 그대로)
   const far=piece(grp,new T.MeshBasicMaterial({...opt,map:tex.far}),sp,sp.lx0,legTop,sp.lx1,sp.h,true,-.008)
   const near=piece(grp,new T.MeshBasicMaterial({...opt,map:tex.near}),sp,sp.lx0,legTop,sp.lx1,sp.h,true,-.004)
   legs=[near,far]
  }else if(sp.side){
   // 옆모습: 같은 다리 그림을 앞다리/뒷다리로 겹쳐 두고 엇갈려 흔든다 (멈추면 원래 그림과 똑같이 겹침)
   const far=piece(grp,new T.MeshBasicMaterial({...opt,color:0xd6d0cc}),sp,sp.lx0,legTop,sp.lx1,sp.h,true,-.008)
   const near=piece(grp,mat,sp,sp.lx0,legTop,sp.lx1,sp.h,true,-.004)
   legs=[near,far]
  }else legs=[piece(grp,mat,sp,0,legTop,sp.split,sp.h,true,-.004),piece(grp,mat,sp,sp.split,legTop,sp.w,sp.h,true,-.004)]
  grp.visible=false;root.add(grp)
  views[c+':'+name]={grp,body,bodyY:body.position.y,legs,base:legs.map(l=>l.position.y),side:!!sp.side,two:!!sp.two}
 }
 const has=n=>!!views[who+':'+n]
 function show(n){
  if(!has(n))return
  for(const k in views)views[k].grp.visible=k===who+':'+n
  side=n
 }
 function refresh(){if(has('front')&&has('back')){show(has(side)?side:'back');root.visible=true;kid.visible=false}}
 const prep=t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();return t}
 for(const c in chars)for(const n in chars[c].views){
  const base='assets/'+chars[c].file+'-'+n
  if(chars[c].views[n].two){
   const tex={};let got=0
   for(const k of ['main','near','far'])loader.load(base+(k==='main'?'':'-'+k)+'.png',t=>{tex[k]=prep(t);if(++got===3){build(c,n,tex);if(c===who)refresh()}},undefined,()=>{})
   continue
  }
  loader.load(base+'.png',t=>{
  build(c,n,prep(t));if(c===who)refresh()
 },undefined,()=>{if(c===who&&(n==='front'||n==='back'))kid.visible=true})
 }
 kid.visible=false
 // 앉은 자세: 앉기 그림 한 장을 그대로 세운다 (edge = 의자에 걸터앉기 · 왼쪽/오른쪽 보기 두 장)
 const sitTex={},sitMat=new T.MeshBasicMaterial({transparent:true,alphaTest:.25,toneMapped:false,side:T.DoubleSide})
 const sitMesh=new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),sitMat);sitMesh.visible=false;root.add(sitMesh)
 let sitPose=null,sitLift=0,sitFwd=null
 function applySit(){if(!sitPose)return
  const key=who+':'+sitPose,t=sitTex[key]
  if(!t){if(t===undefined){sitTex[key]=null;loader.load('assets/'+chars[who].file+'-sit-'+sitPose+'.png',tx=>{sitTex[key]=prep(tx);applySit()},undefined,()=>{})}return}
  const Hs=(who==='girl'?1.75:1.6)*t.image.height/677,ws=Hs*t.image.width/t.image.height
  sitMesh.scale.set(ws,Hs,1);sitMesh.position.y=sitLift-(sitPose.startsWith('edge')?Hs*.24:0);sitMat.map=t;sitMat.needsUpdate=true;sitMesh.visible=true
  for(const k in views)views[k].grp.visible=false}
 function sit(p,lift=0,fwd=null){sitPose=p;sitLift=lift;sitFwd=fwd;if(p)applySit();else{sitMesh.visible=false;show(side)}}
 // 캐릭터 바꾸기 버튼 (헤더)
 const btn=document.createElement('button');document.querySelector('header').append(btn)
 const other=()=>who==='girl'?'boy':'girl'
 btn.textContent=chars[other()].label;btn.onclick=()=>{who=other();try{localStorage.setItem('heroChar',who)}catch{}btn.textContent=chars[other()].label;refresh();if(sitPose)applySit()}
 function tick(dt,walking,dir){
  if(!root.visible)return
  if(sitPose){root.rotation.set(0,Math.atan2(C.position.x-hero.position.x,C.position.z-hero.position.z)-hero.rotation.y,0)
   if(sitFwd&&sitPose.startsWith('edge')){const bx=C.position.x-hero.position.x,bz=C.position.z-hero.position.z,want=sitFwd.x*bz-sitFwd.z*bx>0?'edge2':'edge';if(want!==sitPose){sitPose=want;applySit()}}
   return}
  if(walking){
   const bx=C.position.x-hero.position.x,bz=C.position.z-hero.position.z,bl=Math.hypot(bx,bz)||1
   const d=(dir.x*bx+dir.z*bz)/bl,r=(dir.x*bz-dir.z*bx)/bl
   const ang=Math.atan2(Math.abs(r),Math.abs(d))*180/Math.PI
   if(has('fl')&&has('fr')&&has('bl')&&has('br')&&has('left')&&has('right')){
    // 8방향: 정면 0°, 대각 45°, 옆 90°, 대각 135°, 뒤 180°
    const deg=Math.atan2(r,d)*180/Math.PI,order=['front','fr','right','br','back','bl','left','fl']
    const idx=((Math.round(deg/45)%8)+8)%8,cur=order.indexOf(side)
    const diff=cur<0?99:Math.abs(((deg-cur*45+540)%360)-180)
    if(diff>29)show(order[idx])
   }else if(ang>(side==='left'||side==='right'?24:30)&&has('left')&&has('right'))show(r>0?'right':'left');else if(ang<(side==='front'||side==='back'?24:18))show(d<0?'back':'front')
  }
  amp+=((walking?1:0)-amp)*Math.min(1,dt*10)
  if(walking)phase+=dt*7.5;else if(amp<.02)phase=0
  const sn=Math.sin(phase),v=views[who+':'+side]
  if(!v)return
  if(v.side){
   v.legs[0].rotation.z=sn*.34*amp;v.legs[1].rotation.z=-sn*.34*amp
  }else if(v.two){
   v.legs.forEach((leg,i)=>{const w=i?-sn:sn;leg.rotation.z=w*.16*amp;leg.position.y=v.base[i]+Math.max(0,w)*.05*amp})
  }else v.legs.forEach((leg,i)=>{
   const up=Math.max(0,i?-sn:sn)
   leg.position.y=v.base[i]+up*.08*amp
   leg.rotation.z=(i?-1:1)*up*.08*amp
  })
  v.body.position.y=v.bodyY+Math.abs(sn)*.028*amp
  root.rotation.z=(v.side?0:sn*.03)*amp
  root.rotation.y=Math.atan2(C.position.x-hero.position.x,C.position.z-hero.position.z)-hero.rotation.y
 }
 return {tick,sit,side:v=>{if(!sitPose)show(v)}}
})()
// 강아지: 견종별 8방향 PNG 그대로 사용 (고양이 모드일 땐 기존 모양 유지). 헤더에서 견종 선택
const pup=(()=>{
 const root=new T.Group();dog.add(root);root.visible=false
 const old=dog.children.filter(o=>o!==root&&o.isMesh&&o.material?.isMeshStandardMaterial)
 const breeds={bichon:['비숑','dog-',1.05],maltese:['말티즈','pet-maltese-',1.05],poodle:['푸들','pet-poodle-',1.05],
  pomeranian:['포메라니안','pet-pomeranian-',1.0],shihtzu:['시츄','pet-shihtzu-',1.05],yorkie:['요크셔테리어','pet-yorkie-',1.05],frenchie:['프렌치불독','pet-frenchie-',.98],
  cheese:['치즈냥이','pet-cheese-',.95,1],tuxedo:['턱시도냥이','pet-tuxedo-',.95,1],russian:['러시안블루','pet-russian-',.95,1]}
 const isCat=b=>!!breeds[b][3],key=()=>cat?'catBreed':'dogBreed',fallback=()=>cat?'cheese':'bichon'
 const order=['front','fr','right','br','back','bl','left','fl'],sets={},loader=new T.TextureLoader()
 let breed='bichon'
 function pickSaved(){let b=fallback();try{const v=localStorage.getItem(key());if(breeds[v]&&isCat(v)===!!cat)b=v}catch{}return b}
 breed=pickSaved()
 let side='back',last=new T.Vector3()
 function load(b){
  if(sets[b])return
  const set=sets[b]={views:{},count:0},[,prefix,H]=breeds[b]
  for(const n of order)loader.load('assets/'+prefix+n+'.png',t=>{
   t=pawFix(t);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();const Hh=H*(t.userData.k||1)
   const g=new T.PlaneGeometry(Hh*t.image.width/t.image.height,Hh).translate(0,Hh/2,0)
   const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.04,toneMapped:false,side:T.DoubleSide}))
   m.castShadow=true;m.visible=false;root.add(m);set.views[n]=m
   if(++set.count===order.length&&b===breed){last.copy(dog.position);show(side)}
  },undefined,()=>{})
 }
 const ready=()=>sets[breed]&&sets[breed].count===order.length
 // 그림 아래가 털 중간에서 '댕강' 잘려 있으면, 아래로 털을 조금 이어 그리고 끝을 보송하게 흐려서 땅에 자연스럽게 닿게 한다
 function pawFix(t){try{const im=t.image,w=im.width,h=im.height,c0=document.createElement('canvas');c0.width=w;c0.height=h;const x0=c0.getContext('2d');x0.drawImage(im,0,0)
  const src=x0.getImageData(0,0,w,h).data,A=(x,y)=>src[(y*w+x)*4+3],cnt=y=>{let n=0;for(let x=0;x<w;x++)if(A(x,y)>120)n++;return n}
  let cut=h-1;while(cut>0&&cnt(cut)<w*.08)cut--
  if(cut<h*.5||cnt(cut)<w*.08)return t
  const ext=Math.round(h*.07),band=Math.max(3,Math.round(h*.03)),H2=Math.max(h,cut+1+ext),c=document.createElement('canvas');c.width=w;c.height=H2;const x=c.getContext('2d')
  x.drawImage(im,0,0,w,cut+1,0,0,w,cut+1);const out=x.getImageData(0,cut+1,w,H2-cut-1),d=out.data
  for(let col=0;col<w;col++){const a0=A(col,cut);if(a0<60)continue;let r=0,g=0,b=0,n=0;for(let k=0;k<band;k++){const o=((cut-k)*w+col)*4;if(src[o+3]>40){r+=src[o];g+=src[o+1];b+=src[o+2];n++}}if(!n)continue;r/=n;g/=n;b/=n
   const L=ext*(.45+.55*Math.random());for(let y=0;y<ext;y++){const v=(y+1)/L;if(v>=1)break;const sh=1-.18*Math.min(1,(y+1)/ext),o=(y*w+col)*4;d[o]=r*sh;d[o+1]=g*sh;d[o+2]=b*sh;d[o+3]=a0*Math.pow(1-v,1.6)}}
  x.putImageData(out,0,cut+1);const nt=new T.CanvasTexture(c);nt.userData.k=H2/h;return nt}catch{return t}}
 function show(n){if(!ready())return;for(const b in sets)for(const k in sets[b].views)sets[b].views[k].visible=b===breed&&k===n;side=n}
 load(breed)
 // 견종 선택 (헤더)
 const pick=document.createElement('select');pick.setAttribute('aria-label','강아지 견종')
 pick.style.cssText='pointer-events:auto;border:0;border-radius:18px;padding:9px 10px;background:#f1e5ce;font:inherit;font-size:13px;font-weight:bold;color:#5a4030;cursor:pointer'
 function fill(){pick.replaceChildren();for(const b in breeds)if(isCat(b)===!!cat)pick.add(new Option((cat?'🐱 ':'🐶 ')+breeds[b][0],b));pick.value=breed}
 fill();document.querySelector('header').append(pick)
 pick.onchange=()=>{breed=pick.value;try{localStorage.setItem(key(),breed)}catch{}load(breed);show(side);pick.blur()}
 // '고양이로 변경' 버튼을 누르면 고양이/강아지 목록과 그림을 함께 바꾼다
 document.getElementById('swap')?.addEventListener('click',()=>{breed=pickSaved();fill();load(breed);show(side)})
 function tick(dt){
  const png=ready()&&isCat(breed)===!!cat
  root.visible=png;old.forEach(o=>o.visible=!png)
  if(!png)return
  const mx=dog.position.x-last.x,mz=dog.position.z-last.z;last.copy(dog.position)
  if(Math.hypot(mx,mz)>dt*.6){
   const bx=C.position.x-dog.position.x,bz=C.position.z-dog.position.z,bl=Math.hypot(bx,bz)||1,ml=Math.hypot(mx,mz)
   const d=(mx*bx+mz*bz)/bl/ml,r=(mx*bz-mz*bx)/bl/ml,deg=Math.atan2(r,d)*180/Math.PI
   const cur=order.indexOf(side),diff=Math.abs(((deg-cur*45+540)%360)-180)
   if(diff>29)show(order[((Math.round(deg/45)%8)+8)%8])
  }
  root.rotation.y=Math.atan2(C.position.x-dog.position.x,C.position.z-dog.position.z)-dog.rotation.y
 }
 return {tick}
})()
box(room,0xe5c7a4,0,-.08,0,64,.16,56)
box(room,0xffecd0,0,9,-10,64,19,.25)
box(room,0xfff1dc,0,13,0,64,.2,56)
for(let i=-11;i<=11;i++)box(room,0xd1a677,i,1.4,-8.88,.05,2.4,.08)
for(let i=-16;i<=16;i++){
 box(room,0xc7a889,i*2,.001,0,.012,.002,48)
 box(room,0xc7a889,0,.001,i*2,64,.002,.012)
}
for(let i=-5;i<=5;i++){
 let x=i*4
 box(room,0xb67b54,x,4,-9.8,3.24,6.8,.2)
 box(room,0xffe6b9,x,4,-9.64,3,6.5,.14)
 box(room,0xa6d6dc,x,4,-9.5,2.8,6.24,.1)
 box(room,cream,x,4,-9.4,.1,6.3,.1)
 for(let y of [2.6,5.3])box(room,cream,x,y,-9.4,2.86,.1,.1)
}
for(let side of [-1,1]){
 for(let z of [-6,0,6,12]){
 let x=side*13.8
 pole(room,cream,x,4,z,.38,8)
 for(let y of [.25,7.7])pole(room,wood,x,y,z,.57,.48)
 }
 box(room,0xc49267,side*13.8,8,0,1,.48,28)
 for(let x of [12.5]){
 pole(room,0xbf7952,side*x,.57,-3,.57,1.14)
 for(let y of [1.5,2,2.5])ball(room,0x659963,side*x,y,-3,.82-(y-1.5)*.32,.68,.73)
 }
}
box(room,0xfde6c9,0,6,-9.1,24,12,.35)
for(let y of [.24,2.62,11.87])box(room,wood,0,y,-8.88,24,.18,.15)
box(room,0x679a96,0,.012,6,3.6,.012,16)
for(const sd of [-1,1]){box(room,0xffecd0,sd*25.9,9,0,.3,19,56);box(room,0x679a96,sd*19.6,.012,-1.6,9.6,.012,3.2);for(const z of [-3.2,0])box(room,cream,sd*19.6,.022,z,9.6,.012,.045)}
// 앞쪽 벽 + 가운데 유리 자동문 (안쪽에서 보면 미술관 안에 들어와 있는 느낌)
for(const sx of [-1,1])box(room,0xfde6c9,sx*13.95,6,14,23.5,12,.35)
box(room,0xfde6c9,0,8.4,14,4.4,7.2,.35);box(room,wood,0,.24,13.85,52,.18,.12);box(room,wood,0,11.87,13.85,52,.18,.12)
autoDoor(room,{z:14,w:2.2,h:4.8,mode:'room',inZ:12.3,exit:()=>q('home').click()})
{const c=document.createElement('canvas');c.width=1400;c.height=150;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.beginPath();x.roundRect(4,4,1392,142,40);x.fill();x.strokeStyle='#c49267';x.lineWidth=6;x.stroke()
 x.fillStyle='#5a3a24';x.textAlign='center';x.font='800 46px "Pretendard","Malgun Gothic",sans-serif';x.fillText('🐾 우리 반려동물 자랑하기',700,66)
 x.fillStyle='#a0563a';x.font='600 32px "Pretendard","Malgun Gothic",sans-serif';x.fillText('우리 아이 사진을 걸어 자랑해 주세요 · 사람 얼굴 · 연락처 · 주소가 담긴 사진은 올리지 말아 주세요',700,118)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;put(room,new T.Mesh(new T.PlaneGeometry(12,1.3),new T.MeshBasicMaterial({map:t,toneMapped:false})),0,1.45,-8.75)}label(room,'▶ 영상 갤러리',-18.8,4.35,-5.5,3.4,0);label(room,'🎨 이젤 갤러리',19.9,4.35,-5.5,3.4,0)
const roomBlocks=[];for(const sd of [-1,1]){for(const z of [0,6,12])roomBlocks.push([sd*13.8,z,.75]);roomBlocks.push([sd*12.5,-3,.95])}
for(let x of [-1.7,1.7])box(room,cream,x,.022,6,.045,.012,16)
let frames=[],names=[],idx=0,draft='',hits=[]
const storageKey=i=>'gallery'+(i===30?2:i>=2&&i<30?i+1:i)
function read(i){try{const d=JSON.parse(localStorage.getItem(storageKey(i)))||{};if(d.pic&&!d.until){d.at=d.at||Date.now();d.until=d.at+3*864e5;d.mine=true;localStorage.setItem(storageKey(i),JSON.stringify(d))}if(d.until&&Date.now()>d.until){localStorage.removeItem(storageKey(i));return {}}return d}catch{return {}}}
function paint(i){
 const f=frames[i],d=read(i),{w,h}=f.userData
 f.scale.set(w,h,1)
 if(f.sign){f.sign.removeFromParent();f.sign.material.map.dispose();f.sign.material.dispose()}
 f.sign=label(f.parent,d.name||names[i],0,-h/2-.42,.2,1.55)
 if(!d.pic||d.status==='reported'){f.material.map=null;f.material.needsUpdate=true;return}
 let tex=new T.TextureLoader().load(d.pic,t=>{
  const a=t.image.width/t.image.height
  f.scale.set(Math.min(w,h*a),Math.min(h,w/a),1)
 })
 tex.colorSpace=T.SRGBColorSpace;f.material.map?.dispose();f.material.map=tex;f.material.needsUpdate=true
}
const picker=document.createElement('select')
picker.setAttribute('aria-label','전시 위치')
picker.style.cssText='display:none'
q('picture').before(picker)
for(let i=0;i<35;i++){
 const easel=i>=30,j=i-30,x=easel?15.8+j*2.05:(i%10-4.5)*2.31
 const g=group(room,x,easel?2.02:10.45-Math.floor(i/10)*2.93,easel?-4.6:-8.82)
 const w=easel?1.44:1.72,h=easel?1.66:1.74
 names.push(easel?'이젤 '+(j+1):'자랑 액자 '+String(i+1).padStart(2,'0'))
 picker.add(new Option(names[i],i))
 if(easel){
  g.rotation.y=0
  for(let side of [-1,1])box(g,wood,side*.45,-.39,-.16,.115,3.36,.14).rotation.z=side*.23
  box(g,wood,0,-.39,-.5,.12,3.4,.12).rotation.x=.22
  box(g,wood,0,-1.04,0,2,.13,.45)
  box(g,wood,0,1.04,0,.45,.13,.32)
 }else{
  box(g,wood,0,1.21,0,1.12,.065,.28)
  box(g,0xffdd87,0,1.16,.11,.99,.05,.08)
 }
 const outer=box(g,easel?0xb17546:0x855132,0,0,0,w+.32,h+.32,.14)
 outer.userData.index=i;hits.push(outer)
 box(g,0xe8bc7b,0,0,.08,w+.22,h+.22,.03)
 box(g,0xfffaeb,0,0,.104,w+.17,h+.17,.03)
 let f=put(g,new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({color:0xfffdf5,toneMapped:false})),0,0,.13)
 f.userData={w,h};frames.push(f);paint(i)
}
picker.onchange=()=>edit(Number(picker.value))
q('upload').onchange=async e=>{let file=e.target.files[0];if(!file)return;q('exhibit').disabled=true;try{let img=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,640/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);draft=c.toDataURL('image/jpeg',.72);q('picture').hidden=false;q('picture').src=draft}catch{q('msg').textContent='JPG 또는 PNG 파일을 골라주세요'}finally{q('exhibit').disabled=false}}
q('dismiss').onclick=()=>q('art').close()
q('exhibit').onclick=async()=>{if(!draft)return q('msg').textContent='전시할 사진을 골라주세요';if(!q('artAgree').checked)return q('msg').textContent='☑️ 사진 사용 안내에 동의해 주세요';const cost=artCost(idx);if(credits()<cost)return q('msg').textContent='크레딧이 부족해요. 💎 '+cost+' 크레딧이 필요해요. (지금 '+credits()+')'
 q('exhibit').disabled=true;q('msg').textContent='🔍 사진을 확인하는 중이에요…';const m=await moderate(draft);q('exhibit').disabled=false
 if(!m.ok)return q('msg').textContent='🙅 이 사진은 걸 수 없어요. 선정적이거나 부적절한 사진으로 보여요.'
 let owner='익명';try{owner=localStorage.getItem('onuldoNick')||'익명'}catch{}
 const d={pic:draft,name:q('caption').value.trim(),owner,mine:true,at:Date.now(),until:Date.now()+ART_DAYS*864e5,status:m.pending?'pending':'ok',reacts:{},mineR:{},comments:[]}
 if(!saveArt(idx,d))return q('msg').textContent='저장 공간이 부족해요';addCredits(-cost);paint(idx);netArtPost(idx,d);toast(m.pending?'🖼 작품을 걸었어요. 자동 검사를 못 해서 관리자 확인 후 정식 전시돼요.':'🖼 작품을 걸었어요! 3일 동안 전시돼요. (💎 -'+cost+')',4000);openArt(idx)}
// ═════════ 크레딧 · 관리자 · 작품 반응 (추억미술관) ═════════
const CR_KEY='boriCredits'
const credits=()=>{try{return +localStorage.getItem(CR_KEY)||0}catch{return 0}}
function addCredits(n,why){const v=Math.max(0,credits()+n);try{localStorage.setItem(CR_KEY,v)}catch{}crBtn.textContent='💎 '+v;if(n)crPop(n,v);if(n>0&&why)setTimeout(()=>toast('💎 +'+n+' 크레딧 · '+why,3000),400)}
// 💎 크레딧이 늘거나 줄면 배지 옆에 「-3 💎」 말풍선이 떠올라요 (창이 열려 있어도 보이게)
function crPop(n,v){try{const r=crBtn.getBoundingClientRect(),b=document.createElement('div');b.className='crPop '+(n<0?'minus':'plus');b.textContent=(n<0?'💎 −'+(-n)+' 사용':'💎 +'+n)+' · 남은 '+v;b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.bottom+6)+'px';onTop(b);setTimeout(()=>b.remove(),2600);crBtn.classList.remove('crBump');void crBtn.offsetWidth;crBtn.classList.add('crBump')}catch{}}
const crBtn=document.createElement('button');crBtn.className='crBadge';document.querySelector('header').append(crBtn)
crBtn.onclick=()=>{q('crList').replaceChildren(...[['첫 방문 선물','+30 (한 번)'],['하루 첫 방문','+5'],['소망나무에 카드 달기 (하루 1번)','+2'],['새해 메모 보드에 메모 붙이기 (하루 1번)','+2'],['광고판 눌러 인스타그램 광고 보기 (하루 1번)','+2'],['그네 · 미끄럼틀 타기 (하루 최대 6)','+2 / 번'],['작품에 댓글 달기 (하루 최대 5)','+1 / 개'],['보리네컷 찍고 저장 (하루 1번)','+10'],['하늘 우체국에 편지 보내기','+2'],['별의 언덕에 별 띄우기','+1'],['선착장 승선권 발권','-2'],['간식 코너 간식','-1'],['꽃 · 기념품','-1 ~ -3'],['놀이터 풍선 띄우기','-3'],['미술관 액자에 작품 걸기','-5 (3일간)'],['미술관 이젤에 작품 걸기','-10 (3일간)'],['📺 오늘도 채널 사연','-20']].map(([a,b])=>el('li',{},el('span',{textContent:a}),el('b',{textContent:b}))));q('crNow').textContent='지금 가진 크레딧: 💎 '+credits();q('crDlg').showModal()}
function dayCount(k,max){try{const d=new Date().toDateString(),v=JSON.parse(localStorage.getItem(k)||'{}');if(v.d!==d){v.d=d;v.n=0}if(v.n>=max)return false;v.n++;localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
;(()=>{let first=false,today=new Date().toDateString();try{first=localStorage.getItem('boriCrInit')!=='1';if(first){localStorage.setItem('boriCrInit','1');localStorage.setItem(CR_KEY,(credits()+30))}crBtn.textContent='💎 '+credits()
 if(localStorage.getItem('boriCrDay')!==today){localStorage.setItem('boriCrDay',today);addCredits(5,first?'첫 방문 선물 30 + 오늘의 방문 5':'오늘의 방문 보상')}else if(first)setTimeout(()=>toast('💎 +30 크레딧 · 첫 방문 선물',3000),400)}catch{}})()
function onceToday(k){try{const d=new Date().toDateString();if(localStorage.getItem(k)===d)return false;localStorage.setItem(k,d);return true}catch{return false}}
// 관리자(주인) 모드: 영상 갤러리 올리기 · 작품 승인
const isAdmin=()=>sessionStorage.getItem('boriAdmin')==='1'
// 🔑 관리자 버튼은 주인 기기에서만 보여요. 주소 뒤에 #owner 를 붙여 한 번 열면 이 기기가 주인 기기로 기억돼요
try{if(/owner/.test(location.hash)){localStorage.setItem('boriOwner','1');history.replaceState(null,'',location.pathname+location.search)}if(localStorage.getItem('boriOwner')==='1')document.documentElement.classList.add('owner')}catch{}
function adminLogin(){let pin=null;try{pin=localStorage.getItem('boriAdminPin')}catch{}
 if(!pin){const p=prompt('관리자(주인) 비밀번호를 새로 정해 주세요. (4자리 이상)');if(!p||p.length<4)return false;try{localStorage.setItem('boriAdminPin',p)}catch{}sessionStorage.setItem('boriAdmin','1');try{localStorage.setItem('boriOwner','1')}catch{};toast('🔑 관리자 모드가 켜졌어요.');return true}
 const p=prompt('관리자 비밀번호를 입력해 주세요.');if(p===pin){sessionStorage.setItem('boriAdmin','1');try{localStorage.setItem('boriOwner','1')}catch{};toast('🔑 관리자 모드가 켜졌어요.');return true}if(p!==null)toast('비밀번호가 달라요.');return false}
// 사진 자동 검사: 선정적인 사진을 거르는 공개 모델(nsfwjs). 못 불러오면 관리자 확인 대기로 둔다
let nsfwModel=null,nsfwFail=false
const loadJS=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)})
async function moderate(url){try{if(!nsfwModel&&!nsfwFail){if(!window.tf)await loadJS('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');if(!window.nsfwjs)await loadJS('https://cdn.jsdelivr.net/npm/nsfwjs@4.2.1/dist/browser/nsfwjs.min.js');nsfwModel=await nsfwjs.load('https://cdn.jsdelivr.net/gh/infinitered/nsfwjs@master/models/mobilenet_v2/model.json',{size:224})}}catch{nsfwFail=true}
 if(!nsfwModel)return {ok:true,pending:true}
 try{const img=new Image();img.src=url;await img.decode();const s={};for(const p of await nsfwModel.classify(img))s[p.className]=p.probability
  if((s.Porn||0)+(s.Hentai||0)>.45||(s.Sexy||0)>.75)return {ok:false};return {ok:true}}catch{return {ok:true,pending:true}}}
const ART_DAYS=3,REACTS=[['heart','🫰','손하트'],['clap','👏','박수'],['moved','🥹','감동'],['love','💗','좋아요']]
const artCost=i=>i>=30?10:5
function saveArt(i,d){try{localStorage.setItem(storageKey(i),JSON.stringify(d));return true}catch{return false}}
function openArt(i){picker.value=String(i);idx=i;const d=read(i),cost=artCost(i),easel=i>=30;draft='';q('upload').value='';q('caption').value='';q('msg').textContent=''
 q('artTitle').textContent=(easel?'🎨 ':'🐾 ')+names[i]+(easel?' · 이젤':' · 우리 반려동물 자랑하기')
 const has=!!d.pic;q('artView').hidden=!has;q('artNew').hidden=has;q('picture').hidden=!has;q('picture').src=has?d.pic:''
 if(!has){q('artSub').textContent=(easel?'비어 있는 이젤이에요. 💎 '+cost+' 크레딧으로 '+ART_DAYS+'일 동안 그림을 걸 수 있어요.':'비어 있는 자랑 액자예요. 💎 '+cost+' 크레딧으로 '+ART_DAYS+'일 동안 우리 반려동물 사진을 걸 수 있어요.');q('artCost').textContent='지금 가진 크레딧: 💎 '+credits()+' · 필요: 💎 '+cost+' · 선정적이거나 법에 어긋나거나 무례한 사진, 개인정보(타인 얼굴·연락처·주소)가 담긴 사진은 걸 수 없어요.';q('exhibit').disabled=true}
 else{const left=Math.max(0,d.until-Date.now()),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5)
  q('artSub').textContent=(d.status==='pending'?'⏳ 관리자 확인을 기다리는 작품 · ':d.status==='reported'?'🚩 신고되어 확인 중인 작품 · ':'')+'전시 종료까지 '+(((dd?dd+'일 ':'')+(hh?hh+'시간':'')).trim()||'1시간 미만')
  q('artMeta').replaceChildren(el('b',{textContent:d.name||'제목 없음'}),el('span',{textContent:' · '+(d.owner||'익명')+' 님의 작품'}))
  const R=q('artReacts');R.replaceChildren();d.reacts=d.reacts||{};d.mineR=d.mineR||{}
  for(const [k,e,lbl] of REACTS){const b=el('button',{type:'button',className:d.mineR[k]?'on':'',title:lbl},el('span',{textContent:e}),el('small',{textContent:' '+(d.reacts[k]||0)}));b.onclick=()=>{d.mineR[k]=!d.mineR[k];d.reacts[k]=Math.max(0,(d.reacts[k]||0)+(d.mineR[k]?1:-1));saveArt(i,d);netReact(d,e,d.mineR[k]);openArt(i)};R.append(b)}
  const L=q('artComments');L.replaceChildren();d.comments=d.comments||[];if(!d.comments.length)L.append(el('li',{className:'sub',textContent:'첫 댓글을 남겨 주세요 ♡'}))
  for(const c of d.comments){const li=el('li',{},el('b',{textContent:c.nick}),el('span',{textContent:c.text}));if(c.mine){const x=el('button',{type:'button',className:'cmtDel',textContent:'지우기'});x.onclick=()=>{if(!confirm('내 댓글을 지울까요?'))return;d.comments=d.comments.filter(k=>k!==c);saveArt(i,d);netCommentDel(d);openArt(i)};li.append(x)}L.append(li)}
  const done=d.comments.some(c=>c.mine);q('artCmtForm').hidden=done;q('artCmtDone').hidden=!done
  q('artApprove').hidden=!(isAdmin()&&d.status&&d.status!=='ok');q('artRemove').hidden=!(d.mine||isAdmin())}
 if(!q('art').open)q('art').showModal()}
function edit(i){openArt(i)}
q('artCmtForm').onsubmit=e=>{e.preventDefault();const d=read(idx),t=q('artCmt').value.trim();if(!t||!d.pic)return;d.comments=d.comments||[];if(d.comments.some(c=>c.mine))return
 let nick='나';try{nick=localStorage.getItem('onuldoNick')||'나'}catch{}d.comments.push({nick,text:t,at:Date.now(),mine:true});q('artCmt').value='';if(!saveArt(idx,d))return;netComment(d,nick,t);if(!d.mine&&dayCount('boriCrCmt',5))addCredits(1,'댓글 달기');else if(!d.mine)toast('💬 댓글 크레딧은 하루 5개까지 받을 수 있어요.',2400);openArt(idx)}
q('artReport').onclick=()=>{const d=read(idx);if(!d.pic)return;if(!confirm('이 작품을 신고할까요? 관리자가 확인할 때까지 가려져요.'))return;d.status='reported';d.reports=(d.reports||0)+1;saveArt(idx,d);netReport(d);paint(idx);openArt(idx);toast('🚩 신고가 접수됐어요. 고마워요.')}
q('artApprove').onclick=()=>{const d=read(idx);d.status='ok';saveArt(idx,d);netArtStatus(d,'approved');paint(idx);openArt(idx)}
q('artRemove').onclick=()=>{if(!confirm('이 작품을 내릴까요?'))return;netArtDel(read(idx));try{localStorage.removeItem(storageKey(idx))}catch{}paint(idx);q('art').close()}
q('artAdmin').onclick=()=>{if(isAdmin()){sessionStorage.removeItem('boriAdmin');toast('관리자 모드를 껐어요.')}else adminLogin();openArt(idx)}
q('crClose').onclick=()=>q('crDlg').close()
// 💝 후원: DONATE_URL 에 송금 링크를 넣으면 고른 금액으로 열려요. {amount} 자리에 금액이 들어가요 (예: https://toss.me/아이디/{amount})
const DONATE_URL=''
let donAmt=0
function openDonate(){if(!DONATE_URL){const D=q('donate');D.querySelector('.donOld').hidden=true;q('donGo').hidden=true;q('donShop').onclick=()=>{D.close();if(mode==='park')visit(4);else toast('🛍 보리와냥이 샵은 마을에 있어요. 마을로 돌아가서 들러 주세요!',3500)};D.showModal();return}donPubInit();donAmt=0;for(const b of q('donAmts').children)b.className='';q('donCustom').hidden=true;q('donCustom').value='';q('donMsg').textContent='후원 금액을 골라 주세요.';q('donate').showModal()}
for(const b of q('donAmts').children)b.onclick=()=>{for(const x of q('donAmts').children)x.className=x===b?'on':'';const v=b.dataset.v;q('donCustom').hidden=v!=='custom';donAmt=v==='custom'?0:+v;if(v==='custom')q('donCustom').focus();q('donMsg').textContent=donAmt?donAmt.toLocaleString('ko-KR')+'원을 후원해요. 고마워요 ♡':'금액을 직접 적어 주세요.'}
q('donCustom').oninput=()=>{donAmt=Math.floor(+q('donCustom').value||0);q('donMsg').textContent=donAmt>=100?donAmt.toLocaleString('ko-KR')+'원을 후원해요. 고마워요 ♡':'100원 이상 적어 주세요.'}
function donPubInit(){if(q('donPub'))return;const box=el('div',{id:'donPub'},el('p',{className:'dq',textContent:'💌 「고마운 이웃들」 게시판에 닉네임을 남길까요?'}),
  el('div',{className:'dOpts'},el('label',{},el('input',{type:'radio',name:'donPubR',value:'show',checked:true}),el('span',{textContent:'💝 닉네임 남기기'})),el('label',{},el('input',{type:'radio',name:'donPubR',value:'quiet'}),el('span',{textContent:'🤫 조용히 후원만'}))),
  el('input',{id:'donNick',maxLength:12,placeholder:'게시판에 올릴 닉네임 (12자까지)',value:(localStorage.getItem('onuldoNick')||'')}))
 q('donMsg').before(box);box.querySelectorAll('input[name=donPubR]').forEach(r=>r.onchange=()=>{q('donNick').hidden=box.querySelector('input[name=donPubR]:checked').value!=='show'})}
const donShow=()=>(document.querySelector('input[name=donPubR]:checked')||{}).value!=='quiet'
q('donGo').onclick=()=>{if(donAmt<100)return q('donMsg').textContent='후원 금액을 골라 주세요.';const nick=(q('donNick')?.value||'').trim();if(donShow()&&!nick)return q('donMsg').textContent='게시판에 올릴 닉네임을 적어 주세요. (원치 않으면 「조용히 후원만」을 골라 주세요)'
 if(donShow()){try{navigator.clipboard.writeText(nick)}catch{}}if(!DONATE_URL)return q('donMsg').textContent='💝 마음만으로도 고마워요! 후원 창구는 곧 열릴 예정이에요.';window.open(DONATE_URL.replace('{amount}',donAmt),'_blank','noopener');q('donMsg').textContent=(donShow()?'📋 닉네임 「'+nick+'」을 복사했어요. 송금 메모에 붙여 넣어 주시면 확인 후 「고마운 이웃들」 게시판에 올려 드릴게요. ':'🤫 조용히 전해 주시는 마음, 고이 받을게요. ')+'💗 후원 페이지가 새 창으로 열렸어요. 정말 고마워요!'}
q('donClose').onclick=()=>q('donate').close()
q('crDonate').onclick=()=>{q('crDlg').close();openDonate()}
function buildReels(){
 const panels=[],surfaces=[]
 main.insertAdjacentHTML('beforeend',`<dialog id="reels"><form id="reelForm">
 <div class="screen"><video id="clip" muted loop playsinline></video><div class="credit"><b id="petName"></b><span id="petInfo"></span></div></div>
 <div class="fields"><h3 id="reelTitle"></h3>
 <button type="button" id="toggleClip">일시정지</button>
 <label>짧은 영상 · 최대 60초<input id="reelFile" type="file" accept="video/*"></label>
 <label>이름<input id="reelName" maxlength="12" placeholder="보리" required></label>
 <label>나이<input id="reelAge" maxlength="10" placeholder="3살 또는 8개월"></label>
 <label>MBTI<select id="reelType"><option value="">선택 안 함</option></select></label>
 <p id="reelNote" role="status"></p>
 <button type="button" id="reelClose">닫기</button> <button type="button" id="reelAdmin" class="quiet">🔑 관리자</button> <button id="reelSave">영상 전시</button></div></form></dialog>`)
 const dlg=q('reels'),preview=q('clip'),file=q('reelFile'),note=q('reelNote'),save=q('reelSave')
 for(const type of 'ENFJ ENFP ENTJ ENTP ESFJ ESFP ESTJ ESTP INFJ INFP INTJ INTP ISFJ ISFP ISTJ ISTP'.split(' '))q('reelType').add(new Option(type,type))
 const db=new Promise((resolve,reject)=>{
  const req=indexedDB.open('BoriDigitalFrames',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('clips')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 async function storeClip(id,data){
  const conn=await db
  return new Promise((resolve,reject)=>{
   const tx=conn.transaction('clips',data?'readwrite':'readonly'),s=tx.objectStore('clips')
   const req=data?s.put(data,id):s.get(id)
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }
 const info=d=>[d.age,d.type].filter(Boolean).join('   ·   ')
 function draw(p){
  const c=p.ctx,d=p.data,v=p.video
  const bg=c.createLinearGradient(0,0,432,768)
  bg.addColorStop(0,['#486790','#52776b','#885766'][p.id]);bg.addColorStop(1,'#201e34')
  c.fillStyle=bg;c.fillRect(0,0,432,768)
  if(d&&v.readyState>=2){
   const r=Math.min(432/v.videoWidth,768/v.videoHeight),w=r*v.videoWidth,h=r*v.videoHeight
   c.drawImage(v,(432-w)/2,(768-h)/2,w,h)
  }else{
   c.fillStyle='#ffffff28';c.beginPath();c.arc(216,335,74,0,Math.PI*2);c.fill()
   c.fillStyle='white';c.beginPath();c.moveTo(197,301);c.lineTo(250,335);c.lineTo(197,369);c.fill()
  }
  const fade=c.createLinearGradient(0,505,0,768)
  fade.addColorStop(0,'#100d1b00');fade.addColorStop(1,'#100d1bed')
  c.fillStyle=fade;c.fillRect(0,505,432,263)
  c.fillStyle='#fff';c.font='bold 54px sans-serif';c.fillText(d?.name||'영상 0'+(p.id+1),28,660,376)
  c.font='bold 35px sans-serif';c.fillStyle='#ffe4bc';c.fillText(d?info(d):'＋ 영상 담기',28,720,376)
  p.tex.needsUpdate=true
 }
 function install(p,d){
  if(p.url)URL.revokeObjectURL(p.url)
  p.data=d;p.url=URL.createObjectURL(d.blob);p.video.src=p.url
  if(room.visible)p.video.play().catch(()=>{})
  draw(p)
 }
 for(let id=0;id<3;id++){
  const g=group(room,-16.2-id*2.6,2.03,-4.6);g.rotation.y=0
  box(g,0x473b36,0,-1.96,0,1.65,.14,.94)
  box(g,0xb18b57,0,-1.77,0,.28,.45,.28)
  const border=box(g,0x272435,0,0,0,1.98,3.42,.18)
  border.userData.reel=id;surfaces.push(border)
  const cn=document.createElement('canvas');cn.width=432;cn.height=768
  const tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
  put(g,new T.Mesh(new T.PlaneGeometry(1.84,3.27),new T.MeshBasicMaterial({map:tex,toneMapped:false})),0,0,.1)
  const video=document.createElement('video');video.loop=video.muted=video.playsInline=true
  const p={id,video,tex,ctx:cn.getContext('2d'),last:-1,ready:false}
  panels.push(p);draw(p)
  video.onloadeddata=()=>draw(p)
  storeClip(id).then(d=>{if(d)install(p,d);p.ready=true}).catch(()=>p.error=true)
 }
 let active,blob,url,busy=false
 function values(){
  const age=q('reelAge').value.trim()
  return {name:q('reelName').value.trim(),age:/^[0-9]+$/.test(age)?age+'살':age,type:q('reelType').value}
 }
 function update(){
  const d=values();q('petName').textContent=d.name||'이름';q('petInfo').textContent=info(d)
  save.disabled=busy||!blob||!d.name||preview.readyState<2||!(preview.duration<=60.05)
 }
 function load(b){
  if(url)URL.revokeObjectURL(url)
  blob=b;preview.removeAttribute('src');preview.load()
  note.textContent='현재 브라우저에만 저장됩니다.'
  if(b){url=URL.createObjectURL(b);preview.src=url;preview.play().catch(()=>{})}
  update()
 }
 preview.onloadeddata=()=>{if(preview.duration>60.05){preview.pause();note.textContent='60초 이내 영상을 선택해 주세요.'}update()}
 preview.onerror=()=>{note.textContent='이 영상을 재생할 수 없어요. MP4 또는 WebM을 선택해 주세요.';save.disabled=true}
 preview.onplay=()=>q('toggleClip').textContent='일시정지'
 preview.onpause=()=>q('toggleClip').textContent='재생'
 q('toggleClip').onclick=()=>{if(blob)preview.paused?preview.play().catch(()=>{}):preview.pause()}
 file.onchange=()=>{if(file.files.length)load(file.files[0])}
 q('reelForm').oninput=update
 q('reelClose').onclick=()=>dlg.close()
 q('reelAdmin').onclick=()=>{if(isAdmin()||adminLogin())q('reelForm').classList.remove('viewer')}
 dlg.oncancel=e=>{if(busy)e.preventDefault()}
 dlg.onclose=()=>{preview.pause();preview.removeAttribute('src');preview.load();if(url)URL.revokeObjectURL(url);url=null;blob=null}
 q('reelForm').onsubmit=async e=>{
  e.preventDefault();if(!isAdmin()){if(!adminLogin())return;q('reelForm').classList.remove('viewer');return}if(save.disabled)return
  busy=true;save.disabled=file.disabled=q('reelClose').disabled=true
  const d={...values(),blob}
  try{await storeClip(active.id,d);install(active,d);dlg.close()}
  catch{note.textContent='저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.'}
  finally{busy=false;file.disabled=q('reelClose').disabled=false;update()}
 }
 function open(id){
  active=panels[id];target=null;held.clear()
  const d=active.data
  q('reelTitle').textContent='디지털 액자 0'+(id+1)
  q('reelName').value=d?.name||'';q('reelAge').value=d?.age||'';q('reelType').value=d?.type||''
  file.value='';file.disabled=!active.ready
  q('reelForm').classList.toggle('viewer',!isAdmin())
  dlg.showModal();load(d?.blob)
  if(!isAdmin())note.textContent=d?'':'아직 영상이 없어요. 영상 갤러리는 주인(관리자)만 올릴 수 있어요.'
  if(!active.ready)note.textContent=active.error?'저장소를 열 수 없어요.':'영상을 불러오는 중입니다. 잠시 후 다시 열어 주세요.'
 }
 const shortcut=document.createElement('button');shortcut.textContent='영상 전시';q('action').before(shortcut)
 shortcut.onclick=()=>open(Math.max(0,panels.findIndex(p=>!p.data)))
 return {surfaces,open,show(v){
  shortcut.hidden=!v
  for(const p of panels)if(p.data){if(v)p.video.play().catch(()=>{});else p.video.pause()}
 },tick(t){
  for(const p of panels)if(p.data&&p.video.readyState>=2&&!p.video.paused&&t-p.last>1/24){draw(p);p.last=t}
 }}
}
const reels=buildReels()

// ═════════ 오늘도: 무지개다리를 건넌 이들이 머무는 섬 ═════════
// 마을 = 지금을 살아가는 곳 · 오늘도 = 추모의 섬 (배를 타고 건넌다)
const isle=group(S);isle.visible=false
const isleSites=[],isleBlocks=[],isleSpots=[]
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
function registerIsle(g,id){g.traverse(o=>{if(o.isMesh||o.isSprite)o.userData.isle=id});isleSites.push(g)}
const HC=-12   // 기억의 전당 중심 z
box(isle,0x26476e,0,-.18,0,420,.16,420)
shape(isle,new T.CylinderGeometry(31,32,.4,96),0xe6d3ad,0,-.23,-6,1,1,1)
shape(isle,new T.CylinderGeometry(29,29.6,.5,96),0x86a97f,0,-.25,-6,1,1,1)
shape(isle,new T.CylinderGeometry(13.9,14.1,.2,96),0xf2e9da,0,-.094,HC,1,1,1)
shape(isle,new T.CylinderGeometry(7.6,7.6,.01,96),0xe4d4bb,0,.007,HC,1,1,1)
shape(isle,new T.CylinderGeometry(7.1,7.1,.012,96),0xf6efe3,0,.012,HC,1,1,1)
for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;box(isle,0xe4d4bb,Math.sin(a)*10.4,.004,HC+Math.cos(a)*10.4,.12,.01,6.4).rotation.y=a}
box(isle,0xe9d6b0,0,0,12,3.2,.02,20)
box(isle,0x8a5a3c,0,-.02,26.6,2.2,.1,10.4)
for(const z of [22,25,28,31])for(const sx of [-1.2,1.2])pole(isle,wood,sx,.1,z,.12,.9)
for(const z of [5,10,15,20])for(const sx of [-2.3,2.3]){pole(isle,wood,sx,.6,z,.07,1.2);box(isle,0xffda89,sx,1.3,z,.34,.46,.34);pole(isle,wood,sx,1.58,z,.28,.08)}
// 기둥 회랑 + 정문
for(let i=0;i<24;i++){const a=(i+.5)*Math.PI/12;if(a<.35||a>2*Math.PI-.35)continue;const x=Math.sin(a)*13.2,z=HC+Math.cos(a)*13.2;box(isle,0xe8dcc6,x,.3,z,1.1,.6,1.1);pole(isle,0xfbf3e3,x,4.7,z,.42,8.2);box(isle,0xe8dcc6,x,8.95,z,1.15,.4,1.15);isleBlocks.push([x,z,.8])}
for(const sx of [-1,1]){box(isle,0xf3e8d6,sx*3.6,3.7,1.6,1.2,7.4,1.2);isleBlocks.push([sx*3.6,1.6,1.05])}
box(isle,0xf3e8d6,0,7.75,1.6,9,.9,1.5);box(isle,0xd9b47a,0,7.75,2.36,9,.18,.04)
label(isle,'오늘도 · 기억의 전당',0,9.1,2,6.4)
// 유리 돔
shape(isle,new T.TorusGeometry(13.2,.5,10,128),0xf1e4cd,0,9.35,HC,1,1,1).rotation.x=Math.PI/2
const dome=group(isle,0,9.35,HC);dome.scale.y=.55
const ribGeo=new T.TorusGeometry(13.2,.14,8,72,Math.PI)
for(let i=0;i<12;i++)shape(dome,ribGeo,0xf6ead4,0,0,0,1,1,1).rotation.y=i*Math.PI/12
shape(dome,new T.TorusGeometry(2.4,.22,8,40),0xf6ead4,0,12.98,0,1,1,1).rotation.x=Math.PI/2
const glass=put(dome,new T.Mesh(new T.SphereGeometry(13.15,64,20,0,Math.PI*2,.18,Math.PI/2-.18),new T.MeshStandardMaterial({color:0xcfdcff,transparent:true,opacity:.12,roughness:.1,metalness:.2,side:T.DoubleSide,depthWrite:false})),0,0,0);glass.userData.noShadow=true
const hallLight=new T.PointLight(0xffd6a0,160,0,2);hallLight.position.set(0,6,HC);isle.add(hallLight)
// ── 기억의 전당 = 쉼터 로비 (소파에 앉아 TV 보기 · 안마의자 · 쉼터)
const sitSpots=[]
function facing(g,x,z,tx,tz){g.rotation.y=Math.atan2(tx-x,tz-z)}
function frontOf(x,z,tx,tz,d){const dx=tx-x,dz=tz-z,l=Math.hypot(dx,dz)||1;return [x+dx/l*d,z+dz/l*d]}
box(isle,0xead7c4,0,.019,HC-3.2,9.6,.01,6.4)
box(isle,0x8a6a52,0,.4,HC-8.3,7.8,.8,1);box(isle,0x2e2933,0,2.75,HC-8.55,7.3,4,.3)
const tvC=document.createElement('canvas');tvC.width=960;tvC.height=540;const tvTex=new T.CanvasTexture(tvC);tvTex.colorSpace=T.SRGBColorSpace
const tvMesh=put(isle,new T.Mesh(new T.PlaneGeometry(6.9,3.62),new T.MeshBasicMaterial({map:tvTex,toneMapped:false})),0,2.75,HC-8.39)
label(isle,'📺 오늘도 채널',0,5.3,HC-8.4,2.8)
isleBlocks.push([-2.6,HC-8.4,1.5],[0,HC-8.4,1.5],[2.6,HC-8.4,1.5])
box(isle,0xb88a63,0,.42,HC-4.7,2.6,.1,1.2);for(const [x,z] of [[-1.1,-.45],[1.1,-.45],[-1.1,.45],[1.1,.45]])pole(isle,0x8a6a52,x,.2,HC-4.7+z,.05,.4)
pole(isle,0xf6ead6,-.6,.6,HC-4.7,.12,.3);ball(isle,0xf7a8bd,-.6,.86,HC-4.7,.2);ball(isle,0xfff1a8,-.45,.82,HC-4.55,.13);isleBlocks.push([0,HC-4.7,1.1])
function sofa(x,z,col){const g=group(isle,x,0,z)
 box(g,col,0,.32,0,2.8,.42,1.05);box(g,col,0,.9,.44,2.8,.95,.3);for(const s of [-1,1])box(g,col,s*1.32,.58,0,.26,.62,1.05)
 for(const s of [-.68,.68]){box(g,0xfff4e2,s,.6,-.04,1.22,.16,.88);box(g,0xfff4e2,s,1.02,.26,1.1,.5,.16)}
 ball(g,0xf6b8c4,-1,.86,.1,.22,.22,.1);return g}
function mchair(x,z,col){const g=group(isle,x,0,z);g.rotation.y=-Math.PI/2
 box(g,0x5b4c55,0,.22,0,1.05,.44,1.3);box(g,col,0,.55,0,.92,.22,1.05)
 box(g,col,0,1.18,.52,.92,1.2,.32).rotation.x=-.28;ball(g,col,0,1.9,.7,.36,.24,.2)
 for(const s of [-1,1])box(g,col,s*.52,.82,-.02,.22,.44,1.15)
 box(g,col,0,.32,-.86,.8,.22,.62).rotation.x=.5;return g}
function plant(x,z,s=1){pole(isle,0xd9b48a,x,.32*s,z,.32*s,.64*s);ball(isle,0x7fa86a,x,.95*s,z,.45*s);ball(isle,0x96bf78,x+.2*s,1.2*s,z,.3*s);isleBlocks.push([x,z,.45*s])}
for(const [x,z] of [[-5.2,HC-8.6],[5.2,HC-8.6],[-9.6,HC-6],[9.6,HC-6],[-10.4,HC+4.6],[10.4,HC+4.6]])plant(x,z,1.2)
label(isle,'기억의 전당 · 쉼터 로비',0,7.6,HC-8.4,4.6)
// ── 오늘도 추모관 (개인 분양 100석)
// ── 오늘도 추모관 (개인 분양 100석): 고화질 정면 그림 + 뒤쪽 건물 몸체(옆에서 봐도 건물)
const MX=-21,MZ=-1,mh=group(isle,MX,0,MZ);facing(mh,MX,MZ,0,MZ)
const memFront=still(mh,'memorial-hq',9.6,{lift:-.35,data:{isle:2}})
box(mh,0xf3ebe0,0,2.6,-3.8,12.4,5.2,6);box(mh,0x7a5238,0,5.4,-3.8,7,1.4,4.6);box(mh,0xfbf6ee,0,6.1,-4,12.6,.4,5.6)
for(const lx of [-6.5,-3.3,0,3.3,6.5])isleBlocks.push([MX-2,MZ-lx,2.2])
// ── 기억의 나무 심기 (섬 동쪽 숲)
const forestFx=19,forestFz=-1
// ── 별의 언덕 (별 띄우기)
const HX=14,HZ=11,hill=group(isle,HX,0,HZ)
shape(hill,new T.SphereGeometry(5,48,16,0,Math.PI*2,0,Math.PI/2),0x93b98a,0,0,0,1,.34,1)
for(let i=0;i<34;i++){const a=ran()*6.28,r=1.4+ran()*3.3;ball(hill,[0xfff2a8,0xffc6d8,0xd6e6ff][i%3],Math.sin(a)*r,1.7*Math.sqrt(1-(r/5)**2)+.04,Math.cos(a)*r,.12)}
const altar=group(hill,0,1.55,0);altar.scale.setScalar(.62)
shape(altar,new T.CylinderGeometry(3,3.1,.3,64),0xe9dcc6,0,.15,0,1,1,1)
shape(altar,new T.CylinderGeometry(2.2,2.3,.3,64),0xf4ecdf,0,.45,0,1,1,1)
shape(altar,new T.CylinderGeometry(.9,1.2,1.3,32),0xfbf3e3,0,1.25,0,1,1,1)
const orb=put(altar,new T.Mesh(new T.SphereGeometry(.55,32,24),new T.MeshStandardMaterial({color:0xfff4c8,emissive:0xffe2a0,emissiveIntensity:2.4,roughness:.3})),0,2.6,0);orb.userData.noShadow=true
const halo=put(altar,new T.Mesh(new T.TorusGeometry(.95,.035,8,64),new T.MeshStandardMaterial({color:0xffe7a8,emissive:0xffd98a,emissiveIntensity:2})),0,2.6,0);halo.rotation.x=Math.PI/2;halo.userData.noShadow=true
const orbGlow=put(altar,new T.Sprite(new T.SpriteMaterial({map:glowTex,color:0xffe2a0,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false})),0,2.6,0);orbGlow.scale.setScalar(4)
label(hill,'✦ 별의 언덕',0,5,0,3.2,'bb');isleBlocks.push([HX,HZ,4.4])
const STAR_FROM=new T.Vector3(HX,3.2,HZ)
// ── 하늘 우체국
const PX=-14,PZ=11,po=group(isle,PX,0,PZ);facing(po,PX,PZ,0,2)
box(po,0xcfe3f6,0,1.7,0,4.4,3.4,3.4);shape(po,new T.ConeGeometry(3.4,1.8,4),0xfaf4ea,0,4.3,0,1,1,.82).rotation.y=Math.PI/4
box(po,0xf6ead6,0,3.45,1.72,4.6,.3,.1);box(po,0x6f8fc4,0,1.05,1.72,1.2,2.1,.08);for(const s of [-1,1])box(po,0xfff8e6,s*1.45,2,1.72,.9,.9,.08)
pole(po,0x8a8f99,1.9,.5,2.6,.06,1);box(po,0xe2685a,1.9,1.25,2.6,.6,.7,.5);ball(po,0xe2685a,1.9,1.6,2.6,.3,.15,.25);box(po,0x3b2a2a,1.9,1.35,2.86,.36,.05,.02)
for(const [x,y,z,s] of [[-1.2,5.1,0,.55],[-.6,5.3,.2,.7],[.1,5.15,0,.5]])ball(po,0xffffff,x,y,z,s,s*.7,s*.7)
for(const [x,c] of [[-2.6,0xffb7c8],[-2.95,0xbfe0ff],[-2.3,0xfff0a0]]){pole(po,0xdddddd,x,1.6,2.2,.01,3.2);ball(po,c,x,3.35,2.2,.28,.34,.28)}
label(po,'✉ 하늘 우체국',0,6.1,0,3.4,'bb');isleBlocks.push([PX,PZ,2.9])
// ── 꽃 · 기념품 가게
const FX=-16,FZ=-17,fs=group(isle,FX,0,FZ);facing(fs,FX,FZ,-4,-3)
box(fs,0xf7efe0,0,1.5,-.5,4.4,3,2.2);box(fs,0xc58d62,0,.55,.9,4,1.1,.7);box(fs,0xfff8ec,0,1.13,.9,4.1,.06,.8)
for(let i=0;i<8;i++)box(fs,i%2?0xffffff:0xf29bb0,-1.93+i*.55,3.05,1,.55,.1,1.5).rotation.x=.36
box(fs,0xf6ead6,0,3.4,.1,4.6,.22,.3)
for(let i=0;i<6;i++){const x=-2.35+i*.94,c=[0xff9fb5,0xffe28a,0xf7f2ff,0xc9a7ff,0xff8a7a,0xffc2a8][i];pole(fs,0x8fb3c9,x,.28,1.95,.26,.55);for(let k=0;k<6;k++)ball(fs,c,x+(k%3-1)*.15,.7+(k>2?.13:0),1.95+(k%2-.5)*.16,.13)}
for(const x of [-1.2,0,1.2]){ball(fs,0xfff0a0,x,1.35,.75,.12);pole(fs,0xffffff,x,1.25,.75,.08,.2)}
label(fs,'💐 꽃 · 기념품 가게',0,4.5,0,3.8,'bb');isleBlocks.push([FX,FZ,2.8],[...frontOf(FX,FZ,-4,-3,1.9),1.2])
// ── 장소 목록 (순서 = 번호)
isleSpots.push({name:'오늘도 선착장',act:'배 타기',x:0,z:29.2,r:2.2,fn:()=>openFerry()})                                   // 0
isleSpots.push({name:'기억의 전당',act:'로비로 들어가기',x:0,z:3.2,r:2,fn:()=>walkTo(0,HC+6.2,null,'쉼터 로비')})          // 1
registerIsle(mh,2);isleSpots.push({name:'오늘도 추모관',act:'안으로 들어가기',x:-15.4,z:-1,r:2.4,fn:()=>enterHall()})                             // 2
isleSpots.push({name:'',act:'',x:0,z:0,r:0,fn:()=>{}})   // 3 (예전 기억의 나무 심기 자리: 없앰)
registerIsle(hill,4);isleSpots.push({name:'별의 언덕',act:'별 띄우기',...(([x,z])=>({x,z}))(frontOf(HX,HZ,0,0,5.9)),r:2.2,fn:()=>openStar()})   // 4
registerIsle(po,5);isleSpots.push({name:'하늘 우체국',act:'편지 쓰기',...(([x,z])=>({x,z}))(frontOf(PX,PZ,0,2,3.8)),r:2,fn:()=>openPost()})  // 5
registerIsle(fs,6);isleSpots.push({name:'꽃 · 기념품 가게',act:'기념품 고르기',...(([x,z])=>({x,z}))(frontOf(FX,FZ,-4,-3,3.9)),r:2,fn:()=>openShop()}) // 6
const dockIsle=still(isle,'dock-yukjido',6.4,{x:6.8,z:20.2,yaw:-.75,lift:-.25,face:true,data:{isle:7}});isleSites.push(dockIsle.holder);isleBlocks.push([7.2,20.6,3.2])   // 오늘도 선착장 = 섬 매표소
isleSpots.push({name:'오늘도 선착장 매표소',act:'줄 서기',x:3.5,z:17.2,r:1.6,fn:()=>joinQueue(isleQ)})                    // 7
const staffIsle=octo(isle,'staff',1.8,{x:-2.3,z:21.6,yaw:0,kind:'char',data:{isle:0}});isleSites.push(staffIsle.holder);isleBlocks.push([-2.3,21.6,.5])
// 앉는 자리: 소파 2개(TV 보기) · 안마의자 3개
for(const [sx,col] of [[-2.7,0x8fa6c9],[2.7,0xd8a08a]]){const g=sofa(sx,HC-1.6,col);isleBlocks.push([sx-.75,HC-1.5,.75],[sx+.75,HC-1.5,.75])
 const s={kind:'tv',x:sx,z:HC-1.6,seat:.66,yaw:0,cam:-1.82,dx:-1.9,dz:-.9,ox:sx,oz:HC-3.2,g,gx:sx,gz:HC-1.6,msg:'📺 소파에 앉아 오늘도 채널을 보는 중 · 움직이면 일어나요'};sitSpots.push(s)
 registerIsle(g,isleSpots.length);isleSpots.push({name:'소파',act:'앉아서 TV 보기',x:sx,z:HC-3.2,r:1.1,fn:()=>sitDown(s)})}
for(const [i,z] of [[0,HC-3],[1,HC-.6],[2,HC+1.8]]){const x=-8.6,g=mchair(x,z,[0xc98a6a,0x9c8ab8,0x7fa3a0][i]);isleBlocks.push([x,z,.7])
 const s={kind:'massage',x:x+.05,z,seat:.66,yaw:-Math.PI/2,cam:Math.PI/2-.55,dx:1.3,dz:.9,ox:x+1.5,oz:z,g,gx:x,gz:z,msg:'💆 안마의자에서 쉬는 중… 시원해요 · 움직이면 일어나요'};sitSpots.push(s)
 registerIsle(g,isleSpots.length);isleSpots.push({name:'안마의자',act:'앉아서 쉬기',x:x+1.5,z,r:.95,fn:()=>sitDown(s)})}
label(isle,'💆 안마의자',-8.6,3.3,HC-.6,2.6,'bb')
// 쉼터 테이블
for(const z of [HC-2.4,HC+1.4]){const x=8.4;pole(isle,0xd9c4a3,x,.38,z,.08,.76);shape(isle,new T.CylinderGeometry(.75,.75,.07,32),0xfff6ea,x,.78,z,1,1,1);pole(isle,0xf7a8bd,x,.9,z,.08,.18)
 for(const s of [-1,1])pole(isle,0xc9a582,x,.24,z+s*1.05,.28,.48);isleBlocks.push([x,z,1.2])}
label(isle,'☕ 쉼터',8.4,3,HC-.5,2,'bb')

// ═════════ 오늘도 추모관 내부 (봉안 추모함 100곳 · 생애주기별 7구역) ═════════
const memRoom=group(S);memRoom.visible=false;const altarFlames=[];let altarPick=null,altarOfferG=null
const memBlocks=[],memPanels=[]
const SECTIONS=[
 {name:'우리 아이',start:1,cols:5,rows:3,color:0xf7c9d6,ink:'#d46f8f',rels:['아기','아들','딸','우리 아이'],wall:'w',c:5},
 {name:'엄마 아빠',start:16,cols:5,rows:3,color:0xf6d2b0,ink:'#c9773f',rels:['엄마','아빠','어머니','아버지'],wall:'w',c:-5},
 {name:'할머니 할아버지',start:31,cols:5,rows:3,color:0xe6d6b8,ink:'#8f6f40',rels:['할머니','할아버지','외할머니','외할아버지'],wall:'n',c:-9},
 {name:'지인',start:46,cols:5,rows:2,color:0xd9e4c8,ink:'#6f8a4a',rels:['선생님','은사님','이웃','지인'],wall:'n',c:0},
 {name:'친구',start:56,cols:5,rows:3,color:0xcfe6dc,ink:'#3f9a7a',rels:['친구','단짝','연인','동료'],wall:'n',c:9},
 {name:'반려동물',start:71,cols:5,rows:3,color:0xcdd8f4,ink:'#5873c4',rels:['반려견','반려묘','반려동물'],wall:'e',c:-5},
 {name:'반려품',start:86,cols:5,rows:3,color:0xe9cdee,ink:'#9a52a8',rels:['애착인형','애착이불','소중한 물건'],wall:'e',c:5}]
const glassMat=(()=>{const c=document.createElement('canvas');c.width=128;c.height=160;const x=c.getContext('2d');x.fillStyle='rgba(215,232,255,.16)';x.fillRect(0,0,128,160)
 x.fillStyle='rgba(255,255,255,.38)';x.beginPath();x.moveTo(18,0);x.lineTo(44,0);x.lineTo(0,58);x.lineTo(0,24);x.fill()
 x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(70,0);x.lineTo(82,0);x.lineTo(0,108);x.lineTo(0,92);x.fill()
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;x.strokeRect(2,2,124,156)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide})})()
const secOf=n=>SECTIONS.find(s=>n>=s.start&&n<s.start+s.cols*s.rows)
;(()=>{const M=memRoom
 box(M,0xf4ece0,0,-.08,-.25,40.4,.1,29.8)
 box(M,0xe9dccb,0,-.025,2,3.2,.01,23)   // 가운데 길
 box(M,0xf3e9dc,0,3.6,-15.1,40.6,7.2,.3);box(M,0xf3e9dc,-20.15,3.6,-.25,.3,7.2,29.8);box(M,0xf3e9dc,20.15,3.6,-.25,.3,7.2,29.8)
 for(const s of [-1,1])box(M,0xf3e9dc,s*11.6,3.6,14.6,17.4,7.2,.3)
 box(M,0xf3e9dc,0,5.9,14.6,5.8,2.6,.3);box(M,0xd9b47a,0,4.62,14.45,5.8,.14,.2)
 autoDoor(M,{z:14.6,w:2.86,h:4.6,mode:'mem',exit:()=>exitHall()})
 box(M,0xfbf6ee,0,7.3,-.25,40.6,.2,29.8)
 for(let i=-2;i<=2;i++)box(M,0xfff6d8,i*7,7.18,-.25,1.2,.04,26)
 for(const [x,z] of [[0,-6],[-11,4],[11,4]]){const l=new T.PointLight(0xffe2b8,60,0,2);l.position.set(x,6,z);M.add(l)}
 // 헌화대 (가운데)
 box(M,0xfbf3e3,0,.55,-5,4.2,1.1,1.6);box(M,0xd9b47a,0,1.12,-5,4.4,.06,1.8)
 box(M,0xf7efe2,0,2.3,-5.6,2.4,2.3,.16);box(M,0xd9b47a,0,2.3,-5.5,2.1,2,.04)
 label(M,'🕯️ 헌화대',0,4.2,-5.3,2.4)
 for(const x of [-1.6,-1,1,1.6]){pole(M,0xfff7e8,x,1.35,-4.6,.07,.4);altarFlames.push(put(M,new T.Mesh(sphere,new T.MeshBasicMaterial({color:0xb8a27a})),x,1.62,-4.6));altarFlames[altarFlames.length-1].scale.set(.06,.09,.06)}
 for(let k=0;k<11;k++)ball(M,[0xffffff,0xf7c9d6,0xfff0a0][k%3],-.9+k*.18,1.25,-4.4+(k%2)*.12,.12)
 memBlocks.push([-1.3,-5,1.3],[1.3,-5,1.3])
 altarPick=put(M,new T.Mesh(cube,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,1.8,-5);altarPick.scale.set(4.6,3.6,2.2);altarOfferG=group(M);setTimeout(()=>{try{drawAltar()}catch{}},0)
 // 의자
 for(const z of [2.2,4.6,7])for(const s of [-1,1]){const x=s*4.2;box(M,0xc9a582,x,.45,z,4.6,.12,.8);box(M,0xc9a582,x,.9,z+.38,4.6,.8,.1);for(const d of [-2,2])box(M,0x9c7a58,x+d,.22,z,.12,.44,.7);memBlocks.push([x-1.5,z,.75],[x,z,.75],[x+1.5,z,.75])}
 for(const [x,z] of [[-18.6,12.8],[18.6,12.8],[-18.6,-13.6],[18.6,-13.6],[-4.8,-13.8],[4.8,-13.8]]){pole(M,0xd9b47a,x,.35,z,.35,.7);ball(M,0x7fa86a,x,1.1,z,.55);ball(M,0x96bf78,x+.2,1.45,z,.35);memBlocks.push([x,z,.6])}
 // 구역별 추모함 벽
 const CW=1.25,CH=1.58
 for(const S of SECTIONS){const W=S.cols*CW,H=S.rows*CH,y0=.55
  const g=group(M);if(S.wall==='n'){g.position.set(S.c,0,-14.05)}else if(S.wall==='w'){g.position.set(-19.05,0,S.c);g.rotation.y=Math.PI/2}else{g.position.set(19.05,0,S.c);g.rotation.y=-Math.PI/2}
  // 상자 모양 장: 뒤판 · 옆판 · 칸막이(깊이 .6) · 금테 · 칸마다 유리문
  box(g,0xb48a62,0,y0+H/2,-.72,W+.5,H+.5,.3)
  for(const sd of [-1,1])box(g,0xc9a582,sd*(W/2+.15),y0+H/2,-.3,.3,H+.5,.9)
  box(g,0xd9b47a,0,y0+H+.32,-.25,W+.8,.22,1.05);box(g,0xd9b47a,0,y0-.3,-.25,W+.8,.22,1.05)
  for(let c=1;c<S.cols;c++)box(g,0xc9a582,-W/2+c*CW,y0+H/2,-.25,.08,H,.6)
  for(let r=1;r<S.rows;r++)box(g,0xc9a582,0,y0+r*CH,-.25,W,.08,.6)
  for(let c=0;c<=S.cols;c++)box(g,0xd9b47a,-W/2+c*CW,y0+H/2,.07,.07,H+.06,.04)
  for(let r=0;r<=S.rows;r++)box(g,0xd9b47a,0,y0+r*CH,.07,W+.06,.07,.04)
  S.doors=[];for(let r=0;r<S.rows;r++)for(let k=0;k<S.cols;k++){const pw=CW-.12,ph=CH-.12,pv=group(g,-W/2+k*CW+.06,y0+H-(r+.5)*CH,.1)
   put(pv,new T.Mesh(new T.PlaneGeometry(pw,ph),glassMat),pw/2,0,0);ball(pv,0xe8c46a,pw-.12,0,.04,.045);box(pv,0xe8c46a,pw/2,ph/2-.02,.005,pw,.035,.02);box(pv,0xe8c46a,pw/2,-ph/2+.02,.005,pw,.035,.02)
   pv.userData.want=0;S.doors.push(pv)}
  const cv=document.createElement('canvas');cv.width=S.cols*200;cv.height=S.rows*252;const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=R.capabilities.getMaxAnisotropy()
  const face=put(g,new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:tex,toneMapped:false})),0,y0+H/2,-.565);face.userData.sec=S
  box(g,S.color,0,-.015,1.6,W+.4,.01,2.6)
  label(g,(S.name==='반려동물'?'🐾 ':S.name==='반려품'?'🧸 ':'🕯️ ')+S.name,0,y0+H+1.05,.2,3.4)
  g.updateMatrixWorld(true);S.g=g;S.face=face;S.cv=cv;S.tex=tex;S.W=W;S.H=H;memPanels.push(face)
  for(const lx of [-W/2+1,0,W/2-1]){const p=g.localToWorld(new T.Vector3(lx,0,0));memBlocks.push([p.x,p.z,1])}}
})()
memRoom.traverse(o=>{if(o.isMesh)o.userData.noShadow=true})
// 반딧불
const fireN=90,firePos=new Float32Array(fireN*3),fireInfo=[]
for(let i=0;i<fireN;i++){const a=ran()*6.28,r=4+ran()*22;fireInfo.push([Math.sin(a)*r,-6+Math.cos(a)*r,.6+ran()*2.4,ran()*6.28])}
const fireflies=put(isle,new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(firePos,3)),new T.PointsMaterial({map:glowTex,color:0xffe9a0,size:.45,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})),0,0,0);fireflies.frustumCulled=false
// 밤하늘 별 (밤의 마을, 오늘도)
const skyStars=(()=>{const n=1100,p=new Float32Array(n*3);for(let i=0;i<n;i++){const y=.05+ran()*.95,a=ran()*6.28,r=Math.sqrt(1-y*y);p[i*3]=Math.cos(a)*r*78;p[i*3+1]=y*78;p[i*3+2]=Math.sin(a)*r*78}
 const pts=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(p,3)),new T.PointsMaterial({map:glowTex,color:0xffffff,size:.9,transparent:true,depthWrite:false,fog:false,toneMapped:false}));pts.frustumCulled=false;pts.visible=false;sky.add(pts);return pts})()
// 띄운 별들
let stars=[];try{stars=JSON.parse(localStorage.getItem('onuldoStars')||'[]')}catch{}
const hues={gold:0xffe7a0,pink:0xffbfd6,sky:0xbfe2ff},starGroup=group(isle),rising=[]
function starPos(i){const a=i*2.399+.4,r=5+(i*7%16),y=30+(i*5%14);return new T.Vector3(8+Math.sin(a)*r,y,2+Math.cos(a)*r)}   // 전당 지붕보다 훨씬 높은 밤하늘
function nameSprite(s){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 30px sans-serif';x.textAlign='center';x.shadowColor='#ffd98a';x.shadowBlur=12;x.fillStyle='#fff6dc';x.fillText(s,128,42,240);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}));sp.scale.set(2.6,.65,1);return sp}
function spawnStar(i,rise){const d=stars[i],g=group(starGroup)
 const sp=put(g,new T.Sprite(new T.SpriteMaterial({map:glowTex,color:hues[d.color]||hues.gold,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false,toneMapped:false})),0,0,0);sp.scale.setScalar(1.8)
 put(g,nameSprite(d.name),0,-1.9,0).scale.set(4.4,1.1,1);const to=starPos(i)
 if(rise){g.position.copy(STAR_FROM);rising.push({g,to,from:g.position.clone(),t:0})}else g.position.copy(to)}
stars.forEach((_,i)=>spawnStar(i,false))
// ── 내 별 찾기: 내가 띄운 별로 카메라가 올려다보고, 별 둘레에 빛나는 고리를 띄운다 (여러 개면 누를 때마다 다음 별)
const starRing=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.strokeStyle='rgba(255,236,170,.95)';x.lineWidth=10;x.shadowColor='#ffd98a';x.shadowBlur=24;x.beginPath();x.arc(128,128,96,0,7);x.stroke()
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}));sp.visible=false;return sp})()
let starFocus=null,focusI=-1
function findMyStar(){if(!onIsle)return toast('별은 오늘도 섬의 밤하늘에 떠 있어요.');const mine=stars.map((d,i)=>i).filter(i=>stars[i].mine!==false)
 if(!mine.length)return toast('아직 띄운 별이 없어요. 별의 언덕에서 별을 띄워 보세요.');document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 focusI=(focusI+1)%mine.length;const i=mine[focusI],g=starGroup.children[i];if(!g)return;g.add(starRing);starRing.visible=true;starFocus={g,until:clock.elapsedTime+8}
 toast('✦ '+stars[i].name+' 별은 여기 있어요'+(mine.length>1?' ('+(focusI+1)+'/'+mine.length+') · 한 번 더 누르면 다음 별':''),4000)}
function isleTick(dt,t){
 if(starRing.visible){starRing.scale.setScalar(4.2+Math.sin(t*4)*.5);starRing.material.rotation=t*.5;if(!starFocus||t>starFocus.until+6)starRing.visible=false}
 tvTick(dt);if(seated&&seated.kind==='camp'){const fx=-Math.sin(seated.yaw),fz=-Math.cos(seated.yaw),front=(C.position.x-seated.x)*fx+(C.position.z-seated.z)*fz>.3;if(front!==seated.front){seated.front=front;if(front){pos.y=0;avatar.sit('edge',seated.seat,new T.Vector3(fx,0,fz))}else{avatar.sit(null);avatar.side('back');pos.y=-.25}}}
 if(seated&&seated.kind==='massage'){seated.g.position.x=seated.gx+Math.sin(t*42)*.014;pos.y=Math.abs(Math.sin(t*37))*.02}
 orb.position.y=halo.position.y=orbGlow.position.y=2.6+Math.sin(t*1.6)*.12;halo.rotation.z=t*.6
 for(let i=rising.length-1;i>=0;i--){const r=rising[i];r.t+=dt;const k=Math.min(1,r.t/4.5),e=1-Math.pow(1-k,3);r.g.position.lerpVectors(r.from,r.to,e);if(k>=1){rising.splice(i,1);if(r.drop)r.g.removeFromParent()}}
 starGroup.children.forEach((g,i)=>g.children[0].scale.setScalar(3+Math.sin(t*2+i*1.3)*.45))
 for(let i=0;i<fireN;i++){const [x,z,y,ph]=fireInfo[i];firePos[i*3]=x+Math.sin(t*.5+ph)*.6;firePos[i*3+1]=y+Math.sin(t*.9+ph)*.35;firePos[i*3+2]=z+Math.cos(t*.4+ph)*.6}
 fireflies.geometry.attributes.position.needsUpdate=true
}
// 배 (마을로 선착장 ↔ 오늘도)
const ferry=group(S)
ball(ferry,0x9c5b3f,0,.18,0,1.25,.55,3.1);box(ferry,0xf6ead6,0,.62,0,2,.1,4.4);box(ferry,0xfff4e0,0,1.15,1,1.5,1,1.5);box(ferry,0x3f6f78,0,1.72,1,1.75,.14,1.75)
box(ferry,0xffd37b,0,1.2,1.76,.9,.4,.02);pole(ferry,wood,0,2.4,1,.05,1.3);box(ferry,0xf295ab,.3,2.85,1,.55,.32,.02);pole(ferry,wood,0,1,2.1,.04,.6);ball(ferry,0xffda89,0,1.35,2.1,.12)
for(const sd of [-1,1])box(ferry,wood,sd*.98,.8,-.8,.05,.3,3)
const ferryArt=octo(ferry,'ferry',5.4,{data:{site:2,isle:0},yawFn:()=>ferry.rotation.y,parentYaw:()=>ferry.rotation.y,sign:1,lift:-.75,onReady:()=>ferry.children.forEach(c=>{if(c.isMesh)c.visible=false})})

// ═════════ 대화창 ═════════
main.insertAdjacentHTML('beforeend',`<div id="fade"><span>오늘도</span></div>
<dialog id="ferry"><h3 id="ferryTitle">⛴ 배편</h3><p id="ferryNote" class="sub"></p><button type="button" id="ferryClose">닫기</button> <button type="button" id="ferryNow">🎫 바로 발권 (테스트)</button> <button type="button" id="ferryGo">🎫 매표소로 가기</button> <button type="button" id="ferryBoard">⛴ 승선권 내고 타기</button></dialog>
<dialog id="booth"><h3 id="boothTitle">🎫 매표소</h3><p id="boothNote" class="sub"></p><input id="passName" maxlength="12" placeholder="탑승객 이름 (별명) 예: 보리 누나"><canvas id="passCanvas" width="720" height="340"></canvas><p id="boothMsg" class="sub"></p><button type="button" id="boothClose">닫기</button> <button type="button" id="boothSave">🖼 이미지로 저장</button> <button type="button" id="boothGo">⛴ 배 타러 가기</button> <button type="button" id="boothBuy">🎫 발권하기</button></dialog>
<dialog id="seats"><h3 id="seatsTitle">🕯️ 오늘도 추모관</h3><p id="seatsSub" class="sub"></p><div id="seatGrid" hidden></div><div id="seatPane"></div><button type="button" id="seatsClose">닫기</button></dialog>
<dialog id="shop"><h3>💐 꽃 · 기념품 가게</h3><p class="sub">추모관 내 자리에 놓을 꽃과 기념품을 골라 보세요. 고른 물건은 가방에 들어가요.</p><div id="shopItems"></div><p id="shopMsg" class="sub"></p><button type="button" id="shopClose">닫기</button></dialog>
<dialog id="post"><h3>✉ 하늘 우체국</h3><p class="sub">보고 싶은 존재에게 편지를 쓰면, 1시간 뒤 하늘에서 답장이 와요. 편지는 하루에 한 통만 보낼 수 있어요.</p><form id="postForm"><input id="postFrom" maxlength="10" placeholder="보내는 이 (이름이나 별명, 예: 삼순이)" required><input id="postTo" maxlength="12" placeholder="받는 이 (예: 보리, 할머니)" required><select id="postType"><option value="기타">소중한 존재</option><option value="pet">반려견</option><option value="cat">반려묘</option><option value="parent">엄마 · 아빠</option><option value="grand">할머니 · 할아버지</option><option value="child">우리 아이</option><option value="friend">친구 · 지인</option><option value="thing">애착 물건</option></select><textarea id="postText" maxlength="400" placeholder="하고 싶은 말을 적어 주세요" required></textarea><p id="postMsg" class="sub"></p><button type="button" id="postClose">닫기</button> <button type="button" id="postBox">📬 편지함</button> <button id="postSend">하늘로 보내기</button></form></dialog>
<dialog id="cut4"><h3>📸 보리네컷 · 무료 사진관</h3><p id="cutMsg" class="sub"></p><div class="cutWrap"><canvas id="cutCanvas"></canvas><video id="cutVideo" playsinline muted hidden></video><div id="cutFlash" hidden></div></div><input id="cutMemo" maxlength="18" placeholder="귀여운 한 줄 메모 (예: 보리랑 첫 데이트 ♡)"><p class="cutLbl">컷 모양</p><div id="cutLayouts"><button type="button" data-l="strip">▯ 세로 4칸</button><button type="button" data-l="grid">⊞ 가로 2 × 세로 2</button></div><p class="cutLbl">배경 색</p><div id="cutColors" class="swatches"></div><div class="cutBtns"><button type="button" id="cutChar">🐶 캐릭터로 찍기</button><button type="button" id="cutCam">🤳 내 카메라로 찍기</button><button type="button" id="cutSave">💾 저장하기</button><button type="button" id="cutShare">📤 공유하기</button></div><button type="button" id="cutClose">닫기</button></dialog>
<dialog id="prodDlg"><img id="prodImg" alt=""><h3 id="prodName"></h3><p id="prodPrice"></p><button type="button" id="prodClose">닫기</button> <button type="button" id="prodGo">🟢 네이버 스토어에서 보기</button></dialog>
<dialog id="store"><div class="shopTop"><h3>🛍 BORI &amp; NYANG SHOP</h3><p class="sub">어서 오세요! 보리와 냥이 굿즈를 구경해 보세요. 상품을 누르면 네이버 스토어 상품 페이지가 새 창으로 열려요.</p></div><div id="shopShelf"></div><p id="storeMsg" class="sub"></p><button type="button" id="storeClose">닫기</button> <button type="button" id="storeGo">🟢 스토어 전체 보기</button></dialog>
<dialog id="mailbox"><h3>📬 편지함</h3><p class="sub">하늘로 보낸 편지와 하늘에서 온 답장이에요.</p><ul id="mailList"></ul><button type="button" id="mailClose">닫기</button></dialog>
<dialog id="wallet"><h3>🎫 내 승선권</h3><ul id="walletList"></ul><button type="button" id="walletClose">닫기</button></dialog>
<div id="toast" hidden></div><nav id="isleRoute"><button class="mapNav">🌏 지도</button><button class="donNav">💝 후원하기</button><button hidden data-i="1">🏛 기억의 전당</button><button hidden data-i="2">🕯️ 오늘도 추모관</button><button hidden data-i="4">✦ 별의 언덕</button><button hidden data-i="5">✉ 하늘 우체국</button><button hidden data-i="6">💐 꽃 · 기념품</button><button hidden data-i="7">🎫 매표소</button><button hidden data-i="0">⛴ 선착장</button></nav>
<dialog id="star"><h3>✦ 별의 언덕</h3><p class="sub">이름을 적으면 오늘도의 밤하늘에 별이 하나 떠올라요. 별은 직접 내리기 전까지 계속 빛나요.</p><form id="starForm"><input id="starName" maxlength="10" placeholder="별이 될 이름 (예: 보리)" required><input id="starNote" maxlength="40" placeholder="별에게 남기는 한 줄"><div class="hues"><label><input type="radio" name="hue" value="gold" checked>금빛</label><label><input type="radio" name="hue" value="pink">분홍</label><label><input type="radio" name="hue" value="sky">하늘</label></div><p id="starMsg" class="sub"></p><ul id="myStars"></ul><button type="button" id="starClose">닫기</button> <button type="button" id="starFind">🔭 내 별 찾기</button> <button id="starSave">별 띄우기</button></form></dialog>`)

// ═════════ 상태 · 낮과 밤 ═════════
let mode='park',inside=false,onIsle=false,target=null,goal=null,pos=hero.position,held=new Set(),timer,near=-1,isleNear=-1,voyage=null,inHall=false,inShop=false,queued=null,seated=null,gazeUntil=0,skyGaze=0,stuck=0
const params=new URLSearchParams(location.search)
const isDay=()=>{const f=params.get('time');if(f==='day')return true;if(f==='night')return false;const h=new Date().getHours();return h>=6&&h<19}
const v3=h=>new T.Vector3(((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255)
const LOOK={day:{top:0x5c99e6,mid:0x9ecdf2,hor:0xffe6c7,fog:0xffe8d0,fogD:.009,hemi:[0xeaf3ff,0xd9c99a,1.7],sun:[0xffe4bf,2.7],glow:0,stars:false},
 night:{top:0x0b1330,mid:0x1d2a55,hor:0x46457a,fog:0x2d3560,fogD:.012,hemi:[0x8796d6,0x2e3a3c,1.05],sun:[0xb9ccff,1.1],glow:1.6,stars:true},
 isle:{top:0x0d1236,mid:0x2a2f6a,hor:0x8a6b9a,fog:0x3a3a6e,fogD:.011,hemi:[0x9aa6ff,0x3c3d55,1.3],sun:[0xc8d4ff,1.3],glow:2,stars:true}}
let lookName=''
canvas.style.filter='saturate(1.28) contrast(1.07)'   // 🎨 색감을 좀 더 쨍하게
function applyLook(n){if(n===lookName)return;lookName=n;const L=LOOK[n]
 skyU.top.value=v3(L.top);skyU.mid.value=v3(L.mid);skyU.hor.value=v3(L.hor)
 S.fog.color.setHex(L.fog);S.fog.density=L.fogD;S.background.setHex(L.fog)
 hemi.color.setHex(L.hemi[0]);hemi.groundColor.setHex(L.hemi[1]);hemi.intensity=L.hemi[2];sun.color.setHex(L.sun[0]);sun.intensity=L.sun[1]
 for(const c of [0xffda89,0xffd37b,0xffd373,0xffc44d])if(materials[c]){materials[c].emissive.setHex(c);materials[c].emissiveIntensity=L.glow}
 skyStars.visible=L.stars}
setInterval(()=>{if(mode==='park')applyLook(isDay()?'day':'night')},60000)
let gazeOn=false;const gazeLabel=()=>gazeBtn.textContent=gazeOn?'⬇ 바닥 보기':'☁ 하늘 보기';const gazeBtn=document.createElement('button');gazeBtn.textContent='하늘 보기';gazeBtn.hidden=true;q('talk').before(gazeBtn);const findBtn=document.createElement('button');findBtn.textContent='🔭 내 별 찾기';findBtn.hidden=true;q('talk').before(findBtn);findBtn.onclick=()=>findMyStar();gazeBtn.onclick=()=>{gazeOn=!gazeOn;gazeLabel()}
const destinations=[[0,3.6],[-21.8,0],[2.4,-21.6],[6.4,-17.4],[-15.4,15.4]],actions=['소망 달기','입장하기','배 타기','줄 서기','구경하기'],placeNames=['소망나무','추억미술관','오늘도 선착장','마을로 선착장 매표소','보리와냥이 샵']
sites.push(shopB.holder)
sites.push(ferryArt.holder)
function setMode(m,spawn){try{if(!spawn&&(m==='mem'||m==='shop'||m==='room')){camYaw=0;camPitch=0}camD=50}catch{}
 mode=m;inside=m==='room';onIsle=m==='isle';inHall=m==='mem';memRoom.visible=inHall;inShop=m==='shop';try{shopRoom.visible=inShop}catch{};try{musicFor(m)}catch{}
 reels.show(inside);room.visible=inside;park.visible=m==='park';isle.visible=onIsle;ferry.visible=!inside&&!inHall&&!inShop
 target=null;goal=null;held.clear()
 const sp=spawn||(inside?[0,6,0]:inShop?[0,4.4,0]:inHall?[0,4.6,0]:onIsle?[0,29.4,0]:[0,20,0])
 pos.set(sp[0],0,sp[1]);hero.rotation.y=sp[2];dog.position.set(pos.x+.86,0,pos.z+.2)
 q('home').textContent=inside?'마을로':inShop?'샵 나가기':inHall?'추모관 나가기':onIsle?'⛴ 선착장으로':'마을 입구'
 q('route').style.display=m==='park'?'grid':'none';q('isleRoute').style.display=onIsle?'grid':'none';leaveQueue();standUp();gazeOn=false;gazeLabel();gazeBtn.hidden=!(onIsle||m==='park');findBtn.hidden=!onIsle;q('home').hidden=m==='park'
 applyLook(onIsle?'isle':inside||inHall||inShop?'day':isDay()?'day':'night')
 if(onIsle)ferry.position.set(4.4,0,29.5);else ferry.position.set(0,0,pierZ1-2.6);ferry.rotation.set(0,Math.PI,0)
}
setMode('park')
q('home').onclick=()=>{if(voyage)return;if(inHall)return exitHall();if(inShop)return exitShop();if(inside)setMode('park',[-14.2,0,-Math.PI/2]);else if(onIsle)isleVisit(0);else setMode('park')}
q('classic').onclick=()=>location.href='classic.html'

// ═════════ 걷기 · 길찾기 (건물을 누르면 그 앞까지 걸어가서 들어간다) ═════════
function firstHit(ax,az,bx,bz,circ){let best=null,bu=2
 const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz;if(L2<.01)return null
 for(const [cx,cz,r] of circ){let u=((cx-ax)*dx+(cz-az)*dz)/L2;if(u<=.02||u>=.98)continue
  const px=ax+u*dx,pz=az+u*dz,d=Math.hypot(px-cx,pz-cz),Rr=r+.6
  if(d<Rr&&u<bu){bu=u;let nx=px-cx,nz=pz-cz,n=Math.hypot(nx,nz);if(n<1e-3){nx=-dz;nz=dx;n=Math.hypot(nx,nz)}best=[cx+nx/n*(Rr+.3),cz+nz/n*(Rr+.3)]}}
 return best}
function plan(x,z){
 const circ=inShop?shopBlocks:inHall?memBlocks:onIsle?isleBlocks:inside?roomBlocks:[...blocks,...rects.map(([a,b,c,d])=>[(a+b)/2,(c+d)/2,Math.hypot(b-a,d-c)/2])]
 const pts=[];let ax=pos.x,az=pos.z
    // 오늘도: 기억의 전당 기둥 사이로 바로 드나들 수 있어요 (기둥만 피해서 걸어요)
 pts.push([x,z]);const out=[]
 for(const [bx,bz] of pts){let guard=0
  while(guard++<3){const hit=firstHit(ax,az,bx,bz,circ);if(!hit)break;out.push(hit);ax=hit[0];az=hit[1]}
  out.push([bx,bz]);ax=bx;az=bz}
 let head=null,cur=null;for(const [px,pz] of out){const v=new T.Vector3(px,0,pz);if(!head)head=v;else cur.next=v;cur=v}return head}
function walkTo(x,z,fn,label){held.clear();leaveQueue();standUp();if(Math.hypot(pos.x-x,pos.z-z)<.4){target=null;goal=null;fn&&fn();return}target=plan(x,z);goal={x,z,fn,label};stuck=0}
function arrive(id){if(id===0){try{start.click()}catch{}}else if(id===1)setMode('room');else if(id===3)joinQueue(mainQ);else if(id===4)enterShop();else openFerry()}
function visit(id){if(voyage)return;if(id===3)return joinQueue(mainQ);const [x,z]=destinations[id];walkTo(x,z,()=>arrive(id),placeNames[id])}
function isleVisit(i){if(voyage)return;const sp=isleSpots[i];walkTo(sp.x,sp.z,sp.fn,sp.name)}
function isleWalk(x,z){return Math.hypot(x,z+6)<28.3||Math.abs(x)<1.05&&z>20&&z<31.2}
Array.from(q('route').children).forEach((b,i)=>b.onclick=()=>b.classList.contains('donNav')?openDonate():b.classList.contains('mapNav')?openMap():visit(i))
;(()=>{const r=q('route'),b=r.children[2];b.hidden=false;b.textContent='⛴ 선착장 바로가기';r.insertBefore(b,r.querySelector('.donNav'))})()
Array.from(q('isleRoute').children).forEach(b=>b.onclick=()=>{if(b.classList.contains('mapNav'))return openMap();if(b.classList.contains('donNav'))return openDonate();const i=+b.dataset.i;i===7?joinQueue(isleQ):isleVisit(i)})
function interact(){if(voyage)return
 if(seated)return standUp()
 if(inShop&&Math.hypot(pos.x-BX,pos.z-BZ-2)<2.2)return openCut()
 if(inShop){let b=-2,bd=1.6;PRODUCTS.forEach((p,i)=>{if(p.front){const d=Math.hypot(pos.x-p.front[0],pos.z-p.front[1]);if(d<bd){bd=d;b=i}}});return b>-2?openProd(b):toast('진열대의 상품을 누르면 그 앞까지 걸어가요.')}
 if(inHall){if(Math.hypot(pos.x,pos.z+3.4)<2)return openAltar();for(let n=1;n<=100;n++){const [x,z]=nicheFront(n);if(Math.hypot(pos.x-x,pos.z-z)<1.3)return openNiche(n)}return toast('벽의 추모함을 누르면 그 앞까지 걸어가요.')}
 if(inside)return edit(Math.max(0,names.findIndex((_,i)=>!read(i).pic)))
 if(onIsle)return isleNear>=0?isleSpots[isleNear].fn():isleVisit(1)
 if(mode==='park'&&playG){const pc=playG.getWorldPosition(new T.Vector3());if(Math.hypot(pos.x-pc.x,pos.z-pc.z)<4.2){const sp=playG.localToWorld(new T.Vector3(2.8,0,2.2)),s0=playG.localToWorld(new T.Vector3(-.7,0,-1.7)),s1=playG.localToWorld(new T.Vector3(.7,0,-1.7)),ds=[Math.hypot(pos.x-s0.x,pos.z-s0.z),Math.hypot(pos.x-s1.x,pos.z-s1.z),Math.hypot(pos.x-sp.x,pos.z-sp.z)],m=ds.indexOf(Math.min(...ds));return playVisit(['swing0','swing1','slide'][m])}}
 if(near===0)return start.click()
 if(near>=0)arrive(near);else visit(0)}
q('action').onclick=interact
let modal=()=>!!document.querySelector('dialog[open]')
// ── 오늘의 상황: 머리 위에 따라다니는 한 줄 (깔끔한 흰 글씨)
const STATUS_EX=['오늘 첫 출근','보리 산책 다녀옴','오늘은 그냥 쉬는 날','엄마 보러 가는 길','오늘 이사함','생일이에요','강아지 입양한 날','시험 끝난 날','오랜만에 오늘도 온 날','보고 싶어서 왔어요','퇴근길','오늘 많이 웃음']
function statusSprite(text,scale=1){const c=document.createElement('canvas'),x=c.getContext('2d'),F='600 44px "Pretendard","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif'
 x.font=F;const words=text.split(' '),lines=[];let cur=''
 for(const w of words){const t=cur?cur+' '+w:w;if(x.measureText(t).width>360&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);lines.splice(3)
 const W=Math.min(400,Math.max(...lines.map(l=>x.measureText(l).width)))+40,H=lines.length*56+24;c.width=W;c.height=H
 x.font=F;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(20,16,30,.75)';x.shadowBlur=10;x.shadowOffsetY=2;x.fillStyle='#ffffff'
 lines.forEach((l,i)=>{x.fillText(l,W/2,12+28+i*56,W-20);x.fillText(l,W/2,12+28+i*56,W-20)})
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy()
 const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));sp.renderOrder=20;sp.center.set(.5,0);sp.scale.set(W/170*scale,H/170*scale,1);return sp}
let myStatus=null,myStatusText=''
function setStatus(text){if(myStatus){S.remove(myStatus);myStatus.material.map.dispose();myStatus=null}myStatusText=text;try{localStorage.setItem('todayStatus',JSON.stringify({text,day:new Date().toDateString()}))}catch{}if(text){myStatus=statusSprite(text);S.add(myStatus)}}
try{const v=JSON.parse(localStorage.getItem('todayStatus')||'null');if(v&&v.day===new Date().toDateString()&&v.text)setStatus(v.text)}catch{}
q('talk').textContent='💬 오늘의 상황'
q('talk').onclick=()=>{q('words').value=myStatusText;const ex=document.querySelector('#say .statusEx');ex.replaceChildren();for(const t of STATUS_EX.slice().sort(()=>Math.random()-.5).slice(0,5)){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>q('words').value=t;ex.append(b)}q('say').showModal()}
q('statusOff').onclick=()=>{q('words').value='';q('say').close()}
q('say').onclose=()=>{const v=q('words').value.trim();if(v!==myStatusText)setStatus(v)}
window.onkeydown=e=>{if(modal()||e.repeat||voyage)return;held.add(e.code);if(e.code==='Enter'){e.preventDefault();q('talk').click()}if(e.code==='KeyE')interact()}
window.onkeyup=e=>held.delete(e.code);window.onblur=()=>held.clear()
let ray=new T.Raycaster(),zoom=innerWidth<innerHeight?9.6:10.2   // 세로 화면(휴대폰)은 예전보다 4%쯤 가깝게 시작
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom+e.deltaY*(e.ctrlKey?.03:.008),ZMIN,ZMAX)},{passive:false})
// 📱 두 손가락으로 벌리고 오므려 확대·축소 (휴대폰 · 터치스크린)
const ZMIN=5,ZMAX=17,touchP=new Map();let pinchD=0
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;touchP.set(e.pointerId,[e.clientX,e.clientY]);if(touchP.size===2){const [a,b]=[...touchP.values()];pinchD=Math.hypot(a[0]-b[0],a[1]-b[1])}})
addEventListener('pointermove',e=>{if(!touchP.has(e.pointerId))return;touchP.set(e.pointerId,[e.clientX,e.clientY]);if(touchP.size===2){const [a,b]=[...touchP.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinchD)zoom=T.MathUtils.clamp(zoom*(pinchD/d),ZMIN,ZMAX);pinchD=d;dragged=true;dragX=null}})
const touchEnd=e=>{touchP.delete(e.pointerId);if(touchP.size<2)pinchD=0};addEventListener('pointerup',touchEnd);addEventListener('pointercancel',touchEnd)
let tPinch=0;const tDist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)
canvas.addEventListener('touchstart',e=>{if(e.touches.length===2){tPinch=tDist(e.touches);dragged=true;dragX=null}},{passive:true})
canvas.addEventListener('touchmove',e=>{if(e.touches.length===2){e.preventDefault();const d=tDist(e.touches);if(tPinch)zoom=T.MathUtils.clamp(zoom*(tPinch/d),ZMIN,ZMAX);tPinch=d;dragged=true;dragX=null}},{passive:false})
canvas.addEventListener('touchend',e=>{if(e.touches.length<2)tPinch=0},{passive:true})
let camYaw=0,camPitch=0,camD=10,dragX=null,dragY=null,dragged=false
const camRay=new T.Raycaster(),camWant=new T.Vector3(),camHead=new T.Vector3(),camDir=new T.Vector3(),camLook=new T.Vector3(),occCache={}
const smallOcc={}
function occluders(){if(voyage)return [];if(occCache[mode])return occCache[mode];const g=mode==='park'?park:mode==='isle'?isle:mode==='room'?room:mode==='shop'?shopRoom:memRoom,list=[],small=[],low=[],lowBox=[],bb=new T.Box3()
 g.traverse(o=>{if(!o.isMesh||o.userData.noOcc)return;const m=o.material;if(!m||Array.isArray(m)||m.transparent)return;bb.setFromObject(o)
  const r=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2,x=(bb.min.x+bb.max.x)/2,z=(bb.min.z+bb.max.z)/2
  if(bb.max.y-bb.min.y<.6||bb.max.y<1.7){if(r<1)low.push({o,x,z});if(bb.max.y>.25&&mode!=='park')lowBox.push(bb.clone().expandByScalar(.25));return}
  if(r<1.6&&mode!=='room')small.push({objs:[o],x,z,r,hid:false});else list.push(o)})
 for(const l of low){const p=small.find(s=>Math.hypot(s.x-l.x,s.z-l.z)<.35);if(p)p.objs.push(l.o)}   // 기둥 받침·머리도 기둥과 함께
 smallOcc[mode]=small;lowBoxes[mode]=lowBox;return occCache[mode]=list}
const lowBoxes={}
// 기둥·가는 장식처럼 작은 것이 시야(카메라→캐릭터 쪽)를 가리면 잠깐 숨긴다 (지나가면 다시 보임)
function hideSmall(){const L=smallOcc[mode];if(!L)return;const cx=C.position.x,cz=C.position.z,hx=pos.x,hz=pos.z,dx=hx-cx,dz=hz-cz,l2=dx*dx+dz*dz||1
 for(const s of L){const u=((s.x-cx)*dx+(s.z-cz)*dz)/l2,uc=Math.max(0,Math.min(1,u)),seg=Math.hypot(s.x-cx-uc*dx,s.z-cz-uc*dz),near=Math.hypot(s.x-cx,s.z-cz)
  const hide=(u>-.05&&u<.97&&seg<s.r+1.3)||near<s.r+3;if(hide!==s.hid){s.hid=hide;for(const o of s.objs)o.visible=!hide}}}
canvas.addEventListener('pointerdown',e=>{dragX=e.clientX;dragY=e.clientY;dragged=false})
addEventListener('pointermove',e=>{if(dragX===null||!e.buttons)return;const dx=e.clientX-dragX,dy=e.clientY-dragY;if(Math.abs(dx)>2||Math.abs(dy)>2){if(!dragged&&Math.hypot(dx,dy)<6)return;dragged=true;camYaw-=dx*.0075;camPitch=T.MathUtils.clamp(camPitch+dy*.006,-.75,.95);dragX=e.clientX;dragY=e.clientY}})
addEventListener('pointerup',()=>{dragX=null})
canvas.onclick=e=>{if(dragged){dragged=false;return}if(voyage)return
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},C)
 if(mode==='park'){
  const pp=ray.intersectObjects(playPicks,false)[0];if(pp)return playVisit(pp.object.userData.play)
  const hit=ray.intersectObjects(pickable,false)[0]
  const atTree=Math.hypot(pos.x,pos.z)<6.5   // 소망나무 바로 앞에 서 있을 때만 나무를 눌러 열 수 있다
  if(hit){const sl=hit.object.userData.slot;if(atTree){start.click();choose(sl)}else walkTo(destinations[0][0],destinations[0][1],()=>{start.click();choose(sl)},'소망나무');return}
  const site=ray.intersectObjects(sites.filter(o=>o.visible),true)[0]
  if(site&&site.object.userData.site===0){if(atTree)start.click();else walkTo(destinations[0][0],destinations[0][1],()=>start.click(),'소망나무');return}
  if(site&&site.object.userData.site==='memo'){const w=memoG.localToWorld(new T.Vector3(0,0,4.2));return walkTo(w.x,w.z,()=>openMemo(),'메모 보드')}
  if(site&&site.object.userData.site==='ad')return openAd(site.object.userData.adI)
  else if(site&&site.object.userData.site!==undefined&&site.object.userData.site<destinations.length)return visit(site.object.userData.site)
 }
 if(inside){let hit=ray.intersectObjects([...hits,...reels.surfaces],false)[0];if(hit){let item=hit.object.userData;return item.reel===undefined?edit(item.index):reels.open(item.reel)}}
 if(inShop){const hit=ray.intersectObjects(shopPicks,false)[0];if(hit)return visitProd(hit.object.userData.prod)}
 if(inHall){if(altarPick&&ray.intersectObject(altarPick,false)[0])return walkTo(0,-3.3,()=>openAltar(),'헌화대');const hit=ray.intersectObjects(memPanels,false)[0];if(hit&&hit.uv)return visitNiche(nicheAt(hit.object,hit.uv))}
 if(onIsle){const hit=ray.intersectObjects(isleSites,true)[0];if(hit&&hit.object.userData.isle!==undefined)return isleVisit(hit.object.userData.isle)}
 let v=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());if(!v)return
 if(inside){v.x=T.MathUtils.clamp(v.x,-24.2,24.2);v.z=T.MathUtils.clamp(v.z,-2.2,Math.abs(v.x)<2?12.9:12)}
 else if(inHall){v.x=T.MathUtils.clamp(v.x,-18.6,18.6);v.z=T.MathUtils.clamp(v.z,-12.8,13.2)}
 else if(inShop){v.x=T.MathUtils.clamp(v.x,-9.3,9.3);v.z=T.MathUtils.clamp(v.z,-5.3,11)}
 else if(onIsle){if(!isleWalk(v.x,v.z)){const dx=v.x,dz=v.z+6,d=Math.hypot(dx,dz)||1;v.x=dx/d*27.5;v.z=-6+dz/d*27.5}}
 else if(!(Math.abs(v.x)<1.05&&v.z<SEA_Z+2&&v.z>pierZ1+.6)){const l=Math.hypot(v.x,v.z);if(l>R_WALK){v.x*=R_WALK/l;v.z*=R_WALK/l}}
 leaveQueue();standUp();goal=null;target=plan(v.x,v.z)}

// ═════════ 배편 · 오늘도 대화창 ═════════
// ═════════ 승선권 · 매표소 (09:00~18:00 판매 · 산 승선권은 언제든 사용) ═════════
const ALL_DAY=true   // 하루 종일 발권 · 직원 상주 (false로 바꾸면 09:00~18:00만)
function staffShift(){const f=params.get('time'),h=new Date().getHours(),on=ALL_DAY||(f==='day'?true:f==='night'?false:h>=9&&h<18);staffMain.holder.visible=on}   // 선착장 직원: 09:00~18:00만 근무
staffShift();setInterval(staffShift,6e4)
const TEST_OPEN=false   // 정식 오픈: 오늘도행 승선권은 09:00~18:00만 판매 (마을로 돌아오는 표는 언제든)
const saleOpen=()=>{if(TEST_OPEN||ALL_DAY)return true;const f=params.get('time');if(f==='day')return true;if(f==='night')return false;const h=new Date().getHours();return h>=9&&h<18}
const TKEY={isle:'onuldoTicket',park:'onuldoReturn'}
const VALID=3*864e5,rawTk=d=>{try{return JSON.parse(localStorage.getItem(TKEY[d])||'null')}catch{return null}}
const getTk=d=>{const t=rawTk(d);return t&&Date.now()-t.at<VALID?t:null},expiredTk=d=>{const t=rawTk(d);return!!t&&Date.now()-t.at>=VALID}
const fmtT=ms=>new Date(ms).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})
function leftT(t){const m=Math.max(0,t.at+VALID-Date.now())/6e4,d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?d+'일 '+h+'시간':h?h+'시간 '+Math.floor(m%60)+'분':Math.ceil(m)+'분'}
const tkDir=()=>onIsle?'park':'isle'
function onTop(e){const d=[...document.querySelectorAll('dialog[open]')].pop();(d||document.body).append(e);if(d)d.addEventListener('close',()=>{if(e.parentElement===d)document.body.append(e)},{once:true})}
function toast(msg,ms=2800){const el=q('toast');onTop(el);el.textContent=msg;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,ms)}
// 오늘도 → 마을로 페리 티켓 (그림 위에 그때그때 정보를 적는다)
const retImg=new Image();retImg.src='assets/ticket-return.png';const goImg=new Image();goImg.src='assets/ticket-go.png'
const SHIP='보리냥 1호',seatOf=tk=>tk?(tk.seat||'B-'+String((tk.no||1)*7%40+1).padStart(2,'0')):''
function drawReturn(cv,tk,open,img=retImg,ink='#173a7a',soft='#8aa0c8'){const k=.5,W=1915*k,H=821*k;cv.width=W;cv.height=H;const c=cv.getContext('2d');c.clearRect(0,0,W,H);c.drawImage(img,0,0,W,H)
 const d=tk?new Date(tk.at):null,p2=n=>String(n).padStart(2,'0'),date=d?d.getFullYear()+'.'+p2(d.getMonth()+1)+'.'+p2(d.getDate()):'발권 후 표시',time=d?p2(d.getHours())+':'+p2(d.getMinutes()):'—',seat=tk?seatOf(tk):'—'
 const F=(w,sz)=>w+' '+Math.round(sz*k)+'px "Pretendard","Malgun Gothic",sans-serif'
 c.fillStyle=tk?ink:soft;c.textAlign='left';c.font=F(800,36)
 c.fillText(date,172*k,684*k);c.fillText(time,598*k,684*k);c.fillText(seat,890*k,684*k);c.fillText(SHIP,1168*k,684*k,190*k)
 c.textAlign='right';c.font=F(800,34);c.fillText(date,1862*k,322*k);c.fillText(time,1862*k,388*k);c.fillText(seat,1862*k,452*k)
 c.textAlign='left';c.font=F(700,26);c.fillStyle=ink;c.fillText(tk?'탑승객  '+(tk.name||'보고 싶은 마음을 가진 분')+'   ·   유효  '+fmtT(tk.at+VALID)+'까지':'탑승객 · 유효기간은 발권 후 표시돼요',572*k,752*k,800*k)
 if(!tk){c.save();c.translate(760*k,360*k);c.rotate(-.1);c.strokeStyle=c.fillStyle=open?'#2f9a5a':'#c45a5a';c.lineWidth=7*k;c.strokeRect(-230*k,-62*k,460*k,124*k);c.textAlign='center';c.font=F(900,52);c.fillText(open?'발권 가능':'매표 마감',0,0);c.font=F(700,28);c.fillText(ALL_DAY?'하루 종일 발권':'판매 09:00 ~ 18:00',0,44*k);c.restore()}}
function drawPass(dir,tk,open,cv=q('passCanvas')){if(dir==='park'&&retImg.complete&&retImg.naturalWidth)return drawReturn(cv,tk,open);if(dir==='isle'&&goImg.complete&&goImg.naturalWidth)return drawReturn(cv,tk,open,goImg,'#3a1f7a','#a596cf');cv.width=720;cv.height=340;const c=cv.getContext('2d'),W=720,H=340,toI=dir==='isle',ink=toI?'#3b3a78':'#b5762a'
 c.clearRect(0,0,W,H);c.fillStyle='#fffaf1';c.beginPath();c.roundRect(4,4,W-8,H-8,26);c.fill();c.strokeStyle='#ead9c0';c.lineWidth=3;c.stroke()
 c.save();c.beginPath();c.roundRect(4,4,W-8,H-8,26);c.clip();c.fillStyle=ink;c.fillRect(0,0,W,64);c.restore()
 c.fillStyle='#fff6dc';c.font='bold 24px sans-serif';c.textAlign='left';c.fillText('ONEULDO ISLAND · BOARDING PASS',30,42)
 c.setLineDash([8,8]);c.strokeStyle='#d8c4a6';c.beginPath();c.moveTo(528,76);c.lineTo(528,H-16);c.stroke();c.setLineDash([])
 const kv=(k,v,x,y,big)=>{c.fillStyle='#a08c78';c.font='18px sans-serif';c.fillText(k,x,y);c.fillStyle='#4a3428';c.font=(big?'bold 34px':'bold 21px')+' sans-serif';c.fillText(v,x,y+(big?40:30),big?220:470)}
 kv('출발지',toI?'우리의 일상':'오늘도(島)',30,104,1);kv('목적지',toI?'오늘도(島)':'우리의 일상',290,104,1)
 c.fillStyle=ink;c.font='bold 30px sans-serif';c.fillText('→',236,146)
 kv('탑승객',tk?(tk.name||'보고 싶은 마음을 가진 분'):(q('passName').value.trim()||'별명을 적어 주세요'),30,196);kv('발권',tk?fmtT(tk.at):'—',30,262);kv('유효기간',tk?fmtT(tk.at+VALID)+'까지':'발권 후 3일',250,262)
 c.textAlign='center';c.fillStyle=ink;c.font='54px sans-serif';c.fillText('⛴',622,150);c.font='bold 18px sans-serif';c.fillText(tk?'No. '+String(tk.no||1).padStart(5,'0'):'발권 전',622,190)
 c.fillStyle='#8a7462';c.font='16px sans-serif';c.fillText(toI?'오늘도, 만나러 갑니다.':'오늘도, 또 만나러 올게요.',622,262)
 if(!tk){c.save();c.translate(360,190);c.rotate(-.12);c.strokeStyle=open?'#6aa07a':'#c45a5a';c.fillStyle=open?'#6aa07a':'#c45a5a';c.lineWidth=5;c.strokeRect(-150,-40,300,80);c.font='bold 30px sans-serif';c.fillText(open?'발권 가능':'매표 마감',0,-2);c.font='bold 18px sans-serif';c.fillText(ALL_DAY?'하루 종일 발권':'판매 09:00 ~ 18:00',0,28);c.restore()}}
const canSell=dir=>dir!=='isle'||saleOpen()   // 오늘도에서 마을로 돌아오는 표는 밤에도 판매 (섬에 갇히지 않게)
function openBooth(){const dir=tkDir(),tk=getTk(dir),open=canSell(dir)
 q('boothTitle').textContent=dir==='isle'?'🎫 마을로 선착장 매표소':'🎫 오늘도 선착장 매표소'
 q('boothNote').textContent=tk?'승선권을 이미 가지고 있어요. 언제든 선착장에서 배를 탈 수 있어요.'
  :open?(dir==='isle'?'어서 오세요! 오늘은 누구를 만나러 가시나요?':'오늘도 잘 다녀가셨나요? 마을로 돌아가는 승선권이에요.')
  :'지금은 매표 시간이 아니에요. 승선권은 09:00~18:00에만 살 수 있어요. 미리 사 둔 승선권이 있으면 밤에도 배를 탈 수 있어요.'
 if(tk)q('boothNote').textContent='승선권을 가지고 있어요. '+fmtT(tk.at+VALID)+'까지 ('+leftT(tk)+' 남음) 언제든 배를 탈 수 있어요.'
 else if(open)q('boothNote').textContent+=' 승선권은 💎 '+TK_COST+' 크레딧이고, 발권 후 3일 안에 타야 해요.'+(TEST_OPEN?' (테스트 기간이라 지금은 언제든 발권돼요)':'')
 q('boothMsg').textContent='';q('boothBuy').hidden=!!tk||!open;q('boothSave').hidden=q('boothGo').hidden=!tk
 q('passName').hidden=!!tk||!open;if(!q('passName').value)try{q('passName').value=localStorage.getItem('onuldoNick')||''}catch{}
 drawPass(dir,tk,open);q('booth').showModal()}
q('passName').oninput=()=>drawPass(tkDir(),null,canSell(tkDir()))
const TK_COST=2
q('boothBuy').onclick=()=>{const dir=tkDir();if(!canSell(dir)||getTk(dir))return
 const freeBack=dir!=='isle'&&credits()<TK_COST   // 크레딧이 모자라도 집(마을)으로 가는 표는 무료로
 if(credits()<TK_COST&&!freeBack){q('boothMsg').textContent='💎 크레딧이 부족해요. 승선권은 💎 '+TK_COST+' 크레딧이에요. (지금 '+credits()+')';return}
 const name=q('passName').value.trim();if(!name){q('boothMsg').textContent='탑승객 이름(별명)을 적어 주세요.';q('passName').focus();return}
 let no=1;try{no=(+localStorage.getItem('onuldoPassNo')||0)+1;localStorage.setItem('onuldoPassNo',no);localStorage.setItem('onuldoNick',name);localStorage.setItem(TKEY[dir],JSON.stringify({at:Date.now(),no,name,seat:'B-'+String(no*7%40+1).padStart(2,'0')}))}catch{}
 if(!freeBack)addCredits(-TK_COST);openBooth();q('boothMsg').textContent=freeBack?'🎫 마을로 가는 승선권을 무료로 드렸어요. 선착장으로 가서 배에 오르세요.':'🎫 발권 완료! (💎 -'+TK_COST+') 이제 선착장으로 가서 배에 오르세요.'}
const savePass=cv=>cv.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='오늘도-승선권.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})
q('boothSave').onclick=()=>savePass(q('passCanvas'))
q('boothGo').onclick=()=>{q('booth').close();onIsle?isleVisit(0):visit(2)}
q('boothClose').onclick=()=>q('booth').close()
q('booth').onclose=()=>{for(const Q of [mainQ,isleQ])if(Q.members[0]==='H'){Q.members.shift();Q.opened=false;Q.serve=0;queued=null;target=plan(...Q.aside)}}
function openWallet(){const L=q('walletList');L.replaceChildren();let any=false
 for(const dir of ['isle','park']){const t=getTk(dir),ex=expiredTk(dir);if(!t&&!ex)continue;any=true
  const cv=Object.assign(document.createElement('canvas'),{width:720,height:340});drawPass(dir,t||rawTk(dir),false,cv)
  const info=document.createElement('p');info.className='sub';info.textContent=t?'✅ 사용 가능 · '+leftT(t)+' 남음':'⌛ 유효기간이 지난 승선권이에요'
  const sv=document.createElement('button');sv.type='button';sv.textContent='🖼 이미지로 저장';sv.onclick=()=>savePass(cv)
  const li=document.createElement('li');if(!t)li.className='expired';li.append(cv,info,sv);L.append(li)}
 if(!any){const li=document.createElement('li');li.className='sub';li.textContent='아직 가진 승선권이 없어요. 선착장 매표소에서 발권해 주세요. ('+(ALL_DAY?'하루 종일 발권':'판매 09:00~18:00')+' · 발권 후 3일간 유효)';L.append(li)}
 q('wallet').showModal()}
q('walletClose').onclick=()=>q('wallet').close()
const walletBtn=document.createElement('button');walletBtn.textContent='🎫 내 승선권';q('talk').before(walletBtn);walletBtn.onclick=openWallet
function openFerry(){const dir=tkDir(),tk=getTk(dir)
 q('ferryTitle').textContent=tk?(dir==='isle'?'⛴ 오늘도행 배편':'⛴ 마을행 배편'):'🎫 승선권이 없어요'
 q('ferryNote').textContent=tk?(tk.name||'탑승객')+'님, 승선권을 확인했어요. ('+fmtT(tk.at+VALID)+'까지 유효) 배에 오르면 승선권은 회수돼요.':expiredTk(dir)?'승선권 유효기간(발권 후 3일)이 지났어요. 매표소에서 티켓을 다시 발권하고 오세요! (판매 09:00~18:00)':'매표소에서 티켓을 발권하고 오세요! (판매 09:00~18:00)'
 q('ferryBoard').hidden=!tk;q('ferryGo').hidden=!!tk;q('ferryNow').hidden=!!tk||!TEST_OPEN;q('ferry').showModal()}
q('ferryNow').onclick=()=>{q('ferry').close();openBooth()}
q('ferryClose').onclick=()=>q('ferry').close()
q('ferryGo').onclick=()=>{q('ferry').close();joinQueue(onIsle?isleQ:mainQ)}
q('ferryBoard').onclick=()=>{const dir=tkDir();if(!getTk(dir))return;try{localStorage.removeItem(TKEY[dir])}catch{}q('ferry').close();startVoyage(dir)}

// ── 매표소 앞 줄 서기 (사람들이 줄을 서고, 한 명씩 표를 사서 배로 간다)
const npcFiles=[['boy',0xffffff],['hero',0xffe9f0],['boy',0xe9f1ff],['hero',0xfff6dd]]
const NPC_STATUS=['오늘도 엄마 만나러 가요','보리 보러 가는 길','오랜만에 휴가','첫 월급 받은 날','할머니 생신이라서','그냥 보고 싶어서','오늘 졸업했어요','꽃 사 가는 중','이사하고 첫 주말','강아지 기일이에요']
let npcN=0
function npc(parent,[file,tint]){const holder=group(parent),o={holder,tex:{},mesh:null,dir:new T.Vector3(0,0,-1)};holder.visible=false;const st=statusSprite(NPC_STATUS[(npcN++*3)%NPC_STATUS.length],.8);st.position.y=2.15;holder.add(st)
 for(const side of ['front','back'])octoLoader.load('assets/'+file+'-'+side+'.png',t=>{t.colorSpace=T.SRGBColorSpace;o.tex[side]=t
  if(!o.mesh){const H=1.85,w=H*t.image.width/t.image.height;o.mesh=put(holder,new T.Mesh(new T.PlaneGeometry(w,H).translate(0,H/2,0),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.3,toneMapped:false,color:tint})),0,0,0)}},undefined,()=>{})
 return o}
const QUEUE_NPC=false   // true로 바꾸면 매표소 앞에 줄 선 손님(가짜 캐릭터)이 다시 생겨요
function makeQueue(parent,slots,aside,exit,entry,count){const Q={parent,slots,aside,exit,entry,members:[],leaving:[],waiting:[],serve:0,opened:false}
 if(!QUEUE_NPC)count=0
 for(let i=0;i<count;i++){const n=npc(parent,npcFiles[i%npcFiles.length]);n.holder.position.set(slots[i][0],0,slots[i][1]);n.holder.visible=true;Q.members.push(n)}
 if(QUEUE_NPC){const spare=npc(parent,npcFiles[count%npcFiles.length]);Q.waiting.push({n:spare,at:3})}return Q}
const mainQ=makeQueue(park,Array.from({length:6},(_,i)=>[6.4,-21.1+i*1.15]),[3.6,-20.4],[[2.8,-20.6],[0,-25.8]],[[13,-10],[8.5,-14]],3)
const isleQ=makeQueue(isle,Array.from({length:6},(_,i)=>[3.5,20.6-i*1.15]),[1.4,18.2],[[1.2,21.4],[0,28.6]],[[7,6],[4.2,12]],2)
function joinQueue(Q){if(voyage)return;if(TEST_OPEN||(Q===mainQ&&!saleOpen())){leaveQueue();standUp();return walkTo(Q.aside[0],Q.aside[1],()=>openBooth(),'매표소')}   // 테스트 기간: 줄 서지 않고 바로 발권 (TEST_OPEN=false 면 줄 서기)
 if(queued===Q)return toast('이미 줄을 서 있어요. 조금만 기다려 주세요.');leaveQueue();standUp()
 const i=Math.min(Q.members.length,Q.slots.length-1),[x,z]=Q.slots[i];walkTo(x,z,()=>{if(queued)return;Q.members.push('H');queued=Q;Q.heroSlot=-1},'매표소 줄')}
function leaveQueue(){if(!queued)return;const Q=queued;queued=null;const i=Q.members.indexOf('H');if(i>=0)Q.members.splice(i,1);Q.opened=false}
function stepTo(o,[x,z],dt){const p=o.holder.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<.05){p.y=0;return true}const s=Math.min(d,dt*1.9);p.x+=dx/d*s;p.z+=dz/d*s;o.dir.set(dx/d,0,dz/d);p.y=Math.abs(Math.sin(performance.now()/90))*.04;return false}
function npcView(o){if(!o.mesh)return;o.holder.getWorldPosition(_wp);const cx=C.position.x-_wp.x,cz=C.position.z-_wp.z;o.holder.rotation.y=Math.atan2(cx,cz)
 const side=cx*o.dir.x+cz*o.dir.z>0?'front':'back';if(o.tex[side]&&o.mesh.material.map!==o.tex[side])o.mesh.material.map=o.tex[side]}
function queueTick(Q,dt){if(!((Q.parent===park&&mode==='park')||(Q.parent===isle&&onIsle)))return
 Q.members.forEach((m,i)=>{const s=Q.slots[Math.min(i,Q.slots.length-1)]
  if(m==='H'){if(!modal()&&(Q.heroSlot!==i||(!target&&Math.hypot(pos.x-s[0],pos.z-s[1])>.3))){Q.heroSlot=i;target=new T.Vector3(s[0],0,s[1]);target.next=null}return}
  stepTo(m,s,dt);if(i===0&&Math.hypot(m.holder.position.x-s[0],m.holder.position.z-s[1])<.1)m.dir.set(Q.slots[0][0]-Q.slots[1][0],0,Q.slots[0][1]-Q.slots[1][1]).normalize();npcView(m)})
 const f=Q.members[0],s0=Q.slots[0]
 if(f==='H'){if(!Q.opened&&!modal()&&Math.hypot(pos.x-s0[0],pos.z-s0[1])<.6){Q.opened=true;target=null;openBooth()}}
 else if(f&&Math.hypot(f.holder.position.x-s0[0],f.holder.position.z-s0[1])<.1){Q.serve+=dt;if(Q.serve>(TEST_OPEN?1.6:2.8)){Q.serve=0;Q.members.shift();f.path=Q.exit.slice();Q.leaving.push(f)}}
 else Q.serve=0
 for(let i=Q.leaving.length-1;i>=0;i--){const n=Q.leaving[i];if(stepTo(n,n.path[0],dt))n.path.shift();npcView(n);if(!n.path.length){Q.leaving.splice(i,1);if(n.joining){n.joining=false;Q.members.push(n)}else{n.holder.visible=false;Q.waiting.push({n,at:5+Math.random()*5})}}}
 for(let i=Q.waiting.length-1;i>=0;i--){const w=Q.waiting[i];w.at-=dt;if(w.at>0)continue
  if(Q.members.length>=Q.slots.length-1){w.at=3;continue}
  Q.waiting.splice(i,1);w.n.holder.position.set(Q.entry[0][0],0,Q.entry[0][1]);w.n.holder.visible=true;w.n.path=Q.entry.slice(1);Q.leaving.push(Object.assign(w.n,{joining:true}))}
}

// ── 앉기 (소파 · 안마의자)
function sitDown(s){leaveQueue();standUp();seated=s;target=null;goal=null;held.clear();pos.set(s.x,0,s.z);hero.rotation.y=s.yaw;if(s.cam!==undefined)camYaw=s.cam
 if(s.kind==='camp'){s.front=false;avatar.sit(null);avatar.side('back');pos.y=-.25;chairSee(s.g,true)}else avatar.sit('edge',s.seat,new T.Vector3(-Math.sin(s.yaw),0,-Math.cos(s.yaw)));dog.position.set(s.x+(s.dx||0),0,s.z+(s.dz||0));toast(s.msg,3200)}
const GROUND=['cross','hug','lounge','lean'];let groundI=0
function groundSit(){if(voyage||inside)return
 if(seated&&seated.kind==='ground'){groundI=(groundI+1)%GROUND.length;avatar.sit(GROUND[groundI]);return}
 leaveQueue();standUp();target=null;goal=null;held.clear();pos.y=0
 seated={kind:'ground',x:pos.x,z:pos.z,ox:pos.x,oz:pos.z,msg:'🧘 앉아서 쉬는 중 · 앉기를 또 누르면 자세가 바뀌어요 · 움직이면 일어나요'};avatar.sit(GROUND[groundI]);toast(seated.msg,3200)}
function standUp(){if(!seated)return;const s=seated;seated=null;if(s.kind==='camp')chairSee(s.g,false);if(s.onEnd)s.onEnd();if(s.g)s.g.position.set(s.gx,0,s.gz);pos.set(s.ox,0,s.oz);avatar.sit(null)}
// 놀이터: 그네 타기 · 미끄럼틀 타기
const _pw=new T.Vector3()
function playVisit(what){if(what==='story'||what==='donors'){const b=BOARD;return walkTo(b.x,b.z+2.2,()=>what==='story'?openStory(true):openDonors(),'마을 게시판')}if(!playG)return;playG.updateMatrixWorld(true)
 if(what==='balloon'){const f=playG.localToWorld(new T.Vector3(-2.9,0,5.3));return walkTo(f.x,f.z,()=>openBalloon(),'풍선 가게')}
 if(what==='slide'){const a=playG.localToWorld(new T.Vector3(2.8,0,.0));return walkTo(a.x,a.z,()=>rideSlide(),'미끄럼틀')}
 const i=what==='swing1'?1:0,f=playG.localToWorld(new T.Vector3(i?.7:-.7,0,-.4));walkTo(f.x,f.z,()=>rideSwing(i),'그네')}
function playCredit(what){setTimeout(()=>{if(dayCount('boriCrPlay',3))addCredits(2,what+' (하루 최대 6)');else toast('🎠 오늘 놀이터 크레딧은 다 받았어요. (하루 최대 💎 6)',2600)},1400)}
function rideSwing(i){leaveQueue();standUp();playCredit('그네 타기');const sw=swings[i];playG.updateMatrixWorld(true);const off=playG.localToWorld(new T.Vector3(i?.7:-.7,0,-.3)),fw=playG.localToWorld(new T.Vector3(0,0,1)).sub(playG.getWorldPosition(new T.Vector3())).normalize()
 seated={kind:'swing',ox:off.x,oz:off.z,x:off.x,z:off.z,msg:'🎠 그네 타는 중… 신나요! · 움직이면 내려요',t0:clock.elapsedTime,
  tick(dt,t){const k=Math.min(1,(t-this.t0)/2.5);sw.pv.rotation.x=Math.sin((t-this.t0)*2.3)*.62*k;sw.seat.getWorldPosition(_pw);pos.set(_pw.x,_pw.y+.03,_pw.z);dog.position.set(off.x+fw.z*1.2,0,off.z-fw.x*1.2)},
  onEnd(){sw.pv.rotation.x=0}}
 target=null;goal=null;held.clear();hero.rotation.y=Math.atan2(-fw.x,-fw.z);avatar.sit('edge',.0,fw.clone());toast(seated.msg,2600)}
function rideSlide(){leaveQueue();standUp();playCredit('미끄럼틀 타기');playG.updateMatrixWorld(true);const top=playG.localToWorld(new T.Vector3(2.8,1.86,1.15)),bot=playG.localToWorld(new T.Vector3(2.8,.08,3.75)),end=playG.localToWorld(new T.Vector3(2.8,0,4.6)),dir=bot.clone().sub(top).setY(0).normalize()
 seated={kind:'slide',ox:end.x,oz:end.z,msg:'🛝 슝~ 미끄럼틀!',t0:clock.elapsedTime,
  tick(dt,t){const e=t-this.t0;if(e<.7){pos.copy(top);return}const k=Math.min(1,(e-.7)/1.1),q2=k*k;pos.lerpVectors(top,bot,q2);if(k>=1){if(e>2.3){standUp();toast('🛝 한 번 더 타려면 미끄럼틀을 눌러요',2200)}}}}
 target=null;goal=null;held.clear();hero.rotation.y=Math.atan2(-dir.x,-dir.z);avatar.sit('lean');toast(seated.msg,1800)}
const sitBtn=document.createElement('button');sitBtn.textContent='🧘 앉기';q('talk').before(sitBtn);sitBtn.onclick=groundSit

// ── 오늘도 채널 (로비 TV): 추모관 자리 · 별 이름이 차례로 나온다
let tvI=-1,tvT=0;const tvPics={}
function tvSlides(){const out=[{t:'오늘도 채널',s:'세상 어딘가, 우리가 영원히 함께하는 섬'},{t:'오늘도, 만나러 갑니다.',s:'편히 앉아 쉬어 가세요'}]
 for(const [n,d] of Object.entries(seatData))out.push({t:d.name,s:[d.rel,d.note].filter(Boolean).join(' · '),pic:d.pic,k:'s'+n})
 stars.slice(-6).forEach(d=>out.push({t:'✦ '+d.name,s:'별의 언덕에 떠 있는 별'}));return out}
function drawTV(sl){const c=tvC.getContext('2d'),g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#232a5e');g.addColorStop(1,'#8a6b9a');c.fillStyle=g;c.fillRect(0,0,960,540)
 c.fillStyle='#fff6dc88';for(let i=0;i<40;i++)c.fillRect((i*137)%960,(i*71)%300,3,3)
 const img=sl.pic&&(tvPics[sl.k]||(tvPics[sl.k]=Object.assign(new Image(),{src:sl.pic,onload:()=>{if(tvCur===sl)drawTV(sl)}})))
 let tx=480;if(img&&img.complete&&img.naturalWidth){const r=Math.min(330/img.naturalWidth,330/img.naturalHeight),w=img.naturalWidth*r,h=img.naturalHeight*r;c.fillStyle='#fffaf1';c.fillRect(90-12,105-12,w+24,h+24);c.drawImage(img,90,105,w,h);tx=90+w+(870-90-w)/2}
 c.textAlign='center';c.fillStyle='#fff6dc';c.font='bold 64px sans-serif';c.fillText(sl.t,tx,260,img?500:860);c.fillStyle='#e6dcff';c.font='30px sans-serif';c.fillText(sl.s||'',tx,320,img?500:860)
 c.fillStyle='#ffffffaa';c.font='bold 24px sans-serif';c.textAlign='left';c.fillText('📺 오늘도 채널',28,46);tvTex.needsUpdate=true;tvCur=sl}
let tvCur=null
function tvTick(dt){try{if(tvOnAir(dt))return}catch{}tvT+=dt;if(tvI<0||tvT>5){tvT=0;const L=tvSlides();tvI=(tvI+1)%L.length;drawTV(L[tvI])}}

// ═════════ 오늘도 추모관 · 개인 분양 100석 ═════════
const RELS=['아기','어린 시절 친구','친구 · 연인','엄마','아빠','할머니','할아버지','반려견','반려묘','애착 물건','그 밖의 소중한 존재']
const ITEMS=[['flower','🌷','꽃다발'],['wreath','💐','하얀 화환'],['candle','🕯️','추모 촛불'],['frame','🖼️','미니 액자'],['ribbon','🎀','리본'],['doll','🧸','작은 인형'],['letter','💌','손편지'],['mobile','⭐','별 모빌']]
const SNACK_CATS=[['🐾 댕냥 간식',[['bone','🦴','개뼈다귀'],['jerky','🥩','소고기 육포'],['meat','🍖','닭다리 간식'],['fish','🐟','생선 간식'],['chu','🍡','츄르 경단'],['sweetpotato','🍠','고구마 말랭이'],['carrot','🥕','당근 스틱'],['milk','🥛','댕댕 우유']]],
 ['🍰 디저트',[['cookie','🍪','버터 쿠키'],['cake','🍰','조각 케이크'],['bday','🎂','생일 케이크'],['cupcake','🧁','컵케이크'],['donut','🍩','도넛'],['pudding','🍮','푸딩'],['icecream','🍦','아이스크림'],['choco','🍫','초콜릿'],['candy','🍬','사탕'],['lolli','🍭','막대사탕'],['croissant','🥐','크루아상'],['rice','🍙','주먹밥']]],
 ['🍓 과일',[['strawberry','🍓','딸기'],['grape','🍇','포도'],['chamoe','🍈','참외'],['watermelon','🍉','수박'],['apple','🍎','사과'],['tangerine','🍊','귤'],['banana','🍌','바나나'],['peach','🍑','복숭아'],['cherry','🍒','체리'],['pineapple','🍍','파인애플'],['kiwi','🥝','키위'],['blueberry','🫐','블루베리'],['pear','🍐','배']]],
 ['🥤 음료',[['juice','🧃','주스'],['coffee','☕','커피'],['tea','🍵','녹차'],['bubble','🧋','버블티']]]]
const SNACKS=SNACK_CATS.flatMap(([,l])=>l),ALL_ITEMS=[...ITEMS,...SNACKS]
const itemOf=id=>ALL_ITEMS.find(i=>i[0]===id)||['','✦','기념품']
let seatData={},inv={};try{seatData=JSON.parse(localStorage.getItem('onuldoSeats')||'null')||{};inv=JSON.parse(localStorage.getItem('onuldoItems')||'{}')}catch{}
// 예전 '생애주기별 방'에 올렸던 기억은 추모관 자리로 옮겨 준다
try{if(!localStorage.getItem('onuldoSeats')){const old=JSON.parse(localStorage.getItem('onuldoHalls')||'{}'),hn=['아기','어린 시절 친구','친구 · 연인','엄마','아빠','할머니','할아버지','반려견','애착 물건'];let n=1;for(const [k,arr] of Object.entries(old))for(const d of arr||[])if(n<=100)seatData[n++]={name:d.name,rel:d.rel||hn[k]||'',note:d.note||'',pic:d.pic||'',items:[],at:Date.now()}}}catch{}
const LEASE=30*864e5,leaseEnd=d=>d.at+LEASE
function pruneSeats(){let ch=false;for(const [n,d] of Object.entries(seatData))if(Date.now()>=leaseEnd(d)){delete seatData[n];ch=true;setTimeout(()=>toast('🕯️ '+n+'번 추모함의 1달 운영 기간이 끝나 다음 분께 넘어갔어요.',5000),2500)}if(ch)saveSeats()}
const mySeat=()=>Number(Object.keys(seatData).find(k=>seatData[k].mine!==false)||0)
const BGS=[['cream','#fff6e2','#f1e2c8'],['blossom','#ffe9ef','#f7c9d6'],['sky','#e8f2ff','#bcd6f4'],['mint','#e8f7ef','#bfe3cf'],['lilac','#f3ebff','#d6c6f2'],['night','#2b3266','#4b3f7a'],['sunset','#ffe3c8','#f6b5a6']]
const bgOf=d=>BGS.find(b=>b[0]===d.bg)||BGS[0]
let doorOpen=false
const saveSeats=()=>{try{netNicheSoon()}catch{}try{localStorage.setItem('onuldoSeats',JSON.stringify(seatData));return true}catch{return false}}
const saveInv=()=>{try{localStorage.setItem('onuldoItems',JSON.stringify(inv))}catch{}updateCarry()}
// 산 기념품은 캐릭터가 손에 들고 다닌다 (추모함에 놓으면 손에서 사라짐)
const carryC=document.createElement('canvas');carryC.width=carryC.height=128;const carryTex=new T.CanvasTexture(carryC);carryTex.colorSpace=T.SRGBColorSpace
const carry=new T.Sprite(new T.SpriteMaterial({map:carryTex,transparent:true,depthWrite:false,toneMapped:false}));carry.scale.setScalar(.62);carry.visible=false;S.add(carry)
let carryId='',lastBought=''
function updateCarry(){const id=inv[lastBought]>0?lastBought:''
 if(id!==carryId){carryId=id;const x=carryC.getContext('2d');x.clearRect(0,0,128,128);if(id){x.font='96px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(itemOf(id)[1],64,70)}carryTex.needsUpdate=true}
 const n=ALL_ITEMS.reduce((a,[k])=>a+(inv[k]||0),0);carry.userData.n=n}
async function shrinkPic(fl){const img=await createImageBitmap(fl),c=document.createElement('canvas'),r=Math.min(1,360/Math.max(img.width,img.height));c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}
let seatPicP=null
let seatSel=0,seatPic='';setTimeout(()=>{pruneSeats();updateCarry();try{const g=JSON.parse(localStorage.starGarden||'{}'),m=seatData[mySeat()];if(m&&!m.pic&&g.pic){m.pic=g.pic;if(!saveSeats())m.pic='';drawPanels()}}catch{}},0)
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e}
function renderSeats(){drawPanels();const g=q('seatGrid');g.replaceChildren()
 for(let n=1;n<=100;n++){const d=seatData[n],b=el('button',{type:'button',className:(d?'mine':'')+(n===seatSel?' sel':''),textContent:d?'🕯':n,title:d?n+'번 · '+d.name:n+'번 · 분양 가능'});b.onclick=()=>{seatSel=n;renderSeats()};g.append(b)}
 const P=q('seatPane');P.replaceChildren();const used=Object.keys(seatData).length
 if(!seatSel){P.append(el('p',{className:'sub',textContent:'분양된 자리 '+used+' / 100 · 자리를 눌러 이름과 사진을 올려 주세요.'}));return}
 const d=seatData[seatSel]
 if(!d&&mySeat()){P.append(el('b',{textContent:seatSel+'번 추모함 · 비어 있어요'}),el('p',{className:'sub',textContent:'추모함은 한 사람당 1곳만 분양받을 수 있어요. 지금 분양받은 추모함은 '+mySeat()+'번이에요.'}));const go=el('button',{type:'button',textContent:'🕯️ 내 추모함('+mySeat()+'번)으로 가기'});go.onclick=()=>{q('seats').close();visitNiche(mySeat())};P.append(go);return}
 if(!d){seatPic='';const f=el('form');const nm=el('input',{maxLength:14,placeholder:'이름 (예: 우리 엄마, 보리)',required:true}),rel=el('select'),nt=el('textarea',{maxLength:120,placeholder:'전하고 싶은 한마디'}),pic=el('input',{type:'file',accept:'image/*'}),msg=el('p',{className:'sub'}),agree=el('input',{type:'checkbox'});
  ((secOf(seatSel)||{}).rels||RELS).forEach(r=>rel.append(el('option',{value:r,textContent:r})))
  pic.onchange=()=>{const fl=pic.files[0];if(!fl)return;msg.textContent='사진을 준비하는 중…';seatPicP=shrinkPic(fl).then(u=>{seatPic=u;msg.textContent='📷 사진이 준비됐어요.'}).catch(()=>{msg.textContent='이 사진은 열 수 없어요.'})}
  f.append(el('b',{textContent:seatSel+'번 추모함 · 분양받기'}),el('p',{className:'sub',textContent:'기다리는 다음 분을 위해 추모함은 분양일부터 1달간 운영돼요. 1달이 지나면 자동으로 비워져 다음 분께 넘어가요. (한 사람당 1곳)'}),nm,rel,nt,el('label',{className:'pick'},'사진 (선택)',pic),el('label',{className:'agree'},agree,' 사진을 넣으면 이 추모함에만 쓰여요. 언제든 직접 비울 수 있어요.'),msg,el('button',{textContent:'🕯️ 이 추모함 분양받기'}))
  f.onsubmit=async e=>{e.preventDefault();const name=nm.value.trim();if(!name)return;if(seatPicP){await seatPicP;seatPicP=null}if(seatPic&&!agree.checked){msg.textContent='☑️ 사진을 넣으려면 사진 사용 안내에 동의해 주세요.';return}if(mySeat())return;seatData[seatSel]={name,rel:rel.value,note:nt.value.trim(),pic:seatPic,items:[],bg:'cream',at:Date.now()};doorOpen=true
   if(!saveSeats()){delete seatData[seatSel];msg.textContent='저장 공간이 부족해요. 사진 없이 다시 올려 주세요.';return}toast('🕯️ '+name+'님의 추모함이 생겼어요.');q('seatsSub').textContent='소중한 이름이 머무는 추모함이에요.';renderSeats()}
  P.append(f);return}
 const left=Math.ceil((leaseEnd(d)-Date.now())/864e5),[,b1,b2]=bgOf(d),S=secOf(seatSel)
 const nb=el('div',{className:'nicheBox'+(doorOpen?' open':'')});nb.style.background='linear-gradient('+b1+','+b2+')'
 const inner=el('div',{className:'nicheIn'});if(d.pic)inner.append(el('img',{src:d.pic,alt:''}));else inner.append(el('div',{className:'nichePh',textContent:S&&S.name==='반려동물'?'🐾':S&&S.name==='반려품'?'🧸':'🕯️'}))
 inner.append(el('div',{className:'plate',textContent:d.name}))
 const shelf=el('div',{className:'shelf'});(d.items||[]).forEach((id,i)=>{const it=el('button',{type:'button',className:'deco',textContent:itemOf(id)[1],title:doorOpen?itemOf(id)[2]+' 빼기':itemOf(id)[2]});it.onclick=()=>{if(!doorOpen)return;d.items.splice(i,1);inv[id]=(inv[id]||0)+1;saveInv();saveSeats();renderSeats()};shelf.append(it)});inner.append(shelf)
 nb.append(inner,el('div',{className:'glass l'}),el('div',{className:'glass r'}));P.append(nb)
 P.append(el('p',{className:'sub',textContent:(d.rel?d.rel+' · ':'')+(d.note||'')}),el('p',{className:'lease',textContent:'🗓 운영 기간: '+new Date(leaseEnd(d)).toLocaleDateString('ko-KR',{month:'long',day:'numeric'})+'까지 (D-'+left+') · 기다리는 다음 분을 위해 추모함은 1달간 운영돼요.'}))
 if(d.mine===false){P.append(el('p',{className:'sub',textContent:'🕯️ 다른 분이 소중히 모신 추모함이에요. 조용히 마음만 전해 주세요.'}));return}
 const row=el('div',{className:'seatRow'})
 const door=el('button',{type:'button',textContent:doorOpen?'🔒 유리문 닫기':'🔓 유리문 열고 꾸미기'});door.onclick=()=>{doorOpen=!doorOpen;renderSeats()};row.append(door)
 if(doorOpen){
  const pf=el('input',{type:'file',accept:'image/*'}),pm=el('span',{className:'sub'});pf.onchange=async()=>{const fl=pf.files[0];if(!fl)return;pm.textContent='사진을 넣는 중…';try{const old=d.pic;d.pic=await shrinkPic(fl);if(!saveSeats()){d.pic=old;pm.textContent='저장 공간이 부족해요. 더 작은 사진으로 해 주세요.';return}renderSeats()}catch{pm.textContent='이 사진은 열 수 없어요.'}}
  P.append(el('div',{className:'seatRow'},el('label',{className:'pick'},d.pic?'📷 사진 바꾸기':'📷 사진 넣기',pf),pm),el('p',{className:'sub',textContent:'넣은 사진은 이 추모함에만 쓰여요. 아래 「추모함 비우기」로 언제든 직접 지울 수 있어요.'}))
  const sw=el('div',{className:'swatches'});BGS.forEach(([id,c1,c2])=>{const b=el('button',{type:'button',className:d.bg===id?'on':'',title:'배경'});b.style.background='linear-gradient('+c1+','+c2+')';b.onclick=()=>{d.bg=id;saveSeats();renderSeats()};sw.append(b)});P.append(el('p',{className:'sub',textContent:'배경 색을 고르고, 기념품을 놓아 나만의 추모함을 꾸며 보세요. 놓인 장식을 누르면 다시 뺄 수 있어요.'}),sw)
  const have=ALL_ITEMS.filter(([id])=>inv[id]>0)
  if(have.length){const sel=el('select');have.forEach(([id,e,n])=>sel.append(el('option',{value:id,textContent:e+' '+n+' ('+inv[id]+')'})))
   const put1=el('button',{type:'button',textContent:'장식 놓기'});put1.onclick=()=>{const id=sel.value;if(!(inv[id]>0))return;(d.items=d.items||[]).push(id);if(d.items.length>8){const o=d.items.shift();inv[o]=(inv[o]||0)+1}inv[id]--;saveInv();saveSeats();renderSeats()};row.append(sel,put1)}
  else row.append(el('span',{className:'sub',textContent:'💐 꽃 · 기념품 가게나 🍪 샵 안 간식 코너에서 골라 오면 가방에서 꺼내 여기에 놓을 수 있어요.'}))}
 const opn=d.open!==false,dt=el('button',{type:'button',textContent:opn?'🚪 문 닫기':'🚪 문 열기'});dt.onclick=()=>{d.open=!opn;saveSeats();renderSeats();toast(d.open?'🚪 추모함 문을 열었어요. 모두가 볼 수 있어요.':'🚪 추모함 문을 닫았어요.',2600)};row.append(dt)
 const del=el('button',{type:'button',className:'quiet',textContent:'추모함 비우기'});del.onclick=()=>{if(!confirm(d.name+'님의 추모함을 비울까요? 올린 사진과 글, 장식이 모두 지워져요.'))return;for(const id of d.items||[])inv[id]=(inv[id]||0)+1;saveInv();delete seatData[seatSel];saveSeats();doorOpen=false;renderSeats()};row.append(del);P.append(row)}
function openSeats(){mySeat()?openNiche(mySeat()):enterHall()}
q('seatsClose').onclick=()=>q('seats').close()

// ═════════ 꽃 · 기념품 가게 ═════════
function renderShop(){const g=q('shopItems');g.replaceChildren()
 for(const [id,e,n] of ITEMS){const pr=ITEM_PRICE[id]||1,b=el('button',{type:'button'},el('span',{className:'emo',textContent:e}),el('b',{textContent:n}),el('small',{textContent:'💎 '+pr+' · 가지고 있음 '+(inv[id]||0)}));b.onclick=()=>{if(credits()<pr){q('shopMsg').textContent='💎 크레딧이 부족해요. ('+n+' '+pr+'개 필요 · 지금 '+credits()+') 댓글, 보리네컷, 소망 카드로 모을 수 있어요.';return}addCredits(-pr);inv[id]=(inv[id]||0)+1;saveInv();renderShop();q('shopMsg').textContent=e+' '+n+'을(를) 가방에 넣었어요! (💎 -'+pr+') 오늘도 추모관의 내 추모함에 놓아 주세요.'};g.append(b)}}
const ITEM_PRICE={flower:2,wreath:3,candle:1,frame:2,ribbon:1,doll:2,letter:1,mobile:2}
function openShop(){q('shopMsg').textContent='';renderShop();q('shop').showModal()}
q('shopClose').onclick=()=>q('shop').close()

// ═════════ 하늘 우체국 · 하루 한 통 · 1시간 뒤 하늘에서 답장 ═════════
const REPLY_MS=36e5
let letters=[];try{letters=JSON.parse(localStorage.getItem('onuldoLetters')||'[]')}catch{}
for(const L of letters)if(!L.reply){L.from=L.from||(()=>{try{return localStorage.getItem('onuldoNick')}catch{}})()||'친구';L.type=L.type||'기타';L.replyAt=L.at+36e5;L.reply=null}
const saveLetters=()=>{try{localStorage.setItem('onuldoLetters',JSON.stringify(letters));return true}catch{return false}}
const dayKey=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}
const batchim=w=>{const c=(w||'').trim().slice(-1).charCodeAt(0)-0xAC00;return c>=0&&c<11172?c%28!==0:null}
function callName(n){n=n.trim();if(n.length>1&&n.endsWith('이')&&batchim(n.slice(0,-1)))n=n.slice(0,-1);const b=batchim(n);return b===null?n:n+(b?'아':'야')}
const iga=n=>{const b=batchim(n);return n+(b===null?'':b?'이가':'가')}
const LT={
 open:['{V}, 잘 지내지?','{V}! 편지 정말 잘 받았어.','사랑하는 {V}.','{V}, 네 편지가 구름을 타고 여기까지 왔어.','보고 싶은 {V}, 오늘 하루는 어땠어?','{V}, 편지 읽고 한참을 웃었다가 또 조금 울었어.','우리 {V}, 안녕!','{V}, 하늘 우체부가 네 편지를 들고 왔을 때 얼마나 반가웠는지 몰라.','{V}, 오랜만에 네 글씨를 보니까 마음이 몽글몽글해졌어.','{V}, 나 여기 있어. 편지 받았어!','{V}, 오늘 여기 하늘은 분홍빛이야. 네 편지가 도착한 날이라서 그런가 봐.','{V}, 편지 봉투에서 네 냄새가 나는 것 같아서 한참을 안고 있었어.','{V}, 답장이 조금 늦었지? 예쁜 말만 골라 쓰느라 그랬어.','안녕, {V}. 여기는 오늘도 맑음이야.'],
 life:['나는 하늘나라에서 잘 지내고 있어.','여기는 아프지도 않고, 춥지도 않아. 매일 따뜻한 햇살 아래서 낮잠을 자.','여기에는 끝없이 넓은 꽃밭이 있어. 나는 제일 예쁜 꽃 옆에 자리를 잡았어.','구름이 솜사탕처럼 폭신해서 매일 그 위를 폴짝폴짝 뛰어다녀.','밤이 되면 별들이랑 이야기를 해. 네 이야기를 제일 많이 해.','여기서 새 친구들도 많이 사귀었어. 다들 착하고 다정해.','하늘나라에도 계절이 있어. 지금은 꽃잎이 눈처럼 내리는 계절이야.','나는 이제 하나도 안 아파. 그러니까 내 걱정은 아주 조금만 해도 돼.','여기에는 무지개가 매일 떠. 그 무지개를 볼 때마다 네 생각이 나.','아침마다 새소리를 들으면서 일어나. 정말 평화로워.','가끔 구름 아래로 내려다보면 네가 사는 동네가 보여. 불 켜진 네 창문도.','오늘도 섬 근처에 작은 집을 하나 얻었어. 창문이 네가 있는 쪽을 향해 있어.','여기 시간은 아주 천천히 흘러. 그래서 너와의 추억을 하나씩 꺼내 보기 좋아.','요즘은 별을 닦는 일을 돕고 있어. 네가 올려다볼 때 더 반짝이라고.'],
 miss:['너가 보고 싶을 때가 많은데, 하늘에서 널 보면 참 기뻐.','네가 웃을 때마다 여기 하늘에 작은 별이 하나씩 반짝여. 그래서 다 알아.','가끔 네 목소리가 너무 듣고 싶어서 바람한테 부탁해. 네 이야기를 좀 전해 달라고.','너를 만났던 날들이 나한테는 제일 큰 선물이었어.','같이 걷던 길, 같이 먹던 밥, 같이 보던 하늘. 하나도 안 잊어버렸어.','네가 나를 부르던 목소리가 아직도 귓가에 생생해.','보고 싶다는 말, 나도 꼭 하고 싶었어. 많이 보고 싶어.','가끔 네 꿈에 놀러 가. 기억이 안 나도 괜찮아. 나는 다녀왔으니까.','네가 나를 생각해 주는 날이면, 여기 하늘이 유난히 맑아져.','함께한 시간이 짧았다고 생각하지 마. 나한테는 평생만큼 충분했어.','너랑 마지막으로 웃었던 날을 자주 떠올려. 그날 햇살까지 다 기억나.','네 생각을 하면 가슴이 간질간질해. 그게 행복이라는 걸 여기 와서 알았어.'],
 cheer:['너는 항상 행복했으면 좋겠어.','밥은 꼭 챙겨 먹어. 그게 내 제일 큰 부탁이야.','힘든 날엔 하늘을 한 번 올려다봐. 내가 손 흔들고 있을 거야.','울고 싶을 땐 울어도 괜찮아. 대신 다 울고 나면 꼭 한 번 웃어 줘.','너는 네가 생각하는 것보다 훨씬 단단하고 멋진 사람이야.','오늘 하루도 잘 버텨 줘서 고마워.','좋은 사람들 곁에서 많이 웃고, 맛있는 것도 많이 먹어.','네가 좋아하는 일을 하면서 지냈으면 좋겠어. 그게 나를 기억하는 제일 좋은 방법이야.','잠은 푹 자고, 따뜻하게 입고 다녀. 감기 걸리지 말고.','새로운 하루가 오면 겁내지 말고 씩씩하게 걸어가. 내가 뒤에서 응원할게.','가끔은 나를 잊고 신나게 놀아도 돼. 나는 그것도 정말 기뻐.','너무 애쓰지 않아도 괜찮아. 있는 그대로의 너면 충분해.','네 웃음은 세상에서 제일 예뻐. 그러니까 아끼지 말고 많이 웃어.'],
 watch:['왜냐하면 내가 맨날 너를 보고 있거든.','나는 늘 네 어깨 위 바람이 되어 곁에 있을게.','네가 걷는 길마다 내가 작은 햇살로 따라갈게.','밤하늘에서 제일 반짝이는 별이 보이면, 그게 나야.','비가 그치고 무지개가 뜨면, 내가 안부를 전하는 거야.','네 마음속 한 칸은 항상 내 자리로 남겨 둬. 거기서 늘 너를 지켜볼게.','나비가 네 곁에 머물다 가면, 내가 잠깐 들른 거라고 생각해 줘.','따뜻한 바람이 네 볼을 스치면 그게 내 인사야.','네가 잠들면 나는 창가에 앉아 네 꿈이 좋은 꿈이길 빌어.'],
 close:['그러니까 우리 나중에 하늘나라에서 다시 만나자!','다음 편지도 기다릴게. 하고 싶은 말 생기면 또 써 줘.','언젠가 다시 만나는 날, 제일 먼저 달려갈게.','오늘도, 만나러 와 줘서 고마워.','그날까지 우리 각자의 자리에서 잘 지내자. 약속!','사랑해. 아주 많이, 언제까지나.','또 오늘도에 놀러 와. 별의 언덕에서 기다릴게.','너의 내일이 오늘보다 조금 더 따뜻하기를.','다시 만나는 날엔 못다 한 이야기 밤새도록 하자.'],
 ps:['P.S. 별의 언덕에 네가 띄운 별, 내가 매일 닦아 두고 있어.','P.S. 오늘 밤 하늘을 보면 내가 윙크하는 걸 볼 수 있을 거야.','P.S. 네가 놓아 준 꽃, 아직도 향기가 나.','P.S. 다음엔 네 요즘 일상도 자세히 들려줘. 다 궁금해.','P.S. 편지 쓰느라 손 시렸지? 따뜻한 차 한 잔 마셔.','P.S. 하늘나라 우체부 아저씨가 네 글씨 예쁘대.'],
 pet:['여기서도 매일 산책해. 그런데 네가 잡아 주던 목줄이 제일 그리워.','간식은 여기도 맛있지만, 네가 손바닥에 올려 주던 그 맛은 못 따라와.','꼬리? 여기서도 매일 흔들어. 네 생각만 하면 저절로 흔들려.','공 던져 주던 거 기억나? 여기선 구름이 공처럼 굴러다녀서 매일 쫓아다녀.','현관에서 네 발소리 기다리던 그 시간도 나는 참 좋았어.','네 품에 얼굴 묻고 자던 냄새, 여기서도 가끔 맡아져.'],
 cat:['여기도 햇볕 드는 창가가 있어. 매일 거기서 식빵 자세로 너를 기다려.','네 무릎만큼 따뜻한 자리는 아직 못 찾았어.','가끔 꾹꾹이 하고 싶을 때마다 네 생각이 나.','여기 나비들은 잡기가 너무 쉬워. 그래도 네가 흔들어 주던 장난감이 더 재밌었어.','못 본 척 도도하게 굴었지만, 사실 너를 제일 좋아했어.'],
 parent:['네가 태어난 날부터 지금까지, 너는 늘 나의 자랑이었어.','어릴 때 네 작은 손을 잡고 걷던 길이 아직도 눈앞에 선해.','너를 키우면서 웃었던 날이 울었던 날보다 훨씬 많았어. 고마워.','이제는 네가 누군가의 든든한 어른이 되었겠지. 참 대견해.','잔소리했던 거, 다 사랑해서 그랬던 거 알지?'],
 grand:['어릴 적 내 무릎에서 잠들던 네가 이렇게 컸구나.','세월이 빨라도 너는 늘 내 눈에 아기 같단다.','너희가 웃는 소리가 세상에서 제일 좋은 노래란다.','여기서도 네가 좋아하던 반찬을 떠올리곤 한단다.','건강이 최고란다. 꼭 몸 아끼거라.'],
 child:['엄마 아빠 품이 얼마나 따뜻했는지 여기서도 다 기억해요.','나는 여기서 천사들이랑 숨바꼭질 하면서 놀아요.','짧게 머물렀지만, 그 시간 동안 사랑을 아주 많이 받았어요.','울지 마요. 나는 여기서 매일 웃고 있어요.','엄마 아빠 목소리는 여기까지 다 들려요.'],
 friend:['우리 같이 떠들던 밤들이 자꾸 생각나서 혼자 웃어.','네가 나한테 제일 좋은 친구였다는 거, 알고 있지?','여기 친구들한테 네 자랑을 엄청 했어.','맛있는 거 먹으면 내 몫까지 먹어 줘.','우리 비밀 이야기는 여기까지 잘 지키고 있어.'],
 thing:['나는 너의 오래된 친구, 늘 네 품에서 잠들던 그 아이야.','닳고 해진 나를 끝까지 아껴 줘서 고마워.','네 눈물도 웃음도 내가 제일 가까이서 봤어.','이제는 네 마음속 서랍에서 포근하게 쉬고 있을게.']}
const KEYS=[[/미안/,'미안하다는 말은 이제 넣어 둬. 나는 하나도 서운한 거 없어.'],[/사랑/,'사랑한다는 말, 여러 번 읽었어. 나도 똑같이, 아니 더 많이 사랑해.'],[/고마/,'고맙다는 말은 내가 해야 하는데. 정말 고마웠어.'],[/힘들|지쳐|아파|우울/,'요즘 힘든 거 다 알아. 그래도 너는 꼭 이겨낼 거야. 내가 알아.'],[/생일/,'생일 축하해! 여기서 제일 큰 케이크에 촛불을 켜 놨어.'],[/꿈/,'꿈에서 만난 거 맞아. 나도 정말 반가웠어.'],[/눈물|울었|울어/,'눈물 닦고, 코 한 번 풀고. 그리고 나 생각하면서 웃어 줘.']]
const RTYPES=[['기타','소중한 존재'],['pet','반려견'],['cat','반려묘'],['parent','엄마 · 아빠'],['grand','할머니 · 할아버지'],['child','우리 아이'],['friend','친구 · 지인'],['thing','애착 물건']]
function writeReply(L){let sd=(L.at%2147483646)+7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)],take=(a,n)=>{const c=a.slice(),o=[];while(n--&&c.length)o.push(c.splice(Math.floor(rnd()*c.length),1)[0]);return o}
 const V=callName(L.from||'친구'),out=[pick(LT.open).replace('{V}',V)]
 for(const [re,line] of KEYS)if(re.test(L.text)&&rnd()<.85){out.push(line);break}
 const mid=[...take(LT.life,1+(rnd()<.5)),...(LT[L.type]?take(LT[L.type],1+(rnd()<.4)):[]),pick(LT.miss)]
 for(let i=mid.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[mid[i],mid[j]]=[mid[j],mid[i]]}
 let body=out.join(' ')+'\n\n'+mid.join(' ')+'\n\n'+[...take(LT.cheer,1+(rnd()<.5)),pick(LT.watch)].join(' ')+'\n\n'+pick(LT.close);if(rnd()<.45)body+='\n\n'+pick(LT.ps)
 return body+'\n\n— 하늘나라에서, '+iga(L.to)}
for(const L of letters)if(!L.reply)L.reply=writeReply(L)
function renderPost(){const today=letters.some(l=>dayKey(l.at)===dayKey(Date.now()))
 q('postMsg').textContent=today?'✉ 오늘은 이미 편지를 보냈어요. 편지는 하루에 한 통만 보낼 수 있어요.':'편지를 보내면 1시간 뒤에 하늘에서 답장이 와요.';q('postSend').disabled=today}
function openPost(){q('postForm').reset();try{q('postFrom').value=localStorage.getItem('onuldoNick')||''}catch{}renderPost();q('post').showModal()}
q('postClose').onclick=()=>q('post').close()
q('postBox').onclick=()=>{q('post').close();openMailbox()}
q('postForm').onsubmit=e=>{e.preventDefault();const from=q('postFrom').value.trim(),to=q('postTo').value.trim(),text=q('postText').value.trim(),type=q('postType').value;if(!from||!to||!text)return
 if(letters.some(l=>dayKey(l.at)===dayKey(Date.now())))return renderPost()
 const L={from,to,type,text,at:Date.now()};L.replyAt=L.at+REPLY_MS;L.reply=writeReply(L);letters.push(L);if(letters.length>60)letters.shift()
 if(!saveLetters()){letters.pop();q('postMsg').textContent='저장하지 못했어요.';return}try{localStorage.setItem('onuldoNick',from)}catch{}
 q('post').close();const env=group(isle);put(env,nameSprite('✉ To. '+to),0,0,0).scale.set(3.2,.8,1);env.position.set(PX,4,PZ);rising.push({g:env,from:env.position.clone(),to:new T.Vector3(PX+3,22,PZ-6),t:0,drop:true});gazeUntil=clock.elapsedTime+5
 toast('✉ '+to+'에게 보낸 편지가 하늘로 날아가요. 1시간 뒤 편지함에 답장이 도착해요.',4200);mailTick();addCredits(2,'편지 보내기')}
// 보리와냥이 샵 → 네이버 스마트스토어
const STORE_URL='https://mkt.shopping.naver.com/link/6b25ed6e83fa4e7476ad38ac'   // 스마트스토어 마케팅 링크 (판매수수료 1%)
// 진열 상품 (link 를 상품 페이지 주소로 바꾸면 그 상품으로 바로 가요. 비어 있으면 스토어 첫 화면)
const PRODUCTS=[
 {img:'shop-p1',name:'2027년 캘린더 보리와냥이 귀여운 캐릭터 캘린더',price:'10,900원',tag:'BEST 1',link:''},
 {img:'shop-p2',name:'보리와냥이 판스티커 1장',price:'2,500원',tag:'BEST 2',link:''},
 {img:'shop-p3',name:'보리와냥이 판스티커 1장 (유광 코팅)',price:'2,700원',tag:'BEST 3',link:''},
 {img:'shop-p4',name:'보리와냥이 작가가 알려주는 AI 이미지 첫걸음 전자책 (초보 · 입문자용)',price:'75,000원',tag:'BEST 4',link:''}]
function openStore(){const sh=q('shopShelf');sh.replaceChildren()
 for(const p of PRODUCTS){const b=el('button',{type:'button',className:'prod'},el('span',{className:'tag',textContent:p.tag}),el('img',{src:'assets/'+p.img+'.png',alt:p.name}),el('b',{textContent:p.name}),el('span',{className:'price',textContent:p.price}))
  b.onclick=()=>window.open(p.link||STORE_URL,'_blank','noopener');sh.append(b)}
 q('storeMsg').textContent='';q('storeGo').disabled=!STORE_URL;q('store').showModal()}
// ═════════ 보리와냥이 샵 안 (걸어 들어가서 진열대의 상품을 구경) ═════════
const shopRoom=group(S);shopRoom.visible=false
const shopBlocks=[],shopPicks=[];let shopBuilt=false
function priceTag(p){const c=document.createElement('canvas');c.width=512;c.height=150;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.beginPath();x.roundRect(4,4,504,142,22);x.fill();x.strokeStyle='#d9b47a';x.lineWidth=5;x.stroke()
 x.fillStyle='#3b2a1a';x.font='bold 34px "Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';const nm=p.name.length>20?p.name.slice(0,19)+'…':p.name;x.fillText(nm,256,62,480)
 x.fillStyle='#c45a3a';x.font='800 40px "Pretendard","Malgun Gothic",sans-serif';x.fillText(p.price,256,118);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function buildShop(){if(shopBuilt)return;shopBuilt=true;const M=shopRoom,ld=new T.TextureLoader()
 box(M,0xd9b48a,0,-.08,2.2,20.4,.1,20);box(M,0xf6c9d2,0,-.02,3.5,4,.01,13)
 box(M,0xfff3df,0,3.6,-7.6,20.6,7.2,.3);for(const sx of [-1,1])box(M,0xfff3df,sx*10.2,3.6,2.2,.3,7.2,20)
 for(const sx of [-1,1])box(M,0xfff3df,sx*6.3,3.6,12.1,7.8,7.2,.3);box(M,0xfff3df,0,5.6,12.1,4.8,3.2,.3);autoDoor(M,{z:12.1,w:2.4,h:4,mode:'shop',inZ:10.6,exit:()=>exitShop()})
 box(M,0xfffaf0,0,7.25,2.2,20.6,.2,20);for(let i=-2;i<=2;i++)box(M,0xfff0c8,i*4,7.12,2.2,.8,.04,17)
 for(let x=-9.6;x<=9.6;x+=.55)box(M,0x9a6a48,x,4.9,-7.42,.28,4.4,.05)
 label(M,'🐾 BORI & NYANG SHOP',0,6.3,-7.1,7)
 for(const [x,z] of [[-5,-2],[5,-2],[0,5],[0,10]]){const l=new T.PointLight(0xffe2b8,55,0,2);l.position.set(x,5.6,z);M.add(l)}
 // 진열대: 뒷벽 4칸, 넘치면 양옆 벽으로
 const slots=[[-6.3,-6.6,0],[-2.1,-6.6,0],[2.1,-6.6,0],[6.3,-6.6,0],[-9.3,-3,Math.PI/2],[9.3,-3,-Math.PI/2],[-9.3,1.6,Math.PI/2],[9.3,1.6,-Math.PI/2]]
 PRODUCTS.slice(0,slots.length).forEach((p,i)=>{const [x,z,ry]=slots[i],g=group(M,x,0,z);g.rotation.y=ry
  box(g,0xb88a5a,0,.5,0,3.3,1,1.3);box(g,0xf0dcbc,0,1.04,0,3.4,.08,1.4);box(g,0x8a5a3c,0,2.75,-.5,3.1,3.1,.14);box(g,0xd9b47a,0,4.42,-.45,3.3,.14,.3)
  const img=put(g,new T.Mesh(new T.PlaneGeometry(2.8,2.8),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false})),0,2.75,-.42)
  ld.load('assets/'+p.img+'.png',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();img.material.map=t;img.material.needsUpdate=true},undefined,()=>{})
  const tag=put(g,new T.Mesh(new T.PlaneGeometry(2.7,.8),new T.MeshBasicMaterial({map:priceTag(p),toneMapped:false})),0,1.2,.66);tag.rotation.x=-.5
  label(g,'⭐ '+(p.tag||'NEW'),0,4.95,-.3,1.9)
  for(const o of [img,tag])o.userData.prod=i;shopPicks.push(img,tag)
  g.updateMatrixWorld(true);const f=g.localToWorld(new T.Vector3(0,0,2.1));p.front=[f.x,f.z];const c=g.localToWorld(new T.Vector3(0,0,0));shopBlocks.push([c.x,c.z,1.7])})
 // 가운데 둥근 테이블과 보리·냥이 인형
 pole(M,0xc9a582,0,.45,1.2,.25,.9);shape(M,new T.CylinderGeometry(1.3,1.3,.12,40),0xfff6ea,0,.95,1.2,1,1,1);shopBlocks.push([0,1.2,1.4])
 ball(M,0xffffff,-.4,1.45,1.2,.42,.38,.38);ball(M,0xffffff,-.7,1.75,1.2,.18);ball(M,0xffffff,-.1,1.75,1.2,.18);ball(M,0x3b2a1a,-.52,1.5,1.55,.04);ball(M,0x3b2a1a,-.28,1.5,1.55,.04)
 ball(M,0xf4a85a,.45,1.4,1.2,.38,.34,.34);shape(M,new T.ConeGeometry(.12,.22,4),0xf4a85a,.25,1.78,1.2,1,1,1);shape(M,new T.ConeGeometry(.12,.22,4),0xf4a85a,.65,1.78,1.2,1,1,1);ball(M,0x3b2a1a,.35,1.45,1.52,.035);ball(M,0x3b2a1a,.57,1.45,1.52,.035)
 // 계산대 + 스토어 전체 보기 화면
 box(M,0xb88a5a,6.6,.6,4.2,3.6,1.2,1.2);box(M,0xf0dcbc,6.6,1.24,4.2,3.8,.08,1.4);shopBlocks.push([5.6,4.2,1],[7.6,4.2,1])
 const kc=document.createElement('canvas');kc.width=512;kc.height=300;const kx=kc.getContext('2d');kx.fillStyle='#03c75a';kx.fillRect(0,0,512,300);kx.fillStyle='#fff';kx.font='bold 54px "Pretendard","Malgun Gothic",sans-serif';kx.textAlign='center';kx.fillText('N 스마트스토어',256,130);kx.font='34px "Pretendard","Malgun Gothic",sans-serif';kx.fillText('전체 상품 보기 ›',256,200)
 const kt=new T.CanvasTexture(kc);kt.colorSpace=T.SRGBColorSpace;box(M,0x3b3f46,6.6,1.9,4.1,1.9,1.2,.12)
 const kiosk=put(M,new T.Mesh(new T.PlaneGeometry(1.75,1.05),new T.MeshBasicMaterial({map:kt,toneMapped:false})),6.6,1.9,3.97);kiosk.rotation.y=Math.PI;kiosk.userData.prod=-1;shopPicks.push(kiosk)
 label(M,'🧾 계산대',6.6,3.1,4.2,2,Math.PI)
 for(const [x,z] of [[-9.2,11],[9.2,11],[-9.2,-6.6],[9.2,-6.6]]){pole(M,0xd9b47a,x,.35,z,.35,.7);ball(M,0x7fa86a,x,1.1,z,.55);shopBlocks.push([x,z,.6])}
 boothDeco(M);snackDeco(M)
 shopRoom.traverse(o=>{if(o.isMesh)o.userData.noShadow=true})}
function enterShop(){if(voyage)return;fadeThen(()=>{buildShop();setMode('shop')},'보리와냥이 샵')}
function exitShop(){fadeThen(()=>setMode('park',[-15.4,15.4,-Math.PI/4]),'마을')}
function visitProd(i){if(i===-3)return walkTo(6.8,-1.2,()=>openSnack(),'간식 코너');if(i===-2){const [wx,wz]=boothW(0,2);return walkTo(wx,wz,()=>openCut(),'보리네컷 사진관')};if(i<0)return walkTo(6.6,2.6,()=>openStore(),'계산대');const p=PRODUCTS[i];walkTo(p.front[0],p.front[1],()=>openProd(i),p.name)}
function openProd(i){const p=PRODUCTS[i];q('prodImg').src='assets/'+p.img+'.png';q('prodName').textContent=p.name;q('prodPrice').textContent=p.price;q('prodGo').onclick=()=>window.open(p.link||STORE_URL,'_blank','noopener');q('prodDlg').showModal()}
q('prodClose').onclick=()=>q('prodDlg').close()
// ═════════ 🍪 간식 코너 (샵 오른쪽 벽) · 1개에 1크레딧 ═════════
function snackDeco(M){const g=group(M,9.0,0,-1.2);g.rotation.y=-Math.PI/2
 const cvT=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 box(g,0xffc9d6,0,.55,0,4.2,1.1,1.2);box(g,0xfff4f7,0,1.14,0,4.3,.08,1.3)
 for(let i=0;i<7;i++)box(g,i%2?0xffffff:0xff9fb8,-1.8+i*.6,.55,.61,.6,1.1,.02)
 const glass=put(g,new T.Mesh(new T.BoxGeometry(4,.7,1),new T.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.28,depthWrite:false})),0,1.53,0)
 const tray=cvT(1024,180,x=>{x.font='120px sans-serif';x.textAlign='center';x.textBaseline='middle';['🍰','🍪','🦴','🍓','🧁','🍇','🍩','🍈'].forEach((e,i)=>x.fillText(e,64+i*128,96))})
 const tr=put(g,new T.Mesh(new T.PlaneGeometry(3.9,.68),new T.MeshBasicMaterial({map:tray,transparent:true,toneMapped:false})),0,1.52,.2)
 const back=cvT(768,640,x=>{const gr=x.createLinearGradient(0,0,0,640);gr.addColorStop(0,'#fff0f4');gr.addColorStop(1,'#fff8e8');x.fillStyle=gr;x.fillRect(0,0,768,640)
  x.fillStyle='#ff8fab';x.beginPath();x.roundRect(64,28,640,120,60);x.fill();x.fillStyle='#fff';x.font='800 64px "Jua","Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';x.fillText('🍪 보리냥 간식샵',384,112)
  x.font='92px sans-serif';[['🦴','🍖','🐟','🍡'],['🎂','🍮','🍦','🍫'],['🍉','🍎','🍑','🍒']].forEach((r,j)=>r.forEach((e,i)=>x.fillText(e,150+i*156,270+j*130)))
  x.fillStyle='#7a3b4f';x.font='700 40px "Pretendard","Malgun Gothic",sans-serif';x.fillText('하나에 💎 1 크레딧 · 가방에 쏙!',384,622)})
 const bp=put(g,new T.Mesh(new T.PlaneGeometry(4.2,3.5),new T.MeshBasicMaterial({map:back,toneMapped:false})),0,3.2,-.5)
 for(let i=0;i<8;i++){const a=put(g,new T.Mesh(new T.PlaneGeometry(.56,.7),new T.MeshBasicMaterial({color:i%2?0xffffff:0xff9fb8,side:T.DoubleSide})),-1.96+i*.56,5.05,-.1);a.rotation.x=-.9}
 for(const o of [bp,tr,glass])o.userData.prod=-3;shopPicks.push(bp,tr,glass)
 shopBlocks.push([9.0,-2.4,1],[9.0,-1.2,1],[9.0,0,1])}
document.body.append(el('dialog',{id:'snackDlg',className:'menuDlg'},el('h3',{},'🍪 보리냥 간식샵'),el('p',{className:'sub',id:'snackSub'}),el('div',{id:'snackList'}),el('p',{className:'sub',id:'snackMsg'}),el('button',{type:'button',id:'snackClose',textContent:'닫기'})))
q('snackClose').onclick=()=>q('snackDlg').close()
function openSnack(){renderSnack();q('snackMsg').textContent='산 간식은 🎒 가방에 들어가요. 오늘도 추모관에서 유리문을 열고 놓을 수 있어요.';q('snackDlg').showModal()}
function renderSnack(){q('snackSub').textContent='하나에 💎 1 크레딧 · 지금 '+credits()+' 크레딧';const L=q('snackList');L.replaceChildren()
 for(const [cat,list] of SNACK_CATS){L.append(el('h4',{textContent:cat}));const gr=el('div',{className:'snackGrid'})
  for(const [id,e,n] of list){const b=el('button',{type:'button'},el('span',{className:'emo',textContent:e}),el('b',{textContent:n}),el('small',{textContent:(inv[id]?'가방 '+inv[id]+'개 · ':'')+'💎1'}))
   b.onclick=()=>{if(credits()<1){q('snackMsg').textContent='💎 크레딧이 부족해요. 댓글, 보리네컷, 소망 카드로 모을 수 있어요.';return}addCredits(-1);inv[id]=(inv[id]||0)+1;saveInv();q('snackMsg').textContent=e+' '+n+'을(를) 가방에 넣었어요! (💎 -1)';renderSnack()};gr.append(b)}
  L.append(gr)}}
// ═════════ 📸 보리네컷: 무료 4컷 사진관 (캐릭터 4포즈 또는 내 카메라) ═════════
const BX=-8.65,BZ=5.2,BOOTH_ROT=Math.PI/2   // 보리네컷 입구가 가운데 통로(가게 입구 쪽에서 보이게)를 향함
const boothW=(lx,lz)=>{const c=Math.cos(BOOTH_ROT),sn=Math.sin(BOOTH_ROT);return [BX+lx*c+lz*sn,BZ+1-lx*sn+lz*c]}
let photoCam=null,grabCb=null,cutFrames=[],cutColor='pink',cutLayout='strip',camStream=null
const CUT_COLORS={pink:['#ffd6e0','#ff9fb8','#7a3b4f'],cream:['#fff3dc','#f2cf94','#6b4a2a'],sky:['#dcefff','#9ccaf2','#2f4f78'],mint:['#dff6ea','#9fdcbc','#2f6650'],night:['#2b2d52','#4c4f8a','#fff4d6'],white:['#ffffff','#f1ece6','#4a3428'],lemon:['#fffbd6','#ffe680','#6b5410'],lavender:['#f1e9ff','#cdb8f5','#4b3478'],peach:['#ffe9dc','#ffbe9c','#7a4128'],black:['#2a2a2a','#111111','#ffffff']}
function boothDeco(M0){const M=group(M0,BX,0,BZ+1);M.rotation.y=BOOTH_ROT;const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 // 안쪽 배경 (발바닥·하트 무늬)
 const back=put(M,new T.Mesh(new T.PlaneGeometry(3.2,3.4),new T.MeshBasicMaterial({map:cv(512,544,x=>{const g=x.createLinearGradient(0,0,0,544);g.addColorStop(0,'#ffe1ea');g.addColorStop(1,'#fff6e6');x.fillStyle=g;x.fillRect(0,0,512,544);x.font='40px sans-serif';x.textAlign='center';for(let i=0;i<26;i++)x.fillText(['🐾','💗','⭐','🌷'][i%4],(i*97)%512,40+(i*61)%520)}),toneMapped:false})),0,1.7,(-1));back.userData.prod=-2;shopPicks.push(back)
 // 바깥 상자: 분홍 몸체 + 금테 + 둥근 지붕
 const pink=0xf7a8bd,cream=0xfff6ea,gold=0xe8c46a
 box(M,pink,0,1.9,(-1)-.18,3.9,3.8,.3)                                   // 뒷판
 for(const sx of [-1,1]){box(M,pink,0+sx*1.82,1.9,(-1)+1,.26,3.8,2.4);box(M,gold,0+sx*1.82,3.86,(-1)+1,.34,.1,2.5);box(M,gold,0+sx*1.82,.06,(-1)+1,.34,.12,2.5)
  for(let k=0;k<5;k++)box(M,k%2?cream:0xffd0dc,0+sx*1.6,2.1,(-1)+1.95-k*.12+.3,.06,3.2,.14)   // 줄무늬 커튼
  shopBlocks.push([...boothW(sx*1.82,-.6),.5],[...boothW(sx*1.82,.7),.5])}
 box(M,pink,0,3.95,(-1)+1,3.9,.3,2.5);shape(M,new T.CylinderGeometry(1.95,1.95,2.5,40,1,false,Math.PI/2,Math.PI),pink,0,4.1,(-1)+1,1,1,.35).rotation.x=Math.PI/2
 // 반짝이는 전구 테두리
 for(let k=0;k<=12;k++){const a=Math.PI*k/12;ball(M,0xffda89,0+Math.cos(a)*1.95,4.1+Math.sin(a)*.68,(-1)+2.27,.07)}
 for(let k=0;k<8;k++)for(const sx of [-1,1])ball(M,0xffda89,0+sx*1.97,.4+k*.48,(-1)+2.27,.06)
 // 지붕 위 큰 카메라
 const cam=group(M,0,4.75,(-1)+1.2)
 box(cam,0x3b3a4a,0,.45,0,1.7,.9,.7);box(cam,0xf3e6d0,0,.45,.02,1.74,.42,.72);box(cam,0x3b3a4a,-.55,1,0,.45,.22,.5)
 shape(cam,new T.CylinderGeometry(.36,.4,.32,32),0x2a2a33,0,.45,.48,1,1,1).rotation.x=Math.PI/2
 shape(cam,new T.CylinderGeometry(.24,.24,.06,32),0x7fb3e8,0,.45,.65,1,1,1).rotation.x=Math.PI/2
 ball(cam,0xffffff,.1,.55,.68,.06);box(cam,0xffffff,.55,.75,.36,.34,.18,.04);ball(cam,0xe2685a,.6,.98,0,.09,.06,.09)
 ball(cam,0xffb7c8,-.9,.95,.2,.14);ball(cam,0xffb7c8,-1.05,1.05,.2,.11);ball(cam,0xfff0a0,.95,.25,.3,.1)
 // 간판
 const sign=put(M,new T.Mesh(new T.PlaneGeometry(2.6,.62),new T.MeshBasicMaterial({map:cv(640,152,x=>{x.fillStyle='#3b2a3a';x.beginPath();x.roundRect(4,4,632,144,40);x.fill();x.strokeStyle='#ffd98a';x.lineWidth=6;x.stroke();x.fillStyle='#ffe9f1';x.font='800 64px "Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';x.shadowColor='#ff8fb1';x.shadowBlur=18;x.fillText('📸 보리네컷',320,98)}),transparent:true,toneMapped:false})),0,3.55,(-1)+2.3);sign.userData.prod=-2;shopPicks.push(sign)
 // 뒤쪽(방 안쪽에서 보이는 면) 포스터
 const poster=put(M,new T.Mesh(new T.PlaneGeometry(3.2,3),new T.MeshBasicMaterial({map:cv(512,480,x=>{const g=x.createLinearGradient(0,0,0,480);g.addColorStop(0,'#ffd6e0');g.addColorStop(1,'#fff1c9');x.fillStyle=g;x.fillRect(0,0,512,480);x.fillStyle='#7a3b4f';x.textAlign='center';x.font='120px sans-serif';x.fillText('📷',256,180)
  x.font='800 54px "Pretendard","Malgun Gothic",sans-serif';x.fillText('보리네컷',256,270);x.font='700 30px "Pretendard","Malgun Gothic",sans-serif';x.fillText('BORI&NYANG PHOTO',256,320);x.font='26px "Pretendard","Malgun Gothic",sans-serif';x.fillText('무료 4컷 · 날짜 · 메모 · 저장',256,370);x.font='34px sans-serif';x.fillText('🐶 💗 🐱',256,430)}),toneMapped:false})),0,1.9,(-1)-.34);poster.rotation.y=Math.PI;poster.userData.prod=-2;shopPicks.push(poster)
 // 앞 발판 + 작은 화분
 box(M,0xffd0dc,0,.03,(-1)+2.8,3,.04,1.2);for(const sx of [-1,1]){pole(M,cream,0+sx*2.3,.3,(-1)+2.5,.26,.6);ball(M,0xffb7c8,0+sx*2.3,.8,(-1)+2.5,.32);ball(M,0x8fbf7a,0+sx*2.3,.62,(-1)+2.5,.36,.2,.36)}}
function cropFrame(src,ar){const w=src.width,h=src.height;let cw=w,ch=w/ar;if(ch>h){ch=h;cw=h*ar}const c=document.createElement('canvas');c.width=600;c.height=Math.round(600/ar);c.getContext('2d').drawImage(src,(w-cw)/2,(h-ch)/2,cw,ch,0,0,c.width,c.height);return c}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const shotFlash=document.createElement('div');shotFlash.id='shotFlash';shotFlash.hidden=true;document.body.append(shotFlash)
let shutAC=null
function shutter(){try{shutAC=shutAC||new (window.AudioContext||window.webkitAudioContext)();const ac=shutAC;ac.resume();const t=ac.currentTime
 const click=(at,len,freq,vol)=>{const b=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=.9;const g=ac.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(at)}
 click(t,.05,2600,1.1);click(t+.09,.08,1500,.9)}catch{}}
const snapFx=document.createElement('div');snapFx.id='snapFx';document.body.append(snapFx)
const viewF=document.createElement('div');viewF.id='viewF';viewF.hidden=true;viewF.innerHTML='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i><b class="rec">● REC</b><b class="cnt"></b>';document.body.append(viewF)
async function flash(n){if(n==='📸'){shutter();snapFx.classList.remove('go');void snapFx.offsetWidth;snapFx.classList.add('go')}const f=q('cut4').open?q('cutFlash'):shotFlash;f.textContent=n;f.hidden=false;await wait(650);f.hidden=true}
async function shootCharacter(){if(!inShop)return;q('cut4').close();leaveQueue();standUp();target=null;goal=null;held.clear()
 {const [hx,hz]=boothW(0,.2),[dx,dz]=boothW(1,.35);pos.set(hx,0,hz);dog.position.set(dx,0,dz)}const hid=[myStatus,carry].filter(Boolean),was=hid.map(o=>o.visible)
 {const [cx,cz]=boothW(.3,3.6),[lx,lz]=boothW(.3,.2);photoCam={pos:new T.Vector3(cx,1.45,cz),look:new T.Vector3(lx,.9,lz)}};cutFrames=[]
 viewF.hidden=false;let shotN=0
 for(const pose of ['cross','hug','lean','lounge']){viewF.querySelector('.cnt').textContent=(++shotN)+' / 4';avatar.sit(pose);await wait(800);for(const n of ['3','2','1'])await flash(n)
  hid.forEach(o=>o.visible=false);const shot=await new Promise(res=>grabCb=()=>res(cropFrame(R.domElement,4/3)));hid.forEach((o,i)=>o.visible=was[i]);cutFrames.push(shot);await flash('📸')}
 viewF.hidden=true;avatar.sit(null);photoCam=null;openCut()}
async function shootCamera(){const v=q('cutVideo');try{camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:1280,height:960},audio:false})}catch{q('cutMsg').textContent='카메라를 켤 수 없어요. 브라우저에서 카메라 사용을 허용해 주세요.';return}
 v.srcObject=camStream;v.hidden=false;q('cutCanvas').hidden=true;await v.play().catch(()=>{});cutFrames=[]
 for(let k=0;k<4;k++){for(const n of ['3','2','1'])await flash(n);const c=document.createElement('canvas');c.width=v.videoWidth||1280;c.height=v.videoHeight||960;const x=c.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(v,0,0,c.width,c.height);cutFrames.push(cropFrame(c,4/3));await flash('📸')}
 camStream.getTracks().forEach(t=>t.stop());camStream=null;v.hidden=true;q('cutCanvas').hidden=false;drawCut()}
function drawCut(){const cv=q('cutCanvas'),x=cv.getContext('2d'),[c1,c2,ink]=CUT_COLORS[cutColor],cols=cutLayout==='grid'?2:1,rows=4/cols,FW=cols===2?420:560,FH=FW*3/4,gap=18,top=92,W=80+cols*FW+(cols-1)*gap,H=top+rows*(FH+gap)+190;cv.width=W;cv.height=H
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,H)
 x.globalAlpha=.25;x.font='30px sans-serif';x.textAlign='center';x.fillStyle=ink;for(let i=0;i<40;i++)x.fillText(['🐾','♡','✦'][i%3],(i*137)%W,30+(i*211)%H);x.globalAlpha=1
 x.fillStyle=ink;x.font='800 34px "Pretendard","Malgun Gothic",sans-serif';x.fillText('🐾 BORI & NYANG 보리네컷',W/2,58)
 for(let i=0;i<4;i++){const cx=40+(i%cols)*(FW+gap),y=top+Math.floor(i/cols)*(FH+gap);x.fillStyle='#ffffff';x.beginPath();x.roundRect(cx-4,y-4,FW+8,FH+8,18);x.fill()
  x.save();x.beginPath();x.roundRect(cx,y,FW,FH,14);x.clip();if(cutFrames[i])x.drawImage(cutFrames[i],cx,y,FW,FH);else{x.fillStyle='#f3ece4';x.fillRect(cx,y,FW,FH);x.fillStyle='#c9b8a6';x.font='bold 30px sans-serif';x.fillText((i+1)+'컷',cx+FW/2,y+FH/2+10)}x.restore()}
 const by=top+rows*(FH+gap)+10,memo=q('cutMemo').value.trim(),d=new Date()
 x.fillStyle=ink;x.font='700 36px "Pretendard","Malgun Gothic",sans-serif';x.fillText(memo?('“ '+memo+' ”'):'오늘도, 귀여운 하루 ♡',W/2,by+52,W-60)
 x.font='600 26px "Pretendard","Malgun Gothic",sans-serif';x.globalAlpha=.85;x.fillText(d.getFullYear()+'. '+String(d.getMonth()+1).padStart(2,'0')+'. '+String(d.getDate()).padStart(2,'0')+'  ·  BORI&NYANG PHOTO',W/2,by+100);x.globalAlpha=1
 x.font='44px sans-serif';x.fillText('🐶💗🐱',W/2,by+160)}
function openCut(){for(const b of q('cutLayouts').children)b.className=b.dataset.l===cutLayout?'on':'';const sw=q('cutColors');sw.replaceChildren();for(const k in CUT_COLORS){const b=el('button',{type:'button',className:k===cutColor?'on':''});b.style.background='linear-gradient('+CUT_COLORS[k][0]+','+CUT_COLORS[k][1]+')';b.onclick=()=>{cutColor=k;openCut()};sw.append(b)}
 q('cutMsg').textContent=cutFrames.length?'예쁘게 찍혔어요! 메모를 적고 저장해 보세요.':'캐릭터로 찍거나, 내 카메라로 직접 찍어 보세요. 4번 연속으로 찍혀요.';drawCut();if(!q('cut4').open)q('cut4').showModal()}
const cutName=()=>{const d=new Date();return '보리네컷-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'.png'}
for(const b of q('cutLayouts').children)b.onclick=()=>{cutLayout=b.dataset.l;openCut()}
q('cutChar').onclick=shootCharacter;q('cutCam').onclick=askSelfie;
// 📷 내 카메라: 바로 켜지 않고 먼저 물어봐요 (창 안 확인 버튼 · 앱 안 브라우저에서도 동작)
function askSelfie(){const W=q('cut4');let box=W.querySelector('.selfieAsk');if(box)box.remove();box=el('div',{className:'selfieAsk'},el('div',{className:'selfieCard'},el('b',{textContent:'🤳 셀카 카메라가 열려요'}),el('p',{textContent:'셀카 카메라로 촬영하시겠어요? 3, 2, 1 신호에 맞춰 4번 연속으로 찍어요.'}),el('div',{className:'selfieBtns'},el('button',{type:'button',className:'quiet',textContent:'취소'}),el('button',{type:'button',className:'go',textContent:'📷 촬영하기'}))))
 const [no,yes]=box.querySelectorAll('button');no.onclick=()=>box.remove();yes.onclick=()=>{box.remove();shootCamera()};W.append(box)}q('cutMemo').oninput=drawCut
q('cutClose').onclick=()=>{if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}q('cut4').close()}
q('cutSave').onclick=()=>q('cutCanvas').toBlob(b=>{if(!b)return;if(onceToday('boriCrPhoto'))addCredits(10,'보리네컷 저장');const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=cutName();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})
q('cutShare').onclick=()=>q('cutCanvas').toBlob(async b=>{if(!b)return;const f=new File([b],cutName(),{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'보리네컷'})}catch{}}else{q('cutMsg').textContent='이 브라우저는 바로 공유가 안 돼요. 저장한 뒤 인스타그램에 올려 주세요 ♡'}})
q('storeClose').onclick=()=>q('store').close()
q('storeGo').onclick=()=>{if(STORE_URL)window.open(STORE_URL,'_blank','noopener')}
// 편지함
function openMailbox(){const L=q('mailList');L.replaceChildren();const now=Date.now()
 if(!letters.length)L.append(el('li',{className:'sub',textContent:'아직 보낸 편지가 없어요. 오늘도 섬의 하늘 우체국에서 편지를 써 보세요.'}))
 letters.slice().reverse().forEach(d=>{const li=el('li');const sent=el('details',{},el('summary',{textContent:'✉ To. '+d.to+' · '+new Date(d.at).toLocaleDateString('ko-KR',{month:'long',day:'numeric'})}),el('p',{textContent:d.text}))
  li.append(sent)
  if(d.reply&&now>=d.replyAt){li.append(el('div',{className:'reply'},el('b',{textContent:'💌 '+d.to+'에게서 온 답장'+(d.read?'':' · NEW')}),el('p',{textContent:d.reply})));d.read=true}
  else if(d.reply)li.append(el('p',{className:'sub',textContent:'⏳ 하늘에서 답장을 쓰는 중이에요… 약 '+Math.max(1,Math.ceil((d.replyAt-now)/6e4))+'분 뒤 도착'}))
  L.append(li)})
 saveLetters();mailTick();q('mailbox').showModal()}
q('mailClose').onclick=()=>q('mailbox').close()
const mailBtn=document.createElement('button');mailBtn.textContent='📬 편지함';q('talk').before(mailBtn);mailBtn.onclick=openMailbox
function mailTick(){const now=Date.now(),fresh=letters.filter(d=>d.reply&&now>=d.replyAt&&!d.read)
 mailBtn.textContent=fresh.length?'📬 편지함 · 답장 '+fresh.length:'📬 편지함'
 for(const d of fresh)if(!d.told){d.told=true;saveLetters();toast('💌 하늘에서 '+d.to+'의 답장이 도착했어요! 편지함을 열어 보세요.',5000)}}
setInterval(mailTick,20000);setTimeout(mailTick,1500)

// ── 추모관 안: 추모함 그림 · 들어가기/나가기 · 추모함 고르기
const nichePics={}
function drawPanels(){for(const S of SECTIONS){const c=S.cv.getContext('2d'),n0=S.start
 c.fillStyle='#4a3428';c.fillRect(0,0,S.cv.width,S.cv.height)
 for(let r=0;r<S.rows;r++)for(let k=0;k<S.cols;k++){const n=n0+r*S.cols+k,d=seatData[n],x=k*200,y=r*252
  if(d){const [,b1,b2]=bgOf(d),bg=c.createLinearGradient(0,y,0,y+252);bg.addColorStop(0,b1);bg.addColorStop(1,b2);c.fillStyle=bg;c.fillRect(x+10,y+10,180,232)
   const img=d.pic&&(nichePics[n]&&nichePics[n].src===d.pic?nichePics[n]:(nichePics[n]=Object.assign(new Image(),{crossOrigin:'anonymous',src:d.pic,onload:()=>drawPanels()})))
   if(img&&img.complete&&img.naturalWidth){const s=Math.max(160/img.naturalWidth,140/img.naturalHeight),w=160/s,h=140/s;c.drawImage(img,(img.naturalWidth-w)/2,(img.naturalHeight-h)/2,w,h,x+20,y+20,160,140)}
   else{c.fillStyle=S.ink+'33';c.fillRect(x+20,y+20,160,140);c.font='64px sans-serif';c.textAlign='center';c.fillText(S.name==='반려동물'?'🐾':S.name==='반려품'?'🧸':'🕯️',x+100,y+112)}
   c.textAlign='center';c.fillStyle=d.bg==='night'?'#fff6dc':'#4a3428';c.font='bold 26px sans-serif';c.fillText(d.name,x+100,y+192,170)
   c.font='28px sans-serif';c.fillText((d.items||[]).slice(-6).map(i=>itemOf(i)[1]).join('')||d.rel||'',x+100,y+228,176)}
  else{const g=c.createLinearGradient(0,y,0,y+252);g.addColorStop(0,'#fff6e2');g.addColorStop(1,'#f1e2c8');c.fillStyle=g;c.fillRect(x+10,y+10,180,232)
   c.textAlign='center';c.fillStyle='#c2a98a';c.font='bold 30px sans-serif';c.fillText(n+'번',x+100,y+110);c.font='22px sans-serif';c.fillText('분양 가능',x+100,y+150)}}
 S.tex.needsUpdate=true;S.doors.forEach((d,i)=>{const sd=seatData[n0+i];d.userData.want=sd&&sd.open!==false?-1.35:0})}}
function hallTick(dt){for(const S of SECTIONS)for(const d of S.doors){const w=d.userData.want;if(Math.abs(d.rotation.y-w)>.002)d.rotation.y+=(w-d.rotation.y)*Math.min(1,dt*2.5)}}
function enterHall(){if(voyage)return;fadeThen(()=>{drawPanels();setMode('mem')},'오늘도 추모관')}
function exitHall(){fadeThen(()=>setMode('isle',[-15.2,-1,-Math.PI/2]),'오늘도')}
function nicheAt(face,uv){const S=face.userData.sec,k=Math.min(S.cols-1,Math.floor(uv.x*S.cols)),r=Math.min(S.rows-1,Math.floor((1-uv.y)*S.rows));return S.start+r*S.cols+k}
function nicheFront(n){const S=secOf(n),i=n-S.start,k=i%S.cols,p=S.g.localToWorld(new T.Vector3(-S.W/2+(k+.5)*1.25,0,2.2));return [p.x,p.z]}
function visitNiche(n){const [x,z]=nicheFront(n);walkTo(x,z,()=>openNiche(n),secOf(n).name+' '+n+'번 추모함')}
function openNiche(n){pruneSeats();const S=secOf(n);seatSel=n;doorOpen=false;q('seatGrid').hidden=true;q('seatsTitle').textContent='🕯️ '+S.name+' · '+n+'번 추모함'
 q('seatsSub').textContent=seatData[n]?'소중한 이름이 머무는 추모함이에요.':'아직 비어 있는 추모함이에요. 이곳을 분양받아 이름과 사진을 모실 수 있어요.';renderSeats();q('seats').showModal()}
// ═════════ 잔잔한 추모 음악 (Web Audio로 직접 연주 · 저작권 걱정 없음) ═════════
const calm=(()=>{let ac=null,master,nat,windG,rainG,wet,dry,timer=null,nextBar=0,bar=0,nextNote=0,nextChirp=0,lv={m:0,n:0,w:0,r:0,x:0},xg,xd,xs,songI=0,songAt=0,evI=0,song=null
 let on=true;try{on=localStorage.getItem('calmMusic2')!=='off'}catch{}
 const CH=[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,62]]   // Cmaj7 · Am7 · Fmaj7 · Gsus
 const MEL=[[72,76,79,83,84],[69,72,76,79,81],[69,72,77,81,84],[67,71,74,79,83]]
 const hz=m=>440*Math.pow(2,(m-69)/12)
 function init(){if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0
  const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;master.connect(lp);lp.connect(ac.destination)
  const rv=ac.createConvolver(),len=ac.sampleRate*4.5,buf=ac.createBuffer(2,len,ac.sampleRate)
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}rv.buffer=buf
  wet=ac.createGain();wet.gain.value=.55;dry=ac.createGain();dry.gain.value=.6;rv.connect(wet);wet.connect(master);dry.connect(master);dry.rv=rv
  // 자연 소리: 풀벌레(귀뚜라미) + 아주 옅은 밤바람
  nat=ac.createGain();nat.gain.value=0;nat.connect(ac.destination)
  const nb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),nd=nb.getChannelData(0);let p=0;for(let i=0;i<nd.length;i++){p=p*.985+(Math.random()*2-1)*.015;nd[i]=p*3}
  windG=ac.createGain();windG.gain.value=0;windG.connect(ac.destination)
  const wind=ac.createBufferSource();wind.buffer=nb;wind.loop=true;const wf=ac.createBiquadFilter();wf.type='lowpass';wf.frequency.value=950;const wg=ac.createGain();wg.gain.value=.9
  const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.07;lg.gain.value=.18;lfo.connect(lg);lg.connect(wg.gain);lfo.start()
  wind.connect(wf);wf.connect(wg);wg.connect(windG);wind.start()
  // 빗소리: 잔잔한 흰 소음을 걸러 '사아아' 하게
  rainG=ac.createGain();rainG.gain.value=0;rainG.connect(ac.destination);const rb=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),rd=rb.getChannelData(0);for(let i=0;i<rd.length;i++)rd[i]=(Math.random()*2-1)*(Math.random()<.002?2.2:.5)
  const rs=ac.createBufferSource();rs.buffer=rb;rs.loop=true;const rh=ac.createBiquadFilter();rh.type='bandpass';rh.frequency.value=2600;rh.Q.value=.5;const rl=ac.createBiquadFilter();rl.type='lowpass';rl.frequency.value=6500;const rv2=ac.createGain();rv2.gain.value=.22;rs.connect(rh);rh.connect(rl);rl.connect(rv2);rv2.connect(rainG);rs.start()
  // 🎄 캐럴 오르골: 따로 묶은 소리 길(마을에서만)
  xg=ac.createGain();xg.gain.value=0;const xl=ac.createBiquadFilter();xl.type='lowpass';xl.frequency.value=5200;xg.connect(xl);xl.connect(ac.destination)
  xd=ac.createGain();xd.gain.value=1.3;xd.connect(xg);const xr=ac.createConvolver();xr.buffer=buf;xs=ac.createGain();xs.gain.value=.32;xs.connect(xr);const xw=ac.createGain();xw.gain.value=.6;xr.connect(xw);xw.connect(xg)}
 function xt(f,t,dur,vol,type='sine',att=.004){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(xd);g.connect(xs);o.start(t);o.stop(t+dur+.05)}
 function mbox(m,t){const f=hz(m+12);xt(f,t,1.9,.12);xt(f*2,t,.7,.035);xt(f*3.02,t,.32,.014);xt(f*5.4,t,.07,.008,'triangle',.001)}
 function chord(c,t,d){xt(hz(c[0]),t,Math.min(d,3.2),.085,'sine',.02);for(const m of c.slice(1))xt(hz(m),t,d*.95,.018,'triangle',.35)}
 function jingle(t,v){const len=Math.floor(ac.sampleRate*.16),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,4)*(Math.random()<.3?1:.3)
  const s=ac.createBufferSource();s.buffer=b;const bq=ac.createBiquadFilter();bq.type='bandpass';bq.frequency.value=7200;bq.Q.value=1.4;const g=ac.createGain();g.gain.value=v;s.connect(bq);bq.connect(g);g.connect(xd);s.start(t)}
 // 저작권이 끝난 전통 캐럴: 고요한 밤(1818) · 징글벨(1857) · We Wish You a Merry Christmas(전래)
 const SONGS=(()=>{const N={C:60,D:62,E:64,F:65,G:67,A:69,B:71,c:72,d:74,e:76,f:77},CH={C:[36,55,60,64],F:[41,57,60,65],G:[43,55,59,62],G7:[43,53,59,62],D7:[38,54,57,60],E7:[40,56,59,62],Am:[45,57,60,64]}
  const mk=(u,mel,chs,cl,c0=0,bells=false)=>{const ev=[];let t=0;for(const tk of mel.split(' ')){ev.push([t,0,N[tk[0]]]);t+=+tk.slice(1)*u}
   let tc=c0*u;for(const c of chs.split(' ')){ev.push([tc,1,CH[c],cl*u]);tc+=cl*u}
   if(bells)for(let b=0,i=0;b<t-.01;b+=u,i++)ev.push([b,2,i%2?.05:.022]);ev.sort((a,b)=>a[0]-b[0]);return {ev,len:Math.max(t,tc)}}
  return [mk(.28,'G3 A1 G2 E6 G3 A1 G2 E6 d4 d2 B6 c4 c2 G6 A4 A2 c3 B1 A2 G3 A1 G2 E6 A4 A2 c3 B1 A2 G3 A1 G2 E6 d4 d2 f3 d1 B2 c6 e6 c3 G1 E2 G3 F1 D2 C12','C C C C G G C C F F C C F F C C G G7 C C C G7 C C',6),
   mk(.46,'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4','C C C C F C G G C C C C F C G7 C',4,0,true),
   mk(.27,'G2 c2 c1 d1 c1 B1 A2 A2 A2 d2 d1 e1 d1 c1 B2 G2 G2 e2 e1 f1 e1 d1 c2 A2 G1 G1 A2 d2 B2 c6','C F D7 G E7 Am G7 C',6,2)]})()
 function tone(f,t,dur,vol,type,att){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dry);g.connect(dry.rv);o.start(t);o.stop(t+dur+.1)}
 function pad(ch,t){for(const m of ch){tone(hz(m),t,9.5,.07,'sine',3);tone(hz(m)*1.003,t,9.5,.03,'triangle',3.5)}}
 function bell(m,t){tone(hz(m),t,3.2,.16,'triangle',.01);tone(hz(m)*2,t,1.4,.04,'sine',.01)}
 const crickets=[{f:4300,pan:-.6,vol:.08},{f:4720,pan:.5,vol:.065},{f:3950,pan:.1,vol:.045},{f:5100,pan:-.2,vol:.035}]
 function chirp(c,t){const pn=ac.createStereoPanner?ac.createStereoPanner():null,n=2+Math.floor(Math.random()*3)
  for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),st=t+i*.055;o.type='sine';o.frequency.value=c.f*(1+(Math.random()-.5)*.01)
   g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime(c.vol,st+.008);g.gain.linearRampToValueAtTime(0,st+.035)
   o.connect(g);if(pn){pn.pan.value=c.pan;g.connect(pn)}else g.connect(nat);o.start(st);o.stop(st+.05)}
  if(pn)pn.connect(nat)}
 function tick(){const now=ac.currentTime
  if(lv.m>0)while(nextBar<now+.6){const k=bar%4;pad(CH[k],nextBar);if(nextNote<nextBar)nextNote=nextBar+.8
   while(nextNote<nextBar+8){if(Math.random()<.78){const sc=MEL[k];bell(sc[Math.floor(Math.random()*sc.length)],nextNote)}nextNote+=[1.2,1.6,2,2.4][Math.floor(Math.random()*4)]}
   nextBar+=8;bar++}
  else nextBar=Math.max(nextBar,now)
  if(lv.n>0)while(nextChirp<now+.6){for(const c of crickets)if(Math.random()<.55)chirp(c,nextChirp+Math.random()*.25);nextChirp+=.35+Math.random()*.45}
  else nextChirp=Math.max(nextChirp,now)
  if(lv.x>0){if(!song){song=SONGS[songI%SONGS.length];songAt=Math.max(songAt,now+.4);evI=0}
   while(evI<song.ev.length&&songAt+song.ev[evI][0]<now+.8){const [o,k,a,d]=song.ev[evI],t=songAt+o;if(k===0)mbox(a,t);else if(k===1)chord(a,t,d);else jingle(t,a);evI++}
   if(evI>=song.ev.length){songAt+=song.len+4;song=null;songI++}}
  else{song=null;songAt=now}}
 function apply(){const m=on?lv.m:0,n=on?lv.n:0,w=on?lv.w:0,r=on?lv.r:0,x=on?lv.x:0;if(!ac){if(!m&&!n&&!w&&!r&&!x)return;init()}if(ac.state==='suspended')ac.resume().catch(()=>{})
  const t=ac.currentTime;for(const [g,v] of [[master,m],[nat,n],[windG,w],[rainG,r],[xg,x]]){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(v,t+2.5)}
  if((m||n||x)&&!timer){nextBar=Math.max(nextBar,t+.1);nextChirp=Math.max(nextChirp,t+.2);timer=setInterval(tick,250);tick()}
  if(!m&&!n&&!x&&timer){const tt=timer;setTimeout(()=>{if(!(on&&(lv.m||lv.n||lv.x))){clearInterval(tt);if(timer===tt)timer=null}},2800)}}
 const wake=()=>{if(on&&(lv.m||lv.n||lv.w||lv.r||lv.x)){if(!ac)init();if(ac.state!=='running')ac.resume().catch(()=>{});apply()}}
 for(const ev of ['click','touchend','keydown'])addEventListener(ev,wake,{passive:true});addEventListener('pointerdown',wake,{passive:true});addEventListener('keydown',wake)
 return {set(m,n,w=0,r=0,x=0){lv={m,n,w,r,x};apply()},toggle(){on=!on;try{localStorage.setItem('calmMusic2',on?'on':'off')}catch{}apply();return on},get on(){return on}}})()
const musicBtn=document.createElement('button');musicBtn.hidden=true;q('talk').before(musicBtn)
const sndBtn=document.createElement('button');sndBtn.className='sndBadge';sndBtn.title='소리 켜기/끄기';{const mq=matchMedia('(max-width:520px)'),place=()=>(mq.matches?document.body:document.querySelector('header')).append(sndBtn);place();mq.addEventListener?.('change',place)}
const musicLabel=()=>{musicBtn.textContent=calm.on?'🔊 소리 ON':'🔇 소리 OFF';sndBtn.textContent=calm.on?'🔊':'🔇';sndBtn.classList.toggle('off',!calm.on)}
musicBtn.onclick=sndBtn.onclick=()=>{calm.toggle();musicLabel();toast(calm.on?'🔊 소리를 켰어요':'🔇 소리를 껐어요',1800)};musicLabel()
// 🧪 테스트 기간 전용: 배를 타지 않고 바로 오가기
const isOwner=()=>{try{return localStorage.getItem('boriOwner')==='1'||isAdmin()}catch{return false}}
const warpBtn=document.createElement('button');warpBtn.hidden=!(TEST_OPEN&&isOwner());warpBtn.style.cssText='background:#3b3a78;color:#fff';q('talk').before(warpBtn)
const warpLabel=m=>warpBtn.textContent=m==='park'?'🧪 오늘도 바로가기':'🧪 마을 바로가기'
warpBtn.onclick=()=>{if(voyage)return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());const toIsle=mode==='park';fadeThen(()=>toIsle?setMode('isle',[0,22.4,0]):setMode('park'),toIsle?'오늘도':'마을')}
warpLabel(mode)
function musicFor(m){try{warpLabel(m)}catch{}const out=m==='park'||m==='isle',wx=typeof weatherNow==='string'?weatherNow:'clear';const xm=m==='park'&&xmasOn();calm.set(m==='mem'?.8:0,m==='isle'?.8:0,m==='isle'?.6:m==='park'?(xm?.3:wx==='snow'?.7:.5):0,out&&wx==='rain'?.55:0,xm?.9:0)}
function fadeThen(fn,label){const f=q('fade');f.querySelector('span').textContent=label||(onIsle||inHall?'오늘도':'마을');f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),150)},700)}
// ═════════ 🎈 놀이터 풍선 띄우기 · 하루 100개 한정 · 1시간 동안 하늘에 · 메모 10자 ═════════
const BAL_COST=3,BAL_LIFE=36e5,BAL_DAY_MAX=100,BAL_COLORS=[['#ff6b8a','분홍'],['#ffd166','노랑'],['#7ec8f2','하늘'],['#9be3b0','민트'],['#c8a6ff','보라'],['#ffa66b','주황'],['#ffffff','하양']]
let balloons=[],balColor=BAL_COLORS[0][0];try{balloons=JSON.parse(localStorage.getItem('boriBalloons')||'[]').filter(b=>Date.now()-b.at<BAL_LIFE)}catch{}
const balGroup=group(park),balLive=[]
const balToday=()=>{if(NET&&NET.ready&&NET.balDay!=null)return NET.balDay;const d=new Date().toDateString();try{const o=JSON.parse(localStorage.getItem('boriBalloonDay')||'{}');return o.d===d?o.n:0}catch{return 0}}
const saveBal=()=>{try{localStorage.setItem('boriBalloons',JSON.stringify(balloons))}catch{}}
function spawnBalloon(b,fresh){const g=group(balGroup);const bm=new T.MeshStandardMaterial({color:b.c,emissive:b.c,emissiveIntensity:.55,roughness:.35});const body=put(g,new T.Mesh(sphere,bm),0,0,0);body.scale.set(.6,.74,.6);put(g,new T.Mesh(new T.ConeGeometry(.1,.16,10),bm),0,-.78,0).rotation.x=Math.PI;put(g,new T.Mesh(sphere,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55})),-.2,.25,.42).scale.set(.1,.16,.05)
 const str=pole(g,0xf4f4f4,0,-1.55,0,.01,1.5);const memo=statusSprite(b.m,1.25);memo.position.set(0,.85,0);g.add(memo)
 playG.updateMatrixWorld(true);const c=playG.localToWorld(new T.Vector3(-2.9,0,3.9)),fin=new T.Vector3(b.x,b.y,b.z)
 if(fresh)g.position.set(c.x,2.4,c.z);else g.position.copy(fin);balLive.push({g,b,from:g.position.clone(),to:fin,t:fresh?0:1,ph:Math.random()*6})}
function balTick(){const now=performance.now()/1000;for(let i=balLive.length-1;i>=0;i--){const L=balLive[i]
  if(Date.now()-L.b.at>=BAL_LIFE){L.g.removeFromParent();balLive.splice(i,1);continue}
  if(L.t<1){L.t=Math.min(1,L.t+1/60/9);const e=1-Math.pow(1-L.t,3);L.g.position.lerpVectors(L.from,L.to,e)}
  else L.g.position.set(L.to.x+Math.sin(now*.4+L.ph)*.35,L.to.y+Math.sin(now*.7+L.ph)*.3,L.to.z+Math.cos(now*.35+L.ph)*.35)
  L.g.rotation.z=Math.sin(now*.9+L.ph)*.08}
 if(balLive.length!==balloons.filter(b=>Date.now()-b.at<BAL_LIFE).length){balloons=balloons.filter(b=>Date.now()-b.at<BAL_LIFE);saveBal()}
 requestAnimationFrame(balTick)}
setTimeout(()=>{try{balloons.forEach(b=>spawnBalloon(b,false));balTick()}catch(e){console.warn('balloon',e)}},0)
document.body.append(el('dialog',{id:'balDlg',className:'menuDlg'},el('h3',{},'🎈 풍선 띄우기'),el('p',{className:'sub',id:'balSub'}),
 el('form',{id:'balForm'},el('input',{id:'balMsg',maxLength:10,placeholder:'하고 싶은 말 (10자까지)',autocomplete:'off',required:true}),el('div',{id:'balSw'}),el('p',{className:'sub',id:'balInfo'}),el('button',{type:'button',id:'balClose',textContent:'닫기'}),' ',el('button',{id:'balGo',textContent:'🎈 💎3 쓰고 띄우기'}))))
q('balClose').onclick=()=>q('balDlg').close()
function renderBalSw(){const w=q('balSw');w.replaceChildren();for(const [c,n] of BAL_COLORS){const b=el('button',{type:'button',title:n,className:c===balColor?'on':''});b.style.background=c;b.onclick=()=>{balColor=c;renderBalSw()};w.append(b)}}
function openBalloon(){const left=BAL_DAY_MAX-balToday();q('balSub').textContent='풍선 하나에 💎 '+BAL_COST+' 크레딧 (지금 '+credits()+') · 오늘 남은 풍선 '+Math.max(0,left)+' / '+BAL_DAY_MAX+'개 · 1시간 동안 하늘에 떠 있어요'
 q('balInfo').textContent='지금 하늘에 떠 있는 풍선 '+balloons.filter(b=>Date.now()-b.at<BAL_LIFE).length+'개';q('balForm').reset();q('balGo').disabled=left<=0;if(left<=0)q('balInfo').textContent='오늘 풍선 100개가 모두 날아갔어요. 내일 다시 띄워 주세요 🎈';renderBalSw();q('balDlg').showModal()}
q('balForm').onsubmit=e=>{e.preventDefault();const m=q('balMsg').value.trim().slice(0,10);if(!m)return;if(balToday()>=BAL_DAY_MAX)return openBalloon();if(credits()<BAL_COST){q('balInfo').textContent='💎 크레딧이 부족해요. 풍선 하나에 '+BAL_COST+' 크레딧이 필요해요.';return}addCredits(-BAL_COST)
 playG.updateMatrixWorld(true);const c=playG.getWorldPosition(new T.Vector3()),a=Math.random()*Math.PI*2,r=2+Math.random()*7
 const b={m,c:balColor,at:Date.now(),x:c.x+Math.cos(a)*r,y:7+Math.random()*6,z:c.z+Math.sin(a)*r};balloons.push(b);saveBal()
 try{localStorage.setItem('boriBalloonDay',JSON.stringify({d:new Date().toDateString(),n:balToday()+1}))}catch{}
 spawnBalloon(b,true);netBalAdd(b);q('balDlg').close();toast('🎈 "'+m+'" 풍선이 하늘로 올라가요 · 1시간 동안 떠 있어요 (💎 -'+BAL_COST+')',3500)}
// ═════════ 🕯️ 헌화대 (오늘도 추모관 가운데) ═════════
const ALT_LIFE=36e5
let altarOffers=[];try{altarOffers=JSON.parse(localStorage.getItem('altarOffers')||'[]').filter(o=>Date.now()-o.at<ALT_LIFE)}catch{}
const saveAltar=()=>{try{localStorage.setItem('altarOffers',JSON.stringify(altarOffers))}catch{}}
const emoSprite=e=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.font='76px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,48,54);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,toneMapped:false}));sp.scale.setScalar(.42);return sp}
function drawAltar(){if(!altarOfferG)return;altarOfferG.clear();altarOffers=altarOffers.filter(o=>Date.now()-o.at<ALT_LIFE)
 altarOffers.slice(-18).forEach((o,i)=>{const sp=emoSprite(o.e),row=Math.floor(i/9),col=i%9;sp.position.set(-1.7+col*.42,1.42+row*.02,-4.3+row*.32);altarOfferG.add(sp)})
 const lit=+(localStorage.getItem('altarCandle')||0)>Date.now();altarFlames.forEach(f=>{f.material.color.set(lit?0xffc24a:0xb8a27a);f.scale.set(lit?.08:.06,lit?.14:.09,lit?.08:.06)})}
const todayKey=()=>new Date().toDateString()
document.body.append(el('dialog',{id:'altarDlg',className:'menuDlg'},el('h3',{},'🕯️ 헌화대'),el('p',{className:'sub',id:'altSub'}),el('div',{className:'menuList',id:'altList'}),el('p',{className:'sub',id:'altMsg'}),el('button',{type:'button',id:'altClose',textContent:'닫기'})))
q('altClose').onclick=()=>q('altarDlg').close()
function openAltar(){renderAltar();q('altMsg').textContent='';q('altarDlg').showModal()}
function renderAltar(){altarOffers=altarOffers.filter(o=>Date.now()-o.at<ALT_LIFE);const L=q('altList');L.replaceChildren()
 const flowers=altarOffers.filter(o=>o.e==='🌼').length,lit=+(localStorage.getItem('altarCandle')||0)>Date.now()
 q('altSub').textContent='그리운 이를 위해 꽃과 마음을 올려요 · 오늘 올라온 국화 '+flowers+'송이'
 const done=localStorage.getItem('altarFlowerDay')===todayKey()
 const fl=el('button',{type:'button',textContent:done?'🌼 오늘은 국화를 이미 올렸어요':'🌼 국화 한 송이 올리기 (하루 1번 · 무료)'});fl.disabled=done
 fl.onclick=()=>{const o={e:'🌼',at:Date.now()};altarOffers.push(o);saveAltar();netAltarAdd(o);try{localStorage.setItem('altarFlowerDay',todayKey())}catch{}drawAltar();renderAltar();q('altMsg').textContent='🌼 하얀 국화 한 송이를 올렸어요.'}
 const cd=el('button',{type:'button',textContent:lit?'🕯️ 촛불이 켜져 있어요 (10분)':'🕯️ 촛불 켜기'});cd.disabled=lit
 cd.onclick=()=>{try{localStorage.setItem('altarCandle',Date.now()+6e5)}catch{}drawAltar();renderAltar();q('altMsg').textContent='🕯️ 헌화대에 촛불을 밝혔어요. 10분 동안 따뜻하게 켜져 있어요.';setTimeout(drawAltar,6e5+500)}
 const pr=el('button',{type:'button',textContent:'🙏 묵념하기 (30초)'});pr.onclick=()=>{q('altarDlg').close();startSilence()}
 L.append(fl,cd,pr)
 const have=ALL_ITEMS.filter(([id])=>inv[id]>0)
 if(have.length){const sel=el('select');have.forEach(([id,e,n])=>sel.append(el('option',{value:id,textContent:e+' '+n+' ('+inv[id]+')'})))
  const put1=el('button',{type:'button',textContent:'🎒 올리기'});put1.onclick=()=>{const id=sel.value;if(!(inv[id]>0))return;inv[id]--;saveInv();const [,e,n]=itemOf(id);const o={e,at:Date.now()};altarOffers.push(o);saveAltar();netAltarAdd(o);drawAltar();renderAltar();q('altMsg').textContent=e+' '+n+'을(를) 헌화대에 올렸어요.'}
  L.append(el('div',{className:'menuRow'},el('span',{textContent:'가방에서'}),sel,put1))}
 else L.append(el('p',{className:'sub',textContent:'🎒 가방에 꽃이나 간식이 있으면 여기에도 올릴 수 있어요. (꽃·기념품 가게 · 샵 간식 코너)'}))
 L.append(el('p',{className:'sub',textContent:'올린 꽃과 간식은 1시간 동안 헌화대에 놓여 있어요.'}))}
document.body.append(el('div',{id:'silence'},el('p',{className:'sTxt'},'잠시, 그리운 이를 떠올려요'),el('p',{className:'sNum'}),el('button',{type:'button',className:'sEnd',textContent:'마치기'})))
let silT=null
function startSilence(){const o=q('silence'),n=o.querySelector('.sNum');let left=30;o.classList.add('on');n.textContent=left;clearInterval(silT);silT=setInterval(()=>{left--;n.textContent=left;if(left<=0)endSilence()},1000)}
function endSilence(){clearInterval(silT);const o=q('silence');if(!o.classList.contains('on'))return;o.classList.remove('on');toast('🙏 마음이 잘 전해졌을 거예요.',3000)}
q('silence').querySelector('.sEnd').onclick=endSilence
// ═════════ 🌦 서울 실시간 날씨: 비가 오면 비, 눈이 오면 눈 (마을 · 오늘도 바깥) ═════════
var weatherNow='clear'
const WX_N=1400,rainGeo=new T.BufferGeometry(),rainPos=new Float32Array(WX_N*6),snowGeo=new T.BufferGeometry(),snowPos=new Float32Array(WX_N*3),snowPh=new Float32Array(WX_N)
const wxR=22,wxH=18
for(let i=0;i<WX_N;i++){const x=(Math.random()*2-1)*wxR,y=Math.random()*wxH,z=(Math.random()*2-1)*wxR;rainPos.set([x,y,z,x,y-.45,z],i*6);snowPos.set([x,y,z],i*3);snowPh[i]=Math.random()*6.28}
rainGeo.setAttribute('position',new T.BufferAttribute(rainPos,3));snowGeo.setAttribute('position',new T.BufferAttribute(snowPos,3))
const rainFx=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xbcd4ee,transparent:true,opacity:.45,depthWrite:false}));rainFx.frustumCulled=false;rainFx.visible=false;S.add(rainFx)
const flake=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ffffffcc');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,32,32);return new T.CanvasTexture(c)})()
const snowFx=new T.Points(snowGeo,new T.PointsMaterial({map:flake,size:.32,transparent:true,opacity:.95,depthWrite:false,sizeAttenuation:true}));snowFx.frustumCulled=false;snowFx.visible=false;S.add(snowFx)
let wxLast=performance.now()
function wxTick(){const now=performance.now(),dt=Math.min(.05,(now-wxLast)/1000);wxLast=now;const out=(mode==='park'||mode==='isle')&&!photoCam
 rainFx.visible=out&&weatherNow==='rain';const xs=XM.on&&mode==='park'&&weatherNow!=='rain';snowFx.visible=out&&(weatherNow==='snow'||xs);snowGeo.setDrawRange(0,weatherNow==='snow'?WX_N:560)
 if(rainFx.visible){rainFx.position.set(C.position.x,0,C.position.z);for(let i=0;i<WX_N;i++){const k=i*6;let y=rainPos[k+1]-dt*22;if(y<-1)y+=wxH+1;rainPos[k+1]=y;rainPos[k+4]=y-.45}rainGeo.attributes.position.needsUpdate=true}
 if(snowFx.visible){snowFx.position.set(C.position.x,0,C.position.z);const t=now/1000;for(let i=0;i<WX_N;i++){const k=i*3;let y=snowPos[k+1]-dt*1.3;if(y<-.5)y+=wxH;snowPos[k+1]=y;snowPos[k]+=Math.sin(t*.8+snowPh[i])*dt*.35;snowPos[k+2]+=Math.cos(t*.6+snowPh[i])*dt*.25}snowGeo.attributes.position.needsUpdate=true}
 requestAnimationFrame(wxTick)}
requestAnimationFrame(wxTick)
function setWeather(w,announce){const prev=weatherNow;weatherNow=w;try{musicFor(mode)}catch{}if(announce&&w!==prev&&w!=='clear')toast(w==='rain'?'🌧 마을에 비가 와요.':'❄️ 마을에 눈이 와요.',4500)}
async function fetchWeather(){const force=new URLSearchParams(location.search).get('weather')||(location.hash.match(/weather=(\w+)/)||[])[1];if(force)return setWeather(force==='rain'||force==='snow'?force:'clear',true)
 try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.978&current=weather_code,precipitation,rain,showers,snowfall&timezone=Asia%2FSeoul');const j=await r.json(),c=j.current||{},code=c.weather_code
  const snow=(code>=71&&code<=77)||code===85||code===86||c.snowfall>0,rain=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95||c.rain>0||c.showers>0
  setWeather(snow?'snow':rain?'rain':'clear',true)}catch{}}
fetchWeather();setInterval(fetchWeather,15*60*1000)
const MAP_PINS=[['✦','소망나무',0,3.6,()=>visit(0)],['▣','추억미술관',-21.8,0,()=>visit(1)],['⛴','오늘도 선착장',2.4,-21.6,()=>visit(2)],['🎫','매표소',12,-15,()=>visit(3)],['📸','보리네컷 샵',-15.4,15.4,()=>visit(4)],['🛝','놀이터',-14.5,-14.5,()=>walkTo(-14.5,-11.2,null,'놀이터')],['🎈','풍선 띄우기',-8.5,-10.5,()=>playVisit('balloon')],['🚪','마을 입구',0,20,()=>walkTo(0,20,null,'마을 입구')]]
document.body.append(el('dialog',{id:'mapDlg',className:'menuDlg'},el('h3',{},'🌏 마을 지도'),el('p',{className:'sub'},'가고 싶은 곳을 누르면 걸어가요'),el('div',{id:'mapBox'}),el('button',{type:'button',id:'mapClose',textContent:'닫기'})))
q('mapClose').onclick=()=>q('mapDlg').close()
function openMap(){if(voyage)return;const isl=onIsle,box=q('mapBox'),R=isl?31:29,CX=0,CZ=isl?3:0,P=(x,z)=>[(x-CX+R)/(2*R)*100,(z-CZ+R)/(2*R)*100]
 const pins=isl?[['🏛','기억의 전당',1],['🕯️','오늘도 추모관',2],['✦','별의 언덕',4],['✉','하늘 우체국',5],['💐','꽃 · 기념품',6],['🎫','매표소',7],['⛴','배 타는 곳',0]].map(([ic,nm,i])=>[ic,nm,isleSpots[i].x,isleSpots[i].z,()=>i===7?joinQueue(isleQ):isleVisit(i)]):MAP_PINS
 q('mapDlg').querySelector('h3').textContent=isl?'🌏 오늘도 지도':'🌏 마을 지도';box.replaceChildren(el('div',{className:'mapSea'}),el('div',{className:'mapLand'}),el('div',{className:'mapRoad v'}),el('div',{className:'mapRoad h'}))
 for(const [ic,nm,x,z,go] of pins){const [l,t]=P(x,z),b=el('button',{type:'button',className:'mapPin'},el('i',{textContent:ic}),el('span',{textContent:nm}));b.style.left=l+'%';b.style.top=t+'%';b.onclick=()=>{q('mapDlg').close();go()};box.append(b)}
 const [hl,ht]=P(Math.max(-R,Math.min(R,pos.x)),Math.max(-R,Math.min(R,pos.z))),me=el('div',{className:'mapMe',textContent:'나'});me.style.left=hl+'%';me.style.top=ht+'%';box.append(me)
 box.classList.toggle('isl',isl);box.append(el('div',{className:'mapN',textContent:isl?'아래쪽 ▼ 바다 · 배 타고 마을로':'▲ 바다 · 오늘도 방향'}));q('mapDlg').showModal()}
document.head.append(el('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Jua&display=swap'}));const goOv=el('div',{id:'goOv'},el('div',{className:'face'},el('img',{className:'o',src:'assets/face-open.png',alt:''}),el('img',{className:'c',src:'assets/face-close.png',alt:''})),el('p',{},el('b',{className:'goTxt'},'오늘도로 가는 중'),el('span',{className:'dots'},el('i',{},'.'),el('i',{},'.'),el('i',{},'.'))),el('div',{className:'wave'}));document.body.append(goOv)
function startVoyage(dest){if(voyage)return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());{const I=dest==='isle',[o,c]=goOv.querySelectorAll('.face img');o.src=I?'assets/face-open.png':'assets/boy-face-open.png';c.src=I?'assets/face-close.png':'assets/boy-face-close.png';goOv.querySelector('.goTxt').textContent=I?'오늘도로 가는 중':'마을로 가는 중';goOv.classList.toggle('home',!I);goOv.classList.add('on');clearTimeout(goOv._t);goOv._t=setTimeout(()=>goOv.classList.remove('on'),2600)}
 fadeThen(()=>{setMode(dest);const toIsle=dest==='isle'
  voyage={dest,t:0,dur:toIsle?7:6,from:toIsle?new T.Vector3(4.4,0,80):new T.Vector3(0,0,-72),to:toIsle?new T.Vector3(4.4,0,29.5):new T.Vector3(0,0,pierZ1-2.6)}
  ferry.rotation.set(0,toIsle?Math.PI:0,0);ferry.position.copy(voyage.from)})}
function voyageTick(dt,t){
 voyage.t+=dt;const k=Math.min(1,voyage.t/voyage.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2
 ferry.position.lerpVectors(voyage.from,voyage.to,e);ferry.position.y=Math.sin(t*2.2)*.06;ferry.rotation.z=Math.sin(t*1.7)*.03;ferry.updateMatrixWorld(true)
 const fcx=C.position.x-ferry.position.x,fcz=C.position.z-ferry.position.z,fl=Math.hypot(fcx,fcz)||1,art=ferryArt.ready
 if(art){pos.set(ferry.position.x+fcx/fl*1.5,ferry.position.y+1.55,ferry.position.z+fcz/fl*1.5)}else pos.copy(ferry.localToWorld(new T.Vector3(0,.67,-1.15)))
 hero.rotation.y=ferry.rotation.y+Math.PI
 if(art)dog.position.set(pos.x+fcz/fl*.8,pos.y,pos.z-fcx/fl*.8);else dog.position.copy(ferry.localToWorld(new T.Vector3(.55,.67,-1.75)));dog.rotation.y=hero.rotation.y
 if(k>=1){const d=voyage.dest;voyage=null;goOv.classList.remove('on');ferry.rotation.z=0;ferry.position.y=0
  if(d==='isle'){pos.set(0,0,28.6);hero.rotation.y=Math.PI;goal=null;target=plan(0,22.4)}else{pos.set(0,0,pierZ1+1.4);hero.rotation.y=Math.PI;ferry.rotation.y=Math.PI}
  dog.position.set(pos.x+.86,0,pos.z+.2)}
}
function renderMyStars(){const L=q('myStars');L.replaceChildren();const mine=stars.map((d,i)=>[d,i]).filter(([d])=>d.mine!==false)
 if(!mine.length)return
 L.append(el('li',{className:'head',textContent:'내가 띄운 별 '+mine.length+'개'}))
 for(const [d,i] of mine){const go=el('button',{type:'button',textContent:'🔭'}),del=el('button',{type:'button',className:'del',textContent:'지우기'})
  go.onclick=()=>{q('star').close();focusI=mine.findIndex(([,j])=>j===i)-1;findMyStar()}
  del.onclick=()=>{if(!confirm('"'+d.name+'" 별을 하늘에서 지울까요? 지운 별은 되돌릴 수 없어요.'))return;removeStar(i)}
  L.append(el('li',{},el('span',{className:'dot',textContent:'✦'}),el('b',{textContent:d.name}),el('small',{textContent:d.note||''}),go,del))}}
function removeStar(i){netDel('stars',stars[i]&&stars[i].id,'stars');const old=stars.splice(i,1);try{localStorage.setItem('onuldoStars',JSON.stringify(stars))}catch{stars.splice(i,0,...old);return}
 starRing.removeFromParent();starRing.visible=false;starFocus=null;rising.length=0;starGroup.clear();stars.forEach((_,k)=>spawnStar(k,false))
 q('starMsg').textContent='🌙 별을 지웠어요. 지금 하늘에 떠 있는 별 '+stars.length+'개';renderMyStars()}
function openStar(){q('starForm').reset();q('starMsg').textContent='지금 하늘에 떠 있는 별 '+stars.length+'개';renderMyStars();q('star').showModal()}
q('starClose').onclick=()=>q('star').close()
q('starFind').onclick=findMyStar
q('starForm').onsubmit=e=>{e.preventDefault();const name=q('starName').value.trim();if(!name)return
 if(stars.length>=80){q('starMsg').textContent='별은 80개까지 띄울 수 있어요.';return}
 const d={mine:true,name,note:q('starNote').value.trim(),color:(q('starForm').querySelector('input[name=hue]:checked')||{}).value||'gold',at:Date.now()};stars.push(d)
 try{localStorage.setItem('onuldoStars',JSON.stringify(stars))}catch{stars.pop();q('starMsg').textContent='저장하지 못했어요.';return}
 spawnStar(stars.length-1,true);q('star').close();addCredits(1,'별 띄우기');netStarAdd(d);toast('✦ "'+name+'" 별이 떠올랐어요 · 내리기 전까지 계속 빛나요',3500);gazeUntil=clock.elapsedTime+7}
// ═════════ 🎄 연말 · 크리스마스 마을 (12/1 ~ 1/10, ?xmas=1 / ?xmas=0 으로 강제) ═════════
function xmasOn(){const f=new URLSearchParams(location.search).get('xmas');if(f)return f!=='0';const d=new Date(),m=d.getMonth();return m===11||(m===0&&d.getDate()<=10)}
const XM={on:xmasOn(),bulbs:null}
if(XM.on)try{(()=>{
 const X=group(park),bp=[],bc=[],bph=[],W=new T.Vector3()
 const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,255,255,.85)');g.addColorStop(.5,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 const addBulb=(x,y,z,c)=>{bp.push(x,y,z);const k=new T.Color(c);bc.push(k.r,k.g,k.b);bph.push(Math.random()*6.283)}
 const STD=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m},o))
 const velvet=STD(0xb3122e,.5,.05),gold=STD(0xe0b03c,.28,.75),wire=STD(0x1d3a24,.8)
 const WARM=[0xffe2a8,0xffd27a,0xffc56b],MULTI=[0xffd27a,0xff4d5e,0x6fd38a,0x7fc4ff,0xffe2a8,0xffa64d]
 // 🎀 리본 (등불 기둥 · 아치에 달기)
 function bow(p,x,y,z,ry,s=1){const g=group(p,x,y,z);g.rotation.y=ry;g.scale.setScalar(s);const tor=new T.TorusGeometry(.075,.026,8,18)
  for(const sd of [-1,1]){const l=put(g,new T.Mesh(tor,velvet),sd*.075,.02,0);l.rotation.z=sd*.5;l.scale.set(1,.7,1);const tl=put(g,new T.Mesh(cube,velvet),sd*.045,-.1,0);tl.scale.set(.04,.17,.012);tl.rotation.z=sd*.32}
  put(g,new T.Mesh(sphere,velvet),0,.01,.01).scale.setScalar(.034);return g}
 // 💡 전구 줄 (두 지점 사이를 늘어지게)
 function strand(a,b,sag,pal,step=.3){const n=Math.max(4,Math.round(a.distanceTo(b)/step)),pts=[]
  for(let i=0;i<=n;i++){const u=i/n,p=new T.Vector3().lerpVectors(a,b,u);p.y-=Math.sin(Math.PI*u)*sag;pts.push(p);if(i&&i<n)addBulb(p.x,p.y-.05,p.z,pal[i%pal.length])}
  const m=put(X,new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),n*2,.011,5),wire),0,0,0);m.userData.noShadow=true}
 // 🎄 크리스마스트리 (층층이 뾰족한 가지 · 끝에 눈 · 장식볼 · 나선 전구 · 별)
 function xtree(x,z,H){const g=group(X,x,0,z),tiers=6,seg=16,tier=[]
  pole(g,0x6b4226,0,.32,0,.16,.64)
  const mat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.8,flatShading:true})
  const dark=new T.Color(0x143d26),light=new T.Color(0x3b8a52),snow=new T.Color(0xf4f8ff),c=new T.Color()
  for(let k=0;k<tiers;k++){const u=k/tiers,y0=.5+u*(H-1.05)*.98,hh=H*(.34-k*.022),r=H*.36*(1-u*.88)+.1;tier.push([y0,hh,r])
   const geo=new T.ConeGeometry(r,hh,seg,3,false),P=geo.attributes.position,cols=[]
   for(let i=0;i<P.count;i++){let vx=P.getX(i),vy=P.getY(i),vz=P.getZ(i);const rr=Math.hypot(vx,vz),t=(vy+hh/2)/hh;let tip=0
    if(rr>1e-4){const a=Math.atan2(vz,vx),j=Math.round(a/(Math.PI*2/seg)),odd=((j%2)+2)%2;if(t<.02){const f=odd?.8:1.1;vx*=f;vz*=f;vy+=odd?.05*hh:-.1*hh;tip=odd?0:1}else{const f=1+(Math.sin(a*5+k*1.7+t*9)*.05);vx*=f;vz*=f}}
    c.copy(light).lerp(dark,Math.min(1,t*.95+(rr<1e-4?.4:0)));if(tip)c.lerp(snow,.55);cols.push(c.r,c.g,c.b);P.setXYZ(i,vx,vy,vz)}
   geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
   put(g,new T.Mesh(geo,mat),0,y0+hh/2,0)}
  const surf=y=>{let m=0;for(const [y0,hh,r] of tier)if(y>=y0&&y<=y0+hh)m=Math.max(m,r*(1-(y-y0)/hh));return m}
  // 장식볼
  const OC=[0xc8102e,0xe0b03c,0xdfe6ee,0x8e1630,0xf2cf6b],oN=tiers*7,orn=new T.InstancedMesh(new T.SphereGeometry(H*.021,14,10),STD(0xffffff,.22,.6),oN),M=new T.Matrix4();let oi=0
  tier.forEach(([y0,hh,r],k)=>{for(let i=0;i<7;i++){const a=(i+k*.5)/7*Math.PI*2+.3,yy=y0+hh*(.1+(i%2)*.08),rr=surf(yy)*1.02+.02;M.makeTranslation(Math.cos(a)*rr,yy,Math.sin(a)*rr);orn.setMatrixAt(oi,M);orn.setColorAt(oi,new T.Color(OC[(i+k)%OC.length]));oi++}})
  g.add(orn)
  // 나선 전구
  const top=tier[tiers-1][0]+tier[tiers-1][1],N=Math.round(H*22)
  for(let i=0;i<N;i++){const u=i/N,yy=.62+u*(top-.95),a=u*Math.PI*2*5.2,rr=surf(yy)*1.04+.04;addBulb(x+Math.cos(a)*rr,yy,z+Math.sin(a)*rr,WARM[i%3])}
  // ⭐ 꼭대기 별
  const sh=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?H*.042:H*.1;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  const sg=new T.ExtrudeGeometry(sh,{depth:H*.018,bevelEnabled:true,bevelThickness:H*.012,bevelSize:H*.01,bevelSegments:2});sg.center()
  const star=put(g,new T.Mesh(sg,STD(0xffd34d,.3,.6,{emissive:0xffb31a,emissiveIntensity:.9})),0,top+H*.06,0)
  const halo=put(g,new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffd27a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.8})),0,top+H*.06,0);halo.scale.setScalar(H*.42);XM.halos.push(halo)
  const pl=new T.PointLight(0xffc77a,2.2,5,2);pl.position.set(0,H*.45,0);g.add(pl)
  blocks.push([x,z,H*.3]);XM.stars.push(star);return g}
 XM.stars=[];XM.halos=[]
 // 🎁 선물 상자
 const GIFT=[[0xc8102e,0xf2cf6b],[0x1f5a37,0xe0b03c],[0xf4efe6,0xc8102e],[0x2a4d8f,0xdfe6ee],[0xe0b03c,0x8e1630],[0x8e1630,0xf4efe6]]
 function gift(x,z,s,i,ry){const [bc0,rc]=GIFT[i%GIFT.length],g=group(X,x,0,z);g.rotation.y=ry;const h=s*(.75+((i*37)%5)*.1),bm=STD(bc0,.55,.05),rm=STD(rc,.32,.35)
  put(g,new T.Mesh(cube,bm),0,h/2,0).scale.set(s,h,s);put(g,new T.Mesh(cube,rm),0,h/2,0).scale.set(s*.15,h+.012,s+.012);put(g,new T.Mesh(cube,rm),0,h/2,0).scale.set(s+.012,h+.012,s*.15)
  const tor=new T.TorusGeometry(s*.16,s*.045,8,18);for(const sd of [-1,1]){const l=put(g,new T.Mesh(tor,rm),sd*s*.14,h+s*.09,0);l.rotation.z=sd*.55;l.scale.set(1,.72,1)}
  put(g,new T.Mesh(sphere,rm),0,h+s*.05,0).scale.setScalar(s*.07);return g}
 // ⛄ 눈사람
 function snowman(x,z,ry){const g=group(X,x,0,z);g.rotation.y=ry;const sm=STD(0xf7faff,.95,0,{emissive:0xb8c8e8,emissiveIntensity:.1}),coal=STD(0x23201f,.7),red=STD(0xc81e3a,.7),wh=STD(0xffffff,.9),stick=STD(0x5b3a22,.9)
  put(g,new T.Mesh(sphere,sm),0,.52,0).scale.set(.6,.54,.6);put(g,new T.Mesh(sphere,sm),0,1.3,0).scale.setScalar(.42);put(g,new T.Mesh(sphere,sm),0,1.9,0).scale.setScalar(.32)
  for(const sx of [-1,1]){put(g,new T.Mesh(sphere,coal),sx*.11,1.97,.28).scale.setScalar(.035);put(g,new T.Mesh(sphere,STD(0xff9fb0,.8)),sx*.19,1.87,.25).scale.set(.055,.032,.02)}
  for(let i=-2;i<=2;i++)put(g,new T.Mesh(sphere,coal),i*.055,1.8-Math.cos(i*.45)*.02+.02,.3-Math.abs(i)*.012).scale.setScalar(.018)
  for(const [yy,zz] of [[1.45,.4],[1.3,.42],[1.15,.39]])put(g,new T.Mesh(sphere,coal),0,yy,zz).scale.setScalar(.035)
  const nose=put(g,new T.Mesh(new T.ConeGeometry(.05,.3,12),STD(0xff7a1a,.6)),0,1.9,.43);nose.rotation.x=Math.PI/2
  const sc=put(g,new T.Mesh(new T.TorusGeometry(.29,.075,10,28),red),0,1.63,0);sc.rotation.x=Math.PI/2
  const tl=put(g,new T.Mesh(cube,red),.16,1.47,.33);tl.scale.set(.13,.36,.05);tl.rotation.set(-.25,0,.18)
  for(let i=0;i<3;i++){const st=put(g,new T.Mesh(cube,wh),.16,1.36+i*.09,.34);st.scale.set(.135,.025,.052);st.rotation.set(-.25,0,.18)}
  put(g,new T.Mesh(new T.SphereGeometry(.3,22,12,0,Math.PI*2,0,Math.PI/2),red),0,2.03,0)
  const br=put(g,new T.Mesh(new T.TorusGeometry(.29,.06,10,28),wh),0,2.05,0);br.rotation.x=Math.PI/2;put(g,new T.Mesh(sphere,wh),0,2.36,0).scale.setScalar(.085)
  for(const sx of [-1,1]){const a=put(g,new T.Mesh(cyl,stick),sx*.62,1.44+(sx>0?.12:0),0);a.scale.set(.024,.62,.024);a.rotation.z=-sx*(sx>0?.55:1.05)
   const f=put(g,new T.Mesh(cyl,stick),sx*.86,1.62+(sx>0?.34:-.02),0);f.scale.set(.014,.2,.014);f.rotation.z=-sx*.2}
  blocks.push([x,z,.75]);return g}
 // ✨ 전구 아치 + 「Merry Christmas」 간판
 function arch(z){const g=group(X,0,0,z),P=[[-2.05,0],[-2.05,1.6],[-1.98,2.85],[-1.45,3.55],[0,3.95],[1.45,3.55],[1.98,2.85],[2.05,1.6],[2.05,0]].map(([x,y])=>new T.Vector3(x,y,0)),cv=new T.CatmullRomCurve3(P)
  put(g,new T.Mesh(new T.TubeGeometry(cv,160,.12,10),STD(0x1e4d2e,.92)),0,0,0)
  for(let i=0;i<40;i++){const p=cv.getPointAt(i/40);for(const s of [-1,1]){const n=put(g,new T.Mesh(new T.ConeGeometry(.05,.2,5),STD(i%3?0x2c6a40:0x356f45,.9)),p.x,p.y,p.z+s*.06);n.rotation.set(s*1.2,i,.4)}}
  const N=150;for(let i=0;i<=N;i++){const u=i/N,p=cv.getPointAt(u),tn=cv.getTangentAt(u),side=new T.Vector3(-tn.y,tn.x,0),a=i*1.1,o=side.multiplyScalar(Math.cos(a)*.15);addBulb(p.x+o.x,p.y+o.y,z+Math.sin(a)*.15,i%5===0?0xff4d5e:WARM[i%3])}
  for(const s of [-1,1])bow(g,s*1.98,2.85,.14,0,1.6)
  const cn=document.createElement('canvas');cn.width=1024;cn.height=300;const x=cn.getContext('2d')
  x.fillStyle='#8e1630';x.beginPath();x.roundRect(8,8,1008,284,70);x.fill();x.strokeStyle='#f2cf6b';x.lineWidth=10;x.beginPath();x.roundRect(24,24,976,252,56);x.stroke()
  x.textAlign='center';x.fillStyle='#ffe9b0';x.font='800 118px "Jua","Pretendard",sans-serif';x.shadowColor='#0006';x.shadowBlur=8;x.fillText('Merry Christmas',512,150)
  x.font='700 54px "Jua","Pretendard",sans-serif';x.fillStyle='#f2cf6b';x.fillText('✦  HAPPY NEW YEAR 2027  ✦',512,236)
  const tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;document.fonts&&document.fonts.ready.then(()=>setTimeout(()=>{x.clearRect(0,0,1024,300);x.shadowBlur=0;x.fillStyle='#8e1630';x.beginPath();x.roundRect(8,8,1008,284,70);x.fill();x.strokeStyle='#f2cf6b';x.lineWidth=10;x.beginPath();x.roundRect(24,24,976,252,56);x.stroke();x.textAlign='center';x.fillStyle='#ffe9b0';x.font='800 118px "Jua","Pretendard",sans-serif';x.shadowColor='#0006';x.shadowBlur=8;x.fillText('Merry Christmas',512,150);x.font='700 54px "Jua","Pretendard",sans-serif';x.fillStyle='#f2cf6b';x.fillText('✦  HAPPY NEW YEAR 2027  ✦',512,236);tx.needsUpdate=true},400))
  for(const ry of [0,Math.PI]){const pm=put(g,new T.Mesh(new T.PlaneGeometry(2.9,.85),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false})),0,3.0,ry?-.025:.025);pm.rotation.y=ry}
  for(const s of [-1,1])pole(g,0xc9a24a,s*1.05,3.6,0,.012,.4)
  const st=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.11:.27;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
  const sgeo=new T.ExtrudeGeometry(st,{depth:.05,bevelEnabled:true,bevelThickness:.03,bevelSize:.025,bevelSegments:2});sgeo.center()
  XM.stars.push(put(g,new T.Mesh(sgeo,STD(0xffd34d,.3,.6,{emissive:0xffb31a,emissiveIntensity:.9})),0,4.32,0))
  XM.halos.push(put(g,new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffd27a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.75})),0,4.32,0));XM.halos[XM.halos.length-1].scale.setScalar(1.6)
  blocks.push([-2.05,z,.24],[2.05,z,.24])}
 // ── 배치: 입구 광장 양옆 트리 · 길 위 아치 · 눈사람 · 소망나무 둘레 선물
 xtree(-5.2,21.4,4.4);xtree(5.2,21.4,4.4)
 ;[[-6.4,20.2,.5,0,.4],[-4.1,20.1,.42,1,-.3],[-5.5,19.6,.34,2,.9],[6.4,20.2,.5,3,-.4],[4.1,20.1,.42,4,.3],[5.4,19.6,.34,5,-.9],[-6.1,22.7,.38,2,.2],[6.1,22.7,.38,0,-.2]].forEach(([x,z,s,i,r])=>gift(x,z,s,i,r))
 arch(16.6)
 snowman(4.7,15.3,Math.atan2(-4.7,3.4))
 ;[0,22.5,-22.5,67.5,112.5,157.5,202.5,225,247.5,292.5].forEach((d,i)=>{const a=d*Math.PI/180,r=3.3+(i%3)*.2,s=.48+((i*7)%4)*.07;gift(Math.cos(a)*r,Math.sin(a)*r,s,i,a);blocks.push([Math.cos(a)*r,Math.sin(a)*r,s*.6])})
 // 등불 기둥마다 빨간 리본, 등불 사이에 전구 줄
 const lamps=[];for(const d of [9,14,19])for(const s2 of [-1,1]){lamps.push([s2*2.3,d,-s2,0],[s2*2.3,-d,-s2,0]);if(d<16)lamps.push([-d,s2*2.3,0,-s2])}
 for(const [sx,sz] of [[1,-1],[1,1],[-1,1]])for(const s2 of [-1,1]){const d=11,px=sx*d*.707,pz=sz*d*.707,nx=sz*.707*s2*2,nz=-sx*.707*s2*2;lamps.push([px+nx,pz+nz,-nx/2,-nz/2])}
 for(const [x,z,fx,fz] of lamps)bow(X,x+fx*.07,.8,z+fz*.07,Math.atan2(fx,fz))
 const V=(x,z)=>new T.Vector3(x,1.2,z)
 for(const s2 of [-1,1]){strand(V(s2*2.3,9),V(s2*2.3,14),.32,MULTI);strand(V(s2*2.3,14),V(s2*2.3,19),.32,MULTI);strand(V(s2*2.3,-9),V(s2*2.3,-14),.32,MULTI);strand(V(s2*2.3,-14),V(s2*2.3,-19),.32,MULTI);strand(V(-9,s2*2.3),V(-14,s2*2.3),.32,MULTI)}
 // 전구 = 작은 구슬(낮에도 보이게) + 빛 번짐(밤에 반짝)
 const n=bph.length,bm=new T.InstancedMesh(new T.SphereGeometry(.042,10,8),new T.MeshBasicMaterial({toneMapped:false}),n),M=new T.Matrix4(),base=[]
 for(let i=0;i<n;i++){M.makeTranslation(bp[i*3],bp[i*3+1],bp[i*3+2]);bm.setMatrixAt(i,M);const k=new T.Color(bc[i*3],bc[i*3+1],bc[i*3+2]);base.push(k);bm.setColorAt(i,k)}
 bm.frustumCulled=false;bm.userData.noShadow=true;X.add(bm)
 const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(bp,3));hg.setAttribute('color',new T.Float32BufferAttribute(bc.slice(),3))
 const halo=new T.Points(hg,new T.PointsMaterial({map:glow,size:.62,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.9}));halo.frustumCulled=false;halo.material.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','gl_PointSize=min(gl_PointSize,24.0);\n#include <fog_vertex>')};X.add(halo)   // 가까이 와도 빛 번짐이 화면을 덮지 않게
 const ca=hg.attributes.color,tmp=new T.Color();let night=!isDay(),lastDay=0
 XM.tick=t=>{if(mode!=='park')return;if(t-lastDay>5){lastDay=t;night=!isDay();halo.material.opacity=night?.95:.16;halo.material.size=night?.7:.3;for(const h of XM.halos)h.material.opacity=night?.8:.35}
  for(let i=0;i<n;i++){const k=.45+.55*Math.max(0,Math.sin(t*1.7+bph[i])),b=night?1.15:1;tmp.copy(base[i]).multiplyScalar((.55+.45*k)*b);bm.setColorAt(i,tmp);ca.setXYZ(i,base[i].r*k,base[i].g*k,base[i].b*k)}
  bm.instanceColor.needsUpdate=true;ca.needsUpdate=true;for(const s of XM.stars)s.rotation.y=Math.sin(t*.6)*.5}
 const loopX=()=>{try{XM.tick(performance.now()/1000)}catch{}requestAnimationFrame(loopX)};requestAnimationFrame(loopX)
})()}catch(e){console.warn('xmas',e)}
S.updateMatrixWorld(true)
const wp=new T.Vector3()
S.traverse(o=>{
 if(!o.isMesh||!o.material?.isMeshStandardMaterial)return
 if(o.userData.noShadow){o.castShadow=false;return}
 o.receiveShadow=true
 o.geometry.boundingBox||o.geometry.computeBoundingBox()
 const b=o.geometry.boundingBox,h=(b.max.y-b.min.y)*o.scale.y
 let indoor=false;for(let p=o;p;p=p.parent)if(p===room)indoor=true
 o.getWorldPosition(wp)
 o.castShadow=h>.12&&(!indoor||(h<7.9&&wp.y<9))
})
const petalMap=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();x.ellipse(32,32,28,17,.6,0,Math.PI*2);x.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
const petalCount=pinkSpots.length?180:0,petalPos=new Float32Array(petalCount*3),petalInfo=[]
function dropPetal(i,fresh){const [x,z,r]=pinkSpots[i%pinkSpots.length];petalInfo[i]={x:x+(ran()-.5)*2.6*r,z:z+(ran()-.5)*2.2*r,y:(fresh?ran():1)*3.6*r+.4,top:3.6*r+.4,speed:.25+ran()*.3,ph:ran()*6.3}}
for(let i=0;i<petalCount;i++)dropPetal(i,true)
const petals=put(park,new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(petalPos,3)),new T.PointsMaterial({map:petalMap,color:0xffbccb,size:.16,transparent:true,depthWrite:false,alphaTest:.05})),0,0,0)
petals.frustumCulled=false
function windTick(dt,t){
 for(const [g,ph] of sway){g.rotation.z=Math.sin(t*.9+ph)*.014;g.rotation.x=Math.sin(t*.7+ph*1.3)*.01}
 for(let i=0;i<petalCount;i++){const p=petalInfo[i];p.y-=p.speed*dt;if(p.y<.03)dropPetal(i,false)
  petalPos[i*3]=p.x+Math.sin(t*.8+p.ph)*.45;petalPos[i*3+1]=p.y;petalPos[i*3+2]=p.z+Math.cos(t*.6+p.ph)*.3}
 petals.geometry.attributes.position.needsUpdate=true
}
const clock=new T.Clock(),down=(k,a)=>Number(held.has(k)||held.has(a))
function loop(){
let dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime
try{doorTick(dt)}catch{}if(inside)reels.tick(t);else if(onIsle)isleTick(dt,t);else if(inHall)hallTick(dt);else windTick(dt,t)
if(!voyage){queueTick(mainQ,dt);queueTick(isleQ,dt)}
let v=new T.Vector3(),go=false
if(voyage)voyageTick(dt,t)
else{
 if(modal()){held.clear();target=null;goal=null}
 const kx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),kz=down('KeyS','ArrowDown')-down('KeyW','ArrowUp'),cy=Math.cos(camYaw),sy=Math.sin(camYaw)
 v.set(kx*cy+kz*sy,0,-kx*sy+kz*cy)
 if(v.length()){target=null;goal=null;leaveQueue()}
 if(seated){if(v.length())standUp();else{v.setScalar(0);target=null}}
 if(target){v.subVectors(target,pos);v.y=0;if(v.length()<.08){target=target.next||null;v.setScalar(0)}}
 go=v.length()>0
 const prev=pos.clone()
 if(go){let d=Math.min(dt*4,v.length());pos.addScaledVector(v.normalize(),d);hero.rotation.y=Math.atan2(-v.x,-v.z)}
 const push=list=>{for(const [bx,bz,br] of list){const dx=pos.x-bx,dz=pos.z-bz,d=Math.hypot(dx,dz);if(d<br+.35&&d>1e-4){pos.x=bx+dx/d*(br+.35);pos.z=bz+dz/d*(br+.35)}}}
 if(inside){pos.x=T.MathUtils.clamp(pos.x,-24.2,24.2);pos.z=T.MathUtils.clamp(pos.z,-2.2,Math.abs(pos.x)<2?12.9:12.6);push(roomBlocks)}
 else if(inShop){if(!seated){pos.x=T.MathUtils.clamp(pos.x,-9.3,9.3);pos.z=T.MathUtils.clamp(pos.z,-5.3,11);push(shopBlocks)}}
 else if(inHall){if(!seated){pos.x=T.MathUtils.clamp(pos.x,-18.6,18.6);pos.z=T.MathUtils.clamp(pos.z,-12.8,13.2);push(memBlocks)}}
 else if(onIsle){if(!seated){push(isleBlocks);if(!isleWalk(pos.x,pos.z)){pos.x=prev.x;pos.z=prev.z;target=null}}}
 else{
  if(pos.z<SEA_Z+.6)pos.x=T.MathUtils.clamp(pos.x,-1.04,1.04)
  if(Math.abs(pos.x)<1.05&&pos.z<0)pos.z=Math.max(pos.z,pierZ1+.6);else{const l=Math.hypot(pos.x,pos.z);if(l>R_WALK){pos.x*=R_WALK/l;pos.z*=R_WALK/l}}
  if(!seated)push(blocks)
  for(const [x0,x1,z0,z1] of rects){const m=.35;if(pos.x>x0-m&&pos.x<x1+m&&pos.z>z0-m&&pos.z<z1+m){const o=[pos.x-(x0-m),(x1+m)-pos.x,pos.z-(z0-m),(z1+m)-pos.z],k=o.indexOf(Math.min(...o));if(k===0)pos.x=x0-m;else if(k===1)pos.x=x1+m;else if(k===2)pos.z=z0-m;else pos.z=z1+m}}
 }
 // 막혀서 못 가면 멈추기 (목적지 근처면 도착으로 침)
 if(target&&go&&Math.hypot(pos.x-prev.x,pos.z-prev.z)<dt*.6)stuck+=dt;else stuck=0
 if(stuck>.5&&goal&&(goal.tries=(goal.tries||0)+1)<=4&&Math.hypot(pos.x-goal.x,pos.z-goal.z)>=2.4){stuck=0;const a=Math.atan2(goal.x-pos.x,goal.z-pos.z)+(goal.tries%2?1:-1)*1.2;const s1=new T.Vector3(pos.x+Math.sin(a)*1.6,0,pos.z+Math.cos(a)*1.6),rest=plan(goal.x,goal.z);s1.next=rest;target=s1}
 if(stuck>.8){target=null;stuck=0;if(goal&&Math.hypot(pos.x-goal.x,pos.z-goal.z)<2.4){const g=goal;goal=null;g.fn&&g.fn()}}
 if(goal&&!target){const g=goal;goal=null;if(Math.hypot(pos.x-g.x,pos.z-g.z)<.8&&g.fn)g.fn()}
 if(!seated)dog.position.lerp(new T.Vector3(pos.x+.86,0,pos.z+.2),Math.min(1,dt*8))
}
let step=go?Math.sin(t*12):0
avatar.tick(dt,go,v)
legs[0].rotation.x=step*.65;legs[1].rotation.x=-step*.65;kid.position.y=.045*Math.abs(step)+.012*Math.sin(t*3)
ears.forEach(m=>m.scale.y=cat?.16:.27);ears.forEach(m=>m.position.y=cat?1.04:.76)
if(!voyage){dog.position.y=Math.abs(step)*.085;dog.rotation.y=hero.rotation.y}
pup.tick(dt)
if(seated&&seated.tick)seated.tick(dt,clock.elapsedTime)
// 미술관: 문으로 걸어 들어가면 입장
if(mode==='park'&&!voyage&&!modal()&&Math.abs(pos.z)<=1.4&&pos.x<=-R_WALK+.25&&v.x<0){held.clear();setMode('room')}
near=mode==='park'?destinations.findIndex(([x,z])=>Math.hypot(pos.x-x,pos.z-z)<2.2):-1
if(mode==='park'&&near<0&&Math.abs(pos.x)<1.1&&pos.z<pierZ1+3)near=2
isleNear=onIsle?isleSpots.findIndex(s=>Math.hypot(pos.x-s.x,pos.z-s.z)<s.r):-1
const nearPlay=mode==='park'&&playG&&Math.hypot(pos.x+14.5,pos.z+14.5)<4.2
const act=seated?'일어나기':nearPlay?'놀이기구 타기':inShop?'상품 보기':inHall?(Math.hypot(pos.x,pos.z+3.4)<2?'헌화하기':'추모함 보기'):inside?'사진 전시':onIsle?(isleNear<0?'전당으로':isleSpots[isleNear].act):near<0?'소망 달기':actions[near]
if(q('action').textContent!==act)q('action').textContent=act;q('action').hidden=(act==='소망 달기'&&near<0||act==='전당으로'&&onIsle&&isleNear<0)&&!voyage
const hint=voyage?(voyage.dest==='isle'?'⛴ 오늘도로 건너가는 중…':'⛴ 마을로 돌아가는 중…')
 :inside?'작품을 누르거나 기둥 너머 양옆 전시관도 둘러보세요'
 :seated?seated.msg:inShop?(goal?goal.label+' 앞으로 걸어가는 중…':'진열대의 상품을 눌러 구경해 보세요 · 계산대 화면을 누르면 스토어 전체 보기'):inHall?(goal?goal.label+' 앞으로 걸어가는 중…':'구역을 둘러보고 추모함을 눌러 보세요 · 빈 추모함을 고르면 분양받을 수 있어요')
 :queued?(queued.members.indexOf('H')>0?'🎫 매표소 줄에서 기다리는 중… 앞에 '+queued.members.indexOf('H')+'명':'🎫 내 차례가 다가와요…')
 :onIsle?(isleNear>=0?isleSpots[isleNear].name+' · '+isleSpots[isleNear].act+' · E':goal?goal.label+' 앞으로 걸어가는 중…':'오늘도에 오신 걸 환영해요 · 가고 싶은 곳을 누르면 걸어가요')
 :goal?goal.label+' 앞으로 걸어가는 중…':near===1?'문으로 걸어가면 자동 입장 · E':near===0&&pickable.length?'나무에 달린 카드를 눌러 읽어보세요 · E 소망 달기':near>=0?placeNames[near]+' · '+actions[near]+' · E':'건물을 누르면 그 앞까지 걸어가요 · 드래그로 화면 회전'
if(q('hint').textContent!==hint)q('hint').textContent=hint
const distance=inShop&&!seated?Math.min(zoom,8):seated?(seated.kind==='tv'?7:seated.kind==='ground'?Math.min(zoom,8.5):5.6):Math.min(18,(inside?zoom+1:zoom)*(C.aspect<1?Math.min(1.5,Math.max(1,.75/C.aspect)):1))
const fov=photoCam?42:inside?64:68
if(C.fov!==fov){C.fov=fov;C.updateProjectionMatrix()}
if(onIsle||mode==='park'){const want=gazeOn||t<gazeUntil?1:0;skyGaze+=(want-skyGaze)*Math.min(1,dt*1.5)}else skyGaze=0
if(photoCam){C.position.copy(photoCam.pos);C.lookAt(photoCam.look)}else{const headY=pos.y+1.5,el0=Math.atan2((inside?5.3:seated&&seated.kind==='camp'?3.4:5.5)-headY,distance),el=T.MathUtils.clamp(el0+camPitch,-.14,1.25),d=el-el0
 camWant.set(pos.x+Math.sin(camYaw)*distance*Math.cos(el),headY+distance*Math.sin(el)-skyGaze*1.5,pos.z+Math.cos(camYaw)*distance*Math.cos(el))
 // 캐릭터와 카메라 사이를 벽·기둥·건물이 가리면 카메라를 그 앞으로 당긴다
 camHead.set(pos.x,headY,pos.z);camDir.subVectors(camWant,camHead);const full=camDir.length()||1;camDir.divideScalar(full);camRay.set(camHead,camDir);camRay.far=full
 hideSmall();const hit=camRay.intersectObjects(occluders(),false)[0],want=hit?Math.max(1.2,hit.distance-.4):full
 camD=want<camD?want:camD+(want-camD)*Math.min(1,dt*3);C.position.copy(camHead).addScaledVector(camDir,Math.min(camD,full));C.position.y=Math.max(.3,C.position.y)
 for(const b of lowBoxes[mode]||[])if(b.containsPoint(C.position))C.position.y=b.max.y+.15   // 의자·탁자처럼 낮은 가구 속으로 카메라가 들어가 화면이 가려지지 않게
 camLook.set(pos.x-Math.sin(camYaw)*5,Math.max(-1,(inside?3.5:seated&&seated.kind==='camp'?.55:1.85)-d*7)+skyGaze*24,pos.z-Math.cos(camYaw)*5);if(starFocus&&onIsle&&t<starFocus.until){const wp=starFocus.g.getWorldPosition(new T.Vector3()),wy=Math.atan2(pos.x-wp.x,pos.z-wp.z);let dy=wy-camYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));camYaw+=dy*Math.min(1,dt*2.2)
  starFocus.k=Math.min(1,(starFocus.k||0)+dt*.8);camLook.lerp(wp,starFocus.k*starFocus.k*(3-2*starFocus.k))}
 C.lookAt(camLook)}
try{labelFade(dt)}catch{}
sky.position.copy(C.position)
for(const [g] of sway)g.visible=Math.hypot(g.position.x-C.position.x,g.position.z-C.position.z)>3.2*g.scale.x
for(const b of billboards)b.rotation.y=Math.atan2(C.position.x-b.position.x,C.position.z-b.position.z)
updateOctos()
{carry.visible=!!carryId&&!seated&&!voyage&&!inside;if(carry.visible){const rx=Math.cos(camYaw),rz=-Math.sin(camYaw);carry.position.set(pos.x+rx*.5,.95+(go?Math.abs(Math.sin(t*12))*.05:Math.sin(t*2)*.02),pos.z+rz*.5)}}
if(myStatus){myStatus.visible=!voyage||true;myStatus.position.set(pos.x,pos.y+(seated?1.75:2.25),pos.z)}
sun.position.set(pos.x-8,14,pos.z+6);sun.target.position.set(pos.x,0,pos.z)
for(const m of pickable)m.rotation.z=.045*Math.sin(t*1.4+m.userData.slot)
R.render(S,C);if(grabCb){const cb=grabCb;grabCb=null;cb()}requestAnimationFrame(loop)}
loop();main.classList.add('live');document.title='오늘도 보냥';document.querySelector('header').firstChild.textContent='🐾 오늘도 보냥'

// ═════════ 📖 보리와 냥이 이야기 (첫 방문 오프닝 · 게시판 · 설정에서 다시 보기) ═════════
const STORY=[['우리는 매일 누군가를 만나고, 사랑하고,','그렇게 하루하루 추억을 쌓아 갑니다.'],
 ['너무 익숙해서 미처 몰랐던 순간들,','다시 돌아간다면 꼭 안아 주고 싶은 순간들,','그리고 끝내 전하지 못한 말들.'],
 ['그 마음들이 길을 잃지 않도록','보리와 냥이가 작은 마을을 지었습니다.'],
 ['이곳에서는','곁에 있는 사람과 새로운 추억을 만들고,','보고 싶은 이에게 안부를 띄우고,','함께 웃던 날들을 오래오래 간직할 수 있어요.'],
 ['특별한 날이 아니어도 괜찮아요.','문득 생각날 때, 괜히 보고 싶을 때,','평범한 하루 끝에 잠깐 들러도 좋은 곳.'],
 ['곁에 있는 이의 소중함을 기억하고,','먼저 떠난 이에게 고마움을 전하는 곳.'],
 ['우리의 만남이 어제에 머무르지 않도록,','우리의 추억이 오늘도 이어지도록.'],
 ['오늘도 보냥? 내일도 보냥?','우리, 오래오래 보자냥!'],
 ['보리와 냥이가 여기서 기다리고 있을게요. 🐾']]
// 💝 고마운 이웃들: 후원해 주신 분이 닉네임 공개를 원하면 여기에 이름을 추가해 주세요 (예: '보리누나','냥이집사')
const DONORS=[]
document.body.append(el('div',{id:'story'},el('div',{className:'stStars'}),el('button',{type:'button',className:'stSkip',textContent:'건너뛰기 ›'}),
 el('div',{className:'stPets'},el('img',{src:'assets/dog-front.png',alt:''}),el('img',{src:'assets/pet-cheese-front.png',alt:''})),
 el('div',{className:'stBody'}),el('p',{className:'stTap',textContent:'화면을 누르면 다음으로 넘어가요'}),el('button',{type:'button',className:'stGo',textContent:'마을로 들어가기 🐾'}),el('div',{className:'stDots'})))
let stI=0,stT=null,stReplay=false
function stShow(i){stI=i;const S=q('story'),B=S.querySelector('.stBody');clearTimeout(stT);B.classList.remove('in');setTimeout(()=>{B.replaceChildren(...STORY[i].map(t=>el('p',{textContent:t})));B.classList.toggle('last',i===STORY.length-1);B.classList.toggle('brand',i===STORY.length-2);B.classList.add('in')},450)
 S.querySelector('.stDots').replaceChildren(...STORY.map((_,k)=>el('i',{className:k<=i?'on':''})));const end=i===STORY.length-1;S.querySelector('.stGo').classList.toggle('show',end);S.querySelector('.stTap').hidden=end;S.querySelector('.stSkip').hidden=end
 if(!end)stT=setTimeout(()=>stShow(i+1),2600+STORY[i].length*1100)}
function openStory(replay){stReplay=replay;document.querySelectorAll('dialog[open]').forEach(d=>d.close());const S=q('story');S.classList.add('on');stShow(0);try{calm.set(.5,0,0,0)}catch{}}
function closeStory(){clearTimeout(stT);q('story').classList.remove('on');try{musicFor(mode)}catch{}try{localStorage.setItem('boriStoryDone','1')}catch{}if(!stReplay&&!localStorage.getItem('boriGuideDone'))setTimeout(openGuide,900)}
q('story').addEventListener('click',e=>{if(e.target.closest('button'))return;if(stI<STORY.length-1)stShow(stI+1)})
q('story').querySelector('.stSkip').onclick=closeStory;q('story').querySelector('.stGo').onclick=closeStory
// 마을 입구 게시판: 왼쪽 「보리와 냥이 이야기」 · 오른쪽 「고마운 이웃들」
const BOARD={x:-3.6,z:16.4}
;(()=>{const g=group(park,BOARD.x,0,BOARD.z);g.rotation.y=.25;g.scale.setScalar(1.15)
 for(const sx of [-2.25,2.25])pole(g,0x8a5a3c,sx,1.5,0,.12,3)
 box(g,0x9c6a44,0,2.05,0,4.8,2.5,.16);box(g,0x7a4f30,0,3.42,0,5.2,.22,.5);{const sh=new T.Shape();sh.moveTo(-2.7,0);sh.lineTo(0,.72);sh.lineTo(2.7,0);sh.lineTo(-2.7,0);const ge=new T.ExtrudeGeometry(sh,{depth:.56,bevelEnabled:false});ge.translate(0,0,-.28);shape(g,ge,0x7a4f30,0,3.53,0,1,1,1)
  for(const sd of [-1,1]){const r=box(g,0x5e3a22,sd*1.36,3.92,0,2.92,.12,.66);r.rotation.z=-sd*Math.atan2(.72,2.7)}}
 const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const cx=c.getContext('2d');cx.scale(2,2);fn(cx);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();return t}
 const F='"Pretendard","Malgun Gothic",sans-serif'
 const story=mk(512,520,x=>{x.fillStyle='#fff8ea';x.fillRect(0,0,512,520);x.strokeStyle='#e6cfa6';x.lineWidth=10;x.strokeRect(5,5,502,510)
  x.fillStyle='#6a3f22';x.font='800 42px '+F;x.textAlign='center';x.fillText('📖 보리와 냥이 이야기',256,72)
  x.fillStyle='#4a3020';x.font='600 29px '+F;['우리는 매일 누군가를 만나고,','사랑하고, 추억을 쌓아 갑니다.','','그 마음들이 길을 잃지 않도록','보리와 냥이가','작은 마을을 지었습니다.','','오늘도 보냥? 내일도 보냥?'].forEach((l,i)=>x.fillText(l,256,140+i*40))
  x.fillStyle='#b8461f';x.font='800 27px '+F;x.fillText('눌러서 전체 이야기 읽기 ›',256,488)})
 const donors=mk(512,520,x=>{x.fillStyle='#fff3f5';x.fillRect(0,0,512,520);x.strokeStyle='#f3c6d0';x.lineWidth=10;x.strokeRect(5,5,502,510)
  x.fillStyle='#a8325a';x.font='800 42px '+F;x.textAlign='center';x.fillText('💝 고마운 이웃들',256,72);x.fillStyle='#7a4a5a';x.font='600 24px '+F;x.fillText('이 마을을 함께 지켜 주시는 분들',256,110)
  if(!DONORS.length){x.fillStyle='#8a6060';x.font='600 30px '+F;x.fillText('첫 번째 이웃을',256,250);x.fillText('기다리고 있어요 🐾',256,290)}
  else{x.fillStyle='#5a3a4a';x.font='700 26px '+F;DONORS.slice(0,24).forEach((n,i)=>x.fillText('♡ '+n,i%2?372:140,160+Math.floor(i/2)*28,210));if(DONORS.length>24){x.font='22px '+F;x.fillText('외 '+(DONORS.length-24)+'분',256,470)}}
  x.fillStyle='#b8461f';x.font='800 26px '+F;x.fillText('눌러서 명단 보기 · 후원하기 ›',256,500)})
 const sp=put(g,new T.Mesh(new T.PlaneGeometry(2.2,2.23),new T.MeshBasicMaterial({map:story,toneMapped:false})),-1.17,2.05,.09)
 const dp=put(g,new T.Mesh(new T.PlaneGeometry(2.2,2.23),new T.MeshBasicMaterial({map:donors,toneMapped:false})),1.17,2.05,.09)
 sp.userData.play='story';dp.userData.play='donors';playPicks.push(sp,dp)
 label(g,'📜 마을 게시판',0,4.68,0,2.6);blocks.push([BOARD.x,BOARD.z,1.6],[BOARD.x-2,BOARD.z-.5,.6],[BOARD.x+2,BOARD.z+.5,.6])})()
document.body.append(el('dialog',{id:'donorsDlg',className:'menuDlg'},el('h3',{},'💝 고마운 이웃들'),el('p',{className:'sub',textContent:'보리와 냥이의 마을을 함께 지켜 주시는 분들이에요. 정말 고마워요.'}),el('div',{id:'donorList'}),el('p',{className:'sub',textContent:'후원 창구는 앞으로 마을 확장을 위해 열릴 예정이에요. 열리면 이곳에 고마운 이웃들의 이름을 올려 드려요.'}),el('button',{type:'button',id:'donorsClose',textContent:'닫기'}),' ',el('button',{type:'button',id:'donorsGo',textContent:'💝 후원하기'})))
q('donorsClose').onclick=()=>q('donorsDlg').close();q('donorsGo').onclick=()=>{q('donorsDlg').close();openDonate()}
function openDonors(){const L=q('donorList');L.replaceChildren(...(DONORS.length?DONORS.map(n=>el('span',{textContent:'♡ '+n})):[el('p',{className:'sub',textContent:'아직 첫 번째 이웃을 기다리고 있어요 🐾'})]));q('donorsDlg').showModal()}
// ═════════ 🧭 처음 오신 분 가이드 (한 번만 자동 · ⚙ 설정에서 다시 보기) ═════════
const GUIDE=[
 {t:'오늘도 보냥 마을에 오신 걸 환영해요',d:'이곳은 지금을 살아가는 <b>마을</b>과, 바다 건너 그리운 이를 만나러 가는 섬 <b>오늘도(島)</b>로 이루어져 있어요.<br><br><b>"오늘도, 만나러 갑니다."</b>',face:1},
 {t:'걸어 다니기',d:'땅이나 건물을 <b>누르면</b> 그 앞까지 걸어가요.<br>화면을 <b>드래그</b>하면 위아래, 좌우로 둘러볼 수 있어요.',face:1},
 {t:'👤 내 캐릭터 · 🐾 친구',d:'주인공과 함께 걷는 친구(강아지·고양이)를 고를 수 있어요. 품종도 여러 가지예요.',sel:'header .charBtn',all:1},
 {t:'💎 크레딧',d:'마을에서 쓰는 마음 포인트예요.<br><span class="nw">첫 방문 +30</span> · <span class="nw">매일 방문 +5</span> · <span class="nw">보리네컷 저장 +10</span><br><span class="nw">소망 카드 +2</span> · <span class="nw">그네·미끄럼틀 +2</span> · <span class="nw">편지 +2</span> · <span class="nw">댓글 +1</span><br>승선권, 간식, 꽃, 풍선, 미술관 전시에 쓸 수 있어요.',sel:'header .crBadge'},
 {t:'🌏 지도',d:'가고 싶은 곳을 지도에서 눌러 바로 걸어가요.<br><span class="nw">소망나무 · 추억미술관 · 보리네컷 샵</span><br><span class="nw">놀이터 · 선착장 · 매표소</span>',sel:'#route .mapNav'},
 {t:'마을에서 할 수 있는 일',d:'🌳 <b>소망나무</b>에 소망 카드 달기 (1인 1장 · 일주일)<br>🖼 <b>추억미술관</b>에 <span class="nw">우리 반려동물 자랑하고 반응하기 (3일)</span><br>📸 <b>보리네컷</b>으로 무료 네컷 찍기 · 🍪 <b>간식 코너</b><br>🎈 <b>놀이터</b>에서 그네·미끄럼틀 타고 <span class="nw">풍선 띄우기 (1시간)</span>',face:1},
 {t:'⛴ 오늘도(島)로 가는 법',d:'① 선착장 <b>매표소</b>에서 승선권을 발권해요<br>② 선착장에서 <b>배 타기</b><br>승선권은 편도 1장 · 발권 후 3일 동안 쓸 수 있어요.<br>돌아올 땐 오늘도 매표소에서 다시 발권해요.',face:1},
 {t:'오늘도(島)에서',d:'🕯️ <b>오늘도 추모관</b> · <span class="nw">나만의 추모함 분양받고 꾸미기</span><br>✦ <b>별의 언덕</b> · <span class="nw">그리운 이름으로 별 띄우기</span><br>✉ <b>하늘 우체국</b> · <span class="nw">1시간 뒤 편지에 답장이 와요</span><br>🏛 <b>기억의 전당</b> · 소파와 TV, 카페가 있는 쉼터',face:1},
 {t:'오른쪽 버튼',d:'🧘 앉기 · 💬 오늘의 상황(머리 위 한마디) · 📬 편지함<br>🎒 가방(승선권·간식) · ☁ 하늘 보기 · ⚙ 설정',sel:'#actions'},
 {t:'이제 천천히 둘러보세요 🐾',d:'이 안내는 <b>⚙ 설정 → 🧭 가이드 다시 보기</b>에서<br><span class="nw">언제든 다시 볼 수 있어요.</span><br>오늘도, 좋은 하루 보내세요.',face:1}]
document.body.append(el('dialog',{id:'guide'},el('div',{className:'gSpot'}),el('div',{className:'gCard'},el('img',{className:'gFace',src:'assets/face-open.png',alt:''}),el('p',{className:'gStep'}),el('h3',{className:'gT'}),el('p',{className:'gD'}),el('div',{className:'gDots'}),el('div',{className:'gBtns'},el('button',{type:'button',className:'gSkip',textContent:'건너뛰기'}),el('button',{type:'button',className:'gPrev',textContent:'이전'}),el('button',{type:'button',className:'gNext',textContent:'다음'})))))
let gI=0
function guideShow(i){gI=i;const G=q('guide'),st=GUIDE[i],sp=G.querySelector('.gSpot'),card=G.querySelector('.gCard')
 G.querySelector('.gStep').textContent=(i+1)+' / '+GUIDE.length;G.querySelector('.gT').textContent=st.t;G.querySelector('.gD').innerHTML=st.d
 G.querySelector('.gFace').hidden=!st.face;G.querySelector('.gPrev').hidden=i===0;G.querySelector('.gNext').textContent=i===GUIDE.length-1?'시작하기 🐾':'다음'
 const dots=G.querySelector('.gDots');dots.replaceChildren(...GUIDE.map((_,k)=>el('i',{className:k===i?'on':''})))
 const els=st.sel?[...document.querySelectorAll(st.sel)].filter(e=>e.offsetParent):[]
 if(els.length){const rs=(st.all?els:[els[0]]).map(e=>e.getBoundingClientRect()),L=Math.min(...rs.map(r=>r.left))-8,T2=Math.min(...rs.map(r=>r.top))-8,Rr=Math.max(...rs.map(r=>r.right))+8,B=Math.max(...rs.map(r=>r.bottom))+8
  Object.assign(sp.style,{display:'block',left:L+'px',top:T2+'px',width:(Rr-L)+'px',height:(B-T2)+'px'});G.classList.add('spot')
  const below=B+260<innerHeight;card.style.top=below?(B+14)+'px':'auto';card.style.bottom=below?'auto':(innerHeight-T2+14)+'px';if(!below&&innerHeight-T2+14+260>innerHeight){card.style.bottom='auto';card.style.top='50%'}}
 else{sp.style.display='none';G.classList.remove('spot');card.style.top='50%';card.style.bottom='auto'}
 card.classList.toggle('mid',!els.length)}
function guideEnd(){try{localStorage.setItem('boriGuideDone','1')}catch{}q('guide').close()}
q('guide').querySelector('.gNext').onclick=()=>gI>=GUIDE.length-1?guideEnd():guideShow(gI+1)
q('guide').querySelector('.gPrev').onclick=()=>guideShow(Math.max(0,gI-1))
q('guide').querySelector('.gSkip').onclick=guideEnd
q('guide').addEventListener('cancel',e=>{e.preventDefault();guideEnd()})
function openGuide(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());q('guide').showModal();guideShow(0)}
addEventListener('resize',()=>{if(q('guide').open)guideShow(gI)})
try{const H=document.querySelector('header'),A=q('actions')
 const charKids=[...H.children].filter(x=>!x.classList.contains('crBadge'))
 const mkDlg=(id,title,sub)=>{const d=el('dialog',{id,className:'menuDlg'},el('h3',{},title),el('p',{className:'sub'},sub),el('div',{className:'menuList'}),el('button',{type:'button',className:'menuClose',textContent:'닫기'}));d.querySelector('.menuClose').onclick=()=>d.close();document.body.append(d);return d}
 const cDlg=mkDlg('charDlg','👤 내 캐릭터','오늘 함께할 주인공을 골라요'),cl=cDlg.querySelector('.menuList'),fDlg=mkDlg('friendDlg','🐾 친구','나와 함께 걷는 친구를 골라요'),fl=fDlg.querySelector('.menuList')
 const row=(lab,...k)=>el('div',{className:'menuRow'},el('span',{textContent:lab}),...k)
 const heroB=charKids.find(x=>x.tagName==='BUTTON'&&x.id!=='swap'),swapB=q('swap'),sel=charKids.find(x=>x.tagName==='SELECT')
 cl.append(row('주인공',heroB))
 const isCatNow=()=>swapB&&!/고양이/.test(swapB.textContent)
 const dogB=el('button',{type:'button',textContent:'🐶 강아지'}),catB=el('button',{type:'button',textContent:'🐱 고양이'})
 const mark=()=>{dogB.classList.toggle('pickOn',!isCatNow());catB.classList.toggle('pickOn',isCatNow())}
 dogB.onclick=()=>{if(isCatNow())swapB.click();mark()};catB.onclick=()=>{if(!isCatNow())swapB.click();mark()}
 if(swapB)swapB.hidden=true;fl.append(el('div',{className:'pickTwo'},dogB,catB),row('품종',sel||''),swapB||'');mark()
 if(heroB){const hl=()=>heroB.textContent=heroB.textContent.replace(/^(→ )?/,'→ ');hl();heroB.addEventListener('click',hl)}
  const charBtn=el('button',{type:'button',className:'charBtn',textContent:'👤 내 캐릭터'});charBtn.onclick=()=>cDlg.showModal();const frBtn=el('button',{type:'button',className:'charBtn',textContent:'🐾 친구'});frBtn.onclick=()=>{mark();fDlg.showModal()};const crb=H.querySelector('.crBadge');crb?crb.before(charBtn,frBtn):H.append(charBtn,frBtn)
 const bDlg=mkDlg('bagDlg','🎒 가방','내 승선권, 크레딧, 간식과 기념품을 확인해요'),bl=bDlg.querySelector('.menuList'),bagItems=el('div',{className:'bagItems'});bl.after(bagItems)
 const via=(b,lab)=>{const x=el('button',{type:'button',textContent:lab});x.onclick=()=>{bDlg.close();b.click()};return x}
 bl.append(via(walletBtn,'🎫 내 승선권'),via(H.querySelector('.crBadge'),'💎 크레딧 내역'),findBtn);findBtn.addEventListener('click',()=>bDlg.close())
 const sDlg=mkDlg('setDlg','⚙ 설정','소리와 화면을 바꿔요'),sl2=sDlg.querySelector('.menuList')
 musicBtn.hidden=false;const gBtn=el('button',{type:'button',textContent:'🧭 가이드 다시 보기'});gBtn.onclick=()=>{sDlg.close();openGuide()};const stBtn=el('button',{type:'button',textContent:'📖 보리와 냥이 이야기'});stBtn.onclick=()=>{sDlg.close();openStory(true)};q('classic').hidden=true;sl2.append(stBtn,gBtn,musicBtn,warpBtn);warpBtn.addEventListener('click',()=>sDlg.close())
 walletBtn.remove()
 const bagBtn=el('button',{type:'button',textContent:'🎒 가방'});bagBtn.onclick=()=>{bagItems.replaceChildren();const have=ALL_ITEMS.filter(([id])=>inv[id]>0)
  bagItems.append(el('h4',{textContent:'🧺 간식 · 기념품 '+have.reduce((a,[id])=>a+inv[id],0)+'개'}))
  if(!have.length)bagItems.append(el('p',{className:'sub',textContent:'아직 비어 있어요. 샵 안 🍪 간식 코너에서 골라 보세요.'}))
  else{const gr=el('div',{className:'bagGrid'});for(const [id,e,n] of have){const b=el('button',{type:'button',title:n+' 손에 들기'},el('span',{textContent:e}),el('small',{textContent:n+' ×'+inv[id]}));b.onclick=()=>{const put=lastBought===id;lastBought=put?'':id;updateCarry();toast(put?e+' '+n+'을(를) 가방에 다시 넣었어요':e+' '+n+'을(를) 손에 들었어요 · 한 번 더 누르면 가방에 넣어요',2400)};gr.append(b)};bagItems.append(gr,el('p',{className:'sub',textContent:'🕯️ 오늘도 추모관에서 내 추모함 유리문을 열면 여기 있는 것들을 놓을 수 있어요.'}))}
  bDlg.showModal()}
 const setBtn=el('button',{type:'button',textContent:'⚙ 설정'});setBtn.onclick=()=>sDlg.showModal()
 A.prepend(sitBtn,q('talk'),mailBtn,bagBtn,gazeBtn,setBtn)
 const nav=q('route'),mapB=nav.querySelector('.mapNav'),don=nav.querySelector('.donNav');if(mapB)nav.prepend(mapB)
}catch(e){console.warn('menu',e)}
try{const t0=Date.now(),w=()=>{if(document.querySelector('dialog[open]')&&Date.now()-t0<20000)return setTimeout(w,800)
  if(!localStorage.getItem('boriStoryDone'))openStory(false);else if(!localStorage.getItem('boriGuideDone'))openGuide()};setTimeout(w,1500)}catch{}
// ═════════ 🌐 함께 쓰는 마을 (Supabase) ═════════
// 로그인 화면 없이 기기마다 '익명 이웃'으로 자동 접속. 다른 이웃의 캐릭터·오늘의 상황, 소망 카드, 미술관, 추모함, 풍선, 별, 헌화대를 함께 본다
var NET={ready:false}
const SB_URL='https://amnnjjctfmsqwjqsrhha.supabase.co',SB_KEY='sb_publishable_kJI_FsdXSWgusPe3OwD66w__BBiN1MZ'
const netNick=()=>{try{return localStorage.getItem('onuldoNick')||'이웃'}catch{return '이웃'}}
const tsOf=x=>new Date(x).getTime()
async function netInit(){try{
  if(!window.supabase)await loadJS('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js')
  const sb=NET.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'onuldo-auth'}})
  let {data:{session}}=await sb.auth.getSession()
  if(!session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}
  NET.uid=session.user.id;NET.ready=true
  sb.from('profiles').upsert({user_id:NET.uid,nick:netNick().slice(0,12)},{onConflict:'user_id'}).then(()=>{})
  netLive();netAdminCheck()
  await netPullAll(true)
  setInterval(()=>netPullAll(false),45000)
 }catch(e){console.warn('함께 쓰는 마을 연결 실패',e)}}
function netBump(what){try{NET.ch&&NET.ch.send({type:'broadcast',event:'refresh',payload:{what}})}catch{}}
async function netPullAll(first){await Promise.allSettled([netTvPull(),netPullPicnic(),netPullMemos(),netPullStars(first),netPullBalloons(),netPullAltar(),netPullWishes(first),netPullArt(first),netPullNiches(first)])}
async function netDel(table,id,what){if(!NET.ready||!id)return;const {error}=await NET.sb.from(table).delete().eq('id',id);if(!error)netBump(what)}
async function netUpload(dataUrl){const blob=await (await fetch(dataUrl)).blob(),path=NET.uid+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,7)+'.jpg'
 const {error}=await NET.sb.storage.from('photos').upload(path,blob,{contentType:blob.type||'image/jpeg',upsert:false});if(error)throw error
 return NET.sb.storage.from('photos').getPublicUrl(path).data.publicUrl}
// ── ✦ 별
async function netPullStars(first){if(!NET.ready)return
 const {data,error}=await NET.sb.from('stars').select('id,user_id,name,note,color,created_at').order('created_at');if(error)return
 if(first){const local=stars.filter(d=>!d.id&&d.mine!==false);for(const d of local){const r=await NET.sb.from('stars').insert({name:d.name.slice(0,14),note:(d.note||'').slice(0,40),color:d.color}).select().single();if(r.data)data.push(r.data)}}
 const next=data.map(r=>({id:r.id,name:r.name,note:r.note||'',color:r.color||'gold',at:tsOf(r.created_at),mine:r.user_id===NET.uid}))
 if(JSON.stringify(next.map(d=>d.id))===JSON.stringify(stars.map(d=>d.id)))return
 stars.length=0;stars.push(...next);try{localStorage.setItem('onuldoStars',JSON.stringify(stars))}catch{}
 try{starRing.removeFromParent();starRing.visible=false;starFocus=null;starGroup.clear();stars.forEach((_,k)=>spawnStar(k,false))}catch{}}
async function netStarAdd(d){if(!NET.ready)return;const r=await NET.sb.from('stars').insert({name:d.name.slice(0,14),note:(d.note||'').slice(0,40),color:d.color}).select('id').single();if(r.data){d.id=r.data.id;try{localStorage.setItem('onuldoStars',JSON.stringify(stars))}catch{}netBump('stars')}}
// ── 🎈 풍선
async function netPullBalloons(){if(!NET.ready)return
 const day=new Date();day.setHours(0,0,0,0)
 const [a,c]=await Promise.all([NET.sb.from('balloons').select('id,msg,color,x,y,z,created_at').gt('expires_at',new Date().toISOString()),NET.sb.from('balloons').select('id',{count:'exact',head:true}).gte('created_at',day.toISOString())])
 if(c&&c.count!=null)NET.balDay=c.count
 if(a.error)return;const ids=new Set(a.data.map(r=>r.id))
 for(let i=balLive.length-1;i>=0;i--){const L=balLive[i];if(L.b.id&&!ids.has(L.b.id)){L.g.removeFromParent();balLive.splice(i,1)}}
 const have=new Set(balLive.map(L=>L.b.id).filter(Boolean))
 for(const r of a.data)if(!have.has(r.id)){const b={id:r.id,m:r.msg,c:r.color,at:tsOf(r.created_at),x:r.x,y:r.y,z:r.z};balloons.push(b);spawnBalloon(b,false)}
 balloons=balloons.filter(b=>!b.id||ids.has(b.id));saveBal()}
async function netBalAdd(b){if(!NET.ready)return;const r=await NET.sb.from('balloons').insert({msg:b.m,color:b.c,x:b.x,y:b.y,z:b.z}).select('id').single()
 if(r.error){toast('🎈 '+(String(r.error.message||'').includes('100')?'오늘 풍선 100개가 모두 날아갔어요':'풍선을 띄우지 못했어요'),3500);const L=balLive.find(L=>L.b===b);if(L){L.g.removeFromParent();balLive.splice(balLive.indexOf(L),1)}balloons=balloons.filter(x=>x!==b);saveBal();addCredits(BAL_COST);return}
 b.id=r.data.id;saveBal();NET.balDay=(NET.balDay||0)+1;netBump('balloons')}
// ── 🌼 헌화대
async function netPullAltar(){if(!NET.ready)return;const {data,error}=await NET.sb.from('altar_offers').select('id,emoji,created_at').gt('expires_at',new Date().toISOString()).order('created_at');if(error)return
 altarOffers=data.map(r=>({id:r.id,e:r.emoji,at:tsOf(r.created_at)}));saveAltar();try{drawAltar();if(q('altarDlg').open)renderAltar()}catch{}}
async function netAltarAdd(o){if(!NET.ready)return;const r=await NET.sb.from('altar_offers').insert({emoji:o.e}).select('id').single();if(r.data){o.id=r.data.id;netBump('altar')}}
// ── 🌳 소망 카드
async function netPullWishes(first){if(!NET.ready)return;const {data,error}=await NET.sb.from('wishes').select('id,user_id,slot,alias,hope,created_at').gt('expires_at',new Date().toISOString());if(error)return
 if(first){let my=null;try{my=localStorage.getItem('myWishSlot')}catch{}const c=my!==null&&cards[my];if(c&&!c.id&&!data.some(r=>r.user_id===NET.uid)&&!data.some(r=>r.slot===+my)){const r=await NET.sb.from('wishes').insert({slot:+my,alias:c.alias.slice(0,14),hope:c.hope.slice(0,80)}).select().single();if(r.data)data.push(r.data)}}
 const next={};let mine=null;for(const r of data){next[r.slot]={id:r.id,alias:r.alias,hope:r.hope,at:tsOf(r.created_at),mine:r.user_id===NET.uid};if(r.user_id===NET.uid)mine=r.slot}
 cards=next;try{localStorage.setItem('wish2027',JSON.stringify(cards));if(mine!==null)localStorage.setItem('myWishSlot',String(mine));else localStorage.removeItem('myWishSlot')}catch{}
 if(!q('wishes').open)refresh()}
async function netWishSave(slot){if(!NET.ready)return;const c=cards[slot];if(!c)return
 const r=c.id?await NET.sb.from('wishes').update({alias:c.alias.slice(0,14),hope:c.hope.slice(0,80)}).eq('id',c.id).select().single():await NET.sb.from('wishes').insert({slot,alias:c.alias.slice(0,14),hope:c.hope.slice(0,80)}).select().single()
 if(r.error){toast('🌳 '+(r.error.message||'카드를 달지 못했어요'),3500);netPullWishes(false);return}
 c.id=r.data.id;c.mine=true;try{localStorage.setItem('wish2027',JSON.stringify(cards))}catch{}netBump('wishes')}
// ── 🖼 추억미술관
const artKind=i=>i>=30?'easel':'frame'
async function netPullArt(first){if(!NET.ready)return;const now=new Date().toISOString()
 const {data:arts,error}=await NET.sb.from('artworks').select('id,user_id,slot,kind,name,owner_nick,image_path,status,created_at,expires_at').gt('expires_at',now).neq('kind','video');if(error)return
 if(first){for(let i=0;i<frames.length;i++){const d=read(i);if(d.pic&&d.mine&&!d.id&&String(d.pic).startsWith('data:')&&!arts.some(a=>a.slot===i))await netArtPost(i,d,true)}const again=await NET.sb.from('artworks').select('id,user_id,slot,kind,name,owner_nick,image_path,status,created_at,expires_at').gt('expires_at',now).neq('kind','video');if(!again.error)arts.splice(0,arts.length,...again.data)}
 const ids=arts.map(a=>a.id),[re,co]=ids.length?await Promise.all([NET.sb.from('art_reactions').select('artwork_id,user_id,emoji').in('artwork_id',ids),NET.sb.from('art_comments').select('artwork_id,user_id,nick,body,created_at').in('artwork_id',ids).order('created_at')]):[{data:[]},{data:[]}]
 const bySlot={};for(const a of arts)bySlot[a.slot]=a
 for(let i=0;i<frames.length;i++){const a=bySlot[i],old=read(i)
  if(!a){if(old.pic&&(old.id||!old.mine)){try{localStorage.removeItem(storageKey(i))}catch{}paint(i)}continue}
  const d={id:a.id,pic:a.image_path,name:a.name,owner:a.owner_nick||'익명',mine:a.user_id===NET.uid,at:tsOf(a.created_at),until:tsOf(a.expires_at),status:old.id===a.id&&old.status==='reported'?'reported':a.status==='approved'?'ok':a.status,reacts:{},mineR:{},comments:[]}
  for(const r of re.data||[])if(r.artwork_id===a.id){const k=(REACTS.find(x=>x[1]===r.emoji)||[])[0];if(!k)continue;d.reacts[k]=(d.reacts[k]||0)+1;if(r.user_id===NET.uid)d.mineR[k]=true}
  for(const c of co.data||[])if(c.artwork_id===a.id)d.comments.push({nick:c.nick||'이웃',text:c.body,at:tsOf(c.created_at),mine:c.user_id===NET.uid})
  const same=JSON.stringify(old)===JSON.stringify(d);saveArt(i,d);if(!same)paint(i)}
 try{if(q('art').open&&read(idx).id)openArt(idx)}catch{}}
async function netArtPost(i,d,quiet){if(!NET.ready)return;try{const ex=await NET.sb.from('artworks').select('id,user_id').eq('slot',i).gt('expires_at',new Date().toISOString()).neq('user_id',NET.uid).limit(1);if(ex.data&&ex.data.length){if(!quiet){toast('🖼 그 사이 다른 분이 이 액자에 먼저 걸었어요. 다른 액자를 골라 주세요.',4000);try{localStorage.removeItem(storageKey(i))}catch{}netPullArt(false)}return}
const url=String(d.pic).startsWith('data:')?await netUpload(d.pic):d.pic
  const r=await NET.sb.from('artworks').insert({slot:i,kind:artKind(i),name:(d.name||names[i]||'작품').slice(0,24),owner_nick:(d.owner||'익명').slice(0,12),image_path:url,status:d.status==='pending'?'pending':'approved',expires_at:new Date(d.until||Date.now()+ART_DAYS*864e5).toISOString()}).select('id').single()
  if(r.error)throw r.error;d.id=r.data.id;d.pic=url;saveArt(i,d);if(!quiet)netBump('art')}catch(e){if(!quiet)toast('🖼 작품을 마을에 올리지 못했어요. 잠시 후 다시 해 주세요.',3500);console.warn(e)}}
async function netReact(d,emoji,on){if(!NET.ready||!d.id)return;const r=on?await NET.sb.from('art_reactions').insert({artwork_id:d.id,emoji}):await NET.sb.from('art_reactions').delete().eq('artwork_id',d.id).eq('user_id',NET.uid).eq('emoji',emoji);if(!r.error)netBump('art')}
async function netComment(d,nick,text){if(!NET.ready||!d.id)return;const r=await NET.sb.from('art_comments').insert({artwork_id:d.id,nick:nick.slice(0,12),body:text.slice(0,60)});if(!r.error)netBump('art')}
async function netCommentDel(d){if(!NET.ready||!d.id)return;const r=await NET.sb.from('art_comments').delete().eq('artwork_id',d.id).eq('user_id',NET.uid);if(!r.error)netBump('art')}
async function netReport(d){if(!NET.ready||!d.id)return;await NET.sb.from('art_reports').insert({artwork_id:d.id})}
async function netArtStatus(d,status){if(!NET.ready||!d.id)return;const r=await NET.sb.from('artworks').update({status}).eq('id',d.id);if(!r.error)netBump('art')}
async function netArtDel(d){if(!NET.ready||!d||!d.id)return;await NET.sb.from('artworks').delete().eq('id',d.id);netBump('art')}
// ── 🕯️ 추모함 100석
let nicheT=null;function netNicheSoon(){if(!NET||!NET.ready||NET.pullingNiche)return;clearTimeout(nicheT);nicheT=setTimeout(netNicheSync,900)}
async function netNicheSync(){if(!NET.ready)return;const n=mySeat(),d=n&&seatData[n]
 try{if(!d){if(NET.mySeatRow){await NET.sb.from('niches').delete().eq('user_id',NET.uid);NET.mySeatRow=null;netBump('niches')}return}
  if(d.pic&&String(d.pic).startsWith('data:')){d.pic=await netUpload(d.pic);try{localStorage.setItem('onuldoSeats',JSON.stringify(seatData))}catch{}}
  const row={seat:n,name:d.name.slice(0,14),rel:d.rel||'',note:(d.note||'').slice(0,120),image_path:d.pic||null,bg:d.bg||'cream',items:d.items||[]};if(!NET.noDoorCol)row.door_open=d.open!==false
  const r=NET.mySeatRow?await NET.sb.from('niches').update(row).eq('user_id',NET.uid):await NET.sb.from('niches').insert({...row,expires_at:new Date((d.at||Date.now())+LEASE).toISOString()})
  if(r.error&&/door_open/.test(r.error.message||'')&&!NET.noDoorCol){NET.noDoorCol=true;return netNicheSync()}
  if(r.error){if(String(r.error.message).includes('duplicate')||r.error.code==='23505'){toast('🕯️ 그 사이 다른 분이 이 자리를 분양받았어요.',3500);netPullNiches(false)}return}
  NET.mySeatRow=n;netBump('niches')}catch(e){console.warn(e)}}
async function netPullNiches(first){if(!NET.ready)return;const {data,error}=await NET.sb.from('niches').select('*').gt('expires_at',new Date().toISOString());if(error)return
 const mineRow=data.find(r=>r.user_id===NET.uid);NET.mySeatRow=mineRow?mineRow.seat:null
 const localMine=mySeat()&&seatData[mySeat()],next={}
 for(const r of data)next[r.seat]={name:r.name,rel:r.rel||'',note:r.note||'',pic:r.image_path||'',bg:r.bg||'cream',items:r.items||[],open:r.door_open!==false,at:tsOf(r.created_at),mine:r.user_id===NET.uid}
 if(first&&localMine&&!mineRow&&!next[mySeat()]){next[mySeat()]={...localMine,mine:true}}
 NET.pullingNiche=true;seatData=next;try{localStorage.setItem('onuldoSeats',JSON.stringify(seatData))}catch{}NET.pullingNiche=false
 if(first&&localMine&&!mineRow)netNicheSync()
 try{drawPanels();if(q('seats').open&&!doorOpen)renderSeats()}catch{}}
// ── 🚶 다른 이웃의 캐릭터 · 오늘의 상황 (실시간)
const REM={},remTex={},remLoader=new T.TextureLoader()
const PETP={bichon:'dog-',maltese:'pet-maltese-',poodle:'pet-poodle-',pomeranian:'pet-pomeranian-',shihtzu:'pet-shihtzu-',yorkie:'pet-yorkie-',frenchie:'pet-frenchie-',cheese:'pet-cheese-',tuxedo:'pet-tuxedo-',russian:'pet-russian-'}
const VIEWS=['front','fr','right','br','back','bl','left','fl']
function remTexOf(f){if(!remTex[f]){remTex[f]=remLoader.load('assets/'+f+'.png',t=>{t.colorSpace=T.SRGBColorSpace;for(const id in REM)remLook(REM[id],true)})}return remTex[f]}
function myMeta(){let who='girl',isCat=false,pet='bichon';try{who=localStorage.getItem('heroChar')==='boy'?'boy':'girl'}catch{}
 try{const sw=document.getElementById('swap');isCat=sw?!/고양이/.test(sw.textContent):false;pet=localStorage.getItem(isCat?'catBreed':'dogBreed')||(isCat?'cheese':'bichon')}catch{}
 return {nick:netNick().slice(0,12),who,pet,status:(myStatusText||'').slice(0,40),m:mode}}
function remMake(id){const g=group(S),bm=new T.MeshBasicMaterial({transparent:true,alphaTest:.25,toneMapped:false,side:T.DoubleSide}),pm=bm.clone()
 const body=put(g,new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),bm),0,0,0),pet=put(g,new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),pm),.86,0,.2)
 shade(g);let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;const an=(h%360)*Math.PI/180;const R={g,body,pet,meta:{},tx:0,tz:0,ox:Math.cos(an)*.55,oz:Math.sin(an)*.55,face:0,view:-1,pview:-1,label:null,stat:null,seen:Date.now()};R.ro=body.renderOrder=pet.renderOrder=1+(h%50);g.visible=false;REM[id]=R;return R}
function remNick(t){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.font='800 64px "Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=14;x.strokeStyle='rgba(255,255,255,.96)';x.strokeText(t,256,88,480);x.fillStyle='#5a3b2c';x.fillText(t,256,88,480);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false}));sp.scale.set(1.3,.325,1);sp.renderOrder=90;return sp}
function remLabel(R){const m=R.meta;if(R.label){R.label.removeFromParent();R.label.material.map.dispose()}if(R.stat){R.stat.removeFromParent();R.stat.material.map.dispose();R.stat=null}
 R.label=remNick(m.nick||'이웃');R.label.position.set(0,2.05,0);R.g.add(R.label)
 if(m.status){R.stat=statusSprite(m.status,.9);R.stat.position.set(0,2.42,0);R.g.add(R.stat)}}
function remLook(R,force){const m=R.meta,H=1.9,cx=C.position.x-R.g.position.x,cz=C.position.z-R.g.position.z,fx=Math.sin(R.face),fz=Math.cos(R.face)
 const deg=Math.atan2(fx*cz-fz*cx,fx*cx+fz*cz)*180/Math.PI,k=((Math.round(deg/45)%8)+8)%8
 R.g.rotation.y=Math.atan2(cx,cz)
 if(k!==R.view||force){R.view=k;const t=remTexOf((m.who==='boy'?'boy-':'hero-')+VIEWS[k]);R.body.material.map=t;R.body.material.needsUpdate=true;if(t.image)R.body.scale.set(H*t.image.width/t.image.height,H,1)}
 if(k!==R.pview||force){R.pview=k;const ph=(PETP[m.pet]||'dog-'),pt=remTexOf(ph+VIEWS[k]),Hp=['cheese','tuxedo','russian'].includes(m.pet)?.95:1.05;R.pet.material.map=pt;R.pet.material.needsUpdate=true;if(pt.image)R.pet.scale.set(Hp*pt.image.width/pt.image.height,Hp,1)}}
function remTick(){const now=performance.now()/1000
 for(const id in REM){const R=REM[id];R.g.visible=!!R.meta.m&&R.meta.m===mode&&Date.now()-R.seen<60000;if(!R.g.visible)continue
  const dx=R.tx+R.ox-R.g.position.x,dz=R.tz+R.oz-R.g.position.z,dist=Math.hypot(dx,dz)
  if(dist>8){R.g.position.set(R.tx+R.ox,0,R.tz+R.oz)}else if(dist>.02){R.g.position.x+=dx*.12;R.g.position.z+=dz*.12;R.face=Math.atan2(dx,dz)}
  R.body.position.y=dist>.05?Math.abs(Math.sin(now*9))*.06:0;remLook(R,false)
  const near=Math.hypot(R.g.position.x-pos.x,R.g.position.z-pos.z)<1.1,op=near?.3:1;for(const m of [R.body,R.pet]){if(m.material.opacity!==op){m.material.opacity=op;m.material.depthWrite=!near;m.renderOrder=near?60:R.ro}}}
 requestAnimationFrame(remTick)}
function netLive(){const ch=NET.ch=NET.sb.channel('onuldo-village',{config:{presence:{key:NET.uid},broadcast:{self:false}}})
 ch.on('broadcast',{event:'pos'},({payload:p})=>{if(!p||p.id===NET.uid)return;const R=REM[p.id]||remMake(p.id);R.tx=p.x;R.tz=p.z;R.meta.m=p.m;R.seen=Date.now();if(!R.placed){R.g.position.set(p.x,0,p.z);R.placed=true}})
 ch.on('broadcast',{event:'refresh'},({payload:p})=>{const f={stars:netPullStars,balloons:netPullBalloons,altar:netPullAltar,wishes:netPullWishes,art:netPullArt,niches:netPullNiches,tv:netTvPull,picnic:netPullPicnic,memo:netPullMemos}[p&&p.what];f&&f(false)})
 ch.on('presence',{event:'sync'},()=>{const st=ch.presenceState(),alive=new Set()
  for(const id in st){if(id===NET.uid)continue;alive.add(id);const meta=st[id][st[id].length-1]||{};const R=REM[id]||remMake(id),old=JSON.stringify(R.meta)
   R.meta={...R.meta,...meta};R.seen=Date.now();if(meta.x!=null&&!R.placed){R.tx=meta.x;R.tz=meta.z;R.g.position.set(meta.x,0,meta.z);R.placed=true}
   if(old!==JSON.stringify(R.meta)){remLabel(R);remLook(R,true)}}
  for(const id in REM)if(!alive.has(id)){REM[id].g.removeFromParent();delete REM[id]}
  netCount(alive.size+1)})
 ch.subscribe(async st=>{if(st!=='SUBSCRIBED')return;let last='',lx=0,lz=0,lm='',lt=0
  const tick=async()=>{const meta=myMeta(),key=JSON.stringify(meta)
   if(key!==last){last=key;await ch.track({...meta,x:+pos.x.toFixed(2),z:+pos.z.toFixed(2)})}
   const t=Date.now();if(Math.hypot(pos.x-lx,pos.z-lz)>.05||mode!==lm||t-lt>3000){lx=pos.x;lz=pos.z;lm=mode;lt=t;ch.send({type:'broadcast',event:'pos',payload:{id:NET.uid,x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),m:voyage?'':mode}})}}
  setInterval(tick,180);tick()})
 remTick()}

// ═════════ 📺 오늘도 채널: 사연(글 · 사진 · 영상) 대기 10팀 → 관리자 승인 → 3시간씩 차례로 방송 ═════════
const TV_COST=20,TV_MAX=10,TV_AIR=3*36e5
let tvAir=null,tvMedia=null,tvMediaFor=null,tvDraw=0,tvWaiting=0
registerIsle(tvMesh,isleSpots.length);isleSpots.push({name:'오늘도 채널',act:'사연 보내기',x:0,z:HC-6.3,r:1.3,fn:()=>openTv()})
function tvLoadMedia(p){if(tvMediaFor===p.id)return;tvMediaFor=p.id;if(tvMedia&&tvMedia.pause)tvMedia.pause();tvMedia=null;if(!p.media_url)return
 if(p.media_kind==='video'){const v=document.createElement('video');Object.assign(v,{src:p.media_url,muted:true,loop:true,playsInline:true,crossOrigin:'anonymous',preload:'auto'});v.setAttribute('playsinline','');v.play().catch(()=>{});tvMedia=v}
 else{const im=new Image();im.crossOrigin='anonymous';im.src=p.media_url;tvMedia=im}}
function tvWrap(c,t,max){const out=[];for(const para of String(t).split('\n')){let line='';for(const ch of para){const tl=line+ch;if(c.measureText(tl).width>max&&line){out.push(line);line=ch}else line=tl}out.push(line)}return out}
function tvOnAir(dt){if(!tvAir)return false;if(Date.now()-tsOf(tvAir.aired_at)>TV_AIR){tvAir=null;netTvPull();return false}
 tvDraw+=dt;const vid=tvMedia&&tvMedia.tagName==='VIDEO';if(tvDraw<(vid?.06:1)&&tvCur==='air')return true;tvDraw=0
 if(vid&&onIsle&&tvMedia.paused)tvMedia.play().catch(()=>{})
 const c=tvC.getContext('2d'),g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#2a2456');g.addColorStop(1,'#7d5a8f');c.fillStyle=g;c.fillRect(0,0,960,540)
 c.fillStyle='#fff6dc55';for(let i=0;i<46;i++)c.fillRect((i*137)%960,(i*71)%540,2,2)
 const m=tvMedia,ok=m&&(m.tagName==='VIDEO'?m.readyState>=2&&m.videoWidth:m.complete&&m.naturalWidth);let tx=480,tw=820
 if(ok){const W=m.videoWidth||m.naturalWidth,H=m.videoHeight||m.naturalHeight,r=Math.min(400/W,400/H),w=W*r,h=H*r,x=60+(400-w)/2,y=95+(400-h)/2;c.fillStyle='#fffaf1';c.fillRect(x-10,y-10,w+20,h+20);c.drawImage(m,x,y,w,h);tx=700;tw=440}
 c.textAlign='center';c.fillStyle='#ffe3a3';c.font='700 34px "Pretendard","Malgun Gothic",sans-serif';if(tvAir.to_name)c.fillText('To. '+tvAir.to_name,tx,150,tw)
 c.fillStyle='#fff8ea';c.font='500 30px "Pretendard","Malgun Gothic",sans-serif';const L=tvWrap(c,tvAir.body,tw).slice(0,7);L.forEach((l,i)=>c.fillText(l,tx,(tvAir.to_name?215:170)+i*44,tw))
 c.fillStyle='#e6dcff';c.font='600 28px "Pretendard","Malgun Gothic",sans-serif';c.fillText('From. '+(tvAir.nick||'이웃'),tx,500,tw)
 c.textAlign='left';c.fillStyle='#ffffffcc';c.font='bold 24px sans-serif';c.fillText('📺 오늘도 채널 · 사연 방송 중',28,46)
 c.textAlign='right';c.fillStyle='#ffffff99';c.font='20px sans-serif';const left=Math.max(0,TV_AIR-(Date.now()-tsOf(tvAir.aired_at))),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4);c.fillText('다음 사연까지 '+(hh?hh+'시간 ':'')+mm+'분',932,46)
 tvTex.needsUpdate=true;tvCur='air';return true}
async function netTvPull(){if(!NET.ready)return;try{const [a,w]=await Promise.all([NET.sb.rpc('tv_current'),NET.sb.rpc('tv_waiting')]);if(!a.error){const p=(a.data||[])[0]||null;if((p&&p.id)!==(tvAir&&tvAir.id)){tvAir=p;tvCur=null;tvT=99;if(p)tvLoadMedia(p);else{if(tvMedia&&tvMedia.pause)tvMedia.pause();tvMedia=null;tvMediaFor=null}}}if(!w.error)tvWaiting=+w.data||0}catch{}
 if(q('tvDlg')&&q('tvDlg').open)renderTv()}
async function netAdminCheck(){if(!NET.ready)return;const r=await NET.sb.from('profiles').select('is_admin').eq('user_id',NET.uid).maybeSingle();NET.isAdmin=!!(r.data&&r.data.is_admin)}
document.body.append(el('dialog',{id:'tvDlg',className:'menuDlg'},el('h3',{},'📺 오늘도 채널'),el('div',{id:'tvBody'}),el('button',{type:'button',id:'tvClose',textContent:'닫기'})))
q('tvClose').onclick=()=>q('tvDlg').close()
function openTv(){q('tvDlg').showModal();renderTv();netTvPull()}
const TV_ST={pending:'⏳ 관리자 확인 중',approved:'📋 방송 대기 중',aired:'📺 방송됨',rejected:'🙅 방송되지 않았어요'}
let tvRid=0
async function renderTv(){const rid=++tvRid,B=el('div');try{await renderTvInto(B)}finally{if(rid===tvRid)q('tvBody').replaceChildren(...B.childNodes)}}
async function renderTvInto(B){
 B.append(el('p',{className:'sub',innerHTML:'보고 싶은 사람에게 보내는 <b>영상 편지</b>처럼, 글과 사진 · 영상을 로비 TV에 띄워요.<br>관리자가 확인한 뒤 차례대로 <b>3시간씩</b> 방송돼요.'}))
 B.append(el('p',{className:'sub',textContent:(tvAir?'지금 방송 중 · From. '+(tvAir.nick||'이웃')+'  ·  ':'')+'대기 '+tvWaiting+' / '+TV_MAX+'팀'}))
 if(!NET.ready){B.append(el('p',{className:'sub',textContent:'마을에 연결하는 중이에요. 잠시 후 다시 열어 주세요.'}));return}
 const mine=await NET.sb.from('tv_posts').select('id,body,status,media_url,created_at').eq('user_id',NET.uid).order('created_at',{ascending:false}).limit(5)
 if(mine.error&&/tv_posts|relation/.test(mine.error.message||'')){B.append(el('p',{className:'sub',textContent:'📺 오늘도 채널은 곧 열려요!'}));return}
 const my=mine.data||[],waitingMine=my.find(x=>x.status==='pending'||x.status==='approved')
 if(my.length){const ul=el('div',{className:'tvMine'});for(const x of my){const row=el('div',{className:'tvRow'},el('span',{className:'tvSt',textContent:TV_ST[x.status]||x.status}),el('span',{className:'tvTx',textContent:x.body.slice(0,40)}));if(x.status==='pending'||x.status==='rejected'){const d=el('button',{type:'button',className:'quiet',textContent:'지우기'});d.onclick=async()=>{if(!confirm('이 사연을 지울까요?'))return;await NET.sb.from('tv_posts').delete().eq('id',x.id);tvRmFile(x.media_url);netTvPull()};row.append(d)}ul.append(row)}B.append(el('b',{textContent:'내 사연'}),ul)}
 if(waitingMine)B.append(el('p',{className:'sub',textContent:'사연은 한 사람당 한 번에 하나씩 기다릴 수 있어요.'}))
 else if(tvWaiting>=TV_MAX)B.append(el('p',{className:'sub',textContent:'🙏 지금은 대기가 가득 찼어요 (10팀). 방송이 끝나면 다시 보낼 수 있어요.'}))
 else{let nick='이웃';try{nick=localStorage.getItem('onuldoNick')||'이웃'}catch{}
  const to=el('input',{maxLength:14,placeholder:'받는 사람 (예: 우리 엄마, 보리) · 선택'}),bd=el('textarea',{maxLength:200,placeholder:'전하고 싶은 이야기 (200자까지)'}),fr=el('input',{maxLength:12,value:nick,placeholder:'보내는 사람 (닉네임)'}),fl=el('input',{type:'file',accept:'image/*,video/mp4,video/webm,video/quicktime'}),fm=el('p',{className:'sub'}),ag=el('input',{type:'checkbox'}),go=el('button',{type:'button',textContent:'💎 '+TV_COST+' 크레딧으로 사연 보내기'})
  let media=null;fl.onchange=async()=>{media=null;const f=fl.files[0];if(!f)return fm.textContent='';if(f.type.startsWith('video')){if(f.size>20*1048576){fl.value='';return fm.textContent='영상은 20MB까지 올릴 수 있어요.'}const dur=await new Promise(r=>{const v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=()=>{r(v.duration);URL.revokeObjectURL(v.src)};v.onerror=()=>r(0);v.src=URL.createObjectURL(f)});if(dur>61){fl.value='';return fm.textContent='영상은 1분까지 올릴 수 있어요. (지금 '+Math.round(dur)+'초)'}media={kind:'video',blob:f,ext:(f.name.split('.').pop()||'mp4').toLowerCase()};fm.textContent='🎬 영상이 준비됐어요.'}
   else{try{const im=await createImageBitmap(f),k=Math.min(1,1280/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);media={kind:'image',blob:await new Promise(r=>cv.toBlob(r,'image/jpeg',.85)),ext:'jpg'};fm.textContent='📷 사진이 준비됐어요.'}catch{fl.value='';fm.textContent='이 사진은 열 수 없어요.'}}}
  go.onclick=async()=>{const body=bd.value.trim();if(!body)return fm.textContent='전하고 싶은 이야기를 적어 주세요.';if(!ag.checked)return fm.textContent='☑️ 안내에 동의해 주세요.';if(credits()<TV_COST)return fm.textContent='크레딧이 부족해요. 💎 '+TV_COST+' 크레딧이 필요해요. (지금 '+credits()+')'
   go.disabled=true;fm.textContent='📮 사연을 보내는 중…';let url=null
   try{if(media){const path=NET.uid+'/'+Date.now()+'.'+media.ext;const up=await NET.sb.storage.from('tv').upload(path,media.blob,{contentType:media.blob.type||(media.kind==='image'?'image/jpeg':'video/mp4')});if(up.error)throw up.error;url=NET.sb.storage.from('tv').getPublicUrl(path).data.publicUrl}
    const r=await NET.sb.from('tv_posts').insert({nick:(fr.value.trim()||'이웃').slice(0,12),to_name:to.value.trim().slice(0,14)||null,body:body.slice(0,200),media_url:url,media_kind:media?media.kind:null});if(r.error)throw r.error
    addCredits(-TV_COST);try{localStorage.setItem('onuldoNick',fr.value.trim()||nick)}catch{};toast('📮 사연을 보냈어요! 관리자가 확인하면 차례대로 방송돼요. (💎 -'+TV_COST+')',4500);netBump('tv');netTvPull()}
   catch(e){if(url)tvRmFile(url);fm.textContent='😢 '+(/가득/.test(e.message||'')?'대기가 가득 찼어요 (10팀).':/이미/.test(e.message||'')?'이미 기다리는 사연이 있어요.':'보내지 못했어요. 잠시 후 다시 해 주세요.');go.disabled=false}}
  B.append(el('b',{textContent:'✉️ 사연 보내기'}),to,bd,fr,el('label',{className:'pick'},'📷 사진 · 🎬 영상 (선택 · 영상은 1분 · 20MB까지)',fl),fm,el('label',{className:'agree'},ag,' 올린 글과 사진 · 영상은 오늘도 채널 방송에만 쓰여요. 사람 얼굴 · 연락처 · 주소가 담긴 자료는 올리지 말아 주세요.'),go)}
 if(document.documentElement.classList.contains('owner')){
  if(!NET.isAdmin){const pw=el('input',{type:'password',placeholder:'🔑 관리자 암호',autocomplete:'off'}),a=el('button',{type:'button',textContent:'🔑 관리자 인증'}),am=el('p',{className:'sub'});a.onclick=async()=>{const p=pw.value.trim();if(!p)return am.textContent='관리자 암호를 넣어 주세요.';a.disabled=true;am.textContent='확인하는 중…';const r=await NET.sb.rpc('become_admin',{p});a.disabled=false;pw.value='';if(r.data===true){NET.isAdmin=true;toast('🔑 이 기기가 관리자로 등록됐어요.');renderTv()}else am.textContent=r.error?'확인하지 못했어요. 잠시 후 다시 해 주세요.':'암호가 맞지 않아요.'};B.append(el('div',{className:'tvAdmin'},el('b',{textContent:'🔑 관리자 인증 (주인 기기)'}),pw,a,am))}
  else await renderTvAdmin(B)}}
async function renderTvAdmin(B){const r=await NET.sb.from('tv_posts').select('*').in('status',['pending','approved']).order('status',{ascending:false}).order('queue_pos',{ascending:true,nullsFirst:false}).order('created_at');const all=r.data||[]
 const box=el('div',{className:'tvAdmin'},el('b',{textContent:'🔑 관리자 · 사연 관리'}));B.append(box)
 if(tvAir){const sk=el('button',{type:'button',className:'quiet',textContent:'⏭ 지금 방송 끝내고 다음 사연으로'});sk.onclick=async()=>{if(!confirm('지금 방송 중인 사연을 끝낼까요?'))return;await NET.sb.from('tv_posts').update({aired_at:new Date(Date.now()-TV_AIR-1000).toISOString()}).eq('id',tvAir.id);tvAir=null;netBump('tv');netTvPull()};box.append(sk)}
 const pend=all.filter(x=>x.status==='pending'),appr=all.filter(x=>x.status==='approved')
 const card=(x,btns)=>{const c=el('div',{className:'tvCard'});if(x.media_url)c.append(x.media_kind==='video'?el('video',{src:x.media_url,controls:true,muted:true,playsInline:true}):el('img',{src:x.media_url,alt:''}));c.append(el('p',{textContent:(x.to_name?'To. '+x.to_name+' · ':'')+'From. '+x.nick}),el('p',{className:'tvBodyTx',textContent:x.body}),el('div',{className:'seatRow'},...btns));return c}
 box.append(el('p',{className:'sub',textContent:'확인 대기 '+pend.length+'건'}))
 for(const x of pend){const ok=el('button',{type:'button',textContent:'✅ 승인'}),no=el('button',{type:'button',className:'quiet',textContent:'반려'})
  ok.onclick=async()=>{const last=appr.length?Math.max(...appr.map(a=>a.queue_pos||0)):0;await NET.sb.from('tv_posts').update({status:'approved',queue_pos:last+1}).eq('id',x.id);netBump('tv');netTvPull()}
  no.onclick=async()=>{if(!confirm('이 사연을 반려할까요?'))return;await NET.sb.from('tv_posts').update({status:'rejected'}).eq('id',x.id);tvRmFile(x.media_url);netBump('tv');renderTv()};box.append(card(x,[ok,no]))}
 box.append(el('p',{className:'sub',textContent:'방송 순서 '+appr.length+'건 (위에서부터 차례로 3시간씩)'}))
 appr.forEach((x,i)=>{const up=el('button',{type:'button',className:'quiet',textContent:'▲'}),dn=el('button',{type:'button',className:'quiet',textContent:'▼'}),rm=el('button',{type:'button',className:'quiet',textContent:'내리기'})
  const swap=async j=>{const y=appr[j];if(!y)return;await Promise.all([NET.sb.from('tv_posts').update({queue_pos:y.queue_pos??j}).eq('id',x.id),NET.sb.from('tv_posts').update({queue_pos:x.queue_pos??i}).eq('id',y.id)]);renderTv()}
  up.onclick=()=>swap(i-1);dn.onclick=()=>swap(i+1);rm.onclick=async()=>{if(!confirm('방송 순서에서 내릴까요?'))return;await NET.sb.from('tv_posts').update({status:'rejected'}).eq('id',x.id);tvRmFile(x.media_url);renderTv()}
  box.append(card(x,[el('span',{className:'sub',textContent:(i+1)+'번째'}),up,dn,rm]))})}
function tvRmFile(url){try{if(!url)return;const k=url.split('/object/public/tv/')[1];if(k)NET.sb.storage.from('tv').remove([decodeURIComponent(k)])}catch{}}

// ═════════ 🏕️ 바다를 바라보는 캠핑 의자 10개 + 피크닉 테이블 (기억의 전당 뒤편) ═════════
const PIC_R=25,PIC_T=27.1,PIC_A=.62,PIC_E=[1.2,2.14],PIC_ANG=[...Array.from({length:10},(_,i)=>-PIC_A+i*(2*PIC_A/9)),...Array.from({length:9},(_,i)=>PIC_E[0]+i*(PIC_E[1]-PIC_E[0])/8)],PIC_N=PIC_ANG.length,PIC_COL=[0x9ed9c6,0xffb3a7,0xffe08a,0xc9b8f0,0xa8d4ff,0xffc7dc,0xb9e3a8,0xffcf9e,0xd2c2ff,0x9fe0e6]
function campChair(x,z,a,col){const g=group(isle,x,0,z);g.rotation.y=-a;const fr=0x6b5b52,fab=col
 for(const sx of [-.33,.33]){for(const r of [.55,-.55]){const l=box(g,fr,sx,.24,0,.035,.62,.035);l.rotation.x=r}box(g,fr,sx,.5,.02,.04,.04,.5)}
 box(g,fab,0,.4,0,.6,.05,.5);const bk=box(g,fab,0,.72,.26,.6,.56,.05);bk.rotation.x=-.22;bk.userData.back=1
 for(const sx of [-.36,.36])box(g,fr,sx,.6,-.02,.05,.04,.46)
 const pl=box(g,0xfffaf0,0,.62,.2,.36,.14,.12);pl.rotation.x=-.22;pl.userData.back=1;g.scale.setScalar(1.2);return g}
function chairSee(g,on){if(g)g.traverse(o=>{if(!o.userData.back)return;if(on){if(!o.userData.m0){o.userData.m0=o.material;o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.28;o.material.depthWrite=false}}else if(o.userData.m0){o.material.dispose();o.material=o.userData.m0;o.userData.m0=null}})}   // 앉으면 등받이를 비쳐 보이게
const picG=group(isle,0,0,0)
for(let i=0;i<PIC_N;i++){const a=PIC_ANG[i],x=Math.sin(a)*PIC_R,z=-6-Math.cos(a)*PIC_R,col=PIC_COL[i%PIC_COL.length]
 const g=campChair(x,z,a,col);isleBlocks.push([x,z,.45])
 const fx=Math.sin(a),fz=-Math.cos(a),s={kind:'camp',x,z,seat:.55,yaw:-a,cam:-a+.38,dx:-Math.cos(a)*.7,dz:-Math.sin(a)*.7,ox:x-fx*1.1,oz:z-fz*1.1,g,gx:x,gz:z,msg:'🏕️ 캠핑 의자에 앉아 바다를 보는 중 · 움직이면 일어나요'};sitSpots.push(s)
 registerIsle(g,isleSpots.length);isleSpots.push({name:'캠핑 의자',act:'앉아서 바다 보기',x:x-fx*1.1,z:z-fz*1.1,r:.9,fn:()=>sitDown(s)})}
// 의자마다 앞에 작은 캠핑 테이블 (가방 간식 · 소품 올려놓기)
const picTables=[],picItemsGs=[];let picnic=[],picSel=0;const PIC_LIFE=864e5
for(let i=0;i<PIC_N;i++){const a=PIC_ANG[i],r=PIC_R+1.15,x=Math.sin(a)*r,z=-6-Math.cos(a)*r,t=group(isle,x,0,z);t.rotation.y=-a
 shape(t,new T.CylinderGeometry(.34,.34,.05,24),[0xe8c39a,0xf3d7b0][i%2],0,.5,0,1,1,1);shape(t,new T.CylinderGeometry(.36,.36,.02,24),0xfff3e0,0,.535,0,1,1,1)
 for(const sd of [-1,1]){const l=box(t,0x7a5a46,sd*.16,.25,0,.03,.52,.03);l.rotation.z=sd*.32;const l2=box(t,0x7a5a46,0,.25,sd*.16,.03,.52,.03);l2.rotation.x=-sd*.32}
 if(i%3===1){pole(t,0x6b5b52,.2,.6,-.12,.03,.12);ball(t,0xffe6a0,.2,.7,-.12,.07)}
 isleBlocks.push([x,z,.4]);const ig=group(t,0,0,0);picItemsGs.push(ig);picTables.push(t)
 registerIsle(t,isleSpots.length);const ci=i,fx=Math.sin(a),fz=-Math.cos(a);isleSpots.push({name:'캠핑 테이블',act:'간식 올려놓기',x:x-fx*2.2,z:z-fz*2.2,r:.8,fn:()=>openPicnic(ci)})}
for(const a of [-(PIC_A+.14),PIC_A+.14,PIC_E[0]-.1,PIC_E[1]+.08]){x=Math.sin(a)*(PIC_R+.6),z=-6-Math.cos(a)*(PIC_R+.6);pole(isle,0x6b5b52,x,.9,z,.06,1.8);ball(isle,0xffe1a0,x,1.86,z,.16);isleBlocks.push([x,z,.25])}
{const sz=-6-PIC_R+3.2;label(isle,'🏕️ 바다 보는 캠핑장',0,1.75,sz,2.9,0);for(const sx of [-1.25,1.25])pole(isle,0x7a5a46,sx,.8,sz-.04,.05,1.6);isleBlocks.push([-1.25,sz,.2],[1.25,sz,.2])}
{const a=(PIC_E[0]+PIC_E[1])/2,r=PIC_R-3.2,x=Math.sin(a)*r,z=-6-Math.cos(a)*r,sg=group(isle,x,0,z);sg.rotation.y=-a;label(sg,'🏕️ 별빛 캠핑장',0,1.75,0,2.9,0);for(const sx of [-1.25,1.25]){pole(sg,0x7a5a46,sx,.8,-.04,.05,1.6);const w=sg.localToWorld(new T.Vector3(sx,0,0));isleBlocks.push([w.x,w.z,.2])}}
const picOf=o=>{const m=/^(\d+)\|(.+)$/.exec(o.e||'');return m?[+m[1],m[2]]:[0,o.e]}
function drawPicnic(){picnic=picnic.filter(o=>Date.now()-o.at<PIC_LIFE);picItemsGs.forEach(g=>g.clear());const by={}
 for(const o of picnic){const [ti,e]=picOf(o);(by[ti]=by[ti]||[]).push(e)}
 for(const ti in by){const g=picItemsGs[ti];if(!g)continue;by[ti].slice(-6).forEach((e,k,arr)=>{const sp=emoSprite(e),n=arr.length,an=k/n*Math.PI*2;sp.position.set(n>1?Math.cos(an)*.17:0,.66,n>1?Math.sin(an)*.17:0);sp.scale.multiplyScalar(.6);g.add(sp)})}}
document.body.append(el('dialog',{id:'picDlg',className:'menuDlg'},el('h3',{id:'picTitle'},'🧺 캠핑 테이블'),el('p',{className:'sub',textContent:'가방에 있는 간식과 소품을 테이블에 올려요. 올린 건 하루 동안 모두에게 보여요.'}),el('div',{className:'menuList',id:'picList'}),el('p',{className:'sub',id:'picMsg'}),el('button',{type:'button',id:'picClose',textContent:'닫기'})))
q('picClose').onclick=()=>q('picDlg').close()
function openPicnic(i){picSel=i||0;q('picTitle').textContent='🧺 '+(picSel+1)+'번 캠핑 테이블';q('picMsg').textContent='';renderPicnic();q('picDlg').showModal()}
function renderPicnic(){const L=q('picList');L.replaceChildren();const have=ALL_ITEMS.filter(([id])=>inv[id]>0),on=picnic.filter(o=>picOf(o)[0]===picSel).map(o=>picOf(o)[1])
 L.append(el('p',{className:'sub',textContent:'테이블 위: '+(on.length?on.slice(-6).join(' '):'아직 비어 있어요')}))
 if(!have.length){L.append(el('p',{className:'sub',textContent:'🎒 가방이 비어 있어요. 🍪 마을 샵 간식 코너나 💐 꽃 · 기념품 가게에서 골라 오세요.'}));return}
 const g=el('div',{className:'picGrid'});for(const [id,e,n] of have){const b=el('button',{type:'button'},el('span',{className:'emo',textContent:e}),el('small',{textContent:n+' ×'+inv[id]}));b.onclick=()=>{inv[id]--;if(lastBought===id&&!(inv[id]>0))lastBought='';saveInv();const o={e:picSel+'|'+e,at:Date.now()};picnic.push(o);savePic();drawPicnic();netPicAdd(o);q('picMsg').textContent=e+' '+n+'을(를) 테이블에 올렸어요!';renderPicnic()};g.append(b)}L.append(g)}
const savePic=()=>{try{localStorage.setItem('picnicItems',JSON.stringify(picnic))}catch{}}
try{picnic=JSON.parse(localStorage.getItem('picnicItems')||'[]')}catch{};drawPicnic()
async function netPullPicnic(){if(!NET.ready||NET.noPicnic)return;const {data,error}=await NET.sb.from('picnic_items').select('id,emoji,created_at').gt('created_at',new Date(Date.now()-PIC_LIFE).toISOString()).order('created_at');if(error){if(/picnic_items|relation/.test(error.message||''))NET.noPicnic=true;return}
 picnic=data.map(r=>({id:r.id,e:r.emoji,at:tsOf(r.created_at)}));savePic();drawPicnic();if(q('picDlg').open)renderPicnic()}
async function netPicAdd(o){if(!NET.ready||NET.noPicnic)return;const r=await NET.sb.from('picnic_items').insert({emoji:o.e}).select('id').single();if(r.data){o.id=r.data.id;netBump('picnic')}}

// ═════════ 📝 BYE 2026 · HELLO 2027 메모 보드 (마을 입구 오른쪽) + 🎆 폭죽 ═════════
const MEMO={x:15.5,z:17,w:12.5}/* 남동: 보리&냥이 샵(남서)과 소망나무를 사이에 두고 대칭 */,MEMO_MAX=15,MEMO_LEN=24
let memos=[];try{memos=JSON.parse(localStorage.getItem('memoBoard')||'[]')}catch{}
const memoG=group(park,MEMO.x,0,MEMO.z);memoG.rotation.y=Math.atan2(0-MEMO.x,10-MEMO.z)
const memoCv=document.createElement('canvas');memoCv.width=1400;memoCv.height=788;const memoTex=new T.CanvasTexture(memoCv);memoTex.colorSpace=T.SRGBColorSpace;memoTex.anisotropy=8
const memoImg=new Image();memoImg.src='assets/memo-board.png';memoImg.onload=()=>drawMemos()
const memoH=MEMO.w*788/1400,memoMesh=put(memoG,new T.Mesh(new T.PlaneGeometry(MEMO.w,memoH),new T.MeshBasicMaterial({map:memoTex,transparent:true,alphaTest:.05,toneMapped:false,side:T.DoubleSide})),0,memoH/2-.05,0)
memoMesh.userData.site='memo';blocks.push([MEMO.x,MEMO.z,4.6]);sites.push(memoG)
shape(memoG,new T.CylinderGeometry(6.4,6.4,.05,40),0xe8d8c0,0,.02,-.3,1,1,.32)
const MEMO_COL=['#ffe08a','#ffc3d6','#c8e8ff','#d8f5c0','#fff4c2','#e6d6ff']
function drawMemos(){const x=memoCv.getContext('2d');x.clearRect(0,0,1400,788);if(memoImg.complete&&memoImg.naturalWidth)x.drawImage(memoImg,0,0,1400,788)
 const list=memos.slice(-MEMO_MAX),cols=5,rows=3,X0=398,Y0=404,W=626,H=232,cw=W/cols,ch=H/rows
 list.forEach((m,i)=>{const c=i%cols,r=Math.floor(i/cols),cx=X0+c*cw+cw/2+((i*37)%9-4),cy=Y0+r*ch+ch/2+((i*53)%7-3),w=cw-14,h=ch-10,rot=((i*29)%9-4)*.012
  x.save();x.translate(cx,cy);x.rotate(rot);x.shadowColor='#0003';x.shadowBlur=6;x.shadowOffsetY=3;x.fillStyle=MEMO_COL[i%MEMO_COL.length];x.fillRect(-w/2,-h/2,w,h);x.shadowColor='transparent'
  x.fillStyle=['#ff6b8a','#5aa9e6','#ffb648','#7cc47c'][i%4];x.beginPath();x.arc(0,-h/2+8,5,0,Math.PI*2);x.fill()
  x.fillStyle='#4a3020';x.textAlign='center';x.font='700 17px "Pretendard","Malgun Gothic",sans-serif';const t=String(m.body||''),half=Math.ceil(t.length/2),L=t.length>11?[t.slice(0,half),t.slice(half)]:[t]
  L.forEach((l,k)=>x.fillText(l,0,-4+k*20-(L.length-1)*10,w-10));x.font='600 12px "Pretendard","Malgun Gothic",sans-serif';x.fillStyle='#8a6a52';x.fillText('- '+(m.nick||'이웃'),0,h/2-7,w-10);x.restore()})
 memoTex.needsUpdate=true}
drawMemos()
// 🎆 폭죽: 보드 뒤에서 퐁퐁 (메모가 붙을 때)
const fwList=[],fwDot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();let fxAc=null
function fwSound(delay){try{if(!fxAc)fxAc=new (window.AudioContext||window.webkitAudioContext)();const ac=fxAc;if(ac.state==='suspended')ac.resume();let on=true;try{on=localStorage.getItem('calmMusic2')!=='off'}catch{}if(!on)return
 const t=ac.currentTime+delay,len=ac.sampleRate*.9,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)
 const n=ac.createBufferSource();n.buffer=b;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1800;const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.9);n.connect(f);f.connect(g);g.connect(ac.destination);n.start(t)
 const o=ac.createOscillator(),og=ac.createGain();o.type='sine';o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.25);og.gain.setValueAtTime(.13,t);og.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(og);og.connect(ac.destination);o.start(t);o.stop(t+.32)
 for(let k=0;k<6;k++){const s=ac.createOscillator(),sg=ac.createGain(),st=t+.12+Math.random()*.5;s.type='triangle';s.frequency.value=2400+Math.random()*1800;sg.gain.setValueAtTime(.018,st);sg.gain.exponentialRampToValueAtTime(.0005,st+.12);s.connect(sg);sg.connect(ac.destination);s.start(st);s.stop(st+.14)}}catch{}}
function fireworks(){if(mode!=='park')return;const COLS=[0xff3d6e,0xffb000,0x2f9bff,0x22c27a,0x9b5cff,0xff7a1a]
 for(let b=0;b<4;b++)setTimeout(()=>{const lp=new T.Vector3((Math.random()-.5)*9,7.5+Math.random()*3,-2);memoG.localToWorld(lp);const N=70,pos=new Float32Array(N*3),vel=[],col=COLS[Math.floor(Math.random()*COLS.length)]
  for(let i=0;i<N;i++){pos[i*3]=lp.x;pos[i*3+1]=lp.y;pos[i*3+2]=lp.z;const th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),sp=2.4+Math.random()*1.4;vel.push(new T.Vector3(Math.sin(ph)*Math.cos(th)*sp,Math.cos(ph)*sp,Math.sin(ph)*Math.sin(th)*sp))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));const m=new T.PointsMaterial({color:col,size:.32,map:fwDot,alphaTest:.02,transparent:true,depthWrite:false,toneMapped:false});const P=new T.Points(g,m);park.add(P);fwList.push({P,vel,t:0});fwSound(0)},b*380+Math.random()*120)}
function fwTick(dt){for(let i=fwList.length-1;i>=0;i--){const f=fwList[i];f.t+=dt;const a=f.P.geometry.attributes.position;for(let k=0;k<f.vel.length;k++){const v=f.vel[k];v.y-=2.2*dt;v.multiplyScalar(1-dt*.9);a.array[k*3]+=v.x*dt;a.array[k*3+1]+=v.y*dt;a.array[k*3+2]+=v.z*dt}a.needsUpdate=true;f.P.material.opacity=Math.max(0,1-f.t/1.7);if(f.t>1.7){f.P.removeFromParent();f.P.geometry.dispose();f.P.material.dispose();fwList.splice(i,1)}}requestAnimationFrame(t=>{const n=performance.now();fwTick(Math.min(.05,(n-(fwTick.l||n))/1000));fwTick.l=n})}
fwTick.l=performance.now();requestAnimationFrame(()=>fwTick(0))
document.body.append(el('dialog',{id:'memoDlg',className:'menuDlg'},el('h3',{},'🎉 BYE 2026 · HELLO 2027'),el('p',{className:'sub',textContent:'2026년에게 인사하고, 2027년에게 한마디 남겨 주세요. 보드에 메모로 붙어요. (최근 15장) 하루 첫 메모는 💎 +2 크레딧!'}),el('div',{id:'memoBody'}),el('button',{type:'button',id:'memoClose',textContent:'닫기'})))
q('memoClose').onclick=()=>q('memoDlg').close()
function openMemo(){const B=q('memoBody');B.replaceChildren();let nick='이웃';try{nick=localStorage.getItem('onuldoNick')||'이웃'}catch{}
 const bd=el('input',{maxLength:MEMO_LEN,placeholder:'예: 2027년엔 매일 산책하자! ('+MEMO_LEN+'자까지)'}),nk=el('input',{maxLength:10,value:nick,placeholder:'닉네임'}),msg=el('p',{className:'sub'}),go=el('button',{type:'button',className:'go',textContent:'📝 메모 붙이기'})
 go.onclick=async()=>{const t=bd.value.trim();if(!t)return msg.textContent='남기고 싶은 말을 적어 주세요.';if(!dayCount('boriMemoDay',5))return msg.textContent='메모는 하루에 5장까지 붙일 수 있어요.';const m={nick:(nk.value.trim()||'이웃').slice(0,10),body:t.slice(0,MEMO_LEN),at:Date.now()};try{localStorage.setItem('onuldoNick',m.nick)}catch{}
  memos.push(m);memos=memos.slice(-40);saveMemos();drawMemos();q('memoDlg').close();fireworks();toast('🎆 메모를 붙였어요! 2027년에도 함께해요',2600);if(dayCount('boriCrMemo',1))setTimeout(()=>addCredits(2,'새해 메모 붙이기 (하루 1번)'),2200);netMemoAdd(m)}
 const ul=el('div',{className:'tvMine'});for(const m of memos.slice(-6).reverse())ul.append(el('div',{className:'tvRow'},el('span',{className:'tvSt',textContent:m.nick||'이웃'}),el('span',{className:'tvTx',textContent:m.body})))
 B.append(bd,nk,go,msg);if(memos.length)B.append(el('b',{textContent:'최근 메모'}),ul);q('memoDlg').showModal()}
const saveMemos=()=>{try{localStorage.setItem('memoBoard',JSON.stringify(memos))}catch{}}
async function netPullMemos(){if(!NET.ready||NET.noMemo)return;const {data,error}=await NET.sb.from('memos').select('id,nick,body,created_at').order('created_at',{ascending:false}).limit(40);if(error){if(/memos|relation/.test(error.message||''))NET.noMemo=true;return}
 const next=data.reverse().map(r=>({id:r.id,nick:r.nick,body:r.body,at:tsOf(r.created_at)})),fresh=NET.memoSeen&&next.some(m=>!memos.some(o=>o.id===m.id));memos=next;NET.memoSeen=true;saveMemos();drawMemos();if(fresh)fireworks()}
async function netMemoAdd(m){if(!NET.ready||NET.noMemo)return;const r=await NET.sb.from('memos').insert({nick:m.nick,body:m.body}).select('id').single();if(r.data){m.id=r.data.id;saveMemos();netBump('memo')}}
// ═════════ 📺 광고 전광판 (선착장 가는 길 오른쪽) · 인스타그램 연결 ═════════
const AD=[   // 광고판 3칸: 영상(video)을 넣으면 그 칸에서 반복 재생, 누르면 인스타그램 게시물로 이동
 {px:[322,258,1080,558],link:'https://www.instagram.com/p/DhAIE64hHEm/',video:''},
 {px:[90,262,290,555],link:'https://www.instagram.com/p/DhCsxv2BurA/',video:''},
 {px:[1118,262,1310,555],link:'https://www.instagram.com/p/DgOqnrmTIMe/',video:''}]
const adG=group(park,11.4,0,-12.5);adG.rotation.y=Math.atan2(2-11.4,-8-(-12.5))
const adW=6.4,adH=adW*700/1400,adBase=1.1
put(adG,new T.Mesh(new T.PlaneGeometry(adW,adH),new T.MeshBasicMaterial({map:new T.TextureLoader().load('assets/ad-board.png',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8}),transparent:true,alphaTest:.05,toneMapped:false,side:T.DoubleSide})),0,adBase+adH/2,0)
for(const sx of [-2.4,2.4])pole(adG,0x7a5a46,sx,adBase/2+.05,-.08,.09,adBase+.2)
const adBadge=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#ffffffee';x.beginPath();x.roundRect(4,6,248,52,26);x.fill();x.fillStyle='#d62976';x.font='800 26px "Pretendard","Malgun Gothic",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('▶ 인스타로 보기',128,33);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
const adVids=[]
AD.forEach((a,i)=>{const [x0,y0,x1,y1]=a.px,pw=adW*(x1-x0)/1400,ph=adH*(y1-y0)/700,cx=adW*((x0+x1)/2/1400-.5),cy=adBase+adH*(1-(y0+y1)/2/700)
 let mat=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})
 if(a.video){const v=document.createElement('video');Object.assign(v,{src:a.video,muted:true,loop:true,playsInline:true,autoplay:true});v.setAttribute('playsinline','');v.play().catch(()=>{});adVids.push(v);const vt=new T.VideoTexture(v);vt.colorSpace=T.SRGBColorSpace;mat=new T.MeshBasicMaterial({map:vt,toneMapped:false})}
 const m=put(adG,new T.Mesh(new T.PlaneGeometry(pw,ph),mat),cx,cy,.02);m.userData.adI=i
 const bw=Math.min(pw*.9,1.25),b=put(adG,new T.Mesh(new T.PlaneGeometry(bw,bw/4),new T.MeshBasicMaterial({map:adBadge,transparent:true,toneMapped:false,depthWrite:false})),cx,cy-ph/2+bw/8+.06,.04);b.userData.adI=i})
if(adVids.length)addEventListener('pointerdown',()=>adVids.forEach(v=>v.play().catch(()=>{})),{once:true})
adG.traverse(o=>{if(o.isMesh)o.userData.site='ad'});sites.push(adG);blocks.push([11.4,-12.5,2.4])
function openAd(i){const a=AD[i>=0?i:0];if(!a||!a.link)return toast('📺 곧 보리와냥이 새 소식이 이곳에 올라와요!',2800);window.open(a.link,'_blank','noopener');if(dayCount('boriCrAd',1))setTimeout(()=>addCredits(2,'보리와냥이 광고 보러 가기 (하루 1번)'),600)}
// ═════════ 🛡 관리자 정리: 주인 기기(#owner)에서 관리자 암호로 등록하면, 남이 올린 글·사진도 지울 수 있어요 ═════════
const ADM=[['artworks','🖼 작품','id,name,owner_nick,image_path,status,created_at','art',r=>[(r.owner_nick||'이웃')+' · '+r.name+(r.status&&r.status!=='approved'?' ('+r.status+')':''),r.image_path]],
 ['art_comments','💬 댓글','id,nick,body,created_at','art',r=>[(r.nick||'이웃')+': '+r.body]],
 ['niches','🕯️ 추모함','seat,name,note,image_path,created_at','niches',r=>[r.seat+'번 · '+r.name+(r.note?' — '+r.note:''),r.image_path],'seat'],
 ['stars','✦ 별','id,name,note,created_at','stars',r=>[r.name+(r.note?' — '+r.note:'')]],
 ['wishes','🌳 소망 카드','id,alias,hope,created_at','wishes',r=>[r.alias+': '+r.hope]],
 ['memos','📝 메모','id,nick,body,created_at','memo',r=>[(r.nick||'이웃')+': '+r.body]],
 ['balloons','🎈 풍선','id,msg,created_at','balloons',r=>[r.msg]]]
const ADM_PULL={art:()=>netPullArt(false),niches:()=>netPullNiches(false),stars:()=>netPullStars(false),wishes:()=>netPullWishes(false),memo:()=>netPullMemos(),balloons:()=>netPullBalloons()}
document.body.append(el('dialog',{id:'admDlg',className:'menuDlg'},el('h3',{},'🛡 관리자 정리'),el('p',{className:'sub',textContent:'문제가 있는 글·사진을 내려요. 지운 것은 되돌릴 수 없어요.'}),el('div',{id:'admTabs'}),el('div',{id:'admBody'}),el('button',{type:'button',id:'admClose',textContent:'닫기'})))
q('admClose').onclick=()=>q('admDlg').close()
let admTab=0
function openAdmin(){renderAdmin();if(!q('admDlg').open)q('admDlg').showModal()}
async function renderAdmin(){const T0=q('admTabs'),B=q('admBody');T0.replaceChildren();B.replaceChildren()
 if(!NET.ready){B.append(el('p',{className:'sub',textContent:'마을 서버에 연결되면 쓸 수 있어요. 잠시 후 다시 열어 주세요.'}));return}
 if(!NET.isAdmin){const pw=el('input',{type:'password',placeholder:'🔑 관리자 암호',autocomplete:'off'}),go=el('button',{type:'button',className:'go',textContent:'이 기기를 관리자로 등록'}),m=el('p',{className:'sub'})
  go.onclick=async()=>{const p=pw.value.trim();if(!p)return;go.disabled=true;m.textContent='확인하는 중…';const r=await NET.sb.rpc('become_admin',{p});go.disabled=false;pw.value='';if(r.data===true){NET.isAdmin=true;toast('🔑 이 기기가 관리자로 등록됐어요.');renderAdmin()}else m.textContent=r.error?'확인하지 못했어요. 잠시 후 다시 해 주세요.':'암호가 맞지 않아요.'}
  B.append(el('p',{className:'sub',textContent:'Supabase에 정해 둔 관리자 암호를 넣어 주세요. 한 번 등록하면 이 기기는 계속 관리자예요.'}),pw,go,m);return}
 ADM.forEach(([,lab],i)=>{const b=el('button',{type:'button',className:i===admTab?'on':'',textContent:lab});b.onclick=()=>{admTab=i;renderAdmin()};T0.append(b)})
 const [table,lab,cols,what,fmt,key='id']=ADM[admTab];B.append(el('p',{className:'sub',textContent:lab+' 불러오는 중…'}))
 const {data,error}=await NET.sb.from(table).select(cols).order('created_at',{ascending:false}).limit(60);B.replaceChildren()
 if(error){B.append(el('p',{className:'sub',textContent:'불러오지 못했어요: '+(error.message||'')}));return}
 if(!data.length){B.append(el('p',{className:'sub',textContent:'올라온 것이 없어요.'}));return}
 for(const r of data){const [txt,img]=fmt(r),row=el('div',{className:'admRow'}),del=el('button',{type:'button',className:'admDel',textContent:'🗑 지우기'})
  if(img)row.append(el('img',{src:img,alt:'',loading:'lazy'}));row.append(el('span',{textContent:txt}),el('small',{textContent:new Date(r.created_at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}),del)
  let armed=0;del.onclick=async()=>{if(!armed){armed=1;del.textContent='정말 지울까요?';del.classList.add('arm');setTimeout(()=>{armed=0;del.textContent='🗑 지우기';del.classList.remove('arm')},3500);return}
   del.disabled=true;const {error:e}=await NET.sb.from(table).delete().eq(key,r[key]);if(e){del.disabled=false;del.textContent='권한이 없어요';return}
   if(img&&/\/photos\//.test(img))try{await NET.sb.storage.from('photos').remove([decodeURIComponent(img.split('/photos/')[1].split('?')[0])])}catch{}
   row.remove();netBump(what);try{ADM_PULL[what]&&ADM_PULL[what]()}catch{};toast('🗑 지웠어요.',1800)}
  B.append(row)}}
try{if(document.documentElement.classList.contains('owner')){const L=document.querySelector('#setDlg .menuList'),b=el('button',{type:'button',textContent:'🛡 관리자 정리'});b.onclick=()=>{q('setDlg').close();openAdmin()};L&&L.append(b)}}catch{}
function netCount(n){let b=document.getElementById('onlineBadge');if(!b){b=el('span',{id:'onlineBadge'});const h=document.querySelector('header'),c=h.querySelector('.crBadge');c?c.before(b):h.append(b)}b.textContent='👥 '+n}
setTimeout(netInit,600)
setTimeout(()=>{const c=document.getElementById('bootCover');if(c){c.classList.add('out');setTimeout(()=>c.remove(),700)}},350)
try{const hang=document.getElementById('hang'),un=document.createElement('button');un.type='button';un.id='unhang';un.textContent='내 카드 떼기';un.hidden=true;hang.after(un)
 const myW=()=>{try{return localStorage.getItem('myWishSlot')}catch{return null}},upd=()=>{const c=cards[slot];un.hidden=!(c&&c.mine!==false&&String(slot)===myW())}
 const oc=window.choose;if(oc)window.choose=function(n){oc(n);upd()}
 un.onclick=async()=>{const c=cards[slot];if(!c||!confirm('내 소망 카드를 뗄까요?'))return;if(c.id)await netDel('wishes',c.id,'wishes');const next={...cards};delete next[slot];cards=next;try{localStorage.setItem('wish2027',JSON.stringify(cards));localStorage.removeItem('myWishSlot')}catch{}window.choose&&window.choose(slot);refresh();toast('🌳 소망 카드를 뗐어요.',2500)}
 document.getElementById('wishes').addEventListener('click',()=>setTimeout(upd,0));upd()}catch(e){console.warn('wish del',e)}

})()
