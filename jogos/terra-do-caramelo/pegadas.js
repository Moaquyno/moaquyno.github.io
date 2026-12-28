// Jeito de segurar arma de fogo longa e arco, a corda do arco que estica de verdade e a espingarda nova. Vem depois de humano.js
const LONGAS={fuzil:1,espingarda:1,doze:1};
const Pegada=(()=>{const norm=d=>{const l=Math.hypot(...d)||1;return d.map(v=>v/l)},dica=(p,j,x,y,z,w)=>{j*=3;p[j]=mix(p[j],x,w);p[j+1]=mix(p[j+1],y,w);p[j+2]=mix(p[j+2],z,w)};
 const mao=(p,H,C,d)=>{H*=3;C*=3;for(let q=0;q<3;q++)p[H+q]=p[C+q]+d[q]*.09};
 // direção do cano e lugar da mão do gatilho: solta (cano para baixo), pronta, correndo (cruzada no peito)
 const JT={solta:[[-.17,.20,.17],[.50,-.62,.42]],pronta:[[-.13,.33,.21],[.24,-.22,.92]],corre:[[-.17,.21,.19],[.60,.66,.30]]};
 return{
 // fora da mira: mistura os três jeitos conforme o que o corpo está fazendo
 livre(h,p,dt){const c=h.cor,l=(h.pgL=(h.pgL||0)+(((h.emLuta||h.agacha)?1:0)-(h.pgL||0))*(1-Math.exp(-dt*7))),A=JT.solta,B=JT.pronta,C=JT.corre,m=k=>i=>mix(mix(A[k][i],B[k][i],l),C[k][i],c),P=[0,1,2].map(m(0)),d=norm([0,1,2].map(m(1))),bal=Math.sin(h.ph*TAU)*.03*c+Math.sin(h.fase*1.6)*.006,ox=p[0],oy=p[1],oz=p[2],peito=p[11]-oz;
  const hx=ox+P[0],hy=oy+P[1]+bal,hz=oz+P[2]+peito*.8;dica(p,7,p[15]-.16,p[16]-.20,p[17]-.06,1);ik(p,5,7,9,11,.29,.26,hx,hy,hz,1);const g=h.armaId==='fuzil'?.36:.33;dica(p,6,p[12]+.14,p[13]-.22,p[14]+.10,1);ik(p,4,6,8,10,.29,.26,hx+d[0]*g,hy+d[1]*g-.02,hz+d[2]*g,1);return d},
 // mirando: coronha no ombro, cotovelo do gatilho aberto, mão da frente por baixo do cano e rosto colado na mira
 mira(h,p,w,dl,rc,rl){rotUp(p,1,.42*w);rotUp(p,1,-.42*w,CAB,3);rotUp(p,0,.07*w);const d=norm([dl[0],dl[1]+rc*.34+rl*.30,dl[2]]),sx=p[15]*.86,sy=p[16]-.035,sz=p[17]+.07-rc*.07;
  dica(p,7,p[15]-.24,p[16]-.13,p[17]+.10,w);ik(p,5,7,9,11,.29,.26,sx+d[0]*.20,sy+d[1]*.20-.035,sz+d[2]*.20,w);
  // recarregar na espingarda: a mão da frente puxa a telha para trás e volta
  const pu=rl>0?Math.sin(clamp((rl-.15)/.7,0,1)*Math.PI):0,g=(h.armaId==='doze'?.50:.53)-pu*.13;dica(p,6,p[12]+.05,p[13]-.26,p[14]+.16,w);ik(p,4,6,8,10,.29,.26,sx+d[0]*g+.005,sy+d[1]*g-.045,sz+d[2]*g,w);
  // cabeça encosta na coronha
  p[54]=mix(p[54],sx+.075,w*.75);p[55]-=.035*w;p[57]=mix(p[57],p[54]+dl[0]*.11,w*.8);p[58]=mix(p[58],p[55]+dl[1]*.11,w);p[59]=mix(p[59],p[56]+dl[2]*.11,w*.8);return d},
 // arco: corpo de lado, braço da frente esticado, corda puxada até o canto da boca com o cotovelo alto
 arco(h,p,w,dl,pux){const lado=.95*w;for(const [a,b] of[[1,.55],[1,.40]])rotUp(p,a,-lado*b);rotUp(p,1,lado*.93,CAB,3);const el=dl[1];
  const L=[p[12]+dl[0]*.535,p[13]+.02+el*.50,p[14]+dl[2]*.535];dica(p,6,p[12]+.12,p[13]-.08,p[14]+.26,w);ik(p,4,6,8,10,.29,.26,L[0],L[1],L[2],w);
  const Lx=p[24],Ly=p[25],Lz=p[26],R0=[Lx-dl[0]*.17,Ly-dl[1]*.17+.01,Lz-dl[2]*.17],R1=[p[54]-.07,p[55]-.075,p[56]+.05];dica(p,7,mix(p[15]-.14,p[15]-.18,pux),p[16]+mix(-.12,.05,pux),p[17]+mix(.12,-.20,pux),w);ik(p,5,7,9,11,.29,.26,mix(R0[0],R1[0],pux),mix(R0[1],R1[1],pux),mix(R0[2],R1[2],pux),w)}}})();
// corda e flecha: a corda sai das pontas do arco e vai até a mão que puxa
const Corda=(()=>{const g=new THREE.CylinderGeometry(.0032,.0032,1,4),mt=new THREE.MeshBasicMaterial({color:'#f4ecd8'}),A=V(),B=V(),D=V(),U=V(0,1,0);let gf=null;
 const liga=(m,a,b)=>{D.subVectors(b,a);const l=D.length()||1e-4;m.position.copy(a).addScaledVector(D,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(U,D.divideScalar(l))};
 return{passo(h,pux){const C=h.corpo;let k=C.corda;const on=h.armaId==='arco'&&C.arma&&C.naMao>.95&&C.dArma&&C.nArma;if(!on){if(k)k.g.visible=false;return}
  if(!k){if(!gf){const l=new LP(3);l.torno([[.006,0],[.006,.62]],6,'#c9a06a').em(0,.62,0,q=>q.torno([[.016,0],[.001,.055]],5,'#8a939a'));for(let i=0;i<3;i++)l.em(0,.02,0,q=>q.placa([[.004,0],[.028,.0],[.022,.09],[.004,.11]],.003,i?'#c02a22':'#fff6e3'),0,i*2.09);gf=l.malha({ao:0})}const G=new THREE.Group(),f=new THREE.Mesh(gf,MATV);k=C.corda={g:G,a:new THREE.Mesh(g,mt),b:new THREE.Mesh(g,mt),f};G.add(k.a,k.b,f);C.group.add(G)}
  k.g.visible=true;const e=C.eA,d=C.dArma,n=C.nArma,p=C.pega,M=k.m||(k.m=V());M.copy(p).addScaledVector(n,-.112*e);if(pux>.02){B.copy(h.J[9]).addScaledVector(n,.05);M.lerp(B,smooth(pux/.12))}
  A.copy(p).addScaledVector(d,.685*e).addScaledVector(n,-.112*e);liga(k.a,A,M);A.copy(p).addScaledVector(d,-.685*e).addScaledVector(n,-.112*e);liga(k.b,A,M);k.f.visible=pux>.02;if(k.f.visible){k.f.position.copy(M);D.copy(p).addScaledVector(n,.02).sub(M).normalize();k.f.quaternion.setFromUnitVectors(U,D)}}}})();
// ---------- espingarda de cartucho: o tiro mais forte do jogo, espalha chumbo e demora para recarregar ----------
ARMAS.doze={nome:'Espingarda Doze',tipo:'tiro',dano:62,comp:.16,vel:.55,raro:3,longa:1,rec:1.15,chumbo:9,modelo:(()=>{const G=()=>{const l=new LP(12);l.varia(.03);const F='#3b4148',F2='#565e67',M='#7a4526',M2='#5c331c';
 const lado=(P,esp,c,ch=.006)=>l.em(0,0,0,q=>q.placa(P.map(([z,y])=>[-z,y]),esp,c,{ch}),0,Math.PI/2);
 lado([[.028,.10],[-.022,.10],[-.028,.02],[-.050,-.15],[-.064,-.215],[.016,-.225],[.022,-.10],[.028,.02]],.040,M,.009);lado([[-.066,-.213],[.018,-.223],[.016,-.242],[-.068,-.232]],.042,'#1d1f23',.004);
 l.em(0,.08,.002,q=>q.caixa(.042,.22,.060,F,{ch:.008})).em(.022,.17,.006,q=>q.caixa(.004,.07,.026,'#c9a24e'));
 l.em(0,.28,.018,q=>q.torno([[.0165,0],[.0155,.46],[.0195,.465],[.0195,.50],[.0165,.505]],12,(j,i)=>j===2?F2:i%4?F:F2));l.em(0,.28,-.016,q=>q.torno([[.0135,0],[.013,.36],[.0155,.365],[.0155,.39],[.010,.395]],10,F2));
 l.em(0,.38,-.014,q=>q.torno([[.024,0],[.029,.02],[.029,.15],[.024,.17]],12,(j,i)=>i%2?M:M2));for(let i=0;i<5;i++)l.em(0,.405+i*.026,-.014,q=>q.torno([[.0295,0],[.031,.006],[.0295,.012]],12,M2));
 l.em(0,.775,.040,q=>q.bola(.006,.006,.006,'#ffc93c',{det:1}));l.tubo([[0,.105,-.030,.003],[0,.10,-.058,.003],[0,.05,-.058,.003],[0,.035,-.030,.003]],5,F);
 for(let i=0;i<4;i++)l.em(.024,.115+i*.032,-.012,q=>q.torno([[.0095,-.012],[.0095,.012]],8,i%2?'#c23a2a':'#d8a43a'));const g=new THREE.Group();g.add(l.mesh({ao:.35}));return g};return G})(),desc:'Tiro mais forte do jogo e espalha de perto. Em troca, cada disparo pede uma recarga demorada.'};
KIT.doze={maos2:1,p:'polP'};JARMA.doze='policial';
ARMAS.fuzil.rec=.42;ARMAS.espingarda.rec=.55;ARMAS.arco.rec=.36;
