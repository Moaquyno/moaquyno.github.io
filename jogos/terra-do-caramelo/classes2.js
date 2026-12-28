// Motoboy e Capoeirista: bolsa de entrega na alça, moto low poly, fumaça de facetas e som de motor. Vem depois de itens.js e lowpoly.js
const {modeloBolsa,Fumaca,Moto,somMotor,Bolsa}=(()=>{const {gira,roda,volta,TB,tronco,tecePe,mi,area,lado,em,aro,TAU2,DP,MOD,modelaBolsa}=PZ;
// ---------- armas e classes ----------
const modeloBolsa=(alca=1)=>mi(l=>modelaBolsa(l,alca,0),{aoT:.018})();
ARMAS.bolsa={nome:'Bolsa de entrega',tipo:'chata',dano:13,comp:.55,vel:1,raro:1,modelo:MOD.bolsa,desc:'Pedido quente, alça comprida. Gira e entrega na testa.'};
ARMADURAS.mochila.desc='Já vai! Já vai! 5 estrelas.';
Object.assign(CLASSES.motoboy,{desc:'Gira a bolsa e arremessa a moto',arma:'bolsa',arma2:'capacete'});
Object.assign(CLASSES.capoeirista,{desc:'Ginga sem parar, chute e estrela',arma:'punhos',arma2:'berimbau'});
// ---------- fumaça de bolotas facetadas (uma chamada de desenho) ----------
const Fumaca=(()=>{const N=64,q=[];let im=null,ce=null,i0=0,viva=0;const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),S=V(),Z=V(),c=new THREE.Color();
 const faz=cena=>{const g=new THREE.IcosahedronGeometry(.72,0);im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:'#ffffff',flatShading:true}),N);im.frustumCulled=false;im.visible=false;M.makeScale(0,0,0);for(let i=0;i<N;i++){q.push({p:V(),v:V(),t:9,d:1,s:0,g:0});im.setMatrixAt(i,M);im.setColorAt(i,c.set(['#f1ece2','#d8d3ca','#bdb8b2'][i%3]))}ce=cena;cena.add(im)};
 return{solta(cena,x,y,z,n=14,f=1){if(!im)faz(cena);else if(ce!==cena){cena.add(im);ce=cena}for(let i=0;i<n;i++){const o=q[i0++%N],a=Math.random()*TAU,r=Math.random();o.p.set(x+Math.cos(a)*r*.7*f,y+.1+Math.random()*.7*f,z+Math.sin(a)*r*.7*f);o.v.set(Math.cos(a)*(1+r)*f,.5+Math.random()*1.1,Math.sin(a)*(1+r)*f);o.t=0;o.d=.45+Math.random()*.4;o.s=(.07+Math.random()*.10)*Math.sqrt(f);o.g=a}viva=1;im.visible=true},
 passo(dt){if(!viva)return;viva=0;for(let i=0;i<N;i++){const o=q[i];if(o.t>=o.d){if(o.s){o.s=0;M.makeScale(0,0,0);im.setMatrixAt(i,M)}continue}viva=1;o.t+=dt;const u=Math.min(1,o.t/o.d),k=Math.exp(-dt*4);o.v.multiplyScalar(k);o.p.addScaledVector(o.v,dt);const s=o.s*(.5+1.3*Math.min(1,u*3))*(1-u*u);Q.setFromEuler(E.set(o.g+u,o.g*2+u*1.5,0));M.compose(o.p,Q,S.set(s,s,s));im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true;im.visible=!!viva}}})();
// ---------- moto ----------
const Moto=(()=>{const EF=.612,ET=-.576,RR=.30,livre=[],_m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(0,0,0,'YZX'),_v=V(),BQ=P0();let geo=null;
 function P0(){return new Float32Array(60)}
 // roda raiada: pneu com sulcos, aro, raios, cubo e disco. eixo em x
 function rodaMoto(l,tras){const n=18,W=tras?.115:.095,R=RR,PN='#1d1f22',P2='#34383d',K=[[-W*.40,R*.80],[-W*.52,R*.88],[-W*.40,R*.97],[0,R*1.015],[W*.40,R*.97],[W*.52,R*.88],[W*.40,R*.80],[0,R*.78]],F=K.map(([x,r])=>Array.from({length:n},(_,i)=>{const a=i/n*TAU2;return[x,Math.cos(a)*r,Math.sin(a)*r]}));for(let j=0;j<K.length;j++){const A=F[j],B=F[(j+1)%K.length];for(let i=0;i<n;i++){const k=(i+1)%n;l.q([A[i],A[k],B[k],B[i]],j===6||j===7?'#d5dbe1':(j===2||j===3)&&(i+j)%2?P2:PN)}}
  for(const s of[1,-1])for(let i=0;i<9;i++){const a=(i+(s>0?0:.5))/9*TAU2,b=a+.42;l.tubo([[s*.034,Math.cos(b)*.036,Math.sin(b)*.036,.0045],[s*.012,Math.cos(a)*R*.79,Math.sin(a)*R*.79,.0040]],3,'#c3ccd4')}l.em(-.055,0,0,k=>k.torno([[.030,0],[.042,.012],[.034,.030],[.034,.080],[.042,.098],[.030,.110]],8,'#8f99a3'),0,0,-DP);
  // disco de freio (e coroa atrás)
  l.em(-.062,0,0,k=>k.torno([[.030,-.003],[.105,-.003],[.105,.003],[.030,.003]],14,(j,i)=>i%2?'#aab4bd':'#c3ccd4'),0,0,-DP);if(tras)l.em(.058,0,0,k=>k.torno([[.03,-.004],[.085,-.004],[.085,.004],[.03,.004]],14,(j,i)=>i%2?'#6f7881':'#59616a'),0,0,-DP)}
 function molde(){if(geo)return geo;const l=new LP(8),E=[1,-1],T1='#ffb81c',T3='#e2362c',Q='#26292f',Q2='#3b414a',S='#17181b',M='#99a3ac',M2='#6c757e',CR='#dde3e8',B='#fbf4e4',TB=(P,c,n=6)=>l.tubo(P,n,c),cx=(x,y,z,w,h,d,c,o)=>l.em(x,y,z,k=>k.caixa(w,h,d,c,o));l.varia(.02);
  // quadro: coluna, tubo de baixo, berço e traseira
  TB([[0,.86,.40,.030],[0,.74,.34,.030],[0,.70,.10,.024],[0,.68,-.24,.022]],T3);for(const s of E){TB([[s*.02,.80,.37,.018],[s*.06,.46,.30,.018],[s*.08,.27,.18,.018],[s*.08,.26,-.16,.018],[s*.07,.42,-.25,.018],[s*.06,.70,-.28,.016]],T3);TB([[s*.06,.68,-.20,.015],[s*.09,.72,-.52,.015],[s*.07,.76,-.64,.013]],T3,5);TB([[s*.07,.44,-.22,.015],[s*.10,.70,-.50,.013]],T3,5)}
  // motor: cárter, tampas, cilindro com aletas, cabeçote e carburador
  l.em(0,.255,.0,k=>k.caixa(.17,.17,.34,M2,{ch:.035}));for(const s of E)l.em(s*.082,.335,-.02+(s>0?.02:-.03),k=>k.torno([[.080,0],[.078,.018],[.060,.032],[.024,.036]],10,(j,i)=>j===1?CR:M),0,0,-s*DP);l.em(0,.40,.10,k=>{for(let i=0;i<6;i++)k.em(0,.012+i*.030,0,m=>m.caixa(.150-.006*Math.abs(i-3),.017,.160,i%2?M:'#b3bdc6'));k.torno([[.052,0],[.052,.20]],8,M2);k.em(0,.19,0,m=>m.caixa(.125,.065,.135,M2,{ch:.018}).em(0,.065,0,q=>q.caixa(.080,.022,.090,CR,{ch:.008})))},-.22);l.em(.0,.50,-.05,k=>k.torno([[.028,-.06],[.034,0],[.024,.07]],7,M2),DP);cx(0,.44,-.19,.13,.15,.10,Q,{ch:.02});
  // tanque em gota, com faixa, tampa e joelheiras
  const tq=[[-.14,.040,.700,.775],[-.10,.095,.680,.825],[.02,.128,.665,.862],[.14,.142,.665,.885],[.25,.128,.680,.880],[.335,.075,.715,.840],[.355,.035,.745,.805]].map(([z,w,a,b])=>{const h=b-a;return[[w*.80,a,z],[w,a+h*.42,z],[w*.86,a+h*.78,z],[w*.42,b,z],[-w*.42,b,z],[-w*.86,a+h*.78,z],[-w,a+h*.42,z],[-w*.80,a,z]]});tecePe(l,tq,(j,i)=>i===3?B:i===2||i===4?T1:i===1||i===5?(j===2||j===3?T3:T1):i===7?Q:tom(T1,.88));l.em(0,.878,.16,k=>k.torno([[.034,0],[.034,.012],[.026,.020]],9,(j,i)=>i%2?CR:M));for(const s of E)l.em(s*.143,.735,.03,k=>k.caixa(.014,.075,.12,Q,{ch:.006}),0,s*.12);
  // banco em gomos, tampas laterais, rabeta e lanterna
  {const bk=[[-.545,.070,.735,.805],[-.51,.105,.725,.825],[-.36,.120,.722,.815],[-.20,.112,.720,.795],[-.06,.088,.720,.800],[.0,.060,.725,.790]].map(([z,w,a,b])=>[[w,a,z],[w,a+(b-a)*.55,z],[w*.74,b,z],[-w*.74,b,z],[-w,a+(b-a)*.55,z],[-w,a,z]]);tecePe(l,bk,(j,i)=>i===2?(j%2?'#2c2f35':'#363a41'):S);l.tubo([[-.112,.762,-.50,.006],[-.122,.760,-.30,.006],[-.095,.752,-.06,.006]],4,T3);l.tubo([[.112,.762,-.50,.006],[.122,.760,-.30,.006],[.095,.752,-.06,.006]],4,T3)}
  for(const s of E){const P=[[-.34,.52],[-.30,.70],[-.06,.70],[-.10,.56],[-.22,.49]];l.em(s*.090,0,0,k=>k.placa(area(P)>0?P:[...P].reverse(),.030,T1,{ch:.010}),0,-DP);l.em(s*.108,.615,-.20,k=>k.placa(roda(.042,10),.006,B).em(0,0,.0,m=>m.placa([[.004,.030],[-.018,-.004],[-.003,-.004],[-.006,-.030],[.018,.007],[.003,.007]],.012,T3)),0,DP)}
  tecePe(l,[[-.74,.030,.770,.800],[-.68,.075,.740,.800],[-.54,.085,.700,.760],[-.40,.070,.680,.740]].map(([z,w,a,b])=>[[w,a,z],[w*.8,b,z],[-w*.8,b,z],[-w,a,z]]),(j,i)=>i===1?T1:tom(T1,.9));l.em(0,.735,-.735,k=>k.caixa(.110,.052,.035,'#ff3b2f',{ch:.012}));for(const s of E){TB([[s*.05,.745,-.68,.009],[s*.135,.745,-.70,.009]],Q,4);l.em(s*.150,.745,-.705,k=>k.bola(.026,.020,.022,'#ff9d2e',{det:0}))}
  // para-lama de trás e placa
  const pl=(z0,y0,R0,a0,a1,w,c,m)=>{for(let i=0;i<m;i++){const a=mix(a0,a1,i/m),b=mix(a0,a1,(i+1)/m),f=(t,x,r)=>[x,y0+Math.sin(t)*r,z0+Math.cos(t)*r],o=R0,q=R0-.012;for(const s of E){const P=[f(a,0,o+.012),f(a,s*w,o-.012),f(b,s*w,o-.012),f(b,0,o+.012)];l.q(s>0?P:P.reverse(),c)}l.q([f(a,w,o-.012),f(a,-w,o-.012),f(b,-w,o-.012),f(b,w,o-.012)],tom(c,.6))}};pl(ET,RR,.355,1.25,3.05,.062,Q,6);l.em(0,.50,-.945,k=>k.caixa(.150,.105,.010,B,{ch:.003}).em(0,.040,-.006,m=>m.caixa(.11,.030,.004,'#2a4a8a')),.22);
  // bagageiro
  for(const s of E)TB([[s*.095,.80,-.44,.009],[s*.110,.835,-.55,.010],[s*.095,.840,-.74,.010],[0,.840,-.77,.010]],M2,5);for(const z of[-.58,-.66])TB([[-.10,.838,z,.007],[.10,.838,z,.007]],M2,4);
  // balança, amortecedores com mola, corrente e escapamento
  for(const s of E){TB([[s*.075,.34,-.10,.022],[s*.090,.31,-.36,.020],[s*.090,RR,ET,.022]],M2);l.em(s*.115,RR,ET,k=>k.torno([[.020,-.010],[.020,.010]],6,CR),0,0,DP);TB([[s*.115,.655,-.36,.011],[s*.115,.335,-.50,.011]],CR,5);for(let i=0;i<6;i++){const u=.12+i*.125;l.em(s*.115,mix(.655,.335,u),mix(-.36,-.50,u),k=>k.torno([[.021,-.009],[.029,0],[.021,.009]],7,T3),.41)}}
  TB([[.105,.345,-.06,.010],[.112,.365,-.32,.009],[.105,.375,ET,.009]],Q2,4);TB([[.105,.265,-.06,.009],[.110,.250,-.32,.008],[.105,.225,ET,.008]],Q2,4);
  TB([[.035,.43,.19,.022],[.085,.36,.27,.024],[.135,.25,.18,.024],[.150,.225,-.05,.024]],CR,7);l.em(.158,.235,-.05,k=>k.torno([[.026,0],[.044,.03],[.050,.10],[.048,.42],[.036,.47],[.024,.475]],9,(j,i)=>j===0||j===4?M2:i%3===0?'#f4f8fb':CR,{topo:S}),-DP-.10);l.em(.200,.255,-.24,k=>k.caixa(.014,.045,.20,Q,{ch:.005}),-.10);
  // pedaleiras, pedal de partida e descanso
  for(const s of E){TB([[s*.09,.300,.015,.012],[s*.150,.302,.015,.012]],M2,5);l.em(s*.195,.292,.015,k=>k.caixa(.110,.026,.040,S,{ch:.006}))}TB([[-.10,.33,-.10,.010],[-.145,.38,-.17,.010],[-.175,.385,-.175,.012]],CR,5);TB([[-.09,.26,-.10,.010],[-.165,.13,-.17,.009]],M2,4);
  // garfo, mesas, para-lama da frente, farol e painel
  for(const s of E){TB([[s*.075,.93,.355,.019],[s*.075,.62,.475,.020]],CR,7);TB([[s*.075,.64,.467,.027],[s*.075,RR,.600,.024],[s*.075,RR-.025,EF+.004,.020]],Q2,7);l.em(s*.075,RR,EF,k=>k.torno([[.022,-.016],[.022,.016]],6,CR),0,0,DP)}for(const [y,z] of[[.915,.360],[.775,.415]])l.em(0,y,z,k=>k.caixa(.215,.026,.060,M2,{ch:.008}),.38);TB([[-.075,RR,EF,.012],[.075,RR,EF,.012]],M,5);pl(EF,RR,.352,.35,2.25,.056,T3,6);
  l.em(0,.815,.470,k=>k.em(0,0,0,m=>m.torno([[.030,-.105],[.072,-.080],[.092,-.030],[.096,.0],[.088,.010]],12,(j)=>j===3?CR:T1,{topo:'#fff6cf'}),DP).em(0,0,.012,m=>m.torno([[.082,0],[.050,.016],[.010,.022]],12,(j,i)=>i%2?'#fff3b0':'#fffbe2',{tampa:false}),DP));for(const s of E){TB([[s*.09,.815,.44,.009],[s*.165,.815,.44,.009]],Q,4);l.em(s*.180,.815,.445,k=>k.bola(.027,.021,.024,'#ff9d2e',{det:0}))}
  for(const s of E)l.em(s*.052,.945,.385,k=>k.torno([[.036,-.030],[.044,-.010],[.044,.012],[.038,.016]],10,(j)=>j===2?CR:Q,{topo:s>0?'#f6f2e4':'#dff4ff'}).em(0,.017,-.010,m=>m.caixa(.005,.003,.030,T3),0,s*.6),.55);
  // guidão, manoplas, manetes e retrovisores
  TB([[-.40,1.030,.268,.0125],[-.27,1.045,.292,.0135],[-.12,.965,.345,.0135],[.12,.965,.345,.0135],[.27,1.045,.292,.0135],[.40,1.030,.268,.0125]],CR,7);for(const s of E){for(let i=0;i<4;i++)l.em(s*(.282+i*.030),1.0435-i*.0030,.290-i*.0055,k=>k.torno([[.0165,-.013],[.0205,0],[.0165,.013]],7,i%2?'#33373d':S),0,s*.18,s*DP);l.em(s*.405,1.029,.267,k=>k.bola(.019,.019,.019,T3,{det:0}));TB([[s*.262,1.045,.310,.010],[s*.30,1.030,.350,.007],[s*.385,1.022,.335,.006]],CR,4);
   TB([[s*.235,1.040,.300,.008],[s*.262,1.120,.300,.007],[s*.300,1.185,.290,.007]],Q,4);l.em(s*.315,1.210,.285,k=>k.torno([[.030,-.012],[.056,-.004],[.058,.008],[.050,.011]],9,(j)=>j===2?CR:Q,{topo:'#cfeaf4',ex:1,ez:.72}),-DP+.05)}
  const a=new LP(2),b=new LP(3);a.varia(.02);b.varia(.02);rodaMoto(a,0);rodaMoto(b,1);const o={ao:.45,aoT:.030};return geo=[l.malha(o),a.malha({ao:.35,aoT:.02}),b.malha({ao:.35,aoT:.02})]}
 function nova(){const G=molde(),g=new THREE.Group(),b=new THREE.Mesh(G[0],MATV),a=new THREE.Mesh(G[1],MATV),c=new THREE.Mesh(G[2],MATV);a.position.set(0,RR,EF);c.position.set(0,RR,ET);for(const e of[b,a,c]){e.castShadow=true;e.receiveShadow=true;g.add(e)}g.rotation.order='YZX';return{g,ra:a,rb:c,u:0,monta:false,oy:0,pitch:0,roll:0,yaw:0,vel:0,cx:0,cy:0,cz:0,w:0,pow:0}}
 // liga a moto embaixo de quem pediu
 function monta(h){if(h.moto){h.moto.pouso=0;return h.moto}const m=livre.pop()||nova();Object.assign(m,{u:1,monta:true,oy:0,pitch:0,roll:0,yaw:0,w:0,pouso:0});h.moto=m;h.cena.add(m.g);m.g.scale.setScalar(h.esc);m.g.position.set(h.x,h.y,h.z);m.g.rotation.set(0,h.yaw,0);m.g.visible=!!h.corpo.group.visible;Fumaca.solta(h.cena,h.x,h.y,h.z,20);if(h.eu)somMotor(h.estado==='golpe'?1.05:.8);return m}
 function guarda(m){if(m.g.parent)m.g.parent.remove(m.g);m.u=0;if(livre.length<4)livre.push(m)}
 function larga(h){const m=h.moto;if(!m)return;h.moto=null;Fumaca.solta(h.cena,h.x,h.y,h.z,18);guarda(m)}
 // corpo sentado: quadril no banco, pés nas pedaleiras, mãos no guidão
 function senta(p,rec=0,desce=0){const dx=-p[0],dy=.875-desce-p[1],dz=-.17-rec-p[2];for(let k=0;k<60;k+=3){p[k]+=dx;p[k+1]+=dy;p[k+2]+=dz}
  // endireita o quadril para a frente da moto
  {const a=Math.atan2(-(p[5]-p[8]),p[3]-p[6]);rotUp(p,1,-a,TODAS)}
  for(let i=0;i<4;i++){const y=(p[13]+p[16])/2-1.03,z=(p[14]+p[17])/2-.34;if(y*y+z*z<.255)break;rotUp(p,0,.13)}
  for(const [h,k,a,o,s] of PES){p[k*3]=s*.34;p[k*3+1]=.74;p[k*3+2]=.34;p[a*3]=s*.19;p[a*3+1]=.38;p[a*3+2]=-.02;p[o*3]=p[a*3]+s*.03;p[o*3+1]=.32;p[o*3+2]=.14;ik(p,h,k,a,o,.44,.43,s*.19,.385,-.03,1)}
  for(const [a,b,c,h,s] of EIXOS){p[b*3]=s*.46;p[b*3+1]=(p[a*3+1]+.95)/2-.05;p[b*3+2]=.05;p[h*3]=p[c*3]-s*.045;p[h*3+1]=p[c*3+1]-.02;p[h*3+2]=p[c*3+2]+.074;ik(p,a,b,c,h,.29,.26,s*.31,1.05,.27,1)}}
 // gira corpo e moto juntos: empina em torno do meio, tomba para o lado e aponta
 function gira(p,m){let c=Math.cos(m.pitch),s=Math.sin(m.pitch);const r=Math.cos(m.roll),t=Math.sin(m.roll),e=Math.cos(m.yaw),f=Math.sin(m.yaw);
  for(let k=0;k<60;k+=3){const y=p[k+1]-PV,z=p[k+2],Y=PV+y*c-z*s,Z=y*s+z*c,x=p[k]*r-Y*t;p[k+1]=p[k]*t+Y*r;p[k]=x*e+Z*f;p[k+2]=Z*e-x*f}
  const y0=PV-PV*c,z0=-PV*s,x1=-y0*t;m.cx=x1*e+z0*f;m.cy=y0*r+m.oy;m.cz=z0*e-x1*f}
 const PV=.55;
 function pose(h,p,t){const m=h.moto||monta(h),e=h.estado,jt=h.jt;m.monta=true;m.vel=h.sp;let rec=0,des=0;
  if(e==='rolar'){const D=jt.r.D,u=clamp((t-.27)/.60,0,1);sample('motoR',doMapa(MR,t),p,false);const a=.55*smooth(t/.26);m.pitch=u<=0?-a:u<1?-(.55+(TAU-.55)*(u*.82+.18*smooth(u))):-.10*Math.sin(Math.PI*clamp((t-.87)/.22,0,1))*-1;m.oy=1.25*4*u*(1-u);m.roll=0;m.yaw=0;m.g.visible=true;rec=.10*Math.sin(Math.PI*u);des=.07*Math.sin(Math.PI*clamp((t-.85)/.2,0,1))+.05*Math.sin(Math.PI*clamp(t/.28,0,1));
   if(u>=1&&!m.pouso){m.pouso=1;Fumaca.solta(h.cena,h.x,h.y,h.z,8,.8);if(h.eu)som('queda',.7)}}
  else if(e==='esquiva'){const u=clamp(t/jt.eD,0,1),l=h.lado,b=h.beta,w=smooth(u/.16)*(1-smooth((u-.72)/.28));sample('motoE',.25+u*1.45,p,false,l<0);const tr=Math.abs(b)>1.9;m.roll=-l*(tr?.34:.60)*w;m.yaw=clamp(giroAte(0,b)*(tr?.30:.42),-.8,.8)*w;m.pitch=0;m.oy=0;des=.05*w;if(u>.2&&!m.pouso){m.pouso=1;Fumaca.solta(h.cena,h.x,h.y,h.z,6,.6)}}
  else{sample('motoS',.5,p,false);rotUp(p,0,.35);m.pitch=-.30*smooth(t/.1)*(1-smooth((t-.2)/.3));m.roll=m.yaw=m.oy=0;des=.06}
  senta(p,rec,des);
  if(e==='esquiva'){rotUp(p,2,h.lado*.18*Math.sin(Math.PI*clamp(t/jt.eD,0,1)));maos(p)}
  gira(p,m)}
 const MR=[[0,.3],[.27,1.35],[.42,1.75],[.60,2.1],[.80,3.2],[.88,3.7],[1.0,3.95],[1.2,4.5]];
 const maos=p=>{for(const [a,b,c,h,s] of EIXOS)ik(p,a,b,c,h,.29,.26,s*.31,1.05,.27,1)};
 // golpe forte: monta, acelera, desce girando com a moto nas mãos e arremessa
 function poseGolpe(h,p,t){const m=h.moto,M=h.m;if(t<.52){if(!m)return;const q=BQ;sample('motoS',.25+t*1.5,q,false);senta(q,0,.05*smooth((t-.1)/.1));m.vel=h.sp;m.monta=true;m.oy=0;m.roll=.05*Math.sin(t*38)*(t<.2?1:0);m.yaw=0;m.pitch=-.50*smooth((t-.16)/.18)*(1-smooth((t-.43)/.09));gira(q,m);p.set(q);return}
  // de frente -> prepara para trás -> volta com tudo
  const fc=Math.atan2(-(p[5]-p[8]),p[3]-p[6]),u=clamp((t-.70)/(M.pre-.70),0,1),fu=t<.70?-2.0*smooth((t-.52)/.18):t<M.pre?-2.0*(1-u*u):null;if(fu!==null)rotUp(p,1,giroAte(fc,fu),TODAS);const F=fu===null?fc:fu,w=smooth((t-.50)/.12),so=1-smooth((t-M.pre)/.12);
  if(m){m.monta=false;fixLen(p);const s=Math.sin(F),c=Math.cos(F),r=mix(.45,.92,w)+.12*u,y=mix(.55,.95,w)+.35*u*u,W=m;for(const [a,b,k,e,l] of EIXOS)ik(p,a,b,k,e,.29,.26,s*.50+c*l*.17,p[13]-.10+.20*u,c*.50-s*l*.17,w);ground(p);
   // moto atravessada na frente do peito, tombando enquanto gira
   W.hx=s*r;W.hy=y;W.hz=c*r;W.w=w;W.yaw=F+Math.PI/2*w;W.roll=-.25*w-.5*u;W.pitch=-.30*w;W.vel=6}
  else if(so>0){const s=Math.sin(F),c=Math.cos(F);fixLen(p);for(const [a,b,k,e,l] of EIXOS)ik(p,a,b,k,e,.29,.26,s*.5+c*l*.2,p[13]+.08,c*.5-s*l*.2,so)}}
 // coloca a moto no mundo depois da pose
 function poe(h,dt){const m=h.moto,g=m.g,s=h.esc,cs=Math.cos(h.yaw),sn=Math.sin(h.yaw);g.scale.setScalar(s);g.rotation.set(m.pitch,h.yaw+m.yaw,m.roll,'YZX');let x=m.cx,y=m.cy,z=m.cz;if(!m.monta){_v.set(0,PV,0).applyEuler(_e.set(m.pitch,m.yaw,m.roll,'YZX'));x=m.hx-_v.x;y=m.hy-_v.y;z=m.hz-_v.z}
  g.position.set(h.x+(x*cs+z*sn)*s,h.y+y*s,h.z+(z*cs-x*sn)*s);g.visible=h.corpo.group.visible;const r=m.vel/RR*dt;m.ra.rotation.x+=r;m.rb.rotation.x+=r+dt*(m.monta?6:14)}
 // ---------- moto arremessada ----------
 const voando=[];
 function arremessa(h,alvo){const m=h.moto||monta(h);h.moto=null;const f=h.fwd();let dx=f[0],dz=f[1];if(alvo&&alvo.hp>0){const x=alvo.x-h.x,z=alvo.z-h.z,d=Math.hypot(x,z)||1;if((x*f[0]+z*f[1])/d>.3){dx=x/d;dz=z/d}}
  voando.push({m,de:h,x:h.x+dx*.95,y:h.y+1.25,z:h.z+dz*.95,vx:dx*17,vz:dz*17,vy:1.4,a:0,yaw:Math.atan2(dx,dz)+Math.PI/2,t:0,ja:new Set(),b:0});if(h.eu)somMotor(1.4);som('vento',1)}
 // devolve quem foi atingido para vida.js cuidar do dano
 function passo(dt,alvos,bate){for(let i=voando.length-1;i>=0;i--){const q=voando[i];q.t+=dt;q.vy-=11*dt;let fim=q.t>1.05;const n=3;for(let k=0;k<n&&!fim;k++){q.x+=q.vx*dt/n;q.z+=q.vz*dt/n;q.y+=q.vy*dt/n;const ch=Mundo.hAt(q.x,q.z)+.50;if(q.y<ch){q.y=ch;if(q.vy<-1){som('queda',.8);Fumaca.solta(q.de.cena,q.x,ch-.4,q.z,6,.8)}q.vy=Math.abs(q.vy)*.42;q.vx*=.86;q.vz*=.86}
    for(const a of alvos){if(a.hp<=0||a.morto||q.ja.has(a)||a.time!==2)continue;if(Math.hypot(a.x-q.x,a.z-q.z)<(a.raio||.3)+.80&&Math.abs(a.y+(a.altura||.8)*.6-q.y)<1.5){q.ja.add(a);bate(a,q)}}
    for(const o of Mundo.perto(q.x,q.z)){if(q.y>o.y1||q.y<o.y0||(o.c?o.r:Math.min(o.hx,o.hz))<.12)continue;const x=q.x-o.x,z=q.z-o.z;if(o.c?x*x+z*z<(o.r+.2)**2:Math.abs(x*o.c1-z*o.s1)<o.hx+.2&&Math.abs(x*o.s1+z*o.c1)<o.hz+.2){fim=true;break}}}
   q.a+=dt*13;const g=q.m.g;g.visible=true;g.rotation.set(0,q.yaw,q.a,'YZX');_v.set(0,PV,0).applyEuler(g.rotation).multiplyScalar(q.de.esc);g.position.set(q.x-_v.x,q.y-_v.y,q.z-_v.z);q.m.ra.rotation.x+=dt*20;q.m.rb.rotation.x+=dt*30;
   if(fim){Fumaca.solta(q.de.cena,q.x,q.y-.5,q.z,20,1.3);som('queda',.9);guarda(q.m);voando.splice(i,1)}}}
 return{senta,prepara(){if(!livre.length&&!geo)livre.push(nova())},monta,larga,pose,poseGolpe,poe,arremessa,passo,nova,voando}})();
// ---------- motor: ronco sintetizado ----------
function somMotor(v=1){if(!AC||mudo)return;const n=AC.currentTime,d=.75,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),F=AC.createBiquadFilter(),G=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(58,n);o.frequency.exponentialRampToValueAtTime(175*Math.min(1.3,v),n+d*.45);o.frequency.exponentialRampToValueAtTime(82,n+d);l.type='square';l.frequency.setValueAtTime(24,n);l.frequency.linearRampToValueAtTime(48,n+d*.45);lg.gain.value=.35;F.type='lowpass';F.frequency.setValueAtTime(420,n);F.frequency.linearRampToValueAtTime(1300,n+d*.45);F.frequency.linearRampToValueAtTime(380,n+d);G.gain.setValueAtTime(.001,n);G.gain.linearRampToValueAtTime(.26*v,n+.06);G.gain.exponentialRampToValueAtTime(.001,n+d);const W=AC.createGain();W.gain.value=.65;l.connect(lg).connect(W.gain);o.connect(F).connect(W).connect(G).connect(AC.destination);o.start();l.start();o.stop(n+d);l.stop(n+d)}
// ---------- bolsa pendurada na alça: pêndulo simples com comprimento fixo ----------
const Bolsa=(()=>{const L=.55,_d=V(),_g=V(),_h=V(),_n=V(),_f=V();let costas=null;const _m=new THREE.Matrix4(),X=V(),Y=V(),Z=V();
 return{
 // com a bolsa na mão, a mochila das costas é a própria bolsa: some das costas até subir na moto
 troca(h){const C=h.corpo;if(h.jt&&h.jt.moto)Moto.prepara();if(!C._se){C._se=C.setEq.bind(C);C.setEq=q=>{C._eqR=q;const sem=h.armaId==='bolsa'&&q&&q.costas==='mochila';C._sem=sem;C._se(sem?{...q,costas:null}:q);C.o.eq=q}}
  const q=C._eqR||C.o.eq,sem=h.armaId==='bolsa'&&q&&q.costas==='mochila';if(q&&!!C._sem!==!!sem)C.setEq(q);h.pend=null;C._eA=undefined;if(C._cost)C._cost.visible=false;if(C.armG)C.armG.visible=true},
 passo(h,dt){const C=h.corpo,na=!!h.moto||h.estado==='montado'||h.estado==='golpe'&&h.m.moto&&h.t<1.3;
  if(h.armaId!=='bolsa')return;if(C.eA!==undefined){if(C._eA===undefined)C._eA=C.eA;C.eA=na?1e-4:C._eA}if(C.armG)C.armG.visible=!na;
  if(na){if(!C._cost){if(!costas)costas=modeloBolsa(0).children[0].geometry;const e=C._cost=new THREE.Mesh(costas,MATV);e.castShadow=true;C.group.add(e)}const e=C._cost,J=h.J;e.visible=true;Y.subVectors(J[0],J[3]).normalize();X.subVectors(J[4],J[5]).normalize();Z.crossVectors(X,Y).normalize();X.crossVectors(Y,Z);_m.makeBasis(X,Y,Z);e.quaternion.setFromRotationMatrix(_m);e.scale.setScalar(h.esc);
   // Z aponta para trás do corpo
   e.position.copy(J[3]).addScaledVector(Y,(-.38)*h.esc).addScaledVector(Z,.27*h.esc);h.pend=null;return}
  if(C._cost)C._cost.visible=false;
  const W=h.J[9],es=h.esc;let q=h.pend;if(!q||q.p.distanceTo(W)>3)q=h.pend={p:W.clone().add(V(0,-L*es,0)),v:V()};
  const M=h.m;let g=0;if(h.estado==='golpe'&&M&&M.arco){const t=h.t,a=M.arco,t0=M.pre*.30,t1=M.pre,t2=M.pre+M.act+.08;g=smooth((t-t0)/.10)*(1-smooth((t-t2)/.12));if(g>.01){const u=t<t1?clamp((t-t0)/(t1-t0),0,1):0,f=t<t1?mix(a[0],a[1],u*u*(1.6-.6*u)):mix(a[1],a[2],clamp((t-t1)/(t2-t1),0,1.3));
    if(M.alto)_g.set(-.12,Math.sin(f),Math.cos(f));else{const e=t<t1?mix(a[3],.02,u):.02+.15*clamp((t-t1)/.2,0,1);_g.set(Math.sin(f)*Math.cos(e),Math.sin(e),Math.cos(f)*Math.cos(e))}
    const cs=Math.cos(h.yaw),sn=Math.sin(h.yaw);_h.set(_g.x*cs+_g.z*sn,_g.y,_g.z*cs-_g.x*sn).normalize()}}
  if(h.duo&&h.duo.K.pend){const P=h.duo.K.pend,f=Duo.val(P,h.t,2),cs=Math.cos(h.yaw),sn=Math.sin(h.yaw);g=Duo.val(P,h.t,1);_g.set(-.08,Math.sin(f),Math.cos(f));_h.set(_g.x*cs+_g.z*sn,_g.y,_g.z*cs-_g.x*sn).normalize()}
  const N=2,k=Math.min(dt,.04)/N;for(let i=0;i<N;i++){q.v.y-=11*k;q.v.multiplyScalar(Math.exp(-k*1.5));_d.copy(q.p);q.p.addScaledVector(q.v,k);
   if(g>.01){_f.copy(W).addScaledVector(_h,L*es);q.p.lerp(_f,g)}
   _n.subVectors(q.p,W);const l=_n.length()||1e-4;q.p.copy(W).addScaledVector(_n,L*es/l);
   if(q.p.y<h.y+.20){q.p.y=h.y+.20;_n.subVectors(q.p,W);_n.y=0;const y=q.p.y-W.y,m=Math.sqrt(Math.max(.01,L*L*es*es-y*y)),r=_n.length();if(r<.02)_n.set(-Math.cos(h.yaw),0,Math.sin(h.yaw));else _n.multiplyScalar(1/r);q.p.x=W.x+_n.x*m;q.p.z=W.z+_n.z*m}
   // não atravessa o tronco
   {const cx=(h.J[0].x+h.J[3].x)/2,cz=(h.J[0].z+h.J[3].z)/2,dx=q.p.x-cx,dz=q.p.z-cz,d=Math.hypot(dx,dz)||.01,m=.33*es;if(d<m&&q.p.y>h.J[0].y-.75&&q.p.y<h.J[3].y+.3&&g<.5){q.p.x=cx+dx/d*m;q.p.z=cz+dz/d*m}}
   if(k>0)q.v.subVectors(q.p,_d).multiplyScalar(1/k).clampLength(0,16)}
  const D=C._bd||(C._bd=V()),Nf=C._bn||(C._bn=V());D.subVectors(q.p,W).normalize();_n.subVectors(W,h.J[7]);Nf.copy(_n).addScaledVector(D,-_n.dot(D));if(Nf.lengthSq()<1e-4)Nf.set(Math.sin(h.yaw),0,Math.cos(h.yaw)).addScaledVector(D,-(Math.sin(h.yaw)*D.x+Math.cos(h.yaw)*D.z));Nf.normalize();C.dF=D;C.nF=Nf}}})();

return{modeloBolsa,Fumaca,Moto,somMotor,Bolsa}})();
