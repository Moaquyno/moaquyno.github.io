// Piloto da montaria: 1º toque segue a estrada, 2º vai até o objetivo da missão, 3º para. Mexer no analógico devolve o controle.
const Rota=(()=>{const C=3,N=320,O=-480;let ok=null,via=null,D=null,modo=0,P=[],i=0,seg=null,fimR=false,alvo=null,incerto=false,solto=false,preso=0,tent=0,recalc=0,ux0=0,uz0=0,extra=new Set();
 const J=()=>window.Jogo,cel=(x,z)=>clamp(Math.floor((x-O)/C),0,N-1)+N*clamp(Math.floor((z-O)/C),0,N-1),cx=k=>(k%N)*C+O+C/2,cz=k=>(k/N|0)*C+O+C/2;
 // grade do mapa: onde a montaria cabe, e onde é estrada. Feita uma vez só, no primeiro uso
 function limpa(){ok=null;modo=0;P=[];extra.clear()}
 function monta(){if(ok)return;ok=new Uint8Array(N*N);via=new Int32Array(N*N).fill(-1);D=Mundo.ESTR.map(L=>{const Q=[];for(let k=0;k<L.length-1;k++){const [a,b]=L[k],[c,d]=L[k+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/3));for(let q=0;q<n;q++)Q.push([mix(a,c,q/n),mix(b,d,q/n)])}Q.push([...L[L.length-1]]);return Q});
  const H=new Float32Array(N*N);for(let k=0;k<N*N;k++){const x=cx(k),z=cz(k),h=H[k]=Mundo.hAt(x,z);if(h<-.45)continue;const p={x,z};Mundo.colide(p,1.6,h);if(Math.hypot(p.x-x,p.z-z)<.5)ok[k]=1}
  for(let k=N+1;k<N*N-N-1;k++)if(ok[k]&&Math.max(Math.abs(H[k]-H[k-1]),Math.abs(H[k]-H[k+1]),Math.abs(H[k]-H[k-N]),Math.abs(H[k]-H[k+N]))>2.7)ok[k]=0;
  D.forEach((Q,e)=>Q.forEach(([x,z],q)=>{const k=cel(x,z),p={x,z},h=Mundo.hAt(x,z);Mundo.colide(p,1.3,h<0?Mundo.chao(x,z,99):h);if(Math.hypot(p.x-x,p.z-z)>.7){ok[k]=0;return}ok[k]=2;via[k]=e*1000+q}))}
 // caminho mais curto dando preferência à estrada; se não der para chegar, vai até o ponto alcançável mais perto
 function acha(x0,z0,x1,z1){monta();const G=new Float32Array(N*N).fill(1e9),V=new Int32Array(N*N).fill(-1),F=new Uint8Array(N*N),h=[],a=cel(x0,z0),b=cel(x1,z1),hd=k=>Math.hypot(cx(k)-x1,cz(k)-z1)/C;
  const poe=(f,k)=>{let j=h.length;h.push([f,k]);while(j){const p=j-1>>1;if(h[p][0]<=f)break;h[j]=h[p];j=p}h[j]=[f,k]},tira=()=>{const t=h[0],u=h.pop();if(h.length){let j=0;for(;;){let c=2*j+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1][0]<h[c][0])c++;if(h[c][0]>=u[0])break;h[j]=h[c];j=c}h[j]=u}return t};
  G[a]=0;poe(hd(a),a);let me=a,md=hd(a);while(h.length){const [,k]=tira();if(F[k])continue;F[k]=1;const d=hd(k);if(d<md){md=d;me=k}if(k===b)break;const X=k%N,Z=k/N|0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const nx=X+dx,nz=Z+dz;if(nx<1||nz<1||nx>N-2||nz>N-2)continue;const n=nz*N+nx;if(F[n]||!ok[n]&&n!==b||extra.has(n))continue;const vi=ok[n]===2&&ok[k]===2;if(dx&&dz&&!vi&&(!ok[Z*N+nx]||!ok[nz*N+X]))continue;const g=G[k]+(dx&&dz?1.414:1)*(vi?1:ok[n]===2?1.6:2.4);if(g<G[n]){G[n]=g;V[n]=k;poe(g+hd(n),n)}}}
  let L=[];for(let k=me;k>=0;k=V[k]){const w=via[k];L.push(w>=0?[...D[w/1000|0][w%1000],1]:[cx(k),cz(k),0])}L.reverse();
  // tira o zigue-zague da grade
  for(let r=0;r<3;r++)L=L.map((p,j)=>j&&j<L.length-1&&!p[2]?[(L[j-1][0]+p[0]*2+L[j+1][0])/4,(L[j-1][1]+p[1]*2+L[j+1][1])/4,0]:p);if(me===b)L.push([x1,z1,0]);L[0]=[x0,z0,0];return{L,chega:me===b,falta:md*C}}
 const ang=(x,z)=>Math.atan2(x,z),dif=(a,b)=>Math.abs(giroAte(a,b));
 function perto(x,z,fora=-1){let b=null,B=1e9;D.forEach((Q,e)=>{if(e!==fora)Q.forEach((p,q)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<B){B=d;b=[e,q,d]}})});return b}
 // sentido da estrada que mais combina com o rumo atual
 function lados(e,q,rumo){const Q=D[e],r=[];for(const s of[1,-1]){const t=Q[q+s*4]||Q[q+s*2];if(t)r.push([e,q,s,dif(rumo,ang(t[0]-Q[q][0],t[1]-Q[q][1]))])}return r}
 const melhor=L=>L.sort((a,b)=>a[3]-b[3])[0];
 function estende(voa){while(!fimR&&P.length-i<60){const Q=D[seg[0]],n=seg[1]+seg[2];if(Q[n]){seg[1]=n;P.push(Q[n]);continue}
   const e=seg[0],q=seg[1],p=Q[q],a=Q[q-seg[2]*2]||p,rumo=ang(p[0]-a[0],p[1]-a[1]);let L=[];const vis=(R)=>D.forEach((T,f)=>{if(f===e)return;let b=-1,B=R;T.forEach((t,j)=>{const d=Math.hypot(t[0]-p[0],t[1]-p[1]);if(d<B){B=d;b=j}});if(b>=0)L.push(...lados(f,b,R>20?ang(T[b][0]-p[0],T[b][1]-p[1])*0+rumo:rumo))});vis(16);if(!L.length)vis(62);
   // tenta as saídas da mais reta para a mais torta, até achar uma que dê passagem
   let m=null;const usadas=new Set();for(const o of L.sort((u,v)=>u[3]-v[3])){const t=D[o[0]][o[1]],d=Math.hypot(t[0]-p[0],t[1]-p[1]);if(d<=8||voa){m=o;P.push(t);break}if(usadas.has(o[0]))continue;usadas.add(o[0]);const A=acha(p[0],p[1],t[0],t[1]);if(A.chega||A.falta<7){m=o;P.push(...A.L.slice(1));break}}
   if(!m){fimR=true;break}seg=m.slice(0,3)}}
 function liga(m,quieto){const c=Vida.cavalo,j=J();monta();extra.clear();preso=tent=0;i=0;P=[];fimR=false;alvo=null;incerto=false;
  if(m===1){const b=perto(c.x,c.z);seg=melhor(lados(b[0],b[1],c.v>1?c.yaw:j.cc.yaw)).slice(0,3);const t=D[b[0]][b[1]];if(b[2]>8&&!c.M.ave)P=acha(c.x,c.z,t[0],t[1]).L;else P=[[c.x,c.z],t];estende(c.M.ave);if(!quieto)j.aviso('Seguindo a estrada',1.4)}
  if(m===2){const p=Hist.ponto();if(!p){j.aviso('Escolha uma missão na aba Missões',2);return para()}alvo=[p[0],p[1]];if(c.M.ave){P=[[c.x,c.z],alvo]}else{const A=acha(c.x,c.z,p[0],p[1]);P=A.L;incerto=!A.chega&&A.falta>9}recalc=0;if(!quieto)j.aviso('Indo para o objetivo',1.4)}
  modo=m;solto=false;if(c.M.ave&&c.nivel<2)c.nivel=2}
 function para(t){modo=0;P=[];if(t)J().aviso(t,2)}
 function troca(){if(modo===0)liga(1);else if(modo===1&&Hist.ponto())liga(2);else{para('Você no comando');som('nota',520);return}som('nota',modo===1?760:980)}
 // roda logo depois de ler os controles: troca o analógico pelo rumo do caminho
 function passo(dt){if(!modo)return;const j=J(),eu=j.eu,c=Vida.cavalo;if(!c||!c.montado||c.M.nau||eu.estado!=='montado'){modo=0;P=[];return}
  const m=Math.hypot(eu.mv.x,eu.mv.z);if(m<.12)solto=true;else if(solto&&m>.3){para('Você no comando');return}
  if(modo===2&&(recalc+=dt)>1.5){recalc=0;const p=Hist.ponto();if(!p){eu.mv.x=eu.mv.z=0;return para()}if(Math.hypot(p[0]-alvo[0],p[1]-alvo[1])>7){const t=tent;liga(2,1);solto=true;tent=t}}
  if(modo===1)estende(c.M.ave);
  let b=i,B=1e9;for(let k=i;k<Math.min(P.length,i+9);k++){const d=Math.hypot(P[k][0]-c.x,P[k][1]-c.z);if(d<B){B=d;b=k}}i=b;
  if(B>16&&!c.M.ave&&P.length>2&&(tent<4)){tent++;const md=modo;liga(md,1);solto=true;return}
  const F=P[P.length-1],df=Math.hypot(F[0]-c.x,F[1]-c.z),ultimo=modo===2||fimR,olha=(R)=>{let k=i,s=Math.hypot(P[k][0]-c.x,P[k][1]-c.z);while(k<P.length-1&&(s<R||k===i)){s+=Math.hypot(P[k+1][0]-P[k][0],P[k+1][1]-P[k][1]);k++}return P[k]};
  if(ultimo&&df<(modo===2?incerto?5:4.2+c.M.raio:6)){const md=modo;eu.mv.x=eu.mv.z=0;eu.corre=false;if(c.M.ave&&md===2)c.nivel=0;para(md===1?'A estrada acaba aqui':incerto?'Daqui em diante é a pé ou nadando':'Chegamos!');som('nota',1100);return}
  const t=olha(3+c.v*.42),l=olha(9+c.v*1.1),d=Math.hypot(t[0]-c.x,t[1]-c.z)||1,ux=(t[0]-c.x)/d,uz=(t[1]-c.z)/d,cv=Math.max(dif(c.yaw,ang(ux,uz)),dif(ang(ux,uz),ang(l[0]-c.x,l[1]-c.z))),f=cv>1?.35:cv>.45?.75:1,perto1=ultimo?clamp(df/14,.3,1):1;
  eu.mv.x=ux*f*perto1;eu.mv.z=uz*f*perto1;eu.corre=cv<.28&&(!ultimo||df>26);
  // a câmera acompanha por trás quando ninguém está mexendo nela
  if(j.agoraR-(j.cc.mx||0)>1.6)j.cc.yaw+=giroAte(j.cc.yaw,c.yaw)*(1-Math.exp(-dt*1.6));
  // travou em alguma coisa: pula; se não resolver, marca o lugar e refaz o caminho por outro lado
  {const an=Math.hypot(c.x-ux0,c.z-uz0)/(dt||1);ux0=c.x;uz0=c.z;preso=an<1&&!c.noAr?preso+dt:Math.max(0,preso-dt*2)}if(preso>1.1){preso=0;tent++;if(ultimo&&df<26&&tent>2){const m1=modo;return para(m1===1?'A estrada acaba aqui':'Chegamos perto: o resto é a pé')}if(tent>5)return para('Caminho bloqueado: assuma o controle');if(tent%2&&!c.M.ave)Vida.pulaMontaria();else{const X=new Set(extra);for(const d of[2.5,5])for(const l of[-1.5,1.5])X.add(cel(c.x+Math.sin(c.yaw)*d+Math.cos(c.yaw)*l,c.z+Math.cos(c.yaw)*d-Math.sin(c.yaw)*l));const md=modo,q=tent;liga(md,1);extra=X;if(md===2&&!c.M.ave)P=acha(c.x,c.z,alvo[0],alvo[1]).L;i=0;solto=true;tent=q}}else if(c.v>5)tent=Math.max(0,tent-dt*.15)}
 return{limpa,monta,troca,passo,para,acha,get modo(){return modo},get caminho(){return P.slice(i)},get rotulo(){return modo===0?'Seguir estrada':modo===1&&Hist.ponto()?'Ir ao objetivo':'Parar'}}})();
