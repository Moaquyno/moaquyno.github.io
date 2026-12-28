// Camada de movimento do corpo: braços que balançam, postura de luta, peso nos golpes, salto e aterrissagem, agachado, tranco ao apanhar, quedas e levantar.
// Trabalha em cima da pose já lida do clipe. Vem depois de habil.js (HabFx.grava) e humano.js.
const Mov=(()=>{
 const L=[1,0,0],U=[0,1,0],F=[0,0,1],D=[0,0,0],N=[0,0,0],nor=a=>{const l=Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])||1;a[0]/=l;a[1]/=l;a[2]/=l;return a};
 // eixos do tronco (esquerda, cima, frente) no espaço do corpo
 function eixos(p){for(let i=0;i<3;i++){L[i]=p[12+i]-p[15+i];U[i]=p[9+i]-p[i]}nor(L);nor(U);F[0]=L[1]*U[2]-L[2]*U[1];F[1]=L[2]*U[0]-L[0]*U[2];F[2]=L[0]*U[1]-L[1]*U[0];nor(F);U[0]=F[1]*L[2]-F[2]*L[1];U[1]=F[2]*L[0]-F[0]*L[2];U[2]=F[0]*L[1]-F[1]*L[0]}
 // braço solto do ombro: a = para a frente, b = aberto para o lado, c = dobra do cotovelo, d = antebraço para dentro
 function braco(p,s,a,b,c,d,w){if(w<.01)return;const S=(s>0?4:5)*3,E=S+6,W=S+12,H=S+18,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
  for(let i=0;i<3;i++){D[i]=(-U[i]*ca+F[i]*sa)*cb+L[i]*s*sb;N[i]=U[i]*sa+F[i]*ca}const Z=_z;for(let i=0;i<3;i++)Z[i]=D[i]*cc+N[i]*sc-L[i]*s*d;nor(Z);
  for(let i=0;i<3;i++){const e=p[S+i]+D[i]*.29,q=e+Z[i]*.26,h=q+Z[i]*.09;p[E+i]+=(e-p[E+i])*w;p[W+i]+=(q-p[W+i])*w;p[H+i]+=(h-p[H+i])*w}}
 const _z=[0,0,0],_t=new Float32Array(12);
 // leva o quadril e tudo que está em cima; os pés ficam onde estão
 function quadril(p,x,y,z){for(let i=0;i<12;i++)_t[i]=p[42+i];for(let j=0;j<20;j++){if(j>13&&j<18)continue;p[j*3]+=x;p[j*3+1]+=y;p[j*3+2]+=z}for(let i=0;i<2;i++){const a=(14+i)*3,t=(16+i)*3,q=i*3;for(let k=0;k<3;k++){p[a+k]=_t[q+k];p[t+k]=_t[q+6+k]}ik(p,1+i,12+i,14+i,16+i,.44,.43,_t[q],_t[q+1],_t[q+2],1)}}
 // pé em um ponto do chão, com a ponta virada em w e o calcanhar levantado em tp
 function pe(p,i,x,y,z,w,tp,k){const a=(14+i)*3,t=(16+i)*3,s=i?-1:1,c=Math.cos(tp),n=Math.sin(tp),B=(12+i)*3,h=(1+i)*3;if(k>.6){const q=Math.sin(w*.75),r=Math.cos(w*.75);p[B]=(p[h]+x)/2+(q+s*.16)*.35;p[B+1]=(p[h+1]+y)/2+.05;p[B+2]=(p[h+2]+z)/2+r*.35}
  ik(p,1+i,12+i,14+i,16+i,.44,.43,x,y+Math.max(0,n)*.12,z,k);p[t]+=(p[a]+Math.sin(w)*c*.165-p[t])*k;p[t+1]+=(p[a+1]-.042*c-n*.15-p[t+1])*k;p[t+2]+=(p[a+2]+Math.cos(w)*c*.165-p[t+2])*k}
 // passada: braço contrário à perna, ombros contra o quadril. ph: fase do passo; an: quanto está andando; co: quanto está correndo; w: peso nos braços
 function balanca(h,p,ph,an,co,v,w,m=1){const c=Math.cos((ph+.13)*TAU),K=mix(.10,.17,co)*an*m;
  {const a=c*K,q=-a*.7,cs=Math.cos(q),sn=Math.sin(q),x0=p[0],z0=p[2],rl=Math.sin((ph+.13)*TAU)*mix(.012,.018,co)*an;for(const j of[3,6]){const x=p[j]-x0,z=p[j+2]-z0;p[j]=x0+x*cs+z*sn;p[j+2]=z0+z*cs-x*sn;p[j+1]+=j===3?-rl:rl}rotUp(p,1,a);rotUp(p,1,-a*.8,CAB,3)}
  if(w<.01)return;eixos(p);const A=mix(clamp(.13+.13*v,.2,.46),.80,co)*an,b=mix(.11,.20,co),a0=mix(.03,-.10,co);
  for(const s of[1,-1]){const q=-c*s,fr=Math.max(0,q),tr=Math.max(0,-q),cot=mix(.20+.10*Math.min(1,v/3)+.26*fr,1.42+.24*fr-.18*tr,co)*Math.min(1,.55+an);braco(p,s,a0+A*q*(q<0?1.05:.9),b,cot,mix(.08+.10*fr,.20+.30*fr,co),w)}}
 // parado em luta: base aberta, joelho dobrado, peso que balança
 function base(h,p,w,ab=1){if(w<.02)return;const f=h.fase,s=h.o.canhoto?-1:1,k=w*ab;quadril(p,Math.sin(f*2.6)*.010*w,-(.075+.010*Math.sin(f*5.2))*k,0);const y=.066;pe(p,0,mix(p[42],.135,k),mix(p[43],y,k),mix(p[44],.17*s,k),s>0?.15:.62,0,w);pe(p,1,mix(p[45],-.150,k),mix(p[46],y,k),mix(p[47],-.17*s,k),s>0?-.62:-.15,0,w)}
 // golpes tirados do vídeo ganham peso: recolhe, afunda o quadril, gira o tronco e dá o passo na hora de bater
 const _sep={};const abre=c=>{if(_sep[c]===undefined){const C=CLIPS[c],f=C.f[Math.min(C.f.length-1,Math.round((C.hit||.4)*C.fps))];_sep[c]=C.aut?0:1-smooth((Math.hypot(f[42]-f[45],f[44]-f[47])-.36)/.22)}return _sep[c]};
 function golpe(h,p,t){const M=h.m;if(M.perna||M.moto||M.segura||M.pega||M.pegaJ||M.helice||M.solto||h.o.criatura)return;const kS=abre(h.clip);if(kS<.05)return;const pre=M.toques?M.toques[0]:M.pre,fim=M.pre+M.act,rec=M.rec,sai=1-smooth((t-fim-rec*.25)/(rec*.75)),en=smooth(t/(pre*.4)),W=en*sai*kS,s=(h.clip==='soco'||M.esq)?1:-1;
  const u1=Math.sin(Math.PI*clamp(t/(pre*1.05),0,1))*kS,u2=smooth((t-pre*.60)/(pre*.40))*sai*kS,mao=h.arma.tipo==='maos',du=h.est.duas||h.est.maos2,f=M.f>1.6?1.35:1;
  quadril(p,0,-(.045*W+.045*u2+.02*u1)*f,(-.05*u1+.08*u2)*f);
  const i=0,g=1; // o pé da frente é sempre o esquerdo, como na base
  pe(p,i,mix(p[42+i*3],g*.13,W),.066,mix(p[44+i*3],.12+.15*u2-.03*u1,W),g*.10,0,W);pe(p,1-i,mix(p[45-i*3],-g*.15,W),.066,mix(p[47-i*3],-.15-.10*u2,W),-g*.55,.55*u2,W);
  rotUp(p,1,-s*(-.30*u1+(mao?.10:.26)*u2)*f);rotUp(p,0,-.07*u1+.09*u2*f);
  // a outra mão volta para a guarda
  if(!du&&!M.toques&&h.arma.tipo!=='dupla'){const S=s<0?4:5,q=s<0?1:-1;ik(p,S,S+2,S+4,S+6,.29,.26,p[S*3]*.55,p[S*3+1]-.16,p[S*3+2]+.20,.6*Math.max(u2,u1*.7))}}
 // ---------- clipes novos ----------
 const g=(n,b,k,o)=>{CLIPS[n]=HabFx.grava(b,k);CLIPS[n].aut=1;if(o)Object.assign(CLIPS[n],o)};
 const PE={e:[.105,0,.03,11,0],d:[-.105,0,-.03,-13,0]},SO={E:[84,-60,.535,.30],D:[-84,-60,.535,.30]};
 const SOL={q:[0,.915,0],T:[0,2,0,0],C:[2,0],...SO,...PE};
 // à vontade: braços ao lado do corpo, troca o peso de perna, olha em volta
 g('relax',SOL,[[0,{}],[.9,{q:[.004,.921,0],T:[0,1,0,0],E:[82,-59,.535,.32],D:[-82,-59,.535,.32]},.6],[1.9,{q:[.024,.912,0],T:[3,3,3,2],C:[3,16],E:[80,-61,.535,.30]},.6],[2.9,{q:[.020,.918,0],T:[2,1,2,1],C:[1,12]},.6],[3.9,{q:[-.022,.912,0],T:[-3,3,-3,-2],C:[3,-15],D:[-79,-61,.535,.30],E:[84,-60,.535,.30]},.6],[4.9,{q:[-.012,.919,0],T:[-1,1,-1,-1],C:[2,-5]},.6],[5.8,{...SOL}]]);
 // mão na cintura e peso numa perna só
 g('relaxB',{...SOL,T:[4,2,4,0],q:[.034,.908,0],E:[74,-62,.43,.9],e:[.10,0,-.02,14,0],d:[-.15,0,.10,-24,0]},[[0,{}],[1.4,{q:[.030,.916,0],C:[1,-12]},.6],[2.8,{q:[.036,.907,0],C:[4,9],T:[5,4,4,2]},.6],[4.2,{q:[.034,.908,0],T:[4,2,4,0],C:[2,0]}]]);
 // braços cruzados, de vigia
 g('relaxC',{...SOL,T:[0,-1,0,0],E:[-26,-14,.26,.75],D:[24,-8,.29,.8],e:[.14,0,.02,18,0],d:[-.14,0,-.01,-20,0]},[[0,{}],[1.5,{q:[.010,.921,0],C:[0,18],T:[0,-3,1,2]},.6],[3.0,{q:[-.010,.912,0],C:[3,-16],T:[0,0,-1,-2]},.6],[4.5,{q:[0,.915,0],C:[2,0],T:[0,-1,0,0]}]]);
 // salto parado e salto correndo: o tempo do clipe é a altura do salto (0 saindo do chão, .5 no alto, 1 chegando)
 g('arP',{...SOL},[[0,{q:[0,.95,0],T:[0,6,0,0],E:[52,-8,.46,.5],D:[-52,-8,.46,.5],e:[.10,0,-.02,8,60],d:[-.10,0,-.08,-8,64],C:[-8,0]}],[.20,{E:[34,48,.50,.5],D:[-34,48,.50,.5],e:[.11,.10,-.06,10,46],d:[-.11,.06,-.16,-10,52],C:[-12,0],T:[0,2,0,0]}],[.50,{E:[70,16,.50,.6],D:[-70,16,.50,.6],e:[.14,.34,.06,12,24],d:[-.13,.26,-.08,-12,34],T:[0,14,0,0],C:[6,0]}],[.80,{E:[80,20,.52,.6],D:[-80,20,.52,.6],e:[.13,.10,.08,10,12],d:[-.13,.05,.0,-12,18],T:[0,9,0,0],C:[16,0]}],[1.0,{E:[72,-4,.50,.6],D:[-72,-4,.50,.6],e:[.13,0,.06,10,6],d:[-.13,0,.02,-12,8],T:[0,10,0,0],C:[14,0]}]]);
 g('arC',{...SOL,T:[0,12,0,0]},[[0,{q:[0,.95,0],T:[0,12,0,8],E:[150,-22,.44,.5],D:[-12,12,.46,.4],e:[.09,.30,.26,4,10],d:[-.09,0,-.40,-4,64],C:[-6,0]}],[.22,{E:[140,-16,.46,.6],D:[-16,30,.48,.5],e:[.09,.40,.36,4,8],d:[-.09,.10,-.46,-4,70],T:[0,10,0,10]}],[.52,{E:[70,4,.50,.7],D:[-66,10,.50,.7],e:[.10,.24,.42,4,-10],d:[-.10,.30,-.30,-4,60],T:[0,12,0,2],C:[4,0]}],[.82,{E:[20,16,.46,.6],D:[-110,-10,.46,.6],e:[.10,.03,.34,4,-14],d:[-.10,.34,-.18,-4,50],T:[0,12,0,-8],C:[10,0]}],[1.0,{E:[14,4,.42,.5],D:[-130,-24,.42,.5],e:[.09,0,.24,4,-4],d:[-.09,.30,-.10,-4,46],T:[0,13,0,-8]}]]);
 return{eixos,braco,quadril,pe,balanca,base,golpe,g,SOL,PE,SO}})();
// parte que usa o próprio personagem: agachado, salto, aterrissagem, saque da arma
Object.assign(Mov,(()=>{const {eixos,braco,quadril,pe}=Mov;
 // agachado de verdade: quadril na altura do joelho, costas inclinadas, cabeça erguida; andando, um pé passa o outro sem arrastar o joelho
 function agacha(h,p,A,w){const B=Humano.B,an=h.anda,f=h.fase,ph=h.ph;B.set(p);const hy=mix(.555+.008*Math.sin(f*2.1),.665+.016*Math.cos((ph+.13)*TAU*2),an),d=hy-B[1],zz=mix(-.05,-.02,an);for(let j=0;j<20;j++){if(j>11&&j<18)continue;B[j*3+1]+=d;B[j*3+2]+=zz}
  const c=Math.cos((ph+.13)*TAU);rotUp(B,0,mix(.62,.70,an));rotUp(B,1,.10*c*an);rotUp(B,0,-.50,CAB,3);
  for(let i=0;i<2;i++){const s=i?-1:1,a=(14+i)*3,x=mix(s*.135,A[a]*1.35+s*.03,an),y=mix(.066,Math.max(.066,A[a+1]+.02*an),an),z=mix(i?-.17:.17,A[a+2]*(A[a+2]<0?.52:.80)+.05,an),alt=clamp((A[a+1]-.08)/.10,0,1),tr=clamp(-A[a+2]*3.2,0,1);pe(B,i,x,y,z,s*mix(i?.55:.12,.12,an),mix(i?.72:.0,.62*tr*(1-alt*.5),an),1)}
  eixos(B);for(const s of[1,-1]){const q=-c*s*an;braco(B,s,.86+.30*q,.34,.92+.12*q,.30,1)}lerpP(p,B,w,p)}
 // no ar: o corpo segue a curva do salto. O quadril fica na altura dele e quem sobe são os joelhos
 function ar(h,p,t){const v0=5.6,u=clamp((v0-h.vy)/(2*v0),0,1),B=Humano.B,co=clamp((h.sp-1.2)/2.4,0,1);sample('arP',u,p,false);if(co>.02){sample('arC',u,B,false,!!h.pePulo);lerpP(p,B,co,p)}h.arU=u}
 const arAlt=(h,p)=>{const c=Math.min(1,Math.max(0,(h.y-Mundo.chao(h.x,h.z,h.y+.05))/.30));return Math.max(0,(.93-p[1]))*(h.vy>0?Math.min(1,h.t/.10):c)};
 // chegou ao chão: dobra os joelhos conforme a queda e volta
 function pousa(h,p,dt){if(!(h.pouso>0))return;h.pousoT+=dt;const T=h.pousoT,D=.20+.16*h.pouso,e=smooth(T/.075)*(1-smooth((T-.075)/D));if(T>.1+D){h.pouso=0;return}const k=h.pouso*(1-.55*clamp(h.sp/4,0,1))*(1-h.ag*.8);quadril(p,0,-.30*k*e,-.05*k*e);rotUp(p,0,.52*k*e);rotUp(p,0,-.30*k*e,CAB,3);if(k*e>.03&&h.corpo.naMao<.5||h.arma.tipo==='maos'){eixos(p);for(const s of[1,-1])braco(p,s,.35,.62,.70,.05,Math.min(1,1.6*k*e))}}
 // arma na mão só quando precisa: fora da briga ela vai para as costas ou para o cinto
 const FERR={varre:1,capina:1,lamO:1};
 function saque(h,dt,e){const C=h.corpo;if(h.o.criatura)return;let q=1;if(h.armaId==='bolsa')q=1;else if(e==='nada'||e==='borda'||e==='escala')q=0;else if(e==='ato')q=FERR[h.at]||h.emLuta?1:0;else if(e==='montado')q=h.golpeM>0||h.emLuta?1:0;else if(e==='furtivo')q=h.kil&&h.kil.livre?0:1;else if(e==='preso'&&h.preso&&h.preso.duo)q=0;else if(e==='livre'||e==='ar'||e==='rolar'||e==='dor'||e==='usa'||e==='preso')q=h.emLuta||h.guarda||h.mirando||h.modo==='luta'||h.alerta>.4||h.fimG>h.fase-(h.eu?3.2:1.6)||h.armada>h.fase?1:0;
  if(q&&(h.corpo.naMao||0)<.05&&h.eu&&!h.arma.tipo.startsWith('maos')&&e==='livre'&&typeof som!=='undefined')som(C.pulso?'fio':'bloq',C.pulso?.7:.22);const n=C.naMao+clamp(q-C.naMao,-dt/.34,dt/(e==='golpe'||e==='habil'||e==='mira'?.09:.16));C.naMao=clamp(n,0,1);return C.naMao}
 // a mão vai buscar a arma
 function busca(h,p){const n=h.corpo.naMao;if(n<.02||n>.98||h.arma.tipo==='maos'||h.corpo.pulso)return;const w=Math.sin(Math.PI*n),pq=h.corpo.lug!=='costas';if(pq)ik(p,5,7,9,11,.29,.26,-.20,p[1]+.02,p[2]+.02,w*.85);else ik(p,5,7,9,11,.29,.26,-.16,p[1]+.16,p[2]-.22,w*.8)}
 const PARADO=['relax','relaxB','relaxC'];
 // qual pose de descanso: o jogador varia quando fica parado; os outros têm cada um a sua
 function descanso(h){if(h.eu){if(h.sp>.2||h.estado!=='livre')h.pdT=h.fase;const T=h.fase-(h.pdT||0);return T>26?PARADO[1+(Math.floor(T/13)%2)]:'relax'}return h.time===2?PARADO[(h.id||0)%3?2-(h.id||0)%2:0]:PARADO[(h.id||0)%5===1?1:0]}
 return{agacha,ar,arAlt,pousa,saque,busca,descanso}})());

// ---------- apanhar, cair e levantar ----------
{const g=Mov.g,BL={q:[0,.845,0],T:[-12,10,0,-6],C:[6,0],E:[22,8,.36,.6],D:[-20,0,.34,.6],e:[.13,0,.17,10,0],d:[-.15,0,-.17,-34,0]};Mov.BL=BL;
 // na cabeça: joga a cabeça para trás, abre os braços e recua um pé
 g('dorC',BL,[[0,{}],[.07,{T:[0,-20,3,18],C:[-30,22],q:[0,.87,-.06],E:[52,18,.47,.8],D:[-62,10,.47,.8]},.2],[.20,{q:[.01,.80,-.13],T:[6,-10,4,14],C:[-12,16],d:[-.17,0,-.40,-38,0],E:[60,-4,.46,.8],D:[-70,-8,.46,.8]}],[.42,{q:[0,.825,-.08],T:[-4,8,0,2],C:[6,4],E:[30,4,.38,.6],D:[-28,0,.36,.6]}],[.64,{...BL}]]);
 // na barriga: dobra o corpo e leva as mãos ao lugar
 g('dorB',BL,[[0,{}],[.07,{T:[0,36,0,0],C:[16,0],q:[0,.80,-.09],E:[16,-46,.30,.5],D:[-12,-42,.30,.5]},.2],[.24,{T:[4,45,0,-4],q:[0,.735,-.13],C:[8,0],E:[10,-54,.29,.5],D:[-8,-52,.29,.5],d:[-.16,0,-.30,-34,0]}],[.46,{T:[-4,24,0,0],q:[0,.80,-.05],C:[2,0]}],[.64,{...BL}]]);
 // na perna: o joelho cede e a mão vai na coxa
 g('dorP',BL,[[0,{}],[.07,{q:[-.05,.76,0],T:[0,20,-14,10],C:[10,-10],E:[50,-14,.46,.7],D:[-60,-34,.44,.6]},.2],[.24,{q:[-.06,.70,.02],T:[0,28,-10,8],C:[8,-4],D:[-34,-66,.50,.4],E:[56,-6,.46,.7]}],[.46,{q:[-.02,.79,.01],T:[-6,18,-3,0]}],[.64,{...BL}]]);
 // por trás: o peito vai para a frente e dá um passo para não cair
 g('dorT',BL,[[0,{}],[.07,{T:[0,-14,0,0],C:[-26,0],q:[0,.87,.05],E:[70,14,.48,.8],D:[-70,14,.48,.8]},.2],[.22,{T:[0,28,0,0],q:[0,.79,.12],C:[4,0],e:[.12,0,.40,8,0],E:[34,-10,.44,.6],D:[-36,-14,.44,.6]}],[.44,{T:[-6,16,0,0],q:[0,.82,.06]}],[.64,{...BL}]]);
 // cai de costas: cambaleia, os joelhos cedem, senta e deita
 const CC=[[0,{}],[.08,{T:[0,-18,4,14],C:[-30,18],q:[0,.87,-.07],E:[60,24,.50,.8],D:[-66,16,.50,.8]},.2],[.30,{q:[.02,.80,-.24],T:[6,-8,6,10],C:[-8,10],d:[-.16,0,-.50,-30,10],E:[74,6,.50,.8],D:[-80,0,.50,.8]}],[.54,{q:[.03,.50,-.38],T:[8,-4,4,6],C:[16,6],e:[.15,0,.12,16,-8],d:[-.15,0,-.30,-34,24],E:[80,-24,.50,.7],D:[-84,-28,.50,.7]}],[.76,{q:[.03,.17,-.50],T:[8,-34,4,6],C:[28,4],e:[.16,0,.18,20,-26],d:[-.16,0,-.02,-28,0],E:[98,-30,.50,.7],D:[-102,-32,.50,.7]},.05],[.96,{q:[.02,.120,-.54],T:[6,-84,3,4],C:[14,6],e:[.17,0,.24,24,-50],d:[-.15,0,.02,-26,-8],E:[116,14,.50,.8],D:[-122,10,.50,.8]},.1],[1.08,{T:[6,-78,3,4],C:[-6,8],E:[112,2,.51,.7],D:[-118,-2,.51,.7]},.4],[1.24,{T:[6,-88,2,3],C:[0,14],E:[104,0,.52,.6],D:[-112,-2,.52,.6],e:[.18,0,.27,30,-60]},.8]];
 g('morC',BL,[...CC,[1.75,{C:[0,24],e:[.20,0,.27,40,-62],d:[-.17,0,.12,-30,-24],E:[100,-2,.52,.6]}]]);
 // cai de frente: joelhos, mãos e peito
 g('morT',BL,[[0,{}],[.08,{T:[0,-16,0,0],C:[-30,0],q:[0,.87,.07],E:[70,20,.50,.8],D:[-70,20,.50,.8]},.2],[.30,{T:[0,14,3,0],q:[0,.70,.22],C:[10,0],e:[.13,0,.30,8,8],d:[-.13,0,-.12,-10,46],E:[56,0,.48,.7],D:[-60,-6,.48,.7]}],[.52,{q:[0,.44,.30],T:[0,26,4,0],C:[14,4],e:[.13,.0,-.06,6,58],d:[-.13,0,-.10,-6,58],E:[34,-10,.46,.6],D:[-36,-16,.46,.6]},.1],[.76,{q:[0,.24,.46],T:[0,66,2,2],C:[-16,18],E:[34,-8,.46,.8],D:[-40,-10,.46,.8],e:[.14,0,-.24,60,30],d:[-.14,0,-.26,-60,30]},.05],[.92,{q:[0,.130,.56],T:[0,87,0,2],C:[-4,48],E:[48,10,.46,.9],D:[-58,6,.48,.9],e:[.15,0,-.27,150,4],d:[-.14,0,-.29,-160,4]},.2],[1.04,{T:[0,83,0,2]},.4],[1.18,{T:[0,88,0,2],C:[0,62],E:[44,4,.46,.9],D:[-70,2,.50,.8]},.8],[1.7,{C:[0,66],e:[.17,0,-.26,150,4]}]]);
 // derrubado: cai de costas, sente a pancada, senta, apoia a mão, põe um joelho e fica de pé
 const RR=CC.slice(0,8).map(([t,o,c])=>[+(t*.66).toFixed(3),o,c]);
 g('tomba',BL,[...RR,[1.06,{C:[6,-10],T:[6,-84,2,3],E:[100,-4,.50,.6]},.6],[1.30,{T:[4,-26,6,8],q:[.03,.15,-.50],C:[26,0],E:[150,-46,.55,.4],D:[-128,-50,.56,.4],e:[.15,0,-.06,12,0],d:[-.15,0,-.10,-14,0]}],[1.54,{T:[16,26,10,0],q:[.07,.38,-.30],C:[2,-8],D:[-74,-66,.58,.3],E:[30,-30,.40,.5],e:[.14,0,.04,10,0],d:[-.13,0,-.42,-10,60]}],[1.82,{q:[.02,.62,-.10],T:[-2,30,2,-4],C:[-6,0],D:[-34,-52,.46,.4],E:[24,-40,.42,.4],e:[.13,0,.13,10,0],d:[-.14,0,-.26,-24,36]}],[2.16,{...BL}]]);
 Object.assign(Mov,{
 // escolhe a reação pelo lugar e pelo lado de onde veio
 dorDe(h,alvo,frente,dano,s){h.dorK=!frente?'dorT':alvo==='barriga'?'dorB':alvo==='coxa'?'dorP':'dorC';h.dorS=s>0;h.dorW=clamp(.62+dano/40,.62,1)},
 dor(h,p,t){const k=h.dorK||'dorC',S=Math.max(.28,h.stun||.4),u=t<.2?t:.2+(t-.2)/Math.max(.1,S-.2)*.40;sample(k,Math.min(.62,u),Humano.B,false,!!h.dorS);lerpP(p,Humano.B,h.dorW||.8,p)}})}
