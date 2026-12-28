// Montarias de cada classe: Mangalarga, Tapejara (voa baixo), Jegue, moto e Jipe. Vem depois de bichos.js e classes2.js
const {MONTARIAS,MONTA_CLASSE,Tapejara,Jipe,MotoMonta,Montaria}=(()=>{const {roda,mecha,pesa,volta,TB,tecePe,area,lado,em,aro,TAU2,DP,tora,olhoA,pena,asaDentro,asaFora}=PZ;
FAUNA.jegue={nome:'Jegue',alt:1.10,comp:.98,g:.245,vx:.046,c:'#8d8078',b:'#cfc5b8',pe:'#5b514b',cab:{r:.150,f:.25,fr:.092,n:'#e8dfd2'},pesc:[.36,.36],perna:.060,vel:9.5,sela:1,orelha:1.9};
const MONTARIAS={
 mangalarga:{nome:'Mangalarga',art:'o Mangalarga',sobe:'Montar',sel:1.50,v:[3,8.5,13],gi:[4.5,2.8],raio:.6,cam:1.8,pulo:7.6,som:'apito'},
 jegue:{nome:'Jegue',art:'o Jegue',sobe:'Montar no jegue',sel:1.19,v:[2.6,7,10.5],gi:[5.5,3.8],raio:.5,cam:1.6,pulo:6.6,som:'zurro'},
 tapejara:{nome:'Tapejara',art:'o Tapejara',sobe:'Montar no Tapejara',sel:1.78,sz:.05,v:[5,10,15.5],gi:[3.2,2.0],raio:.7,cam:4.2,ave:1,som:'grasno',niveis:[0,2.8,4.6,6.4]},
 moto:{nome:'Moto',art:'a sua moto',sobe:'Subir na moto',sel:.875,v:[4,11,17.5],gi:[4.2,2.3],raio:.5,cam:2.2,roda:1,pose:'moto',lean:1,pulo:7.8,som:'buzina'},
 jipe:{nome:'Jipe',art:'o Jipe',sobe:'Entrar no jipe',sel:.98,lx:.36,sz:-.12,v:[4,10,16],gi:[2.6,1.7],raio:1.15,cam:4.0,roda:1,pose:'carro',som:'buzina2',sai:1.5,passa:1}};
const MONTA_CLASSE={motoboy:'moto',indigena:'mangalarga',lutador:'mangalarga',capoeirista:'mangalarga',faquinha:'tapejara',chinelinho:'tapejara',carioca:'tapejara',cangaceiro:'jegue',churrasqueiro:'jipe',policial:'jipe'};
// ---------- Tapejara: pterossauro brasileiro da Chapada do Araripe, de crista enorme e asas de pele ----------
const OF_TAP=[[0,0,0],[0,.12,.68],[.36,.24,.18],[.36+1.5375,.24,.18],[-.36,.24,.18],[-.36-1.5375,.24,.18],[.20,-.10,-.42],[-.20,-.10,-.42]];
function geoTap(id,longe){const lg=longe?1:0,L=[],E=[1,-1],N=lg?6:11,P={c:'#b5532e',c2:'#8c3a22',c3:'#5b2418',b:'#f7dfae',bi:'#ffd24a',bi2:'#3a2a26',az:'#1f7fd0',az2:'#15508f',la:'#ff8a2a',am:'#ffd23e',me:'#e0793f',me2:'#c05a30',me3:'#f3a860'},pc=(b,f,w)=>{const l=new LP(b*7+1);l.varia(.02);f(l);const g=l.malha({ao:.30,aoT:.045,liso:.25});if(w)pesa(g,w);L.push([g,w?0:b])};
 // chapa dos dois lados: polígono [z,y] em pé, no plano que corta o corpo ao meio
 const lam=(l,z,y,P2,e,c,lado)=>l.em(0,y,z,k=>k.placa(area(P2)>0?P2:[...P2].reverse(),e,c,{ch:lg?0:.008,lado}),0,-DP,0);
 pc(0,l=>{const T=[[-.95,.05,.05,.05],[-.78,.03,.15,.14],[-.45,-.01,.33,.30],[0,-.02,.44,.41],[.38,.03,.41,.39],[.64,.10,.29,.30],[.80,.16,.17,.19]];tora(l,T,N,(j,i,s)=>s<-.35?P.b:s>.55?P.c2:P.c,{lg});
  // rabinho curto e pelagem rala no peito
  mecha(l,[[0,.05,-.86,.07,.05],[0,.03,-1.04,.05,.035],[0,.0,-1.20,.006,.006]],[0,1,0],P.c2);
  if(!lg)for(let j=0;j<2;j++)for(let i=0;i<7;i++){const a=-DP+(i-3+(j%2)*.5)*.34,z=.62-j*.20;mecha(l,[[Math.cos(a)*.38,Math.sin(a)*.36,z,.060,.02],[Math.cos(a)*.42,Math.sin(a)*.41,z-.12,.050,.02],[Math.cos(a)*.42,Math.sin(a)*.43,z-.24,.005,.005]],[Math.cos(a),Math.sin(a),0],(i+j)%2?'#fff0cc':P.b)}
  // manta, sela, alças
  const M=(a,z,t)=>{let j=0;while(j<T.length-2&&T[j+1][0]<z)j++;const w=(z-T[j][0])/(T[j+1][0]-T[j][0]),q=k=>mix(T[j][k],T[j+1][k],w),c=Math.sin(a),s=Math.cos(a),r=Math.pow(Math.pow(Math.abs(c),2.2)+Math.pow(Math.abs(s),2.2),-1/2.2);return[c*r*(q(2)+t),q(1)+s*r*(q(3)+t),z]},A=lg?[-1.5,-.5,.5,1.5]:[-1.62,-1.45,-1,-.5,0,.5,1,1.45,1.62],Z=[-.40,-.36,-.10,.14,.34,.38];for(let j=0;j<5;j++)for(let i=0;i<A.length-1;i++){const e=j===0||j===4||!lg&&(i===0||i===A.length-2);l.q([M(A[i],Z[j],.045),M(A[i],Z[j+1],.045),M(A[i+1],Z[j+1],.045),M(A[i+1],Z[j],.045)],e?'#ffcb3e':i%2===j%2?'#2460bd':'#1f56ad')}for(const s of E)for(let j=0;j<5;j++){const a=s*A[A.length-1],p=[M(a,Z[j],.045),M(a,Z[j+1],.045),M(a,Z[j+1],.0),M(a,Z[j],.0)];l.q(s>0?p.reverse():p,'#d9a22a')}for(const z of[-.40,.38])for(let i=0;i<A.length-1;i++){const p=[M(A[i],z,.045),M(A[i+1],z,.045),M(A[i+1],z,0),M(A[i],z,0)];l.q(z>0?p.reverse():p,'#d9a22a')}
  const y0=.42,W=[[-.36,.15,.13],[-.31,.17,.09],[-.18,.15,.045],[0,.12,.040],[.12,.10,.065],[.18,.07,.10]];tecePe(l,W.map(([z,w,h])=>[[w,y0-.03,z],[w*.96,y0+h*.6,z],[w*.5,y0+h,z],[-w*.5,y0+h,z],[-w*.96,y0+h*.6,z],[-w,y0-.03,z]]),(j,i)=>i===2?'#a0673c':i===1||i===3?'#8a5530':'#643a20');l.tubo([[-.14,y0+.09,-.35,.024],[-.08,y0+.17,-.38,.030],[.08,y0+.17,-.38,.030],[.14,y0+.09,-.35,.024]],lg?4:6,'#643a20');l.em(0,y0+.08,.16,k=>k.tubo([[0,0,0,.028],[0,.06,.01,.022],[0,.10,.02,.034],[0,.125,.02,.016]],lg?4:7,'#e8b83c'));
  for(const s of E)l.tubo([[s*.10,y0+.09,.17,.011],[s*.20,.40,.42,.011],[s*.17,.36,.66,.011]],4,'#643a20')});
 const wn=(x,y,z)=>[0,1,smooth((z-.50+(y-.05)*.5)/.30)];
 pc(1,l=>l.em(0,.12,.68,k=>{
   tora(k,[[-.12,-.02,.23,.25],[.06,.09,.175,.185],[.17,.25,.130,.135],[.24,.42,.112,.115],[.30,.55,.120,.115]],lg?6:10,(j,i,s)=>s<-.4?P.b:j%2?P.c:P.c2,{lg:0});
   k.em(0,.62,.37,m=>{// cabeça comprida, bico sem dentes com a ponta para baixo
    tora(m,[[-.22,.02,.070,.080],[-.12,.05,.130,.140],[.04,.03,.140,.150],[.18,-.01,.110,.120]],lg?6:10,(j,i,s)=>s>.45?P.c2:s<-.45?P.b:P.c,{q:2.2});
    tora(m,[[.14,.015,.105,.100],[.34,.010,.078,.080],[.54,-.040,.055,.060],[.72,-.120,.034,.038],[.86,-.215,.006,.008]],lg?5:9,(j,i,s)=>j>=3?P.bi2:s>.3?P.bi:'#f0b030',{q:2.3});tora(m,[[.12,-.105,.080,.036],[.40,-.120,.052,.030],[.62,-.170,.034,.024],[.76,-.235,.005,.006]],lg?4:7,(j)=>j>=2?P.bi2:'#d8922a');
    // quilha pequena embaixo do bico, como a do fóssil
    lam(m,0,0,[[.30,-.13],[.40,-.24],[.52,-.27],[.62,-.17]],.022,P.la,P.c3);
    for(const s of E){olhoA(m,s*.128,.070,.075,s*1.18,.040,'#ffd23e','#fff6e3',-.05);mecha(m,[[s*.085,.155,.15,.018,.016],[s*.140,.135,.080,.026,.020],[s*.150,.100,-.03,.005,.005]],[s*.5,1,0],P.c3)}
    // crista em vela: haste na frente, haste atrás e faixas de cor
    const V0=[[.36,.07],[.30,.36],[.20,.68],[.06,.90],[-.12,.99],[-.30,.93],[-.44,.74],[-.55,.50],[-.72,.32],[-.50,.20],[-.24,.10]],fx=(f,g)=>V0.map(([z,y])=>[mix(-.05,z,f),mix(.06,y,g)]);
    lam(m,0,0,V0,.030,P.az2,P.az2);lam(m,0,0,fx(.90,.92),.040,P.az,P.az);lam(m,0,0,fx(.74,.76),.050,P.la,P.la);lam(m,0,0,fx(.54,.56),.060,P.am,P.am);lam(m,0,0,fx(.32,.34),.070,P.c,P.c);
    m.tubo([[0,.06,.38,.036],[0,.36,.31,.028],[0,.68,.205,.020],[0,.93,.05,.007]],lg?4:6,P.c3);m.tubo([[0,.10,-.18,.040],[0,.21,-.46,.026],[0,.33,-.76,.006]],lg?4:6,P.c3);
    if(!lg)for(const [z,y,r] of[[-.02,.80,.040],[-.22,.77,.034],[-.36,.58,.028],[.14,.56,.028]])for(const s of E)m.em(s*.024,y,z,o=>o.bola(.007,r,r,'#fff3cf',{det:1}))})}),wn);
 // asas de pele: q desenha os dois lados; o braço corre pela frente e um dedo comprido segura a ponta
 const q2=(l,p,c,c2)=>{l.q(p,c);l.q([...p].reverse(),c2||tom(c,.86))},bra=(u)=>.02+.07*Math.sin(u*3.1);
 for(const s of E){pc(s>0?2:4,l=>{const A=1.5375,n=lg?3:7;l.tubo([[-s*.16,0,0,.115],[s*.45,.015,.09,.095],[s*.90,.01,.075,.075],[s*A,0,.02,.068]],lg?5:8,(j,i)=>P.c);
   // propatágio (pele na frente do braço) e plagiopatágio até a perna
   const tr=u=>mix(-1.02,-.80,u)+.16*Math.sin(u*Math.PI),X=u=>s*mix(-.12,A,u);for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,c=i%2?P.me:P.me2;const y=w=>-.03*Math.sin(w*3.1);
     const m0=mix(bra(u),tr(u),.55),m1=mix(bra(v),tr(v),.55);let a=[[X(u),0,bra(u)],[X(v),0,bra(v)],[X(v),y(v),m1],[X(u),y(u),m0]],b=[[X(u),y(u),m0],[X(v),y(v),m1],[X(v),y(v)*.4,tr(v)],[X(u),y(u)*.4,tr(u)]];if(s<0){a.reverse();b.reverse()}q2(l,a.reverse(),c);q2(l,b.reverse(),tom(c,1.10),P.me3);
     if(!lg)l.tubo([[X(v),.008,bra(v)-.05,.012],[X(v),y(v)+.008,m1,.010],[X(v),y(v)*.4+.004,tr(v),.004]],3,P.c3)}
   let f=[[s*.05,.0,.10],[s*.72,.0,.24],[s*1.46,.0,.08]];if(s<0)f.reverse();l.t(...f,P.me3);l.t(...[...f].reverse(),P.me3);
   // três dedinhos com garra na dobra da asa
   for(let i=0;i<(lg?1:3);i++)l.tubo([[s*A,.02,.06,.026],[s*(A+.05+.05*i),.03,.17-.02*i,.020],[s*(A+.07+.07*i),-.03,.24-.03*i,.003]],lg?3:5,P.bi2)});
  pc(s>0?3:5,l=>{const F=2.15,n=lg?4:8,X=u=>s*F*u,lead=u=>.02-.62*u*u,tr=u=>mix(-.80,-.64,u)+.20*Math.sin(u*Math.PI);l.bola(.075,.070,.080,P.c2,{det:1});l.tubo([[0,0,.02,.060],[X(.35),.01,lead(.35),.042],[X(.70),.0,lead(.70),.028],[X(1),-.02,lead(1)-.02,.006]],lg?4:7,P.c2);
   for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,c=i>=n-2?P.az:i%2?P.me2:P.me,m0=mix(lead(u),tr(u),.5),m1=mix(lead(v),tr(v),.5),y=w=>-.025*Math.sin(w*3.1);let a=[[X(u),0,lead(u)],[X(v),0,lead(v)],[X(v),y(v),m1],[X(u),y(u),m0]],b=[[X(u),y(u),m0],[X(v),y(v),m1],[X(v),0,v===1?lead(1)-.02:tr(v)],[X(u),0,tr(u)]];if(s<0){a.reverse();b.reverse()}q2(l,a.reverse(),c);q2(l,b.reverse(),tom(c,1.10),i>=n-2?P.az2:P.me3);if(!lg&&i<n-1)l.tubo([[X(v),.006,lead(v)-.03,.010],[X(v),.002,tr(v),.004]],3,P.c3)}})}
 // pernas finas com pé de três dedos
 for(const [b,s] of[[6,1],[7,-1]])pc(b,l=>{l.tubo([[0,.04,0,.125],[0,-.16,.03,.110],[0,-.40,.08,.062],[0,-.68,.0,.040],[0,-.93,.02,.044]],lg?5:8,(j)=>j<2?P.c:P.c2);for(const [x,z] of[[-.09,.24],[0,.28],[.09,.24]]){l.tubo([[0,-.95,.0,.042],[x*.7,-.975,z*.6,.032],[x,-.985,z,.024]],lg?3:5,P.c2);l.tubo([[x,-.985,z,.022],[x*1.1,-1.02,z*1.24,.003]],lg?3:4,P.bi2)}});
 return junta(L,OF_TAP)}
class Tapejara{
 constructor(){const g=this.g=new THREE.Group(),c=this.corpo=new THREE.Group();g.add(c);this.F={comp:1.6,vel:15};this.base=1.10;c.position.y=this.base;this.f=0;this.vo=0;
  this.pesc=new THREE.Group();this.pesc.position.set(0,.12,.68);c.add(this.pesc);this.asas=[1,-1].map(s=>{const a=new THREE.Group(),b=new THREE.Group();b.position.x=s*1.5375;a.add(b);a.position.set(s*.36,.24,.18);c.add(a);return[a,b,s]});this.pn=[1,-1].map(s=>{const a=new THREE.Group();a.position.set(s*.20,-.10,-.42);c.add(a);return a});
  const A=this.asas;encarna(this,[c,this.pesc,A[0][0],A[0][1],A[1][0],A[1][1],...this.pn],geoDuplo('tapejara',geoTap),4.4,1,26,OF_TAP)}
 anima(dt,v){const no=this.no||0;this.vo+=(no-this.vo)*(1-Math.exp(-dt*6));const w=this.vo;this.plana=(this.plana||0)+dt;const bate=v<6||this.sobe>.4||this.plana%5<2.0?1:.16;this.bt=(this.bt||1)+(bate-(this.bt||1))*(1-Math.exp(-dt*3));this.f+=dt*(w>.3?mix(3.6,6.6,this.bt):v>.1?6:1.4);const s=Math.sin(this.f),anda=v>.1&&w<.5?1:0;
  this.corpo.position.y=this.base-s*.17*w*this.bt+(anda?Math.abs(s)*.05:0);this.corpo.rotation.x=mix(-.10,0,w);
  // no chão ele anda de quatro, apoiado na dobra da asa com a ponta recolhida para cima; no ar abre tudo
  for(const [a,b,k] of this.asas){const pa=anda*Math.sin(this.f+(k>0?0:Math.PI));a.rotation.order='YZX';b.rotation.order='YZX';a.rotation.x=0;a.rotation.y=k*mix(-.22+pa*k*.30,.05,w);a.rotation.z=k*mix(-1.16,s*.50*this.bt+.10,w);b.rotation.y=k*mix(.10,.10,w);b.rotation.z=k*mix(2.72,Math.sin(this.f-.9)*.46*this.bt+.02,w);a.scale.set(mix(.84,1,w),1,mix(.42,1,w));b.scale.set(mix(.62,1,w),1,mix(.80,1,w))}
  this.pn.forEach((a,i)=>a.rotation.x=mix(anda*Math.sin(this.f+(i?0:Math.PI))*.55+.05,1.30,w));this.pesc.rotation.x=mix(.10+Math.sin(this.f*.6)*.05,.20+s*.05*this.bt,w)}
}
// ---------- Jipe aberto (desenho próprio): viatura do Policial e churrasqueira ambulante do Churrasqueiro ----------
// roda de lama: pneu com sulcos, aro e porcas. eixo em x
function rodaCarro(l,R,W,aroC,lg){const n=lg?10:16,PN='#1e2023',P2='#33373c',f=(x,r,g=0)=>Array.from({length:n},(_,i)=>{const a=(i+g)/n*TAU2;return[x,Math.cos(a)*r,Math.sin(a)*r]}),K=[[-W*.5,R*.60],[-W*.5,R*.86],[-W*.38,R*.97],[-W*.02,R],[W*.02,R],[W*.38,R*.97],[W*.5,R*.86],[W*.5,R*.60]],L=K.map(([x,r])=>f(x,r));for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;l.q([L[j][i],L[j][k],L[j+1][k],L[j+1][i]],j===0||j===6?PN:(i+j)%2?PN:P2)}
 if(!lg)for(let i=0;i<n;i++)for(const s of[1,-1]){const a=(i+(s>0?.25:.75))/n*TAU2;l.em(s*W*.26,Math.cos(a)*R*.985,Math.sin(a)*R*.985,k=>k.caixa(W*.46,R*.075,R*.17,'#2b2e33',{ax:.85,az:.7}),a,0,0)}
 for(const s of[1,-1])l.em(s*W*.36,0,0,k=>{k.em(0,0,0,m=>m.torno([[R*.62,-.004],[R*.60,W*.13],[R*.52,W*.10],[R*.44,W*.0],[R*.20,W*.03],[R*.17,W*.14],[R*.10,W*.15]],lg?8:14,(j,i)=>j===0||j===1?tom(aroC,1.15):j===3&&i%2?tom(aroC,.62):aroC),0,0,-s*DP);if(!lg)for(let i=0;i<5;i++){const a=i/5*TAU2;k.em(s*W*.06,Math.cos(a)*R*.29,Math.sin(a)*R*.29,m=>m.caixa(W*.08,R*.07,R*.07,'#e9edf0'))}})}
function geoJipe(pol,longe){const lg=longe?1:0,L=[],E=[1,-1],l=new LP(5),Z='#1c1e22',cz='#4d545d',cr='#d5dbe1',c1=pol?'#f6f4ee':'#d43f32',c2=pol?'#262b31':'#a32b23',am='#ffcb3e',ch=lg?0:.02;l.varia(.02);
 const cx=(x,y,z,w,h,d,c,o)=>l.em(x,y,z,k=>k.caixa(w,h,d,c,{ch:Math.min(w,h,d)<.10?0:ch,...(o&&(o.ch<.013)?{...o,ch:0}:o)})),TB=(P,c,n=6)=>l.tubo(P,lg?4:n,c);
 // chassi, assoalho e eixos
 for(const s of E)cx(s*.42,.38,0,.12,.13,3.46,Z);cx(0,.50,-.02,1.62,.08,3.3,cz);TB([[-.92,.42,1.12,.055],[.92,.42,1.12,.055]],Z);TB([[-.92,.42,-1.12,.055],[.92,.42,-1.12,.055]],Z);l.em(0,.42,-1.12,k=>k.bola(.14,.13,.13,Z,{det:1})).em(0,.42,1.12,k=>k.bola(.13,.12,.12,Z,{det:1}));
 // laterais com vão de porta em curva
 for(const s of E){const P=[[-1.84,.54],[-1.84,1.12],[-.42,1.12],[-.34,1.06],[-.26,.86],[-.14,.74],[.40,.74],[.54,.80],[.62,1.02],[.66,1.14],[.80,1.18],[.80,.54],[1.0,.54]].slice(0,12);l.em(s*.90,0,0,k=>k.placa(area(P)>0?P:[...P].reverse(),.09,c1,{ch:lg?0:.014,lado:tom(c1,.90)}),0,-DP,0);
   // faixa colorida e friso
   const F=[[-1.80,.80],[-1.80,.90],[-.32,.90],[-.26,.80]];l.em(s*.947,0,0,k=>k.placa(area(F)>0?F:[...F].reverse(),.010,pol?c2:am),0,-DP,0);if(pol){const G=[[-1.80,.92],[-1.80,.95],[-.35,.95],[-.34,.92]];l.em(s*.948,0,0,k=>k.placa(area(G)>0?G:[...G].reverse(),.010,am),0,-DP,0)}
   // estribo e corrimão
   TB([[s*.99,.44,-.66,.042],[s*1.03,.42,-.60,.045],[s*1.03,.42,.60,.045],[s*.99,.44,.66,.042]],Z);if(!lg)for(let i=0;i<5;i++)cx(s*1.03,.455,-.42+i*.21,.075,.012,.10,cz,{ch:.004});cx(s*.90,1.115,-1.13,.12,.045,1.42,Z);
   if(!lg)cx(s*.955,.97,-.52,.03,.035,.14,Z,{ch:.008})}
 cx(0,.54,-1.84,1.80,.58,.09,c1);cx(0,.80,-1.888,1.72,.10,.012,pol?c2:am,{ch:0});
 // capô com caimento, vincos e fechos
 {const S=[[.72,.70,1.17,1.19],[1.10,.69,1.16,1.185],[1.50,.66,1.13,1.155],[1.72,.62,1.05,1.08],[1.78,.60,.98,1.0]];tecePe(l,(lg?[S[0],S[2],S[4]]:S).map(([z,w,h0,h1])=>[[w,.52,z],[w+.012,.92,z],[w,h0-.05,z],[w-.07,h0,z],[w*.36,h1,z],[-w*.36,h1,z],[-w+.07,h0,z],[-w,h0-.05,z],[-w-.012,.92,z],[-w,.52,z]]),(j,i)=>i===4?(pol?c2:am):i===3||i===5?c1:i===0||i===8?(pol?c2:tom(c1,.92)):i===9?Z:tom(c1,.96));
  if(!lg){for(const s of E){l.em(s*.688,.98,1.42,k=>k.caixa(.022,.07,.05,Z));for(let i=0;i<4;i++)l.em(s*(.690-i*.004),.72+i*.052,1.05,k=>k.caixa(.018,.020,.30,Z))}cx(0,1.17,1.18,.24,.035,.18,Z,{ch:.012,az:.7})}}
 // grade própria: sete réguas deitadas em leque, faróis redondos e setas
 cx(0,.60,1.775,1.18,.40,.035,Z,{ch:.012});for(let i=0;i<(lg?2:4);i++)cx(0,.645+i*(lg?.16:.082),1.800,.62-.05*Math.abs(i-1.5),.036,.022,pol?cr:am,{ch:.008});
 for(const s of E){l.em(s*.445,.80,1.80,k=>k.em(0,0,0,m=>m.torno([[.155,-.04],[.165,.0],[.160,.035],[.135,.045],[.128,.030]],lg?8:14,(j)=>j>2?cr:cr),DP).em(0,0,.028,m=>m.em(0,0,0,q=>q.torno([[.130,0],[.100,.024],[.05,.036]],lg?8:14,(j,i)=>j?'#fffbe6':i%2?'#fff3b0':'#fff8d0'),DP)));l.em(s*.70,.74,1.77,k=>k.caixa(.075,.055,.05,'#ff9d2e',{ch:.010}))}
 // para-choques, guincho e ganchos
 cx(0,.40,1.90,1.96,.15,.15,Z,{ch:lg?0:.035});for(const s of E){TB([[s*.52,.53,1.93,.030],[s*.50,.70,1.95,.030],[s*.44,.76,1.95,.030]],Z);if(!lg)l.em(s*.72,.46,1.985,k=>k.torno([[.030,-.02],[.034,0],[.030,.02]],7,am),DP)}TB([[-.45,.76,1.95,.030],[.45,.76,1.95,.030]],Z);if(!lg){TB([[-.17,.60,1.93,.062],[.17,.60,1.93,.062]],cr,8);for(const s of E)TB([[s*.17,.60,1.93,.090],[s*.215,.60,1.93,.090]],cz,8);l.tubo([[.05,.60,2.0,.010],[.05,.56,2.03,.010],[.03,.50,2.02,.012],[.055,.47,2.0,.010]],4,'#c8322a')}cx(0,.40,-1.92,1.90,.13,.12,Z,{ch:lg?0:.03});
 // para-lamas largos e arredondados
 for(const s of E)for(const z of[1.12,-1.12]){const n=lg?5:9,P=[],q=[];for(let i=0;i<=n;i++){const a=mix(.06,Math.PI-.06,i/n),c=Math.cos(a),b=Math.sin(a);P.push([z+c*.60,.44+b*.56]);q.push([z+c*.53,.44+b*.49])}for(let i=0;i<n;i++){const A=P[i],B=P[i+1],a=q[i],b=q[i+1],x0=s*.80,x1=s*1.17,F=(p,c)=>l.q(s>0?p:p.reverse(),c);F([[x0,A[1],A[0]],[x1,A[1]-.015,A[0]],[x1,B[1]-.015,B[0]],[x0,B[1],B[0]]].reverse(),'#2a2d32');F([[x1,A[1]-.015,A[0]],[x1,a[1],a[0]],[x1,b[1],b[0]],[x1,B[1]-.015,B[0]]].reverse(),Z);F([[x0,a[1],a[0]],[x1,a[1],a[0]],[x1,b[1],b[0]],[x0,b[1],b[0]]],'#121316')}for(const [A,a] of[[P[0],q[0]],[P[n],q[n]]]){const p=[[s*.80,A[1],A[0]],[s*1.17,A[1]-.015,A[0]],[s*1.17,a[1],a[0]],[s*.80,a[1],a[0]]];l.q(p,Z).q([...p].reverse(),Z)}}
 // painel, para-brisa, espelhos e volante
 cx(0,1.02,.70,1.66,.22,.17,Z,{ch:lg?0:.035,az:.7,dz:.02});if(!lg)for(const [x,r] of[[.36,.055],[.24,.034],[.48,.034]])l.em(x,1.14,.612,k=>k.torno([[r,-.01],[r,.008],[r*.8,.012]],10,(j)=>j?'#f6f2e4':cr,{topo:'#f6f2e4'}),-DP);
 {const y0=1.20,y1=1.86,z0=.76,z1=.62;for(const x of[-.80,0,.80])TB([[x,y0,z0,x?.036:.022],[x*.96,y1,z1,x?.036:.022]],Z);TB([[-.80,y0,z0,.034],[.80,y0,z0,.034]],Z);TB([[-.77,y1,z1,.038],[.77,y1,z1,.038]],Z);
  // vidro só nos cantos, para não esconder a vista
  for(const s of E){const p=(u,v)=>[s*mix(.04,.77,u),mix(y0+.02,y1-.02,v),mix(z0,z1,v)];for(const q of[[p(.60,0),p(1,0),p(1,.62)],[p(.80,1),p(1,.80),p(1,1)]]){l.t(...q,'#cfeaf4');l.t(...[...q].reverse(),'#b9dcea')}}
  for(const s of E){TB([[s*.90,1.12,.70,.016],[s*1.05,1.30,.68,.016]],Z,4);l.em(s*1.09,1.28,.68,k=>k.caixa(.18,.15,.05,Z,{ch:.016}).em(0,.02,-.028,m=>m.caixa(.145,.11,.008,'#cfeaf4')))}}
 l.em(.36,1.31,.36,k=>{const n=lg?8:14,P=Array.from({length:n+1},(_,i)=>{const a=i/n*TAU2;return[Math.cos(a)*.195,Math.sin(a)*.195,0,.022]});k.tubo(P,lg?4:6,Z,{tampa:false});for(const a of[DP,DP+2.1,DP-2.1])k.tubo([[0,0,.0,.018],[Math.cos(a)*.18,Math.sin(a)*.18,0,.014]],4,cz);k.em(0,0,0,m=>m.bola(.045,.045,.025,am,{det:1})).tubo([[0,0,0,.024],[0,-.02,.32,.024]],5,Z)},-.42);TB([[0,.56,.34,.018],[.0,.80,.24,.014]],Z,5);l.em(0,.82,.23,k=>k.bola(.036,.036,.036,am,{det:1}));
 // bancos estofados com gomos
 for(const x of[-.38,.38]){const co='#8a5a36',c3='#6b4126';cx(x,.58,-.24,.46,.14,.50,c3,{ch:lg?0:.04});if(!lg)for(let i=0;i<3;i++)cx(x,.70,-.40+i*.16,.42,.045,.145,co,{ch:.018});l.em(x,.70,-.50,k=>{k.caixa(.46,.62,.13,c3,{ch:lg?0:.045,ax:.86});if(!lg)for(let i=0;i<3;i++)k.em((i-1)*.125,.06,.055,m=>m.caixa(.115,.48,.045,co,{ch:.018,ax:.88}));k.em(0,.64,.0,m=>m.caixa(.24,.15,.10,co,{ch:lg?0:.035}))},-.16)}
 // santantônio
 for(const s of E){TB([[s*.80,1.12,-.76,.045],[s*.80,1.96,-.78,.045],[s*.74,2.05,-.78,.045]],Z);TB([[s*.76,2.0,-.79,.038],[s*.80,1.60,-1.30,.038],[s*.80,1.14,-1.62,.038]],Z)}TB([[-.75,2.05,-.78,.045],[.75,2.05,-.78,.045]],Z);TB([[-.78,1.55,-.77,.030],[.78,1.55,-.77,.030]],Z);
 // estepe, lanternas, placa e antena
 l.em(0,.96,-1.99,k=>rodaCarro(k,.37,.20,pol?cr:am,1),0,DP);for(const s of E){l.em(s*.80,.98,-1.89,k=>k.caixa(.11,.17,.05,'#ff3b2f',{ch:.014}));l.em(s*.80,.90,-1.89,k=>k.caixa(.11,.07,.05,'#ffe9c0',{ch:.012}))}
 if(pol){// giroflex, holofote, rádio, emblema de estrela
   cx(0,2.09,-.78,1.30,.045,.19,Z);for(const s of E){l.em(s*.36,2.13,-.78,k=>k.caixa(.52,.13,.17,s>0?'#3a86ff':'#ff4438',{ch:lg?0:.04,ax:.92,az:.7,topo:s>0?'#8fc0ff':'#ff9a8e'}))}cx(0,2.13,-.78,.17,.10,.15,cr);TB([[-.86,1.14,-1.60,.012],[-.88,2.55,-1.78,.004]],Z,4);
   for(const s of E)l.em(s*.955,.0,0,k=>{const q=(P,c,t)=>k.placa((m=>area(m)>0?m:[...m].reverse())(P),t,c);q(roda(.135,10,DP,.060).map(([x,y])=>[x-.86,y+1.0]),am,.012);q(roda(.050,8).map(([x,y])=>[x-.86,y+1.0]),c2,.018)},0,-DP,0);l.em(0,1.20,1.36,k=>k.placa(roda(.17,10,DP,.075),.012,am).em(0,0,.005,m=>m.placa(roda(.06,8),.014,c2)),-DP+.05);
   cx(0,.56,-1.32,1.30,.34,.62,'#363c43');if(!lg){cx(0,.90,-1.32,1.34,.05,.66,Z);for(const s of E)cx(s*.40,.80,-1.0,.10,.08,.03,cr,{ch:.01});for(const s of E)l.em(s*.55,1.20,-1.45,k=>k.torno([[.115,0],[.115,.02],[.078,.025],[.052,.10],[.034,.16],[.012,.26]],8,(j)=>j===3?'#ffffff':'#ff8a2a'))}
   l.em(.80,1.24,.74,k=>k.em(0,0,0,m=>m.torno([[.05,-.06],[.075,.0],[.07,.05]],9,(j)=>j?cr:Z,{topo:'#fff8d0'}),DP))}
 else{// churrasqueira acesa na caçamba: cuba, brasa, grelha, espetos, chaminé
   l.em(0,.56,-1.32,k=>{const w=.66,d=.32,h=.62,t=.05;for(const s of E){k.em(s*w,0,0,m=>m.caixa(t,h,d*2+t,'#363c43',{ch:.012})).em(0,0,s*d,m=>m.caixa(w*2,h,t,'#2e3339',{ch:.012}))}k.em(0,0,0,m=>m.caixa(w*2,.30,d*2,'#1c1a19'));
     for(let j=0;j<(lg?2:3);j++)for(let i=0;i<(lg?5:9);i++){const x=mix(-w+.10,w-.10,(i+.5*(j%2))/(lg?4.5:8.5)),z=mix(-d+.09,d-.09,j/(lg?1:2)),q=(i*3+j)%3;k.em(x,.33+.02*(i%2),z,m=>m.bola(.085,.06,.085,(X,Y)=>q===0?(Y>.1?'#ffcf5a':'#ff8a2a'):q===1?(Y>.3?'#ff7a26':'#d8451c'):Y>.4?'#e8551c':'#2a2422',{det:0,amassa:.15}))}
     if(!lg){for(let i=0;i<9;i++){const x=mix(-w+.06,w-.06,i/8);k.tubo([[x,.56,-d,.008],[x,.56,d,.008]],3,'#aab4bd')}for(let i=0;i<4;i++){const x=(i-1.5)*.10;k.em(x+.0,.36,(i%2-.5)*.2,m=>m.torno([[.035,0],[.045,.05],[.022,.13],[.001,.20]],5,(j)=>j>1?'#ffe08a':j?'#ffb02e':'#ff7a26'))}}
     const C=['#a4482e','#c9573a','#8d3622','#a4482e'];for(let i=0;i<4;i++){const x=(i-1.5)*.32;k.tubo([[x,.655,-d-.16,.012],[x,.655,d+.12,.012]],lg?3:5,cr);k.tubo([[x,.655,-d-.30,.020],[x,.655,-d-.14,.020]],lg?3:5,'#8a5530');for(let q=0;q<(lg?2:4);q++)k.em(x,.665,-d*.72+q*(lg?.30:.155),m=>m.bola(.072,.055,.066,(X,Y,Zz)=>i%2&&q%2?(Y>0?'#f0c060':'#c98a34'):Y>.35?tom(C[i],1.22):Math.abs(X)<.3&&Y<0?tom(C[i],.62):C[i],{det:0,amassa:.06}))}});
   // toldo com franja listrada em cima do santantônio e chaminé
   const n=lg?6:10;for(let i=0;i<n;i++){const x=mix(-.86,.86,i/n),X=mix(-.86,.86,(i+1)/n),c=i%2?'#fbf4e4':'#ffcb3e',A=[x,2.12,-.72],B=[X,2.12,-.72],D=[X,2.03,-1.42],Fz=[x,2.03,-1.42];l.q([A,B,D,Fz].map(p=>p),c).q([A,B,D,Fz].reverse(),tom(c,.8));for(const [z,y,dz] of[[-.72,2.12,1],[-1.42,2.03,-1]]){const m=(x+X)/2,P=[[x,y,z],[x,y-.10,z+dz*.01],[m,y-.145,z+dz*.012],[X,y-.10,z+dz*.01],[X,y,z]];l.q(P,c).q([...P].reverse(),tom(c,.85))}}for(const s of E)TB([[s*.82,1.14,-1.42,.020],[s*.84,2.03,-1.42,.020]],cz,5);TB([[.62,1.18,-1.62,.055],[.66,1.60,-1.66,.055],[.66,1.76,-1.66,.060]],cz,7);l.em(.66,1.78,-1.66,k=>k.torno([[.09,.03],[.10,.045],[.01,.10]],8,Z));
   if(!lg){l.em(-.70,1.12,-1.62,k=>k.torno([[.07,0],[.075,.02],[.07,.16],[.05,.19]],8,(j,i)=>j===1?'#c8322a':'#fbf4e4'));l.em(0,1.20,1.36,k=>k.placa([[-.05,-.12],[.05,-.12],[.06,.0],[.10,.04],[.10,.13],[-.10,.13],[-.10,.04],[-.06,.0]],.010,'#fbf4e4'),-DP+.05)}}
 L.push([l.malha({ao:.45,aoT:.06}),0]);const w=new LP(3);w.varia(.02);rodaCarro(w,.42,.27,pol?cr:am,lg);const wg=w.malha({ao:.35,aoT:.03});for(let i=1;i<5;i++)L.push([wg,i]);return junta(L,OF_JIPE)}
const OF_JIPE=[[0,0,0],[.98,.42,1.12],[-.98,.42,1.12],[.98,.42,-1.12],[-.98,.42,-1.12]];
class Jipe{
 constructor(pol){const g=this.g=new THREE.Group(),c=this.corpo=new THREE.Group();g.add(c);this.F={comp:2.6,vel:16};this.base=0;this.pol=pol;
  this.rod=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([s,f])=>{const e=new THREE.Group(),m=new THREE.Group();e.add(m);e.position.set(s*.98,.42,f*1.12);g.add(e);return[e,m,f]});this.dir=0;this.f=0;const id=pol?'jipeP':'jipeC';encarna(this,[c,...this.rod.map(r=>r[1])],geoDuplo(id,(i,lg)=>geoJipe(pol,lg)),3,1,30,OF_JIPE)}
 anima(dt,v){this.f+=dt;for(const [e,m,f] of this.rod){m.rotation.x+=v/.42*dt;if(f>0)e.rotation.y=this.dir}this.corpo.position.y=v>.2?Math.sin(this.f*17)*.012:Math.sin(this.f*30)*.003}
}
class MotoMonta{constructor(){const m=this.m=Moto.nova();this.g=new THREE.Group();this.corpo=new THREE.Group();this.g.add(m.g);this.F={comp:1.2,vel:17};this.base=0}anima(dt,v){const r=v/.30*dt;this.m.ra.rotation.x+=r;this.m.rb.rotation.x+=r}}
// caçuás de palha dos dois lados do jegue, com frutas e verduras
let _cc=null;const geoCacua=()=>{if(_cc)return _cc;const l=new LP(4);l.varia(.04);for(const s of[1,-1])l.em(s*.385,-.345,-.055,k=>{const K=[[.110,0],[.128,.02],[.140,.13],[.150,.25],[.158,.30],[.158,.325],[.140,.325],[.130,.27]];k.torno(K,12,(j,i)=>j>3?'#a57f3a':(i+j)%2?'#dcb868':'#c49a4c',{ex:.78,ez:1.45,topo:'#6b4f24'});const F=[[0,.0,'#ff8a2a'],[.05,.09,'#d8322a'],[-.05,.08,'#ffc93c'],[.03,-.10,'#ff8a2a'],[-.04,-.09,'#7cc04a'],[0,.16,'#7cc04a'],[.0,-.17,'#ffc93c']];for(const [x,z,c] of F)k.em(x,.315,z,m=>m.bola(.050,.048,.050,(X,Y)=>Y>.5?tom(c,1.12):c,{det:1}));for(let i=0;i<3;i++)mecha(k,[[-.02+i*.02,.32,.06-i*.08,.014,.006],[.0+i*.03,.42,.08-i*.09,.026,.008],[.04+i*.03,.47,.10-i*.10,.002,.002]],[1,0,.3],i%2?'#4f9a3c':'#6cbd48')});l.tubo([[-.36,-.03,-.055,.012],[-.20,.125,-.055,.012],[.20,.125,-.055,.012],[.36,-.03,-.055,.012]],4,'#8a5530');return _cc=l.malha({ao:.45,aoT:.03})};
const Montaria={
 tipo:c=>MONTA_CLASSE[c]||'mangalarga',de:c=>MONTARIAS[Montaria.tipo(c)],
 nova(classe){const t=Montaria.tipo(classe),c=t==='tapejara'?new Tapejara():t==='jipe'?new Jipe(classe==='policial'):t==='moto'?new MotoMonta():novoBicho(t);
  if(t==='jegue')c.corpo.add(new THREE.Mesh(geoCacua(),MATV));
  c.M=MONTARIAS[t];c.tipo=t;c.rol=0;c.inc=0;c.nivel=0;c.alt=0;return c},
 // pose de quem está em cima. h.monta = {M,inc,rol}
 pose(h,p,t){const c=h.monta,M=c.M,atk=h.golpeM>0;if(M.pose==='moto'){sample('motoS',.5,p,false);rotUp(p,0,.10+(h.galope?.16:0));fixLen(p);Moto.senta(p)}
  else if(M.pose==='carro'){for(const [a,k,n,o,s] of PES){p[k*3]=p[a*3]+s*.05;p[k*3+1]=p[1]+.18;p[k*3+2]=p[2]+.40;p[o*3]=p[n*3]=p[0]+s*.13;p[o*3+1]=p[1]-.28;p[o*3+2]=p[2]+.80;ik(p,a,k,n,o,.44,.43,p[0]+s*.13,p[1]-.22,p[2]+.68,1);p[o*3]=p[n*3];p[o*3+1]=p[n*3+1]+.07;p[o*3+2]=p[n*3+2]+.15}rotUp(p,0,-.10);const g=c.dir||0;for(const [a,b,e,q,s] of EIXOS)ik(p,a,b,e,q,.29,.26,p[0]+s*.17*Math.cos(g*1.6),p[1]+.40+s*.17*Math.sin(g*1.6),p[2]+.47,1)}
  const hy=p[1];if(atk&&M.pose){const u=1-h.golpeM/.5;ik(p,5,7,9,11,.29,.26,p[0]-.55+.3*Math.sin(u*3),hy+mix(.75,.05,smooth(u)),p[2]+mix(-.1,.4,smooth(u)),1)}
  h.mHy=hy;const lx=(M.lx||0)-(M.pose==='carro'?p[0]:0),lz=(M.sz||0)-(M.pose==='carro'?p[2]:0);
  // o corpo inclina junto com a montaria, girando em volta do chão
  const y0=hy-M.sel,ci=Math.cos(c.inc),si=Math.sin(c.inc),cr=Math.cos(c.rol),sr=Math.sin(c.rol);for(let k=0;k<60;k+=3){const x=p[k]+lx,y=p[k+1]-y0,z=p[k+2]+lz,X=x*cr-y*sr,Y=x*sr+y*cr;p[k]=X;p[k+1]=y0+Y*ci-z*si;p[k+2]=Y*si+z*ci}}
};
{const s0=som;som=function(t,v=1){if(!AC||mudo)return;const n=AC.currentTime,O=(tp,f,d,g,q=0)=>{const o=AC.createOscillator(),G=AC.createGain();o.type=tp;o.frequency.setValueAtTime(f[0],n+q);for(let i=1;i<f.length;i++)o.frequency.linearRampToValueAtTime(f[i],n+q+d*i/(f.length-1));G.gain.setValueAtTime(.001,n+q);G.gain.linearRampToValueAtTime(g*v,n+q+.02);G.gain.exponentialRampToValueAtTime(.001,n+q+d);o.connect(G).connect(AC.destination);o.start(n+q);o.stop(n+q+d)};
  if(t==='zurro'){for(const q of[0,.42]){O('sawtooth',[520,760,700],.18,.10,q);O('sawtooth',[260,210],.20,.13,q+.19)}return}
  if(t==='grasno'){O('sawtooth',[900,1500,700],.42,.10);O('square',[450,760,340],.42,.05);O('sawtooth',[850,1350,600],.36,.08,.48);return}
  if(t==='buzina'){O('square',[520,520],.12,.07);O('square',[520,520],.16,.07,.17);return}if(t==='buzina2'){for(const q of[0,.24]){O('square',[349,349],.18,.07,q);O('square',[440,440],.18,.06,q)}return}
  s0(t,v)}}
Object.assign(PZ,{OF_TAP,geoTap,rodaCarro,geoJipe,OF_JIPE,_cc,geoCacua});
return{MONTARIAS,MONTA_CLASSE,Tapejara,Jipe,MotoMonta,Montaria}})();
