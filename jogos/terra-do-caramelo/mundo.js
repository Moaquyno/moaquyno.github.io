// Mapa aberto inspirado no Brasil em low poly: relevo contínuo de facetas, biomas, rios, plantas, beiras de estrada e colisões
// mapa ampliado: a varanda fica igual e tudo em volta se afasta
const EX=(x,z)=>{const dz=z-20,d=Math.hypot(x,dz);if(d<62)return[x,z];const k=(62+(d-62)*1.60)/d;return[Math.round(x*k),Math.round(20+dz*k)]};
const TAM=1120,MEIO=TAM/2,CEL=4,NV=TAM/CEL+1,AGUA=0;
const BIOMAS=[
 {id:'varanda',nome:'Varanda Tropical',cor:'#e9e2d0',chao:['#8fae4e','#7d9c42'],neb:'#cfe6f3',x:0,z:20},
 {id:'mata',nome:'Mata Atlântica-Amazônica',cor:'#2f7a3b',chao:['#47602a','#5b4a2c'],neb:'#b9d3bd',x:-70,z:-190},
 {id:'sertao',nome:'Sertão do Cerrado',cor:'#d98d45',chao:['#c98a4c','#b3723a'],neb:'#f0dcb8',x:205,z:-165},
 {id:'planicie',nome:'Planície das Vaquinhas',cor:'#9cc34a',chao:['#86a83c','#9db950'],neb:'#d6e8f0',x:200,z:75},
 {id:'praia',nome:'Praia do Sossego',cor:'#f2d79a',chao:['#ecd9a8','#e0c78f'],neb:'#cfeaf5',x:40,z:262},
 {id:'pinheiros',nome:'Pinheiros e Pantanal',cor:'#4f8a78',chao:['#6d7a3a','#7c6a3e'],neb:'#c6d8d8',x:-215,z:75}];
for(const b of BIOMAS)[b.x,b.z]=EX(b.x,b.z);
BIOMAS.push({id:'recife',nome:'Recife dos Corais',cor:'#35c6c0',chao:['#f0dca6','#e6c98c'],neb:'#bfeef0',x:0,z:500});
// sorteio fixo por posição (0 a 1): sempre igual no mesmo ponto
const hs=(x,z)=>{let n=(Math.imul(x|0,374761393)+Math.imul(z|0,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const Mundo=(()=>{
  let seed=20261;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const PN=256,perm=new Float32Array(PN*PN).map(()=>R());
  const ns=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),a=smooth(x-X),b=smooth(y-Y),q=(i,j)=>perm[((j&255)<<8)|(i&255)];return mix(mix(q(X,Y),q(X+1,Y),a),mix(q(X,Y+1),q(X+1,Y+1),a),b)};
  const fb=(x,y)=>ns(x,y)*.55+ns(x*2.1+7,y*2.1+3)*.28+ns(x*4.3+1,y*4.3+9)*.17;
  const [_px,_pz]=EX(-232,128),PANT={x:_px,z:_pz,r:112},[PX,PZ0]=EX(-172,33);
  const RIO=[[-30,-318],[-62,-250],[-128,-196],[-120,-120],[-158,-62],[-150,0],[-190,60],[-232,128],[-238,200],[-222,262],[-232,330]].map(p=>EX(...p));
  const ESTR=[[[0,-8],[-22,-70],[-60,-130],[-72,-190],[-40,-245]],[[24,10],[80,-30],[130,-95],[205,-150],[235,-205]],[[26,24],[95,40],[160,62],[205,80],[250,110]],[[4,46],[10,110],[24,180],[40,238]],[[-24,24],[-90,40],[-128,44],[-170,30],[-215,45],[-250,60]],[[205,-150],[222,-60],[205,80]],[[40,238],[120,222],[190,160],[205,80]]].map(L=>L.map(p=>EX(...p)));{// a estrada cruza a ponte em linha reta
 const L=ESTR[4],i=L.findIndex(p=>p[0]<PX+8);L.splice(i,Math.abs(L[i][0]-PX)<14?1:0,[PX+26,PZ0-1],[PX-26,PZ0-1])}
  const dSeg=(x,z,L)=>{let m=1e9;for(let i=0;i<L.length-1;i++){const [ax,az]=L[i],[bx,bz]=L[i+1],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1),d=Math.hypot(x-ax-dx*t,z-az-dz*t);if(d<m)m=d}return m};
  // pesos dos biomas (fronteiras onduladas)
  const W=new Float32Array(7);let CF=null; // CF: relevo e biomas do outro mapa, quando é ele que está montado
  // Recife: quanto cada ponto do mar pertence a ele, e o desenho do fundo
  const PISC=[95,508,25],BURACO=[-112,512,17],VILAREC=[0,494,22];
  function recife(x,z){if(CF||z<440)return 0;const n=(fb(x*.03+11,z*.03+4)-.5)*26;return smooth((z+n-452)/18)*smooth((242-Math.abs(x)+n)/26)}
  function fundoRec(x,z){let h=-5.6-smooth((z-532)/20)*7+smooth((fb(x*.042+31,z*.042+9)-.47)*7)*3.7+(fb(x*.13,z*.13)-.5)*1.6;
    {const d=Math.hypot(x-VILAREC[0],z-VILAREC[1]);h=mix(-2.9+(fb(x*.1,z*.1)-.5)*.8,h,smooth((d-VILAREC[2]*.8)/12))}
    {const d=Math.hypot(x-PISC[0],z-PISC[1])+(fb(x*.09,z*.09)-.5)*7,r=PISC[2];if(d<r+9)h=mix(d<r-6?-3.4:mix(-3.4,-.42,smooth((d-r+6)/4.5)),h,smooth((d-r-1.5)/7))}
    {const d=Math.hypot(x-BURACO[0],z-BURACO[1])+(fb(x*.1,z*.1)-.5)*4;if(d<BURACO[2]+9)h=mix(-14.2,Math.max(h,-3.6),smooth((d-BURACO[2]+5)/6))}
    return h}
  function pesos0(x,z){if(CF)return CF.pesos(x,z,W);const w=pesosB(x,z),r=recife(x,z);if(r>0)for(let i=0;i<6;i++)w[i]*=1-r;w[6]=r;return w}
  function pesosB(x,z){W[6]=0;const n1=(fb(x*.012+40,z*.012)-.5)*90,n2=(fb(x*.012,z*.012+70)-.5)*90,X=x+n1,Z=z+n2;let s=0;
    for(let i=0;i<6;i++){const b=BIOMAS[i];let d=Math.hypot(X-b.x,Z-b.z);if(i===0)d=Math.hypot(x-b.x,z-b.z)*1.9+(n1*.12);if(i===4)d=Math.max(0,328-z+n2*.35)*1.2;W[i]=Math.exp(-d/15);s+=W[i]}
    if(s<1e-20){let k=1,m=1e9;for(let i=1;i<6;i++){const d=Math.hypot(X-BIOMAS[i].x,Z-BIOMAS[i].z);if(d<m){m=d;k=i}}W.fill(0);W[k]=1;return W}for(let i=0;i<6;i++)W[i]/=s;return W}
  // depois de gerado, os pesos saem da grade de 4 m (bem mais rápido)
  const WG=new Float32Array(NV*NV*7);let pronto=false;
  function pesos(x,z){if(!pronto)return pesos0(x,z);const u=clamp((x+MEIO)/CEL,0,NV-1.001),v=clamp((z+MEIO)/CEL,0,NV-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=(j*NV+i)*7,q=k+NV*7,c0=(1-a)*(1-b),c1=a*(1-b),c2=(1-a)*b,c3=a*b;for(let n=0;n<7;n++)W[n]=WG[k+n]*c0+WG[k+7+n]*c1+WG[q+n]*c2+WG[q+7+n]*c3;return W}
  const ILHAS=[[262,428,30,2.6],[-60,440,16,2],[70,452,12,1.6],[-300,430,20,2.4]];
  const PLANOS=[]; // áreas aplainadas: [x,z,r,altura]
  // relevo bruto, ainda liso (as estradas entram na grade fina)
  function alt0(x,z){if(CF){CF.pesos(x,z,W);return CF.alt(x,z,W)}const w=pesosB(x,z);let h=0;
    h+=w[0]*5.2;h+=w[1]*(6+fb(x*.018,z*.018)*13-3);h+=w[2]*(5.5+fb(x*.015+9,z*.015)*6+smooth((fb(x*.021+33,z*.021+5)-.60)*16)*13);
    h+=w[3]*(4.4+fb(x*.012+3,z*.012+8)*4);h+=w[4]*(mix(4.2,-3.4,smooth((z-326)/70))-smooth((z-370)/62)*9+fb(x*.05,z*.05)*(.7+smooth((z-368)/50)*4.5));
    let hp=5+fb(x*.017+60,z*.017)*13;const dp=Math.hypot(x-PANT.x,z-PANT.z);hp=mix(-.95+fb(x*.075,z*.075)*2.5,hp,smooth((dp-PANT.r*.72)/(PANT.r*.5)));h+=w[5]*hp;
    if(z<330||x<-270){const dr=dSeg(x,z,RIO)+(fb(x*.05,z*.05)-.5)*5;h=mix(-2.6,h,smooth((dr-5.5)/14))}
    const rc=recife(x,z);if(rc>0){h=mix(h,fundoRec(x,z),rc);for(let i=0;i<6;i++)w[i]*=1-rc;w[6]=rc}
    for(const [ix,iz,ir,ih] of ILHAS){const di=Math.hypot(x-ix,z-iz)+(fb(x*.04,z*.04)-.5)*16;if(di<ir*2.4)h=mix(Math.max(h,ih+fb(x*.06,z*.06)*1.6),h,smooth((di-ir*.72)/(ir*.95)))}
    const e=Math.max(Math.abs(x)-452,-z-452,0);if(e>0){const k=fb(x*.03+20,z*.03+8);h+=Math.min(e*e*.05,6+smooth((k-.25)*2)*(z>352?0:22))*(z>352?.0:1)*(.75+k*.5)}return h}
  // ---------- malha do chão: pontos a cada 2 m, deslocados para não parecer grade ----------
  const N=TAM,CV=2,VN=TAM/CV+1,VX=new Float32Array(VN*VN),VZ=new Float32Array(VN*VN),VH=new Float32Array(VN*VN),VE=new Float32Array(VN*VN).fill(99),VD=new Uint8Array(VN*VN),E=new Float32Array(N*N).fill(99);
  const ib=(x,z)=>{let i=Math.floor(x+MEIO),j=Math.floor(z+MEIO);i=i<0?0:i>=N?N-1:i;j=j<0?0:j>=N?N-1:j;return j*N+i};
  // triângulo n (0 ou 1) da célula que começa no ponto q; o corte da célula muda de lado conforme o relevo
  const TA=[0,0,0],tri=(q,n)=>{const a=q,b=q+1,c=q+VN,d=q+VN+1;if(VD[q]){if(n){TA[0]=a;TA[1]=c;TA[2]=d}else{TA[0]=a;TA[1]=d;TA[2]=b}}else if(n){TA[0]=c;TA[1]=d;TA[2]=b}else{TA[0]=a;TA[1]=c;TA[2]=b}return TA};
  let gx=0,gz=0; // inclinação do último triângulo consultado
  const testa=(q,x,z)=>{for(let n=0;n<2;n++){tri(q,n);const [a,b,c]=TA,ax=VX[a],az=VZ[a],ux=VX[b]-ax,uz=VZ[b]-az,vx=VX[c]-ax,vz=VZ[c]-az,D=ux*vz-uz*vx,px=x-ax,pz=z-az,s=(px*vz-pz*vx)/D,t=(ux*pz-uz*px)/D;if(s>=-1e-4&&t>=-1e-4&&s+t<=1.0001){const hu=VH[b]-VH[a],hv=VH[c]-VH[a];gx=(hu*vz-hv*uz)/D;gz=(hv*ux-hu*vx)/D;return VH[a]+s*hu+t*hv}}return NaN};
  // altura exata do triângulo desenhado naquele ponto
  const hAt=(x,z)=>{x=x<-559.9?-559.9:x>559.9?559.9:x;z=z<-559.9?-559.9:z>559.9?559.9:z;const i=(x+MEIO)/CV|0,j=(z+MEIO)/CV|0,q=j*VN+i;let h=testa(q,x,z);if(h===h)return h;for(let b=j?-1:0;b<=(j<VN-2?1:0);b++)for(let a=i?-1:0;a<=(i<VN-2?1:0);a++)if(a||b){h=testa(q+b*VN+a,x,z);if(h===h)return h}return VH[q]};
  const hL=hAt,incl=(x,z)=>{hAt(x,z);return Math.hypot(gx,gz)};
  const dEst=(x,z)=>E[ib(x,z)];
  const bioma=(x,z)=>{const w=pesos(x,z);let k=0;for(let i=1;i<7;i++)if(w[i]>w[k])k=i;return k};
  // ---------- colisões em grade ----------
  const G=new Map(),GC=12;const gk=(i,j)=>i*4096+j,CX=[];
  function reg(o,x,z,r){for(let i=Math.floor((x-r)/GC);i<=Math.floor((x+r)/GC);i++)for(let j=Math.floor((z-r)/GC);j<=Math.floor((z+r)/GC);j++){const k=gk(i+500,j+500);let a=G.get(k);if(!a)G.set(k,a=[]);a.push(o)}}
  const circ=(x,z,r,y1=99,tipo)=>reg({c:1,x,z,r,y0:-9,y1,tipo},x,z,r+1);
  const caixa=(x,z,hx,hz,rot,y0,y1,tipo)=>{const o={x,z,hx,hz,c1:Math.cos(rot),s1:Math.sin(rot),y0,y1,tipo};if(tipo!=='pen')CX.push(o);reg(o,x,z,Math.hypot(hx,hz)+1)};
  const NADA=[],perto=(x,z)=>G.get(gk(Math.floor(x/GC)+500,Math.floor(z/GC)+500))||NADA;
  const loc=(o,x,z)=>{const dx=x-o.x,dz=z-o.z;return[dx*o.c1-dz*o.s1,dx*o.s1+dz*o.c1]};
  // altura do chão: terreno ou topo de caixa alcançável
  function chao(x,z,y){let h=hAt(x,z);if(y===99){for(const o of perto(x,z))if(o.tipo==='deck'){const dx=x-o.x,dz=z-o.z;if(Math.abs(dx*o.c1-dz*o.s1)<=o.hx&&Math.abs(dx*o.s1+dz*o.c1)<=o.hz)return o.y1}y=h+1} // 99 = 'pôr alguém no chão': nunca em cima de telhado
    for(const o of perto(x,z)){if(o.y1>y+.55||o.y1<h)continue;const dx=x-o.x,dz=z-o.z;if(o.c){if(o.r>.45&&dx*dx+dz*dz<o.r*o.r)h=o.y1;continue}if(Math.abs(dx*o.c1-dz*o.s1)<=o.hx+.12&&Math.abs(dx*o.s1+dz*o.c1)<=o.hz+.12)h=o.y1}return h}
  // empurra para fora de obstáculos; devolve a caixa tocada (para escalar)
  function colide(p,r,y){let bat=null;for(const o of perto(p.x,p.z)){if(o.y1<=y+.55||o.y0>=y+1.6)continue;
      if(o.c){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz)||.01,m=o.r+r;if(d<m){p.x=o.x+dx/d*m;p.z=o.z+dz/d*m}continue}
      const [a,b]=loc(o,p.x,p.z),qa=clamp(a,-o.hx,o.hx),qb=clamp(b,-o.hz,o.hz);let na=a-qa,nb=b-qb,d=Math.hypot(na,nb);if(d>=r)continue;
      let A=a,B=b;if(d<1e-4){const ex=o.hx-Math.abs(a),ez=o.hz-Math.abs(b);if(ex<ez){A=Math.sign(a||1)*(o.hx+r);na=Math.sign(a||1);nb=0}else{B=Math.sign(b||1)*(o.hz+r);nb=Math.sign(b||1);na=0}}else{A=qa+na/d*r;B=qb+nb/d*r;na/=d;nb/=d}
      p.x=o.x+A*o.c1+B*o.s1;p.z=o.z-A*o.s1+B*o.c1;bat={o,nx:na*o.c1+nb*o.s1,nz:-na*o.s1+nb*o.c1,y1:o.y1}}
    return bat}
  const M={BIOMAS,PISC,BURACO,VILAREC,recife,PANT,ILHAS,PONTE:[PX,PZ0],RIO,ESTR,R,ns,fb,pesos,bioma,hAt,hL,incl,chao,colide,circ,caixa,perto,dEst,baus:[],campos:[],orelhoes:[],locais:[],esconde:[],PLANOS,H:VH,VH,E,CX,VX,VZ,VE,VN,CV,tri,TA};
  M.plano=(x,z,r,h)=>{PLANOS.push([x,z,r,h??alt0(x,z)]);return PLANOS[PLANOS.length-1][3]};
  // apaga tudo o que foi montado para receber outro mapa
  M.reinicia=cf=>{CF=M.CF=cf;pronto=false;E.fill(99);VE.fill(99);VD.fill(0);G.clear();for(const k of['baus','campos','orelhoes','locais','esconde','PLANOS','CX','obras','pontos'])if(M[k])M[k].length=0;M.PANT=cf?{x:9000,z:9000,r:1}:PANT};
  M.gera=()=>{
    const B=new Float32Array(NV*NV);for(let j=0;j<NV;j++)for(let i=0;i<NV;i++){const k=j*NV+i;B[k]=alt0(i*CEL-MEIO,j*CEL-MEIO);WG.set(W,k*7)}pronto=true;
    const liso=(x,z)=>{const u=clamp((x+MEIO)/CEL,0,NV-1.001),v=clamp((z+MEIO)/CEL,0,NV-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*NV+i;return (B[k]*(1-a)+B[k+1]*a)*(1-b)+(B[k+NV]*(1-a)+B[k+NV+1]*a)*b};
    // áreas planas das construções: a mais próxima manda
    const plano1=(x,z,h)=>{const L=[];for(const p of PLANOS){if(p[2]<0)continue;const m=p[2]*2.1+3;if(Math.abs(x-p[0])>m||Math.abs(z-p[1])>m)continue;const d=Math.hypot(x-p[0],z-p[1]);if(d<m)L.push([(d-p[2]*1.12-1.5)/(p[2]*.95+1.5),p[3]])}if(!L.length)return h;L.sort((a,b)=>b[0]-a[0]);for(const [t,ph] of L)h=mix(ph,h,smooth(t));return h},dentro=(x,z)=>{let m=1;for(const p of PLANOS)if(p[2]>0)m=Math.min(m,smooth((Math.hypot(x-p[0],z-p[1])-p[2]*1.12-1)/3));return m};
    // estradas: perfil suavizado ao longo do caminho
    const feitas=[],EH=new Float32Array(VN*VN),DX=new Float32Array(VN*VN),DZ=new Float32Array(VN*VN);for(const L of ESTR){const P=[];for(let k=0;k<L.length-1;k++){const [ax,az]=L[k],[bx,bz]=L[k+1],n=Math.ceil(Math.hypot(bx-ax,bz-az));for(let i=0;i<n;i++)P.push([mix(ax,bx,i/n),mix(az,bz,i/n)])}P.push(L[L.length-1]);
      let h=P.map(p=>!CF&&Math.hypot(p[0]-PX,p[1]-PZ0+1)<25?1.5:Math.max(1.1,plano1(p[0],p[1],liso(p[0],p[1]))));for(let q=0;q<3;q++){const s=[0];for(const v of h)s.push(s[s.length-1]+v);h=h.map((_,i)=>{const a=Math.max(0,i-9),b=Math.min(h.length,i+10);return(s[b]-s[a])/(b-a)})}
      h=h.map((v,i)=>!CF&&Math.hypot(P[i][0]-PX,P[i][1]-PZ0)<20?1.5:v);
      for(let i=1;i<h.length;i++)h[i]=Math.min(h[i],h[i-1]+.30);for(let i=h.length-2;i>=0;i--)h[i]=Math.min(h[i],h[i+1]+.30);
      // dentro de uma área plana a estrada fica na altura dela, e chega lá em rampa suave
      const an=P.map(p=>{if(dentro(p[0],p[1])<.02)return plano1(p[0],p[1],0);let m=2.2,r=null;for(const f of feitas){const d=Math.hypot(f[0]-p[0],f[1]-p[1]);if(d<m){m=d;r=f[2]}}return r});for(let q=0;q<2;q++){for(let i=0;i<h.length;i++)h[i]=an[i]??(i?clamp(h[i],h[i-1]-.30,h[i-1]+.30):h[i]);for(let i=h.length-1;i>=0;i--)h[i]=an[i]??(i<h.length-1?clamp(h[i],h[i+1]-.30,h[i+1]+.30):h[i])}P.forEach((p,i)=>feitas.push([p[0],p[1],h[i]]));
      for(let k=0;k<P.length;k++){const [px,pz]=P[k],i0=Math.floor(px+MEIO),j0=Math.floor(pz+MEIO);for(let j=Math.max(0,j0-9);j<=Math.min(N-1,j0+9);j++)for(let i=Math.max(0,i0-9);i<=Math.min(N-1,i0+9);i++){const d=Math.hypot(i+.5-MEIO-px,j+.5-MEIO-pz),q=j*N+i;if(d<E[q])E[q]=d}
        const a0=Math.max(0,Math.ceil((px+MEIO-10)/CV)),a1=Math.min(VN-1,(px+MEIO+10)/CV|0),b0=Math.max(0,Math.ceil((pz+MEIO-10)/CV)),b1=Math.min(VN-1,(pz+MEIO+10)/CV|0);for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const x=i*CV-MEIO-px,z=j*CV-MEIO-pz,d=Math.hypot(x,z),q=j*VN+i;if(d<VE[q]){VE[q]=d;EH[q]=h[k];DX[q]=x/(d||1);DZ[q]=z/(d||1)}}}}
    for(let j=0;j<VN;j++)for(let i=0;i<VN;i++){const q=j*VN+i,b=i&&j&&i<VN-1&&j<VN-1,X0=i*CV-MEIO,Z0=j*CV-MEIO;let x=X0,z=Z0,e=VE[q];
      if(b){if(e>1.75&&e<3.25){const m=2.5-e;x+=DX[q]*m;z+=DZ[q]*m;VE[q]=2.5}else{x+=(hs(i,j)-.5)*.98;z+=(hs(i+500,j)-.5)*.98;if(e<20)VE[q]=Math.max(0,e+DX[q]*(x-X0)+DZ[q]*(z-Z0))}}
      e=VE[q];let h=plano1(x,z,liso(x,z)+(ns(x*.31,z*.31)-.5)*.34);if(e<10&&h>.5)h=mix(h,EH[q]+(e>2.4?.10:0),(1-smooth((e-2.7)/6.2))*dentro(x,z));
      if(!CF&&Math.abs(z-PZ0)<5.5&&Math.abs(x-PX)<15.5)h=Math.min(h,1); // vão livre debaixo da ponte
      VX[q]=x;VZ[q]=z;VH[q]=clamp(h,-15,80)}
    for(let j=0;j<VN-1;j++)for(let i=0;i<VN-1;i++){const q=j*VN+i,a=Math.abs(VH[q]-VH[q+VN+1]),b=Math.abs(VH[q+1]-VH[q+VN]);VD[q]=Math.abs(a-b)<.04?(i+j)&1:a<b?1:0}
    // encostas muito íngremes barram o caminho e podem ser escaladas
    for(let j=2;j<N-2;j++)for(let i=2;i<N-2;i++){if(E[j*N+i]<3.4)continue;const x=i+.5-MEIO,z=j+.5-MEIO,h=hAt(x,z);if(gx*gx+gz*gz<1.21)continue;caixa(x,z,.5,.5,0,h-2,h+.12,'pen')}
  };
  return M})();

// ---------- material das plantas: cor por vértice, folha visível dos dois lados e balanço com o vento ----------
const TV={value:0};
function matFolha(vento){const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});if(vento)m.onBeforeCompile=s=>{Grafico.liga(s);s.uniforms.uT=TV;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
float sv=sin(uT*1.5+instanceMatrix[3][0]*.3+instanceMatrix[3][2]*.4+position.y*.35)*${vento.toFixed(4)}*max(position.y,0.)*min(max(position.y,0.),8.);transformed.x+=sv;transformed.z+=sv*.6;
#endif`)};m.customProgramCacheKey=()=>'folha'+vento;return m}

// ---------- terreno, água e plantas na cena ----------
function montaMundo(scene,q){
  const {ns,hAt,E,VX,VZ,VH,VE,VN,CV,tri,TA}=Mundo,N=TAM,D=new THREE.Object3D(),cc=new THREE.Color();let s0=4177;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;
  const T0=performance.now(),tempo={};
  // ---------- onde vai cada planta e enfeite ----------
  const itens={};for(const k in PLANTAS)itens[k]=[];
  const poe=(k,x,z,s=1,y,rot,sh=0)=>{const p=PLANTAS[k],h=y??hAt(x,z)-.03,n=p.v.length;itens[k].push([x,h,z,rot??R()*TAU,s,R()*n|0,.88+R()*.24,sh]);if(p.r)Mundo.circ(x,z,p.r*s,p.pedra?h+(k==='cupim'?1.2:1.15)*s:99,k);if(k==='moita'||k==='capim'||k==='samambaia'||k==='hibisco'||k==='taboa')Mundo.esconde.push([x,z,1.5*s])};
  const molhado=LUGARES.filter(l=>SOBREAGUA.has(l[0])).map(l=>[l[1],l[2]+(l[0]==='ponte'?0:5),l[0]==='ponte'?17:13]),livre=(x,z,m=2)=>{for(const [a,b,r] of molhado)if(Math.hypot(x-a,z-b)<r+m-1)return false;for(const [px,pz,r] of Mundo.PLANOS)if(Math.hypot(x-px,z-pz)<r+m)return false;return true};
  const MC=Mundo.CF,por=MC?MC.por:{mata:[['gigante',.09],['mataM',.30],['ipe',.03],['palmito',.12],['bananeira',.08],['samambaia',.22],['moita',.09],['pedraG',.03],['tronco',.025],['cogumelo',.045]],sertao:[['mandacaru',.17],['xique',.13],['seca',.18],['juazeiro',.08],['capim',.22],['pedraV',.11],['cupim',.08],['ipe',.03]],planicie:[['mataM',.07],['ipe',.07],['moita',.24],['capim',.32],['pedraG',.07],['hibisco',.12],['flor',.11]],praia:[['coqueiro',.47],['moita',.12],['hibisco',.13],['pedraG',.08],['capim',.20]],pinheiros:[['araucaria',.44],['samambaia',.16],['moita',.12],['cogumelo',.05],['tronco',.02],['pedraG',.08],['capim',.08],['flor',.06]],recife:[['coqueiro',.7],['capim',.3]],varanda:[['coqueiro',.28],['hibisco',.30],['bananeira',.14],['moita',.12],['ipe',.10],['flor',.06]]};
  const dens=MC?MC.dens:{mata:.74,sertao:.30,planicie:.20,praia:.24,pinheiros:.50,varanda:.40,recife:.30};
  for(let z=-472;z<472;z+=5)for(let x=-472;x<472;x+=5){const X=x+R()*4.8,Z=z+R()*4.8,h=hAt(X,Z),b=BIOMAS[Mundo.bioma(X,Z)].id,dp=Math.hypot(X-Mundo.PANT.x,Z-Mundo.PANT.z);
    if(dp<Mundo.PANT.r*1.02){const u=R();if(!livre(X,Z,1)||E[Math.floor(Z+MEIO)*N+Math.floor(X+MEIO)]<3.6)continue;if(h<-.3&&h>-2&&u<.16)poe('regia',X,Z,.8+R()*.6,-.14);else if(h>=-.5&&h<=.5&&u<.45)poe('taboa',X,Z,.8+R()*.5);else if(h>.4&&u<.10)poe('buriti',X,Z,.8+R()*.4);continue}
    if(h<-1.7&&dp>Mundo.PANT.r&&Math.abs(X)<440&&Z<470&&Mundo.recife(X,Z)<.5){const u=R();if(!livre(X,Z,0))continue;const k=u<.13?'coral':u<.36?'alga':u<.44?'rochaM':u<.50?'estrela':null;if(k)poe(k,X,Z,.8+R()*.9);continue}
    if(h<.7||R()>dens[b]||E[Math.floor(Z+MEIO)*N+Math.floor(X+MEIO)]<3.6||!livre(X,Z))continue;let u=R(),k;for(const [n,p] of por[b]){u-=p;if(u<=0){k=n;break}}
    if(!k)continue;if(PLANTAS[k].alta){let m=0;for(const [a,c] of[[1,0],[-1,0],[0,1],[0,-1]])m=Math.max(m,Math.abs(hAt(X+a,Z+c)-h));if(m>.62)continue}poe(k,X,Z,.78+R()*.46)}
  // árvores plantadas nas cidades
  for(const c of CIDADES)for(const [k,a,b,s] of c.pl||[])poe(k,c.x+a,c.z+b,s);
  // jardins de coral do Recife
  {const gr=[['coralCer',.13],['coralMesa',.14],['gorgonia',.17],['coralChifre',.17],['esponja',.11],['anemona',.12],['coral',.16]];for(let z=446;z<548;z+=3.1)for(let x=-236;x<236;x+=3.1){const X=x+R()*3,Z=z+R()*3,u=R(),m=ns(X*.07+3,Z*.07);if(Mundo.recife(X,Z)<.6)continue;const h=hAt(X,Z);if(h>-1.1||h<-9.5||Math.hypot(X-Mundo.VILAREC[0],Z-Mundo.VILAREC[1])<17&&u>.25||Math.hypot(X-Mundo.PISC[0],Z-Mundo.PISC[1])<17&&u>.5)continue;if(m<.40){if(u<.13)poe(u<.05?'estrela':'alga',X,Z,.8+R()*.8);continue}if(u>.86)continue;let v=u/.86,k='coral';for(const [n,p] of gr){v-=p;if(v<=0){k=n;break}}poe(k,X,Z,(1.0+R()*.95)*Math.min(1,Math.max(.45,(-h-.5)/2)))}}
  // ---------- beiras de estrada: postes com fio, cercas, placas, montinhos ----------
  const fio=[];Mundo.ESTR.forEach((L,e)=>{let s=0,ant=null;for(let k=0;k<L.length-1;k++){const [ax,az]=L[k],[bx,bz]=L[k+1],l=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/l,dz=(bz-az)/l,nx=-dz,nz=dx,rot=Math.atan2(-dz,dx);
      for(let d=4;d<l-3;d+=4,s++){const x=ax+dx*d,z=az+dz*d,b=BIOMAS[Mundo.bioma(x,z)].id,hr=hAt(x,z);const ok=(X,Z,m=1.5)=>livre(X,Z,m)&&E[Math.floor(Z+MEIO)*N+Math.floor(X+MEIO)]>=2.9&&hAt(X,Z)>=1&&Math.abs(hAt(X,Z)-hr)<=1.2;
        if(s%7===3&&b!=='mata'){const X=x+nx*3.9,Z=z+nz*3.9;if(ok(X,Z,.5)){poe('poste',X,Z,1,undefined,rot+Math.PI);const h=hAt(X,Z)+5.6;if(ant&&Math.hypot(ant[0]-X,ant[2]-Z)<34)for(const o of[-.84,.84])for(let i=0;i<5;i++)for(const u of[i/5,(i+1)/5])fio.push(mix(ant[0]+ant[3]*o,X+dx*o,u),mix(ant[1],h,u)-3.6*u*(1-u),mix(ant[2]+ant[4]*o,Z+dz*o,u));ant=[X,h,Z,dx,dz]}else ant=null}
        else if((s>>2)%4<2&&b!=='mata'&&b!=='sertao'||(s>>2)%5===1&&b==='sertao')for(const o of s%2?[1,-1]:[1]){const X=x+nx*4.9*o,Z=z+nz*4.9*o,ha=hAt(X-dx*1.9,Z-dz*1.9),hb=hAt(X+dx*1.9,Z+dz*1.9),h=(ha+hb)/2,sh=(hb-ha)/3.8;if(!ok(X,Z)||Math.abs(sh)>.32||Math.abs(hAt(X,Z)-h)>.25)continue;const t=b==='varanda'||b==='praia'?'cercaB':'cerca';poe(t,X,Z,1,h-.02,rot,sh);Mundo.caixa(X,Z,2,.12,rot,h-1,h+.95,'cerca')}
        if(s%11===6){const X=x-nx*4.2,Z=z-nz*4.2;if(ok(X,Z))poe('monte',X,Z,.8+R()*.6)}
        if(s%13===9||s%17===4){const X=x+nx*3.6*(s%2?1:-1),Z=z+nz*3.6*(s%2?1:-1);if(ok(X,Z))poe(b==='sertao'?'cupim':b==='mata'?'samambaia':'flor',X,Z,1)}}}
    for(const [i,j,r] of[[0,1,0],[L.length-1,L.length-2,Math.PI]]){const [ax,az]=L[i],[bx,bz]=L[j],l=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/l,dz=(bz-az)/l;for(let d=5;d<26;d+=2){const X=ax+dx*d+dz*3.4,Z=az+dz*d-dx*3.4;if(livre(X,Z,.6)&&hAt(X,Z)>=1){poe('placa',X,Z,1,undefined,Math.atan2(-dx,-dz));break}}}});
  if(fio.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(fio,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#2b2a2c'}));l.matrixAutoUpdate=false;scene.add(l)}
  tempo.lugar=performance.now()-T0;
  // ---------- luz pintada em cada ponto: dobras do terreno, morro que faz sombra, plantas e construções ----------
  const SO=new Float32Array(VN*VN).fill(1),SK=new Uint8Array(VN*VN),vi=(x,z)=>clamp(Math.round((z+MEIO)/CV),0,VN-1)*VN+clamp(Math.round((x+MEIO)/CV),0,VN-1);
  for(let j=1;j<VN-1;j++)for(let i=1;i<VN-1;i++){const q=j*VN+i,h=VH[q],c=(VH[q-1]+VH[q+1]+VH[q-VN]+VH[q+VN])/4-h;let f=1-clamp(c*.28,-.10,.24);for(let n=2;n<11;n+=2){const e=VH[vi(VX[q]+.757*n*2,VZ[q]+.654*n*2)]-h-1.445*n*2;if(e>-.6){f*=1-.24*clamp(e+.6,0,1);break}}SO[q]=f}
  const mancha=(x,z,r,f)=>{const a=Math.max(0,Math.ceil((x-r+MEIO)/CV)),b=Math.min(VN-1,(x+r+MEIO)/CV|0),c=Math.max(0,Math.ceil((z-r+MEIO)/CV)),d=Math.min(VN-1,(z+r+MEIO)/CV|0);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const q=j*VN+i,e=Math.hypot(VX[q]-x,VZ[q]-z)/r;if(e<1)SO[q]=Math.max(.52,SO[q]*mix(f,1,e*e))}};
  const RS={gigante:6.4,mataM:3.2,ipe:2.8,araucaria:4,coqueiro:2.4,palmito:2,buriti:2.3,juazeiro:3.6,mandacaru:1.6,moita:1.7,pedraG:2,pedraV:2.1,hibisco:1.4,cupim:1.4,bananeira:1.9};for(const k in RS)for(const p of itens[k])mancha(p[0]+.5,p[2]+.4,RS[k]*p[4],k==='gigante'||k==='mataM'?.70:.80);
  for(const o of Mundo.CX){if(o.y1-o.y0<.3||o.tipo==='cerca'||o.y0>hAt(o.x,o.z)+1)continue;const R0=Math.hypot(o.hx,o.hz)+1.4;for(let j=Math.max(0,Math.ceil((o.z-R0+MEIO)/CV));j<=Math.min(VN-1,(o.z+R0+MEIO)/CV);j++)for(let i=Math.max(0,Math.ceil((o.x-R0+MEIO)/CV));i<=Math.min(VN-1,(o.x+R0+MEIO)/CV);i++){const q=j*VN+i,dx=VX[q]-o.x,dz=VZ[q]-o.z,e=Math.max(Math.abs(dx*o.c1-dz*o.s1)-o.hx,Math.abs(dx*o.s1+dz*o.c1)-o.hz);if(e<1.3)SK[q]=Math.max(SK[q],e<.2?2:1)}}
  for(let q=0;q<SK.length;q++)if(SK[q])SO[q]*=SK[q]>1?.70:.84;
  // ---------- cor de cada face ----------
  const L3=a=>a.map(c=>{const q=new THREE.Color(c);return[q.r,q.g,q.b]}),
   PAL=(MC?MC.PAL:[['#4b8638','#629c42','#78af4c','#94c062'],['#2f6630','#3f7d38','#549142','#70a44c'],['#c07a42','#d2935a','#deaa6e','#e8bf83'],['#74a63c','#8dba46','#a5cb54','#bcd970'],['#e6c883','#efd79a','#f6e4b2','#fbeec6'],['#4a7440','#5d8a4a','#739c54','#8dae60'],['#e6c883','#efd79a','#f6e4b2','#fbeec6']]).map(L3),
   TER=(MC?MC.TER:[['#8f6238','#a97a48','#8a5c34'],['#6b4a2e','#7f5a38','#5d3f28'],['#a8492a','#c4663a','#d98a54','#b85630'],['#97683c','#b07f4c','#8c5f36'],['#d2ac6c','#e0bd7e','#c79e60'],['#70502f','#86633e','#64472b'],['#d2ac6c','#e0bd7e','#c79e60']]).map(L3),
   ROC=L3(['#7d776d','#968f83','#aea698','#8a8277']),FREC=L3(['#fbe7b4','#f0cf92','#d9b08a','#a98aa0','#5f7f9a']),LAMA=L3(['#5a4a2e','#6e5c3a','#7f6c46']),AREIA=L3(MC?MC.AREIA:['#dcbf7e','#ecd394','#f5e2ac']),MOLH=L3(MC?MC.MOLH:['#c0a064','#cfb176']),FUN=L3(MC?MC.FUN:['#a8a070','#8f9468','#5e7d68','#3a6464']),
   EST=(MC?MC.EST:[['#c39a60','#d2ac74','#dfbd86'],['#93693c','#a67c4a','#b58c58'],['#c06c3c','#d0824c','#dd9a62'],['#c1955a','#d0a76a','#ddb97e'],['#dcb878','#e8c98c','#f0d8a2'],['#a17a48','#b48c58','#c49d68'],['#dcb878','#e8c98c','#f0d8a2']]).map(L3);
  const FC=[0,0,0],gam=(P,t)=>{t=clamp(t,0,.999)*(P.length-1);const i=t|0,f=t-i,a=P[i],b=P[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]},mist=(c,k)=>{FC[0]+=(c[0]-FC[0])*k;FC[1]+=(c[1]-FC[1])*k;FC[2]+=(c[2]-FC[2])*k};
  // x,z,h: centro da face; ny: quanto ela olha para cima; e: distância da estrada; em: menor distância; v: sorteio da face
  function corFace(x,z,h,ny,e,em,v){const w=Mundo.pesos(x,z);let m=0;FC[0]=FC[1]=FC[2]=0;const g=clamp((ns(x*.055+5,z*.055)-.5)*1.5+.5+(v-.5)*.34,0,1);let s=0;for(let n=0;n<7;n++){if(w[n]>w[m])m=n;const k=w[n]*w[n];if(k<.004)continue;s+=k;const c=gam(PAL[n],g);FC[0]+=c[0]*k;FC[1]+=c[1]*k;FC[2]+=c[2]*k}FC[0]/=s;FC[1]/=s;FC[2]/=s;
    const pant=Math.hypot(x-Mundo.PANT.x,z-Mundo.PANT.z)<Mundo.PANT.r*1.12,barro=pant||m===1||m===5,ic=Math.sqrt(Math.max(0,1-ny*ny))/ny+(v-.5)*.16;
    // folhas secas na mata, capim ralo e terra no sertão
    if(m===1&&v>.80)mist(TER[1][1],.55);if(m===2&&v>.86)mist(PAL[3][0],.4);if(m===5&&v>.88)mist(TER[5][1],.4);
    if(h<1.25&&h>=0&&m!==2)mist(barro?gam(LAMA,v):gam(AREIA,v),1-smooth((h-(m===4?.9:.55))/.6));if(h<.32&&m===4||h<.2)mist(barro?LAMA[0]:gam(MOLH,v),.85);
    if(h<0){FC[0]=FC[1]=FC[2]=0;const c=m===6?gam(FREC,clamp(-h/11+(v-.5)*.16+(ns(x*.09,z*.09)-.5)*.5,0,1)):gam(FUN,-h/3.6+(v-.5)*.12);mist(c,1);if(barro)mist(LAMA[1],.6*(1-smooth(-h/2)))}
    // encosta: terra e depois pedra; no sertão, faixas de barro vermelho por altura
    if(ic>.50&&h>.2){const t=smooth((ic-.50)/.32),r=smooth((ic-.92)/.3),F=TER[m];mist(m===2?F[Math.abs(Math.floor(h/1.15+ns(x*.05,z*.05)*2))%4]:gam(F,v),t);if(m!==2&&m!==4)mist(gam(ROC,v),r*(m===1?.75:.9))}
    if(em<2.6&&h>.35){const c=gam(EST[m],clamp(.5+(ns(x*.3,z*.3)-.5)*.7+(v-.5)*.5-(Math.abs(e-1.2)<.5?.16:0),0,1));mist(c,e<2.1?1:e<3?.86:.45)}
    return FC}
  // ---------- terreno em pedaços ----------
  const mt=new THREE.MeshLambertMaterial({vertexColors:true}),CH=20,NC=(VN-1)/CH,ped=[],cor=new THREE.Color();let nq=0;
  const nvS=q=>{const i=q%VN,j=q/VN|0,L=q-(i?1:0),R=q+(i<VN-1?1:0),U=q-(j?VN:0),D=q+(j<VN-1?VN:0),x=-(VH[R]-VH[L])/(VX[R]-VX[L]||1),z=-(VH[D]-VH[U])/(VZ[D]-VZ[U]||1),l=Math.hypot(x,1,z);return[x/l,1/l,z/l]};
  const monta=(I,J,p)=>{const P=[],Nn=[],C=[],i0=I*CH,j0=J*CH;let lo=1e9,hi=-1e9;const face=(a,b,c)=>{const ux=VX[b]-VX[a],uy=VH[b]-VH[a],uz=VZ[b]-VZ[a],vx=VX[c]-VX[a],vy=VH[c]-VH[a],vz=VZ[c]-VZ[a];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;const mx=(VX[a]+VX[b]+VX[c])/3,mz=(VZ[a]+VZ[b]+VZ[c])/3,mh=(VH[a]+VH[b]+VH[c])/3,v=hs(mx*13,mz*13),f=corFace(mx,mz,mh,y,(VE[a]+VE[b]+VE[c])/3,Math.min(VE[a],VE[b],VE[c]),v),k=.965+hs(mz*7,mx*7)*.07;
      const F0=[f[0],f[1],f[2]],em=Math.min(VE[a],VE[b],VE[c]);for(const e of[a,b,c]){let nx=x,nn=y,nz=z,f=F0;if(p===1){const n=nvS(e);nx=mix(x,n[0],.8);nn=mix(y,n[1],.8);nz=mix(z,n[2],.8);const l=Math.hypot(nx,nn,nz);nx/=l;nn/=l;nz/=l;f=corFace(mix(mx,VX[e],.55),mix(mz,VZ[e],.55),mix(mh,VH[e],.55),mix(y,n[1],.5),VE[e],em,.5+(v-.5)*.6)}
      P.push(VX[e],VH[e],VZ[e]);Nn.push(nx*127,nn*127,nz*127);const s=SO[e]*k*65535;C.push(Math.min(65535,f[0]*s),Math.min(65535,f[1]*s),Math.min(65535,f[2]*s));if(VH[e]<lo)lo=VH[e];if(VH[e]>hi)hi=VH[e]}};
    if(p===1)for(let j=0;j<CH;j++)for(let i=0;i<CH;i++)for(let n=0;n<2;n++){tri((j0+j)*VN+i0+i,n);face(TA[0],TA[1],TA[2])}
    else{for(let j=0;j<CH;j+=p)for(let i=0;i<CH;i+=p){const q=(j0+j)*VN+i0+i,b=q+p,c=q+p*VN,d=c+p;if((i+j)/p&1){face(q,c,b);face(c,d,b)}else{face(q,c,d);face(q,d,b)}}
      // saia: tapa qualquer fresta entre o relevo de perto e o de longe
      const saia=(a,b)=>{const x=VZ[b]-VZ[a],z=VX[a]-VX[b],l=Math.hypot(x,z)||1;for(const [e,y] of[[a,0],[b,0],[b,5],[a,0],[b,5],[a,5]]){P.push(VX[e],VH[e]-y,VZ[e]);Nn.push(x/l*127,60,z/l*127);const f=corFace(VX[e],VZ[e],VH[e],1,99,99,.5);C.push(f[0]*52000,f[1]*52000,f[2]*52000)}},v=(i,j)=>(j0+j)*VN+i0+i;for(let i=0;i<CH;i+=p){saia(v(i+p,0),v(i,0));saia(v(i,CH),v(i+p,CH));saia(v(0,i),v(0,i+p));saia(v(CH,i+p),v(CH,i))}}
    return{P,Nn,C,lo,hi}};
  const geo=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(o.P,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(o.Nn),3,true));g.setAttribute('color',new THREE.BufferAttribute(new Uint16Array(o.C),3,true));return g},LG=CH*CV;
  // chão de perto: cada triângulo vira quatro, com ondulação miúda, cor que varia por pedaço e luz lisa
  const fina=(I,J)=>{const P=[],Nn=[],C=[],i0=I*CH,j0=J*CH,nv=(q)=>{const i=q%VN,j=q/VN|0,L=q-(i?1:0),R=q+(i<VN-1?1:0),U=q-(j?VN:0),D=q+(j<VN-1?VN:0),x=-(VH[R]-VH[L])/(VX[R]-VX[L]||1),z=-(VH[D]-VH[U])/(VZ[D]-VZ[U]||1),l=Math.hypot(x,1,z);return[x/l,1/l,z/l]},NV={},no=q=>NV[q]||(NV[q]=nv(q)),bo=q=>{const i=q%VN-i0,j=(q/VN|0)-j0;return[i===0||i===CH?i+1:0,j===0||j===CH?j+1:0]};
    const vt=q=>({x:VX[q],y:VH[q],z:VZ[q],n:no(q),s:SO[q],e:VE[q]}),meio=(a,b,A,B)=>{const u=bo(a),w=bo(b),bd=u[0]&&u[0]===w[0]||u[1]&&u[1]===w[1],n=[0,1,2].map(k=>(A.n[k]+B.n[k])/2),l=Math.hypot(...n),x=(A.x+B.x)/2,z=(A.z+B.z)/2,e=(A.e+B.e)/2;return{x,z,y:(A.y+B.y)/2+(bd||e<3.2?0:(hs(x*31,z*31)-.62)*.07),n:n.map((v,k)=>v/l+(k!==1&&!bd?(hs(x*17+k,z*17)-.5)*.16:0)),s:(A.s+B.s)/2,e}};
    const face=(a,b,c)=>{const mx=(a.x+b.x+c.x)/3,mz=(a.z+b.z+c.z)/3,mh=(a.y+b.y+c.y)/3,ny=(a.n[1]+b.n[1]+c.n[1])/3,v=hs(mx*13,mz*13);for(const e of[a,b,c]){// cor puxada para o canto: os tons se misturam em degradê entre um pedaço e outro
        const X=mix(mx,e.x,.6),Z=mix(mz,e.z,.6),f=corFace(X,Z,mix(mh,e.y,.6),ny,mix((a.e+b.e+c.e)/3,e.e,.6),Math.min(a.e,b.e,c.e),.5+(v-.5)*.55),s=e.s*(.95+v*.09)*65535;P.push(e.x,e.y,e.z);Nn.push(clamp(e.n[0],-1,1)*127,clamp(e.n[1],-1,1)*127,clamp(e.n[2],-1,1)*127);C.push(Math.min(65535,f[0]*s),Math.min(65535,f[1]*s),Math.min(65535,f[2]*s))}};
    for(let j=0;j<CH;j++)for(let i=0;i<CH;i++)for(let n=0;n<2;n++){tri((j0+j)*VN+i0+i,n);const [a,b,c]=TA,A=vt(a),B=vt(b),D=vt(c),x=meio(a,b,A,B),y=meio(b,c,B,D),z=meio(c,a,D,A);face(A,x,z);face(x,B,y);face(z,y,D);face(x,y,z)}
    const g=geo({P,Nn,C}),e=new THREE.Mesh(g,mt);e.receiveShadow=true;e.matrixAutoUpdate=false;e.name='chao';scene.add(e);return e};
  const PD=[],faz1=(I,J)=>{const o=monta(I,J,1),g=geo(o);g.boundingSphere=new THREE.Sphere(V((I+.5)*LG-MEIO,(o.lo+o.hi)/2,(J+.5)*LG-MEIO),Math.hypot(LG*.71+1,(o.hi-o.lo)/2+.5));const e=new THREE.Mesh(g,mt);e.receiveShadow=true;e.matrixAutoUpdate=false;e.userData={x:(I+.5)*LG-MEIO,z:(J+.5)*LG-MEIO};e.name='chao';scene.add(e);nq+=o.P.length/9;return e};for(let J=0;J<NC;J++)for(let I=0;I<NC;I++)ped.push({m:null,I,J,x:(I+.5)*LG-MEIO,z:(J+.5)*LG-MEIO});
  tempo.terreno=performance.now()-T0;
  // luz global: cor devolvida pelo chão (rgb) e quanto do céu cada lugar enxerga (alfa), borrados
  {const n=240,c=TAM/n,A=new Float32Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)*c-MEIO,z=(j+.5)*c-MEIO,h=hAt(x,z),q=vi(x,z),f=corFace(x,z,h,1,VE[q],VE[q],.5),k=(j*n+i)*4,s=SO[q];A[k]=f[0]*s;A[k+1]=f[1]*s;A[k+2]=f[2]*s;A[k+3]=1}
   for(const [t,r,d] of[['gigante',9,.42],['mataM',4.5,.24],['araucaria',5.5,.24],['juazeiro',4.5,.2],['ipe',4,.18],['coqueiro',3.4,.12],['bananeira',2.6,.1]])for(const p of itens[t]){const a=(p[0]+MEIO)/c-.5,b=(p[2]+MEIO)/c-.5,R=r*p[4]/c;for(let j=Math.max(0,Math.ceil(b-R));j<=Math.min(n-1,b+R);j++)for(let i=Math.max(0,Math.ceil(a-R));i<=Math.min(n-1,a+R);i++)A[(j*n+i)*4+3]*=1-d}
   const B=new Float32Array(A.length);for(let e=0;e<2;e++)for(const st of[4,n*4]){B.set(A);for(let i=st*2;i<A.length-st*2;i++)A[i]=(B[i-st*2]+B[i-st]*2+B[i]*3+B[i+st]*2+B[i+st*2])/9}
   const D8=new Uint8Array(A.length);for(let i=0;i<A.length;i++)D8[i]=clamp((i%4===3?.42+.58*A[i]:A[i])*255,0,255);const t=new THREE.DataTexture(D8,n,n);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;Grafico.GI.uGI.value=t}
  // relevo de longe: células de 8 m numa malha só; os pedaços já desenhados de perto saem do índice
  const fo={P:[],Nn:[],C:[]},fI=[];for(let J=0;J<NC;J++)for(let I=0;I<NC;I++){const o=monta(I,J,4),k=fo.P.length/3,n=o.P.length/3;for(const a of['P','Nn','C'])for(const v of o[a])fo[a].push(v);fI.push(Uint32Array.from({length:n},(_,i)=>k+i))}
  const fg=geo(fo);fg.setIndex(new THREE.Uint32BufferAttribute(new Uint32Array(fo.P.length/3),1));const far=new THREE.Mesh(fg,mt);far.frustumCulled=false;far.matrixAutoUpdate=false;scene.add(far);
  const fundo=new THREE.Mesh(new THREE.PlaneGeometry(TAM*3,TAM*3),new THREE.MeshLambertMaterial({color:'#17788c'}));fundo.rotation.x=-Math.PI/2;fundo.position.y=-15.4;scene.add(fundo);
  // ---------- água facetada: placas só onde há água, com ondas leves, espuma na beira e cor pela profundidade ----------
  const PF=new Uint8Array(VN*VN);for(let j=0;j<VN;j++)for(let i=0;i<VN;i++)PF[j*VN+i]=clamp((hAt(i*CV-MEIO,j*CV-MEIO)+6)*28,0,255);const tp=new THREE.DataTexture(PF,VN,VN,THREE.RedFormat);tp.unpackAlignment=1;tp.magFilter=tp.minFilter=THREE.LinearFilter;tp.needsUpdate=true;
  const ma=new THREE.MeshLambertMaterial({transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,color:'#ffffff',flatShading:true,side:THREE.DoubleSide});ma.onBeforeCompile=s=>{Grafico.liga(s);s.uniforms.uT=TV;s.uniforms.uM={value:tp};s.uniforms.uS={value:Grafico.DIR};s.uniforms.uH={value:scene.fog?scene.fog.color:new THREE.Color('#cfe8f2')};
    s.vertexShader='uniform float uT;uniform sampler2D uM;varying vec3 vP;flat varying vec2 vF;\nfloat h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;
mat4 mw=modelMatrix;
#ifdef USE_INSTANCING
mw=modelMatrix*instanceMatrix;
#endif
vec3 w=(mw*vec4(position,1.)).xyz;vec2 id=floor(w.xz*2.+.5);w.xz+=(vec2(h2(id),h2(id+71.))-.5)*1.25;
w.y+=.050*sin(w.x*.42+uT*1.15)+.045*sin(w.z*.55-uT*.9+w.x*.2)+.028*sin((w.x-w.z)*.95+uT*1.7);vP=w;
vec2 uvw=((w.xz+560.)/2.+.5)/561.;float dentro=step(abs(w.x),559.)*step(abs(w.z),559.);vF=vec2(mix(6.,-(texture2D(uM,uvw).r*9.107-6.),dentro),h2(id+floor(uT*.6+h2(id)*4.)));
transformed=(inverse(mw)*vec4(w,1.)).xyz;`);
    s.fragmentShader='uniform float uT;uniform sampler2D uM;uniform vec3 uS,uH;varying vec3 vP;flat varying vec2 vF;\n'+s.fragmentShader.replace('#include <color_fragment>',`vec2 uvw=((vP.xz+560.)/2.+.5)/561.;float dentro=step(abs(vP.x),559.)*step(abs(vP.z),559.);float prof=mix(6.,-(texture2D(uM,uvw).r*9.107-6.),dentro);
vec3 nW=normalize(cross(dFdx(vP),dFdy(vP)));if(nW.y<0.)nW=-nW;vec3 vv=normalize(cameraPosition-vP);
float rcf=${MC?'.85':'smoothstep(450.,476.,vP.z)*(1.-smoothstep(225.,262.,abs(vP.x)))'};float brejo=${MC?'0.*':''}(1.-smoothstep(100.,170.,distance(vP.xz,vec2(${Mundo.PANT.x}.,${Mundo.PANT.z}.))))*.75+(1.-smoothstep(-100.,80.,vP.z))*.72*step(vP.x,0.);
vec3 ra=mix(vec3(.10,.62,.60),vec3(.16,.42,.28),brejo),fu=mix(vec3(.010,.165,.33),vec3(.025,.17,.17),brejo);ra=mix(ra,vec3(.16,.80,.72),rcf);fu=mix(fu,vec3(.02,.33,.47),rcf);float pf=mix(vF.x,prof,.35);
vec3 ag=mix(ra,fu,smoothstep(.1,4.6,pf));ag*=.93+.05*floor(vF.y*3.);ag=mix(ag,uH,pow(1.-max(dot(nW,vv),0.),4.)*.62);
float bo=sin(uT*.9+vP.x*.35+vP.z*.28)*.10+sin(vP.x*1.3-vP.z*1.1+uT*.5)*.05,es=1.-smoothstep(.26+bo,.31+bo,prof);float l2=abs(prof-(.72+bo*1.6))-.045*(1.+sin(vP.x*.9+vP.z*1.7));es=max(es,(1.-smoothstep(0.,.03,l2))*.55);
ag=mix(ag,vec3(.90,.97,.95),es*(1.-brejo*.55)*step(.0,prof+.4));
float br=pow(max(dot(reflect(-uS,nW),vv),0.),60.);totalEmissiveRadiance+=vec3(1.,.93,.75)*step(.35,br)*.55*uGIs.g*.5;
diffuseColor.rgb=ag;diffuseColor.a=max(mix(.55-.12*rcf,.90-.20*rcf,smoothstep(.1,2.6,prof)),es*.9);if(!gl_FrontFacing)diffuseColor=vec4(mix(vec3(.25,.75,.80),vec3(.85,1.,1.),step(.93,vF.y)*.6),.62);`)};
  ma.customProgramCacheKey=()=>'agua'+(MC?1:0);
  const LA=20,pg=new THREE.PlaneGeometry(LA,LA,8,8).rotateX(-Math.PI/2),pl=[];for(let z=-MEIO+LA/2;z<MEIO;z+=LA)for(let x=-MEIO+LA/2;x<MEIO;x+=LA){let m=z>MEIO?-1:9;if(m>0)for(let b=-LA/2-1;b<=LA/2+1;b+=2)for(let a=-LA/2-1;a<=LA/2+1;a+=2)m=Math.min(m,hAt(x+a,z+b));if(m<.1)pl.push([x,z])}
  const agua=new THREE.InstancedMesh(pg,ma,pl.length);agua.position.y=-.16;agua.frustumCulled=false;agua.renderOrder=1;agua.receiveShadow=true;agua.name='agua';scene.add(agua);agua.count=0;agua.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for(const [w,d,x,z] of MC?[]:[[2000,420,0,770],[530,1312,-825,-176],[530,1312,825,-176]]){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d,6,4).rotateX(-Math.PI/2),ma);o.position.set(x,-.2,z);o.renderOrder=1;scene.add(o)}
  tempo.agua=performance.now()-T0;
  // ---------- plantas instanciadas: um lote por tipo, preenchido só com o que a câmera vê ----------
  const alta={userData:{alcance:q.vista}},baixa={userData:{alcance:q.vista*.42}},perto=36,CB=40,NB=N/CB,inst=[alta,baixa],tipos=[],PARADO=new Set(['coral','estrela','coralCer','coralMesa','coralChifre','gorgonia','esponja','anemona','rochaM','poste','cerca','cercaB','placa','cogumelo']),mV=matFolha(.0011),mB=matFolha(.012),mP=matFolha(0);
  for(const k in PLANTAS){const p=PLANTAS[k],L=itens[k];if(!L.length)continue;const mm=p.pedra||PARADO.has(k)?mP:p.alta?mV:mB;
    const im=(g,m,n,som)=>{const e=new THREE.InstancedMesh(g,m,n);e.setColorAt(0,cc.setRGB(1,1,1));e.instanceMatrix.setUsage(THREE.DynamicDrawUsage);e.instanceColor.setUsage(THREE.DynamicDrawUsage);e.frustumCulled=false;e.matrixAutoUpdate=false;e.castShadow=som;e.receiveShadow=som;e.count=0;e.visible=false;e.name=k;scene.add(e);return e},faz=(f,o)=>{const l=new LX(7);f(l);return l.malha(o)};
    const nv=p.v.length,cont=Array(nv).fill(0),cel=Array.from({length:NB*NB},()=>null),A=k==='gigante'?19:p.alta?10:2;
    for(const it of L){cont[it[5]]++;const c=clamp((it[2]+MEIO)/CB|0,0,NB-1)*NB+clamp((it[0]+MEIO)/CB|0,0,NB-1);(cel[c]||=[]).push(it)}
    const T={k,p,A,fi:[],g:p.alta||k==='cerca'||k==='cercaB'?alta:baixa,cel:[],im:p.v.map((f,i)=>{const g=faz(f,{ao:p.agua?0:.42,aoT:k==='gigante'?.5:p.alta?.3:.11,chao:!p.agua});T_[k+i]=g.attributes.position.count/3;return im(g,mm,Math.min(cont[i],k==='gigante'?160:420)||1,!!(p.alta||p.pedra||k==='cerca'||k==='cercaB'))})};
    // de bem perto: a mesma planta com o dobro ou mais de faces, folhas mais cheias e troncos redondos
    LP.cen=1;T.fi=p.v.map((f,i)=>{const g=faz(f,{ao:p.agua?0:.42,aoT:k==='gigante'?.5:p.alta?.3:.11,chao:!p.agua});T_[k+i+'_f']=g.attributes.position.count/3;return im(g,mm,Math.min(cont[i],p.alta?48:48)||1,!!(p.alta||p.pedra||k==='cerca'||k==='cercaB'))});LP.cen=0;
    if(p.far)T.lg=p.far.map((f,i)=>{const g=faz(f,{ao:.4,aoT:p.alta?.7:.2,chao:1});T_[k+'_l'+i]=g.attributes.position.count/3;LP.cen=0;return im(g,mP,L.length,false)});
    for(let c=0;c<NB*NB;c++){const a=cel[c];if(!a)continue;a.sort((x,y)=>x[5]-y[5]);const n=a.length,mx=new Float32Array(n*16),co=new Float32Array(n*3),ini=[0];let y0=1e9,y1=-1e9;for(let v=0;v<nv;v++)ini.push(ini[v]+a.filter(i=>i[5]===v).length);a.forEach((it,i)=>{D.position.set(it[0],it[1],it[2]);D.rotation.set(0,it[3],0);D.scale.setScalar(it[4]);D.updateMatrix();D.matrix.elements[1]+=it[7]*it[4];mx.set(D.matrix.elements,i*16);co.fill(it[6],i*3,i*3+3);y0=Math.min(y0,it[1]);y1=Math.max(y1,it[1]+A)});const cx=(c%NB+.5)*CB-MEIO,cz=((c/NB|0)+.5)*CB-MEIO;T.cel.push({a,mx,co,n,cx,cz,ini,esf:new THREE.Sphere(V(cx,(y0+y1)/2,cz),Math.hypot(CB*.72,(y1-y0)/2)+4)})}
    tipos.push(T)}
  tempo.plantas=performance.now()-T0;
  // ---------- tapete de capim e florzinhas perto do jogador ----------
  const NG=q.capim,RG=q.capimR,tufo=new LX(3).varia(.05);for(const [x,z,a,h,c] of[[-.08,.02,2.6,.34,.12],[.07,.05,.5,.44,.15],[0,-.09,4.6,.38,.14],[.10,-.07,5.7,.28,.12],[-.03,.10,1.7,.30,.10]])tufo.lamina(x,z,a,h,.034,c,'#8a8a8a','#ffffff');
  const flo=new LX(5).varia(.02);for(const [x,z,h] of[[0,0,.34],[.2,.1,.26],[-.14,.16,.29]]){flo.lamina(x,z,x*9,h,.014,.01,'#4c9a3c','#6cc050');flo.flor(x,h-.01,z,.075,'#ffffff','#ffd23f',{n:5,up:.25,rx:.15})}
  const mG=(topo)=>{const gm=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});gm.onBeforeCompile=s=>{Grafico.liga(s);s.uniforms.uT=TV;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat w=position.y*(sin(uT*1.8+instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.5)*.20+.05);transformed.x+=w;transformed.z+=w*.5;').replace('#include <color_vertex>',topo?'#include <color_vertex>':'vColor=color;if(color.r>.9&&color.b>.9)vColor*=instanceColor;');
      s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a=.4;')};gm.customProgramCacheKey=()=>'capim'+topo;return gm};
  const lote=(l,m,n)=>{const e=new THREE.InstancedMesh(l.malha({ao:0}),m,n);e.setColorAt(0,cc.setRGB(1,1,1));e.frustumCulled=false;e.receiveShadow=true;e.count=0;e.instanceMatrix.setUsage(THREE.DynamicDrawUsage);e.instanceColor.setUsage(THREE.DynamicDrawUsage);e.name='capim';scene.add(e);return e};
  const gr=lote(tufo,mG(1),NG),NF=140,gf=lote(flo,mG(0),NF);let kx=1e9,kz=1e9,gw=9;
  const CG=(MC?MC.CG:[['#69a53e','#a2d25e'],['#37782f','#66a446'],['#d8a860','#ecc88a'],['#8ab744','#b2d462'],['#cfc684','#e4dea0'],['#6d9c46','#a4c864'],['#cfc684','#e4dea0']]).map(a=>a.map(c=>new THREE.Color(c))),dG=MC?MC.dG:[.88,.86,.26,1,.10,.78,.08],CF=['#ffffff','#ffd84a','#ff8fb8','#c9a2ff','#ff7a5a'].map(c=>new THREE.Color(c)),gM=gr.instanceMatrix.array,gN=gf.instanceMatrix.array;
  const envia=(e,n)=>{e.count=n;e.visible=n>0;if(!n)return;for(const [a,k] of[[e.instanceMatrix,16],[e.instanceColor,3]]){a.clearUpdateRanges();a.addUpdateRange(0,n*k);a.needsUpdate=true}};
  function capim(px,pz,yaw){if(Math.hypot(px-kx,pz-kz)<2&&Math.abs(Math.sin((yaw-gw)/2))<.10)return;kx=px;kz=pz;gw=yaw;const st=RG*1.35/Math.sqrt(NG),fx=-Math.sin(yaw),fz=-Math.cos(yaw),i0=Math.floor((px-RG)/st),j0=Math.floor((pz-RG)/st),k=Math.ceil(RG*2/st);let n=0,nf=0;const cA=gr.instanceColor.array,cB=gf.instanceColor.array;
    for(let j=0;j<k&&n<NG;j++)for(let i=0;i<k&&n<NG;i++){const a=i0+i,b=j0+j,x=(a+hs(a,b))*st,z=(b+hs(b,a+7))*st,dx=x-px,dz=z-pz,d=Math.hypot(dx,dz);if(d>RG)continue;if(d>4.5&&dx*fx+dz*fz<d*.42)continue;if(Math.abs(x)>558||Math.abs(z)>558)continue;const u=hs(a+3,b+9),bi=Mundo.bioma(x,z);if(u>dG[bi]||Mundo.dEst(x,z)<3.1||ns(x*.16,z*.16)<.34)continue;const vq=vi(x,z);if(SK[vq]>1)continue;let ok=true;for(const [qx,qz,r,,l] of Mundo.PLANOS)if(l&&Math.abs(x-qx)<r*.76&&Math.abs(z-qz)<r*.76){ok=false;break}if(!ok)continue;const h=hAt(x,z);if(h<.95||Mundo.incl(x,z)>.72)continue;
      const fl=nf<NF&&hs(a+91,b)<(bi===3?.07:bi===0?.06:bi===5?.035:bi===1?.02:.01),e=(.75+hs(a,b+5)*.65)*(1-smooth((d-RG*.75)/(RG*.25))),M=fl?gN:gM,K=fl?cB:cA,m=fl?nf++:n++,o=m*16,t=hs(b,a),r=u*40,cs=Math.cos(r)*e*1.25,sn=Math.sin(r)*e*1.25;M[o]=cs;M[o+1]=0;M[o+2]=-sn;M[o+3]=0;M[o+4]=0;M[o+5]=e*(bi===2?1.35:1.08);M[o+6]=M[o+7]=0;M[o+8]=sn;M[o+9]=0;M[o+10]=cs;M[o+11]=0;M[o+12]=x;M[o+13]=h-.02;M[o+14]=z;M[o+15]=1;
      if(fl){const c=CF[(ns(x*.09,z*.09)*3.6+t*1.6)%5|0];K[m*3]=c.r;K[m*3+1]=c.g;K[m*3+2]=c.b}else{const c=CG[bi],g=SO[vq];K[m*3]=mix(c[0].r,c[1].r,t)*g;K[m*3+1]=mix(c[0].g,c[1].g,t)*g;K[m*3+2]=mix(c[0].b,c[1].b,t)*g}}
    envia(gr,n);envia(gf,nf)}
  // ---------- quem aparece em cada quadro ----------
  const fr=new THREE.Frustum(),mm4=new THREE.Matrix4(),pj=new THREE.Matrix4(),c2=new THREE.PerspectiveCamera(),es=new THREE.Sphere(),dir=V();let fino=1,ux=1e9,uz=1e9,uy=0,uw=9,up=9,ua=0,uf=0,jx=0,jz=20,lx=1e9,lz=1e9,la=0;
  const copia=(m,o,c,a,b)=>{m.instanceMatrix.array.set(c.mx.subarray(a*16,b*16),o*16);m.instanceColor.array.set(c.co.subarray(a*3,b*3),o*3)};
  function plantas(cam){cam.getWorldDirection(dir);const e=cam.matrixWorld.elements,x=e[12],y=e[13],z=e[14],w=Math.atan2(dir.x,dir.z),al=alta.userData.alcance*1.15,bl=baixa.userData.alcance;capim(jx,jz,w+Math.PI);
    if(Math.abs(x-ux)+Math.abs(z-uz)<1.5&&Math.abs(y-uy)<2&&Math.abs(Math.sin((w-uw)/2))<.035&&Math.abs(dir.y-up)<.07&&ua===al&&uf===cam.fov)return;ux=x;uz=z;uy=y;uw=w;up=dir.y;ua=al;uf=cam.fov;
    c2.fov=Math.min(150,cam.fov*1.16+4);c2.aspect=cam.aspect;c2.near=cam.near;c2.far=cam.far;c2.updateProjectionMatrix();mm4.copy(cam.matrixWorld).invert();fr.setFromProjectionMatrix(pj.multiplyMatrices(c2.projectionMatrix,mm4));
    {const M=agua.instanceMatrix.array;let n=0;es.radius=LA*.75;for(const [a,b] of pl){if(Math.max(Math.abs(a-x),Math.abs(b-z))>al*1.25+LA)continue;es.center.set(a,0,b);if(!fr.intersectsSphere(es))continue;const o=n++*16;M.fill(0,o,o+16);M[o]=M[o+5]=M[o+10]=M[o+15]=1;M[o+12]=a;M[o+14]=b}agua.count=n;agua.visible=n>0;if(n){agua.instanceMatrix.clearUpdateRanges();agua.instanceMatrix.addUpdateRange(0,n*16);agua.instanceMatrix.needsUpdate=true}}
    for(const T of tipos){const lim=T.g===alta?al:bl,np=T.im.map(()=>0),nf=T.im.map(()=>0),fp=(T.p.alta?25:14)*fino,nl=T.lg?T.lg.map(()=>0):null,pt=T.lg?Math.min(T.p.alta?perto:22,lim):lim;
      for(const c of T.cel){const dx=Math.max(0,Math.abs(c.cx-x)-CB/2),dz=Math.max(0,Math.abs(c.cz-z)-CB/2),dm=Math.hypot(dx,dz);if(dm>lim)continue;const v=fr.intersectsSphere(c.esf);if(!v&&dm>10)continue;
        if(T.lg&&dm>pt){if(T.lg.length>1)for(let i=0;i<T.lg.length;i++){const a=c.ini[i],b=c.ini[i+1];if(b>a){copia(T.lg[i],nl[i],c,a,b);nl[i]+=b-a}}else{copia(T.lg[0],nl[0],c,0,c.n);nl[0]+=c.n}continue}
        for(let i=0;i<c.n;i++){const it=c.a[i],d=Math.hypot(it[0]-x,it[2]-z);if(d>lim)continue;if(d>(T.p.alta?9:3)){es.center.set(it[0],it[1]+T.A*it[4]*.5,it[2]);es.radius=T.A*it[4]*.72+.8;if(!fr.intersectsSphere(es))continue}
          let m,n;if(d<fp&&nf[it[5]]<T.fi[it[5]].instanceMatrix.count){m=T.fi[it[5]];n=nf[it[5]]++}else if(d<pt&&np[it[5]]<T.im[it[5]].instanceMatrix.count){m=T.im[it[5]];n=np[it[5]]++}else if(T.lg){const g=T.lg.length>1?it[5]:0;m=T.lg[g];n=nl[g]++}else continue;const a=m.instanceMatrix.array,b=c.mx;for(let k=0,o=n*16,p=i*16;k<16;k++)a[o+k]=b[p+k];const g=m.instanceColor.array;g[n*3]=g[n*3+1]=g[n*3+2]=it[6]}}
      for(let i=0;i<T.im.length;i++){envia(T.im[i],np[i]);envia(T.fi[i],nf[i])}if(T.lg)for(let i=0;i<T.lg.length;i++)envia(T.lg[i],nl[i])}}
  const antes=scene.onBeforeRender;scene.onBeforeRender=function(r,s,cam,alvo){antes&&antes.apply(this,arguments);if(cam.isPerspectiveCamera)plantas(cam)};
  // terreno de perto e de longe, e detalhe das construções
  let falta=0,px0=null;function pedacos(px,pz){const al=alta.userData.alcance*1.22+8;if(Math.hypot(px-lx,pz-lz)<8&&la===al&&!falta&&!Mundo.refaz)return;Mundo.refaz=0;if(Math.hypot(px-lx,pz-lz)>60)px0=null;lx=px;lz=pz;la=al;falta=0;let cota=2;const ix=fg.index.array;let n=0;ped.forEach((e,i)=>{const v=Math.hypot(Math.max(0,Math.abs(e.x-px)-LG/2),Math.max(0,Math.abs(e.z-pz)-LG/2))<al;if(v&&!e.m){if(px0===null||cota>0||Math.hypot(e.x-px,e.z-pz)<LG*1.6){cota--;e.m=faz1(e.I,e.J)}else{falta=1;ix.set(fI[i],n);n+=fI[i].length;return}}{const pf=fino>0&&v&&e.m&&Math.hypot(Math.max(0,Math.abs(e.x-px)-LG/2),Math.max(0,Math.abs(e.z-pz)-LG/2))<13*fino;if(pf&&!e.f&&(px0===null||cota>0)){e.f=fina(e.I,e.J);e.f.geometry.boundingSphere=e.m.geometry.boundingSphere.clone();cota--}else if(pf&&!e.f)falta=1;if(e.f)e.f.visible=pf;if(e.m)e.m.visible=v&&!(pf&&e.f)}if(!v){ix.set(fI[i],n);n+=fI[i].length}});fg.setDrawRange(0,n);fg.index.needsUpdate=true;px0=1;
    for(const o of Mundo.obras||[]){const d=Math.hypot(o.x-px,o.z-pz)-o.r;const pr=!(o.m&&o.m.pend);o.det.visible=pr&&d<Math.min(42,al*.5);o.g.visible=d<al;o.perto.visible=pr&&d<Math.min(58,al*.6);o.longe.visible=!o.perto.visible}}
  tempo.total=performance.now()-T0;
  return {fino(v){fino=v;ux=1e9;ped.forEach(e=>{if(e.f)e.f.visible=false});lx=1e9},agua,inst,poe,tempo,tris:T_,terra:nq,passo(t,px,pz){TV.value=t%1000;jx=px;jz=pz;pedacos(px,pz)}}
}
const T_={}; // triângulos de cada planta (só para medir)
