// Medium poly: cada personagem, bicho e criatura ganha uma malha fina para quando está perto. Cada triângulo vira quatro e os pontos novos sobem
const Vez=[]; // bichos desenhados neste quadro, que podem trocar para a malha fina no próximo
// para a superfície curva; as quinas duras ficam duras. O trabalho é feito aos poucos, alguns milissegundos por quadro, e guardado por modelo.
const Fino=(()=>{let lim=5.5,max=4,dobra=1,fila=[],atual=null,usados=0,vez=0;const prontos=[];
 // marca: null divide todas as arestas; número (0 a 1) divide só essa parte das arestas, as mais compridas
 function* tessela(g0,parte,cru,niv=0){const n=g0.nP,T=n/3,A=g0.attributes,P=A.position.array,N=A.normal.array,C=A.color.array,S=A.skinIndex.array,W=A.skinWeight.array,X=g0.index.array,kn=A.normal.itemSize;
  // pontos iguais dividem a mesma normal média
  let H=1;while(H<n*2)H<<=1;const tb=new Int32Array(H).fill(-1),ID=new Int32Array(n),px=new Float32Array(n),py=new Float32Array(n),pz=new Float32Array(n);let m=0;const q=v=>Math.round(v*4e4);
  for(let i=0;i<n;i++){if(i%24000===23999)yield;const v=X[i]*3,a=q(P[v]),b=q(P[v+1]),c=q(P[v+2]);let h=(Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(c,83492791))&(H-1);while(tb[h]>=0){const k=tb[h];if(q(px[k])===a&&q(py[k])===b&&q(pz[k])===c)break;h=h+1&(H-1)}if(tb[h]<0){tb[h]=m;px[m]=P[v];py[m]=P[v+1];pz[m]=P[v+2];m++}ID[i]=tb[h]}yield;
  const nx=new Float32Array(m),ny=new Float32Array(m),nz=new Float32Array(m),fx=new Float32Array(T),fy=new Float32Array(T),fz=new Float32Array(T),du=new Float32Array(m).fill(1);
  for(let t=0;t<T;t++){const a=ID[t*3],b=ID[t*3+1],c=ID[t*3+2],ux=px[b]-px[a],uy=py[b]-py[a],uz=pz[b]-pz[a],vx=px[c]-px[a],vy=py[c]-py[a],vz=pz[c]-pz[a],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1e-12;fx[t]=x/l;fy[t]=y/l;fz[t]=z/l;const w=Math.sqrt(l);for(const k of[a,b,c]){nx[k]+=x/l*w;ny[k]+=y/l*w;nz[k]+=z/l*w}}
  for(let k=0;k<m;k++){const l=Math.hypot(nx[k],ny[k],nz[k]);if(l<1e-6){du[k]=-1;continue}nx[k]/=l;ny[k]/=l;nz[k]/=l}for(let t=0;t<T;t++)for(let c=0;c<3;c++){const k=ID[t*3+c],d=fx[t]*nx[k]+fy[t]*ny[k]+fz[t]*nz[k];if(d<du[k])du[k]=d}yield;
  // cor média dos vizinhos: tons parecidos se misturam em degradê; cores diferentes continuam com a borda nítida
  const mr=new Float32Array(m),mg=new Float32Array(m),mb=new Float32Array(m),mc=new Uint8Array(m);for(let i=0;i<n;i++){const k=ID[i],v=X[i]*4;if(mc[k]<250){mr[k]+=C[v];mg[k]+=C[v+1];mb[k]+=C[v+2];mc[k]++}}for(let k=0;k<m;k++){mr[k]/=mc[k];mg[k]/=mc[k];mb[k]/=mc[k]}
  // 0 = quina viva, 1 = curva
  const cu=k=>smooth((du[k]-.30)/.35);
  // arestas mais compridas primeiro: a mesma aresta recebe a mesma decisão dos dois lados, então nunca abre fresta
  let L2=-1;if(parte){const a=[],p=Math.max(1,T/3000|0);for(let t=0;t<T;t+=p)for(let c=0;c<3;c++){const i=ID[t*3+c],j=ID[t*3+(c+1)%3],d=(px[i]-px[j])**2+(py[i]-py[j])**2+(pz[i]-pz[j])**2;a.push(Math.fround(d))}a.sort((x,y)=>y-x);L2=a[Math.floor(a.length*parte)]||0}
  // saída com pontos repetidos fundidos
  let cap=Math.max(1024,n*2),o=0;const OP=new Float32Array(cap*3),ON=new Int8Array(cap*4),OC=new Uint16Array(cap*4),OS2=new Uint8Array(cap*4),OW=new Uint8Array(cap*4),OI=new Uint32Array(n*4);let HH=1;while(HH<cap*2)HH<<=1;const t2=new Int32Array(HH).fill(-1);let oi=0;
  const V=Array.from({length:6},()=>({p:[0,0,0],n:[0,0,0],c:[0,0,0],s:[0,0,0,0],w:[0,0,0,0]}));
  const poe=v=>{const a=q(v.p[0]),b=q(v.p[1]),c=q(v.p[2]),n0=v.n[0]*127|0,n1=v.n[1]*127|0,n2=v.n[2]*127|0,c0=v.c[0]>>6,c1=v.c[1]>>6;let h=(Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(c,83492791)^Math.imul(n0+n1*131+n2*17161,2654435761)^c0*7919^c1*104729)&(HH-1);
   while(t2[h]>=0){const k=t2[h],d=k*4,e=k*3;if(q(OP[e])===a&&q(OP[e+1])===b&&q(OP[e+2])===c&&ON[d]===n0&&ON[d+1]===n1&&ON[d+2]===n2&&OC[d]>>6===c0&&OC[d+1]>>6===c1&&OS2[d]===v.s[0]){OI[oi++]=k;return}h=h+1&(HH-1)}
   t2[h]=o;const d=o*4,e=o*3;OP[e]=v.p[0];OP[e+1]=v.p[1];OP[e+2]=v.p[2];ON[d]=n0;ON[d+1]=n1;ON[d+2]=n2;for(let i=0;i<3;i++)OC[d+i]=v.c[i];OC[d+3]=65535;for(let i=0;i<4;i++){OS2[d+i]=v.s[i];OW[d+i]=v.w[i]}OI[oi++]=o++};
  for(let t=0;t<T;t++){if(t%1400===1399)yield;const I=t*3;let mk=0;for(let c=0;c<3;c++){const i=X[I+c],v=V[c],k=ID[I+c],r=cu(k)*.8;v.p[0]=P[i*3];v.p[1]=P[i*3+1];v.p[2]=P[i*3+2];let x=N[i*kn]/127,y=N[i*kn+1]/127,z=N[i*kn+2]/127;x+=(nx[k]-x)*r;y+=(ny[k]-y)*r;z+=(nz[k]-z)*r;const l=Math.hypot(x,y,z)||1;v.n[0]=x/l;v.n[1]=y/l;v.n[2]=z/l;{const a=C[i*4],b=C[i*4+1],c=C[i*4+2],df=(Math.abs(a-mr[k])+Math.abs(b-mg[k])+Math.abs(c-mb[k]))/(a+b+c+1500),z=.85*cu(k)*(1-smooth((df-.10)/.16));v.c[0]=a+(mr[k]-a)*z;v.c[1]=b+(mg[k]-b)*z;v.c[2]=c+(mb[k]-c)*z}for(let q=0;q<4;q++){v.s[q]=S[i*4+q];v.w[q]=W[i*4+q]}}
   for(let c=0;c<3;c++){const a=V[c],b=V[(c+1)%3],v=V[3+c];let i=ID[I+c],j=ID[I+(c+1)%3];if(i>j){const x=i;i=j;j=x}if(L2>=0){if((px[i]-px[j])**2+(py[i]-py[j])**2+(pz[i]-pz[j])**2<=L2)continue}mk|=1<<c;const mx=(px[i]+px[j])/2,my=(py[i]+py[j])/2,mz=(pz[i]+pz[j])/2,ex=px[j]-px[i],ey=py[j]-py[i],ez=pz[j]-pz[i],L=Math.hypot(ex,ey,ez);
     // projeta o meio nos planos tangentes das duas pontas (superfície curva)
     const di=(mx-px[i])*nx[i]+(my-py[i])*ny[i]+(mz-pz[i])*nz[i],dj=(mx-px[j])*nx[j]+(my-py[j])*ny[j]+(mz-pz[j])*nz[j];let f=.62*Math.min(cu(i),cu(j)),X0=-(di*nx[i]+dj*nx[j])/2*f,Y0=-(di*ny[i]+dj*ny[j])/2*f,Z0=-(di*nz[i]+dj*nz[j])/2*f;const D=Math.hypot(X0,Y0,Z0),M=L*.14;if(D>M){X0*=M/D;Y0*=M/D;Z0*=M/D}
     v.p[0]=mx+X0;v.p[1]=my+Y0;v.p[2]=mz+Z0;const x=a.n[0]+b.n[0],y=a.n[1]+b.n[1],z=a.n[2]+b.n[2],l=Math.hypot(x,y,z)||1;v.n[0]=x/l;v.n[1]=y/l;v.n[2]=z/l;for(let q=0;q<3;q++)v.c[q]=a.c[q]+b.c[q]>>1;
     // pesos dos ossos: soma dos dois lados, até quatro ossos
     const s=v.s,w=v.w;s[0]=s[1]=s[2]=s[3]=0;w[0]=w[1]=w[2]=w[3]=0;let k=0;for(const u of[a,b])for(let q=0;q<4;q++){if(!u.w[q])continue;let e=0;while(e<k&&s[e]!==u.s[q])e++;if(e===k){if(k>3)continue;s[k++]=u.s[q]}w[e]+=u.w[q]/2}let so=0;for(let q=1;q<4;q++){w[q]=Math.floor(w[q]);so+=w[q]}w[0]=255-so}
   const F=(a,b,c)=>{poe(V[a]);poe(V[b]);poe(V[c])};
   if(mk===7){F(0,3,5);F(3,1,4);F(5,4,2);F(3,4,5)}else if(!mk)F(0,1,2);else if(mk===1){F(0,3,2);F(3,1,2)}else if(mk===2){F(1,4,0);F(4,2,0)}else if(mk===4){F(2,5,1);F(5,0,1)}
   else if(mk===3){F(3,1,4);F(0,3,4);F(0,4,2)}else if(mk===6){F(4,2,5);F(1,4,5);F(1,5,0)}else{F(5,0,3);F(2,5,3);F(2,3,1)}}
  yield;
  // segunda passada: dobra as faces partindo as arestas mais compridas
  let r={OP,ON,OC,OS2,OW,OI,o,oi};if(!parte){const at=(a,k,z)=>({array:a.slice(0,o*k),itemSize:k,normalized:z}),g1=()=>({nP:oi,attributes:{position:at(OP,3),normal:at(ON,4,true),color:at(OC,4,true),skinIndex:at(OS2,4),skinWeight:at(OW,4,true)},index:{array:OI.slice(0,oi)}});if(niv>0&&oi/3<140000)r=yield* tessela(g1(),null,1,niv-1);else if(dobra&&oi/3<60000)r=yield* tessela(g1(),.335,1)}
  if(parte||cru)return r;
  return junta(g0,A,X,r.OP,r.ON,r.OC,r.OS2,r.OW,r.OI,r.o,r.oi)}
 function junta(g0,A,X,OP,ON,OC,OS2,OW,OI,o,oi){
  // junta com as versões média e longe, na mesma geometria
  const nv=A.position.count,tot=o+nv,g=new THREE.BufferGeometry(),cat=(O,k,K)=>{const s=A[k],r=new O.constructor(tot*K);r.set(O.subarray(0,o*K));if(s.itemSize===K)r.set(s.array,o*K);else for(let i=0;i<nv;i++)for(let q=0;q<K;q++)r[(o+i)*K+q]=q<s.itemSize?s.array[i*s.itemSize+q]:0;g.setAttribute(k,new THREE.BufferAttribute(r,K,s.normalized))};cat(OP,'position',3);cat(ON,'normal',4);cat(OC,'color',4);cat(OS2,'skinIndex',4);cat(OW,'skinWeight',4);
  const I=new Uint32Array(oi+X.length);I.set(OI.subarray(0,oi));for(let i=0;i<X.length;i++)I[oi+i]=X[i]+o;g.setIndex(new THREE.BufferAttribute(I,1));g.nS=oi;g.nP=g0.nP;g.nL=g0.nL;g.base=g0;g.setDrawRange(oi,g0.nP);return g}
 const guarda=(g0,g)=>{g0.sup=g;prontos.push(g0);let tot=0;for(const v of prontos)if(v.sup)tot+=v.sup.nS;while(tot>5.4e6&&prontos.length>2){const v=prontos.shift();if(v.sup){tot-=v.sup.nS;const s=v.sup;v.sup=null;s.velha=1}}if(prontos.length>26){const v=prontos.shift();if(v!==g0&&v.sup){const s=v.sup;v.sup=null;s.velha=1}}};
 let hp=1,qq=2;try{const h=localStorage.caramHP;if(h==='0'||h==='1'||h==='2')hp=+h}catch(e){}
 const S={get lim(){return lim},get hp(){return hp},set hp(v){hp=v;try{localStorage.caramHP=v}catch(e){}for(const v of prontos)if(v.sup){v.sup.velha=1;v.sup=null}prontos.length=0},qualidade(q,k=1){qq=q;lim=[0,5,8.5][q]*k*(hp>1?1.3:1);max=[0,4,7][q]+(hp>1?3:0)},
 // agora: monta na hora (jogador e cenas de rosto)
 ja(g0){if(!g0||!g0.nP||g0.sup)return g0&&g0.sup||g0;const it=tessela(g0);let r;do r=it.next();while(!r.done);guarda(g0,r.value);return r.value},
 pede(g0,eu){if(g0.sup||g0.pedida||!g0.nP)return;g0.pedida=1;g0.niv=g0.nP>96000?0:eu?(hp>1||hp&&qq>1?1:0):hp>1?1:0;fila.push(g0)},
 // chamada uma vez por quadro
 passo(ms=4){usados=0;vez++;const t=performance.now();while((atual||fila.length)&&performance.now()-t<ms){if(!atual){const g=fila.shift();atual={g,it:tessela(g,null,0,g.niv||0)}}const r=atual.it.next();if(r.done){atual.g.pedida=0;guarda(atual.g,r.value);atual=null}}},
 // escolhe o trecho da malha conforme a distância e troca pela fina quando ela fica pronta
 desenha(m,d,corte,eu){const g=m.geometry;if(!g.nP)return true;const b=g.base||g,L=eu?Math.max(lim,lim&&7):lim;const perto=lim>0&&d<L&&(eu||usados<max);if(perto){usados++;if(!g.nS){if(b.sup)m.proxima=b.sup;else S.pede(b,eu)}}const o=g.nS||0,lg=d>corte;if(perto&&o)g.setDrawRange(0,o);else g.setDrawRange(o+(lg?g.nP:0),lg?g.nL:g.nP);return lg},
 sombra(m,lg){const g=m.geometry;if(!g.nP)return;const o=g.nS||0;g.setDrawRange(o+(lg?g.nP:0),lg?g.nL:g.nP)},
 troca(m){if(m.proxima){const p=m.proxima,g=m.geometry;m.proxima=null;if(p.base===(g.base||g))m.geometry=p}}};
 return S})();
