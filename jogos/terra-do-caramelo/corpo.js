// Personagem low poly: facetas esculpidas e presas às 20 juntas capturadas dos vídeos. Tudo (corpo, roupa, armadura e arma) vira UMA malha com ossos.
const PZ={}; // ajudantes de escultura divididos entre corpo, chinela, itens, classes2, bichos e montaria
const {REP,V,clamp,mix,smooth,gauss,canvasTex,pts,prof,funde,hexN,tom,mescla,acaso,curva,PECAS,peca,junta,duplo,matPele,OS,Ossos,viva,vestePessoa,pecasPessoa,PRONTAS,geoItem,pecaPronta,CK,Corpo}=(()=>{
// Juntas: 0 quadril,1/2 quadril E/D,3 peito,4/5 ombro,6/7 cotovelo,8/9 punho,10/11 mão,12/13 joelho,14/15 tornozelo,16/17 ponta do pé,18 cabeça,19 nariz
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>x<a?a:x>b?b:x, mix=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const gauss=(x,y,cx,cy,sx,sy)=>Math.exp(-(((x-cx)/sx)**2+((y-cy)/sy)**2));
function canvasTex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(...rep);t.anisotropy=8;return t}

const pts=n=>Array.from({length:n},()=>V());
const prof=(keys,n)=>{const r=[];for(let i=0;i<n;i++){const t=i/(n-1);let k=0;while(k<keys.length-2&&keys[k+1][0]<t)k++;
  const [a,x]=keys[k],[b,y]=keys[k+1];r.push(mix(x,y,smooth((t-a)/(b-a))))}return r};

// Junta todas as malhas de um grupo numa só, com cor por vértice: poupa o celular
function funde(G){
  G.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(G.matrixWorld).invert(),p=[],n=[],c=[],ix=[],v=V(),nm=new THREE.Matrix3(),M=new THREE.Matrix4();let o=0;
  G.traverse(e=>{if(!e.isMesh)return;M.multiplyMatrices(inv,e.matrixWorld);nm.getNormalMatrix(M);const g=e.geometry,P=g.attributes.position,N=g.attributes.normal,C=e.material.vertexColors&&g.attributes.color,neg=M.determinant()<0,q=e.material.color;
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();n.push(v.x,v.y,v.z);if(C)c.push(C.getX(i),C.getY(i),C.getZ(i));else c.push(q.r,q.g,q.b)}
    const I=g.index,t=I?I.count:P.count;for(let i=0;i<t;i+=3){const a=I?I.getX(i):i,b=I?I.getX(i+1):i+1,d=I?I.getX(i+2):i+2;neg?ix.push(o+a,o+d,o+b):ix.push(o+a,o+b,o+d)}o+=P.count});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);const e=new THREE.Mesh(g,MATV);e.castShadow=e.receiveShadow=true;G.clear();G.add(e);return G}
// ---------- cores ----------
const _hx={},_hc={c:null};
const hexN=c=>typeof c==='number'?c:_hx[c]??(_hx[c]=(_hc.c||(_hc.c=new THREE.Color())).set(c).getHex());
const tom=(c,f)=>{c=hexN(c);const e=v=>Math.max(0,Math.min(255,Math.round(v*f)));return e(c>>16)<<16|e(c>>8&255)<<8|e(c&255)};
const mescla=(a,b,t)=>{a=hexN(a);b=hexN(b);const m=s=>Math.round(mix(a>>s&255,b>>s&255,t));return m(16)<<16|m(8)<<8|m(0)};
const lumi=c=>{c=hexN(c);return((c>>16)*2+(c>>8&255)*3+(c&255))/6};
const acaso=(i,j,k)=>{let h=(i*374761393+j*668265263+k*2147483647)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const curva=(K,t)=>{let k=0;while(k<K.length-2&&K[k+1][0]<t)k++;const [a,x]=K[k],[b,y]=K[k+1];return mix(x,y,smooth((t-a)/(b-a)))};
const reta=(K,t)=>{let k=0;while(k<K.length-2&&K[k+1][0]<t)k++;const [a,x]=K[k],[b,y]=K[k+1];return mix(x,y,clamp((t-a)/(b-a),0,1))};
// ---------- ferramentas de escultura em facetas ----------
const G2=Math.PI/180,gira=n=>Array.from({length:n},(_,i)=>i/n*Math.PI*2);
// contorno arredondado (entre elipse e retângulo): w meia largura, f para a frente, b para trás
const oval=(a,w,f,b,n=2.6)=>{const s=Math.sin(a),c=Math.cos(a),r=Math.pow(Math.pow(Math.abs(s/w),n)+Math.pow(Math.abs(c/(c>0?f:b)),n),-1/n);return[s*r,c*r]};
// une anéis de baixo para cima; a diagonal das facetas é espelhada nos dois lados do corpo
function tece(l,L,cor,{topo,baixo,z=0}={}){const f=typeof cor==='function'?cor:()=>cor,n=L[0].length;for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,a=L[j][i],b=L[j][k],d=L[j+1][k],e=L[j+1][i],c=f(j,i);if(c===null)continue;(a[0]+b[0]+d[0]+e[0]<0)===(j%2===0)?l.q([a,b,d,e],c):l.q([b,d,e,a],c)}
  if(topo!==undefined)l.q([...L[L.length-1]],topo);if(baixo!==undefined)l.q([...L[0]].reverse(),baixo);return l}
// superfície em volta do eixo y. ys: alturas de baixo para cima; A: ângulos (0 = frente, + = lado esquerdo do corpo); f(a,y)=>[x,y,z]
class Casca{
  constructor(ys,A,f){this.y=ys;this.A=A;this.f=f;this.L=ys.map((y,j)=>A.map((a,i)=>f(a,y,j,i)))}
  // cor(a,y,j,i) com o centro da face
  desenha(l,cor,o){const A=this.A,n=A.length,Y=this.y,f=typeof cor==='function'?(j,i)=>{const a=A[i],b=i+1<n?A[i+1]:A[0]+Math.PI*2;return cor((a+b)/2,(Y[j]+Y[j+1])/2,j,i)}:cor;return tece(l,this.L,f,o)}
  // ponto na superfície afastado t para fora
  p(a,y,t=0){const Y=this.y,A=this.A,n=A.length,T=Math.PI*2;a=((a%T)+T)%T;let j=0;while(j<Y.length-2&&Y[j+1]<y)j++;let i=n-1;while(i>0&&A[i]>a)i--;const k=(i+1)%n,a1=k?A[k]:T,u=(a-A[i])/(a1-A[i]),v=clamp((y-Y[j])/(Y[j+1]-Y[j]),-.3,1.3),P=this.L[j][i],Q=this.L[j][k],R=this.L[j+1][k],S=this.L[j+1][i],o=[0,0,0];
    for(let q=0;q<3;q++)o[q]=mix(mix(P[q],Q[q],u),mix(S[q],R[q],u),v);if(!t)return o;const d=q=>mix(Q[q]-P[q],R[q]-S[q],v),e=q=>mix(S[q]-P[q],R[q]-Q[q],u),X=[d(0),d(1),d(2)],Z=[e(0),e(1),e(2)],N=[X[1]*Z[2]-X[2]*Z[1],X[2]*Z[0]-X[0]*Z[2],X[0]*Z[1]-X[1]*Z[0]],m=t/(Math.hypot(...N)||1);return[o[0]+N[0]*m,o[1]+N[1]*m,o[2]+N[2]*m]}
  raio(a,y){const p=this.p(a,y);return Math.hypot(p[0],p[2])}
}
// adesivo: polígono [x,y] (anti-horário visto de fora) colado na superfície em volta de (a0,y0)
function cola(l,S,a0,y0,P,cor,t=.003,cen){const r=S.raio(a0,y0),q=p=>S.p(a0+p[0]/r,y0+p[1],t),c=q(cen||[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length]),v=P.map(q);const vr=l.vr;l.vr=0;for(let i=0;i<v.length;i++)l.t(c,v[i],v[(i+1)%v.length],Array.isArray(cor)?cor[i%cor.length]:cor);l.vr=vr;return l}
const ret=(w,h,c=0)=>c?[[-w+c,-h],[w-c,-h],[w,-h+c],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c],[-w,-h+c]]:[[-w,-h],[w,-h],[w,h],[-w,h]];
const roda=(r,n,g=0,r2=r)=>Array.from({length:n},(_,i)=>{const a=g+i/n*Math.PI*2,q=i%2?r2:r;return[Math.cos(a)*q,Math.sin(a)*q]});
// fita colada acompanhando pontos [a,y] da superfície
function fita(l,S,P,w,cor,t=.003){const vr=l.vr;l.vr=0;for(let i=0;i<P.length-1;i++){const [a,y]=P[i],[b,z]=P[i+1],r=S.raio((a+b)/2,(y+z)/2),dx=(b-a)*r,dy=z-y,m=Math.hypot(dx,dy)||1,ex=-dy/m*w/r,ey=dx/m*w;l.q([S.p(a-ex,y-ey,t),S.p(b-ex,z-ey,t),S.p(b+ex,z+ey,t),S.p(a+ex,y+ey,t)],cor)}l.vr=vr;return l}
// camada por cima da superfície, entre duas linhas de altura: cabelo, barba, faixa, elmo. t(u,a): espessura
function capa(l,S,A,lo,hi,U,t,cor,{fecha=false}={}){const L=U.map(u=>A.map(a=>{const y=mix(lo(a),hi(a),u);return S.p(a,y,t(u,a))})),n=A.length,f=typeof cor==='function'?cor:()=>cor;for(let j=0;j<L.length-1;j++)for(let i=0;i<(fecha?n:n-1);i++){const k=(i+1)%n,a=L[j][i],b=L[j][k],d=L[j+1][k],e=L[j+1][i],c=f((U[j]+U[j+1])/2,A[i]+(k?A[k]-A[i]:.2)/2,j,i);if(c===null)continue;(a[0]+b[0]<0)===(j%2===0)?l.q([a,b,d,e],c):l.q([b,d,e,a],c)}return L}
// mecha: fio grosso facetado e achatado. P: [[x,y,z,largura,altura]...]; fora: lado que fica para cima
function mecha(l,P,fora,cor){const a=V(),d=V(),n=V(),s=V(),F=V(...fora),L=P.map((p,i)=>{const p0=P[Math.max(0,i-1)],p1=P[Math.min(P.length-1,i+1)];d.set(p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]).normalize();s.crossVectors(d,F).normalize();n.crossVectors(s,d);const q=(u,v)=>[p[0]+s.x*u+n.x*v,p[1]+s.y*u+n.y*v,p[2]+s.z*u+n.z*v],w=p[3],h=p[4]??p[3]*.6;return[q(w,0),q(0,-h*.5),q(-w,0),q(0,h)]});const f=typeof cor==='function'?cor:()=>cor;
  for(let j=0;j<L.length-1;j++)for(let i=0;i<4;i++){const k=(i+1)%4;l.q([L[j][i],L[j][k],L[j+1][k],L[j+1][i]],f(j,i))}l.q([...L[0]].reverse(),f(0,0));l.q([...L[L.length-1]],f(L.length-2,0));return l}
// ---------- peças guardadas ----------
// k: chave; f(l): desenha num LP; w: osso (peça rígida, no espaço do osso) ou função (x,y,z)=>[osso a, osso b, peso de b] (no espaço do corpo parado)
const PECAS=new Map();
function peca(k,f,w,o){let g=PECAS.get(k);if(!g){if(PECAS.size>1400)PECAS.clear();const l=new LP(11);l.varia(.012);f(l);g=l.n?l.malha({ao:.30,liso:.25,...o}):{};if(l.n&&typeof w==='function')pesa(g,w);PECAS.set(k,g)}return g}
function pesa(g,w){const P=g.attributes.position.array,n=P.length/3,S=new Uint8Array(n*4),W=new Uint8Array(n*4);for(let i=0;i<n;i++){const [a,b,t]=w(P[i*3],P[i*3+1],P[i*3+2]),q=Math.round(clamp(t,0,1)*255);S[i*4]=a;S[i*4+1]=b;W[i*4]=255-q;W[i*4+1]=q}g.S=S;g.W=W;return g}
// junta peças numa malha só. p: [geometria, osso, {e: escala, o: deslocamento}]; R: posição de repouso de cada osso
function junta(L,R){let nv=0;L=L.filter(p=>p&&p[0]&&p[0].attributes&&p[0].attributes.position);for(const [g] of L)nv+=g.attributes.position.count;
  const P=new Float32Array(nv*3),N=new Int8Array(nv*4),C=new Uint16Array(nv*4),S=new Uint8Array(nv*4),W=new Uint8Array(nv*4),I=nv>65535?new Uint32Array(nv):new Uint16Array(nv);let v=0;
  for(const [g,b,t] of L){const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,m=g.attributes.position.count,kn=g.attributes.normal.itemSize,kc=g.attributes.color.itemSize,e=t&&t.e||[1,1,1],o=t&&t.o||[0,0,0],neg=e[0]*e[1]*e[2]<0,tc=t&&t.c,r0=!g.S&&R&&R[b]||[0,0,0];
    for(let i=0;i<m;i++){const a=(v+i)*3,d=(v+i)*4;let r=i*3;P[a]=p[r]*e[0]+o[0]+r0[0];P[a+1]=p[r+1]*e[1]+o[1]+r0[1];P[a+2]=p[r+2]*e[2]+o[2]+r0[2];r=i*kn;N[d]=e[0]<0?-n[r]:n[r];N[d+1]=e[1]<0?-n[r+1]:n[r+1];N[d+2]=e[2]<0?-n[r+2]:n[r+2];r=i*kc;if(tc){C[d]=c[r]*.42+tc[0];C[d+1]=c[r+1]*.42+tc[1];C[d+2]=c[r+2]*.42+tc[2]}else{C[d]=c[r];C[d+1]=c[r+1];C[d+2]=c[r+2]}C[d+3]=65535;if(g.S){S[d]=g.S[i*4];S[d+1]=g.S[i*4+1];W[d]=g.W[i*4];W[d+1]=g.W[i*4+1]}else{S[d]=b;W[d]=255}
      const f=i%3;I[v+i]=v+i+(neg&&f?(f===1?1:-1):0)}v+=m}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('color',new THREE.BufferAttribute(C,4,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(S,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(W,4,true));g.setIndex(new THREE.BufferAttribute(I,1));return g}
// perto e longe na mesma geometria: cada desenho escolhe o trecho (setDrawRange), sem trocar de malha
function duplo(a,b){const g=new THREE.BufferGeometry(),n=a.attributes.position.count,m=n+b.attributes.position.count;for(const k in a.attributes){const p=a.attributes[k],q=b.attributes[k],r=new p.array.constructor(p.array.length+q.array.length);r.set(p.array);r.set(q.array,p.array.length);g.setAttribute(k,new THREE.BufferAttribute(r,p.itemSize,p.normalized))}
  const x=a.index.array,y=b.index.array,I=m>65535?new Uint32Array(x.length+y.length):new Uint16Array(x.length+y.length);I.set(x);for(let i=0;i<y.length;i++)I[x.length+i]=y[i]+n;g.setIndex(new THREE.BufferAttribute(I,1));g.nP=x.length;g.nL=y.length;g.setDrawRange(0,g.nP);return g}
let _mp=null;const matPele=()=>{if(!_mp){_mp=new THREE.MeshLambertMaterial({vertexColors:true,color:new THREE.Color(1.14,1.13,1.12)});_mp.aro=1}return _mp};
// ---------- ossos ----------
const OS={bacia:0,abd:1,peito:2,pesc:3,cab:4,palp:5,solto:6,bE:7,bD:8,aE:9,aD:10,mE:11,mD:12,dedos:13,cE:14,cD:15,kE:16,kD:17,pE:18,pD:19,ptE:20,ptD:21,arma:22,arma2:23};
// posição de cada osso com o corpo parado em pé, braços soltos (os que ficam em 0 são peças soltas)
const YB=.93,YP=1.43,XO=.194,YO=1.418,YC=1.128,XQ=.10,YJ=.49;
const REP=(()=>{const r=Array.from({length:24},()=>[0,0,0]);r[0]=r[1]=[0,YB,0];r[2]=r[3]=[0,YP,0];r[4]=r[5]=[0,1.69,0];r[7]=[XO,YO,0];r[8]=[-XO,YO,0];r[9]=[XO,YC,0];r[10]=[-XO,YC,0];r[14]=[XQ,YB,0];r[15]=[-XQ,YB,0];r[16]=[XQ,YJ,0];r[17]=[-XQ,YJ,0];return r})();
// ossos sem Object3D: as matrizes são escritas direto, já descontando a posição de repouso
class Ossos extends THREE.Skeleton{constructor(n){super(new Array(n).fill(null),Array.from({length:n},()=>new THREE.Matrix4()));this.o=new Float32Array(n*3)}
  update(){}
  sujo(){if(this.boneTexture)this.boneTexture.needsUpdate=true}
  poe(i,x,y,z,p,a=1,b=1,c=1){const m=this.boneMatrices,o=i*16,r=REP[i],q=this.o;m[o]=x.x*a;m[o+1]=x.y*a;m[o+2]=x.z*a;m[o+3]=0;m[o+4]=y.x*b;m[o+5]=y.y*b;m[o+6]=y.z*b;m[o+7]=0;m[o+8]=z.x*c;m[o+9]=z.y*c;m[o+10]=z.z*c;m[o+11]=0;q[i*3]=p.x;q[i*3+1]=p.y;q[i*3+2]=p.z;m[o+12]=p.x-m[o]*r[0]-m[o+4]*r[1]-m[o+8]*r[2];m[o+13]=p.y-m[o+1]*r[0]-m[o+5]*r[1]-m[o+9]*r[2];m[o+14]=p.z-m[o+2]*r[0]-m[o+6]*r[1]-m[o+10]*r[2];m[o+15]=1}
  some(i){this.boneMatrices.fill(0,i*16,i*16+15);this.boneMatrices[i*16+15]=1}
  // matriz do osso de verdade (origem na junta), para quem pendura coisas nele
  copia(i,e){const M=this.boneMatrices;for(let k=0;k<16;k++)e[k]=M[i*16+k];e[12]=this.o[i*3];e[13]=this.o[i*3+1];e[14]=this.o[i*3+2]}}
// ---------- letras em traços ----------
const TRA={A:'00-04-16-36-44-40/02-42',B:'00-06-36-45-44-33-03/33-42-41-30-00',C:'45-36-16-05-01-10-30-41',D:'00-06-26-44-42-20-00',E:'46-06-00-40/03-33',F:'46-06-00/03-33',G:'45-36-16-05-01-10-30-41-43-23',H:'00-06/40-46/03-43',I:'00-06',J:'36-31-20-10-01',K:'00-06/46-03-40',L:'06-00-40',M:'00-06-23-46-40',N:'00-06-40-46',O:'10-01-05-16-36-45-41-30-10',P:'00-06-36-45-44-33-03',Q:'10-01-05-16-36-45-41-30-10/22-40',R:'00-06-36-45-44-33-03/23-40',S:'45-36-16-05-04-13-33-42-41-30-10-01',T:'06-46/26-20',U:'06-01-10-30-41-46',V:'06-20-46',W:'06-10-23-30-46',X:'00-46/06-40',Y:'06-23-46/23-20',Z:'06-46-00-40',0:'10-01-05-16-36-45-41-30-10',1:'05-16-10',2:'05-16-36-45-44-00-40',3:'05-16-36-45-44-33-42-41-30-10-01'};
// escreve t em S com o centro em (a0,y0); H: altura da letra; largura máxima LM
function escreve(l,S,t,a0,y0,H,LM,cor,sombra,off=.004){t=t.toUpperCase();const hif=t.indexOf('-');const lin=t.length>8&&hif>0?[t.slice(0,hif+1),t.slice(hif+1)]:[t];lin.forEach((s,n)=>{const G=[];let W=0;for(const h of s.normalize('NFD')){if(h==='\u0301'){G[G.length-1].ac=1;continue}if(h===' '){W+=2.2;continue}const w=h==='I'||h==='!'?0:h==='-'?2:h==='1'?1:4;G.push({h,x:W,w});W+=w+1.9}W-=1.9;const hh=lin.length>1?H*.58:H,k=Math.min(hh/6,LM/(W+1)),ky=Math.max(k,hh/6*.8),yb=y0+(lin.length>1?(n?-hh*1.12:.08*hh):-hh/2),e=k*.62;
   const seg=(x0,v0,x1,v1,c,ee,o)=>{const dx=(x1-x0)*k,dy=(v1-v0)*ky,m=Math.hypot(dx,dy)||1,ux=dx/m*ee*.8,uy=dy/m*ee*.8,px=-dy/m*ee,py=dx/m*ee,X=(x0-W/2)*k,Y=v0*ky+yb-y0;cola(l,S,a0,y0,[[X-ux+px,Y-uy+py],[X-ux-px,Y-uy-py],[X+dx+ux-px,Y+dy+uy-py],[X+dx+ux+px,Y+dy+uy+py]],c,o)};
   for(const [c,ee,o] of sombra===undefined?[[cor,e,off]]:[[sombra,e*1.75,off*.7],[cor,e,off*1.5]])for(const g of G){if(g.h==='!'){seg(g.x,0,g.x,.25,c,ee,o);seg(g.x,2,g.x,6,c,ee,o);continue}if(g.h==='-'){seg(g.x,3,g.x+2,3,c,ee,o);continue}const T=TRA[g.h];if(!T)continue;for(const r of T.split('/')){const P=r.split('-').map(q=>[+q[0],+q[1]]);for(let i=0;i<P.length-1;i++)seg(g.x+P[i][0],P[i][1],g.x+P[i+1][0],P[i+1][1],c,ee,o)}if(g.ac)seg(g.x+1.8,7.4,g.x+3,8.6,c,ee,o)}})}
// MD: 1 enquanto monta a versão simples (inimigos), com menos lados e sem os detalhes miúdos
let MD=0;const nivel=v=>{MD=v};
// ---------- cabeça ----------
const AF=[0,11,23,36,52,72,94,120,150,180].map(a=>a*G2),AFL=[0,30,70,115,180].map(a=>a*G2);
const volta=A=>[...A,...A.slice(1,-1).reverse().map(a=>Math.PI*2-a)];
const ang=a=>{a=Math.abs(a);return a>Math.PI?Math.PI*2-a:a};
// superfície da cabeça (sem nariz, olhos nem orelhas). Origem no centro, queixo em −.125, topo em +.145
function cabF(qx=1){const jw=mix(.80,1.22,(qx-.5)/1.1),ql=(qx-1)*.010;return(a0,y)=>{const a=ang(a0),
   w=curva([[-.128,.030*jw],[-.112,.052*jw],[-.085,.077*mix(1,jw,.8)],[-.050,.093*mix(1,jw,.4)],[-.015,.101],[.030,.103],[.070,.101],[.100,.089],[.128,.060],[.146,.018]],y),
   f=curva([[-.128,.074],[-.112,.093],[-.085,.095],[-.055,.093],[-.02,.097],[.012,.094],[.036,.103],[.066,.101],[.098,.086],[.128,.054],[.146,.016]],y)+(y<-.07?ql*1.3:0),
   b=curva([[-.128,-.030],[-.112,.004],[-.088,.050],[-.055,.082],[0,.106],[.050,.114],[.090,.104],[.125,.070],[.146,.016]],y);
   let n=y<-.09?2.1:2.45;let[x,z]=oval(a,w,f,Math.max(.004,b),n);if(b<0&&z<0)z=-b*1;
   const e=gauss(a,y,.40,.004,.20,.022),m=gauss(a,y,.78,-.030,.30,.026),t=gauss(a,y,0,-.068,.34,.022),k=1-.085*e+.045*m+.045*t;x*=mix(1,k,.7);z*=k;return[a0>Math.PI?-x:x,y,z]}}
const AFM=[0,14,32,54,84,122,155,180].map(a=>a*G2),YCABM=[-.128,-.112,-.080,-.048,-.010,.030,.066,.104,.132,.146];
const YCAB=[-.128,-.114,-.092,-.068,-.044,-.018,.006,.030,.054,.082,.110,.132,.146],YCABL=[-.128,-.10,-.05,.01,.06,.11,.146];
const _cb={};const cabS=(qx=1,lg)=>{const k=qx+(lg?'~':MD?'m':'');return _cb[k]||(_cb[k]=new Casca(lg?YCABL:MD?YCABM:YCAB,volta(lg?AFL:MD?AFM:AF),cabF(qx)))};
// linha do cabelo: testa, têmpora, costeleta, atrás da orelha e nuca
const LIN=[[0,.086],[.35,.088],[.72,.070],[1.02,.052],[1.18,.0],[1.32,-.030],[1.50,.020],[1.72,.018],[1.95,-.034],[2.4,-.062],[3.15,-.070]];
const linha=(d=0,L=LIN)=>a=>reta(L,ang(a))+d;
const ACA=volta([0,14,28,44,60,74,90,112,140,160,180].map(a=>a*G2)),ACAM=volta([0,18,42,64,88,125,155,180].map(a=>a*G2)),ACAL=volta([0,45,75,115,180].map(a=>a*G2));
const topoC=()=>.1455,UC=[0,.10,.30,.52,.72,.88,1],UCL=[0,.2,.6,1],UCM=[0,.10,.35,.68,1];
// casco de cabelo: espessura t(u,a) na superfície S, da linha lo até o topo
function casco(l,S,lg,lo,t,cor){const U=lg?UCL:MD?UCM:UC,u2=U.map(u=>Math.sin(u*Math.PI/2)),L=capa(l,S,lg?ACAL:MD?ACAM:ACA,lo,topoC,u2,(u,a)=>u<=0?-.004:t(u,ang(a),a),cor,{fecha:true});l.q([...L[L.length-1]],typeof cor==='function'?cor(1,0,9,0):cor);return L}
// fios penteados para trás, colados na cabeça, e uns poucos soltos na têmpora
function soltos(S,M,E,h,h2){const N=MD?7:17;for(let i=0;i<N;i++){const t=i/(N-1),a0=mix(-1.15,1.15,t),y0=linha()(a0)+.004,P=[];for(let k=0;k<=4;k++){const u=k/4,a=a0*(1+u*1.5),y=mix(y0,.118+.02*Math.cos(a0),Math.sin(u*Math.PI*.55))-.055*smooth((u-.6)/.4)*Math.abs(t-.5)*2,p=S.p(a,Math.min(y,.143),.013+.007*Math.sin(u*3)+.0015*(i%2));P.push([...p,.0068*(k===0||k===4?.35:1),.0050])}M(P,[Math.sin(a0),.6,Math.cos(a0)],(j,q)=>(i+(q>1?1:0))%2?h:h2)}
  if(!MD)for(const s of E)for(let i=0;i<3;i++){const x=s*(.074+.006*i),p=S.p(s*(.92+.05*i),.060-.006*i,.010),q=S.p(s*(1.12+.05*i),.018-.004*i,.012),r=S.p(s*(1.20+.04*i),-.020-.012*i,.012);M([[...p,.0016,.0012],[...q,.0022,.0016],[...r,.0005,.0005]],[s,.1,.6])}}
function fCabelo(l,o,lg,ch){const cab=o.cabelo||'curto',h=hexN(o.hair),h2=tom(h,lumi(h)<60?1.42:1.18),h3=tom(h,.80),S=cabS(1,lg),M=(P,f,c)=>mecha(l,P,f,c||((j,i)=>i===2||i===3?h2:h)),e=t=>ch?Math.min(t,.0105):t,q=(j,i)=>acaso(i,j,3)>.72?h2:h;
  const B=(a,y,t=0)=>S.p(a,y,t),cC=(u,a,j,i)=>q(j,i);if(cab==='careca')return;
  const E=[1,-1];
  if(cab==='curto'||cab==='topete'){
    casco(l,S,lg,linha(),(u,a)=>a>.9&&u<.35?.006:e((cab==='topete'?.010:.012)+.012*Math.sin(u*3.1)),(u,a,j,i)=>ang(a)>1&&u<.32?h3:q(j,i));if(ch||lg&&cab==='curto')return;
    if(cab==='curto'){for(const [a,d,k] of[[-.62,-.3,.8],[-.36,-.2,1],[-.10,-.1,1.1],[.17,.15,1.05],[.42,.3,.9],[.66,.35,.7]]){const p=B(a,.094,.004),r=B(a*.8+d*.3,.118,.024*k),s=B(a+d*.35,.100,.030*k),t=B(a+d*.7,.078,.021);M([[...B(a*.7,.128,.002),.006,.004],[...p,.021,.012],[...r,.026,.016],[...s,.021,.013],[...t,.003,.003]],[0,.5,1])}
     if(!MD)for(const [a,y] of[[.5,.13],[-.5,.13],[1.6,.115],[-1.6,.115],[2.5,.11],[-2.5,.11],[3.14,.125]]){const p=B(a,y+.012,.012),r=B(a,y,.026),s=B(a,y-.026,.017);M([[...B(a,y+.022,.004),.006,.004],[...p,.022,.008],[...r,.024,.009],[...s,.004,.004]],[Math.sin(a),.7,Math.cos(a)])}}
    else for(const [x,k,z] of MD?[[-.050,.8,.0],[-.012,1.08,.008],[.032,.95,.004]]:[[-.062,.72,.0],[-.036,.92,.004],[-.008,1.08,.008],[.022,1.0,.006],[.050,.80,.0]]){M([[x*.95,.112,.040,.024,.010],[x,.142+.020*k,.080+z,.027,.022],[x+.004,.150+.040*k,.112+z,.024,.020],[x+.014,.158+.056*k,.108+z,.015,.012],[x+.024,.160+.062*k,.090+z,.003,.003]],[0,.4,1]);if(!lg&&!MD)M([[x*.9,.135,-.055,.024,.010],[x,.158+.012*k,.0,.027,.022],[x,.158+.030*k,.058,.024,.018],[x+.008,.160+.046*k,.086,.004,.004]],[0,1,.2])}return}
  if(cab==='franja'){casco(l,S,lg,a=>reta([[0,.060],[.9,.052],[1.0,.0],[1.25,-.026],[1.9,-.030],[2.2,-.050],[3.2,-.056]],ang(a)),(u,a)=>e(u<.2?.013:.019+.006*Math.sin(u*3)),(u,a,j,i)=>u<.13?h3:(i%2?h:h2));if(lg)return;
    for(let i=-4;i<=4;i++){const a=i*.205,y0=.052-.004*(i&1);const p=B(a*.9,.112,e(.018)),r=B(a,.085,ch?.010:.024),s=B(a,y0,.014),t=B(a,y0-.014,.006);M([[...p,.017,.008],[...r,.020,.010],[...s,.019,.009],[...t,.012,.004]],[Math.sin(a),.2,Math.cos(a)])}return}
  if(cab==='black'){const f=(u,a,j,i)=>acaso(i,j,9)>.55?h2:h;const L=casco(l,S,lg,a=>reta([[0,.082],[.7,.066],[1.0,.030],[1.25,-.036],[1.9,-.052],[3.2,-.070]],ang(a)),(u,a0,a)=>{const k=1+.16*(acaso(Math.round(a*31),Math.round(u*17),2)-.5);return (ch&&u>.35?.008:(.030+.066*Math.sin(Math.min(1,u*1.5)*1.57)*(a0<.8?mix(.62,1,smooth(u*2)):1)))*k},f);return}
  if(cab==='moicano'){casco(l,S,lg,linha(),(u)=>u<.2?.004:.007,()=>mescla(o.skin,h,.5));if(ch)return;const n=lg?4:8;for(let i=0;i<n;i++){const t=i/(n-1),a=mix(-.42,2.75,t),y=.030+.118*Math.cos(a),z=-.012-.118*Math.sin(a)*1.0,H=.095*(1-.45*t)*(i%2?.9:1),dy=Math.cos(a-.35),dz=-Math.sin(a-.35);M([[0,y-.01,z,.030,.020],[0,y+dy*H*.5,z+dz*H*.5,.027,.024],[0,y+dy*H,z+dz*H-.006,.005,.004]],[0,dz*.0+.7,.8],i%2?h:h2)}return}
  if(cab==='longo'){casco(l,S,lg,a=>reta([[0,.092],[.4,.080],[.95,.048],[1.12,-.02],[1.3,-.05],[3.2,-.08]],ang(a)),(u,a)=>e(.013+.012*Math.sin(u*3)),cC);
    const R=lg?[1.5,2.3,3.14]:[1.22,1.52,1.84,2.18,2.52,2.86,3.14];for(const a0 of R)for(const s of a0>3.1?[1]:E){const a=a0*s,p=B(a,.06,.008),r=B(a,-.03,.020),i=Math.round(a0*9),L=.235+.030*(i%3)-(a0<1.4?.05:0),w=lg?.05:.030,x=r[0]*1.02,z=r[2];M([[...p,w*.8,.012],[...r,w,.016],[x*1.04,-.13,z-.012+(a0<1.6?.012:0),w*1.05,.018],[x*1.0,-L+.04,z-.018,w*.8,.015],[x*.95,-L,z-.010,.005,.004]],[Math.sin(a),.05,Math.cos(a)],i%2?h:undefined)}
    if(!ch&&!lg)for(const s of E)M([[s*.004,.150,.02,.020,.010],[s*.030,.142,.080,.024,.014],[s*.074,.092,.094,.020,.012],[s*.102,.030,.066,.016,.010],[s*.108,-.030,.046,.004,.004]],[s*.5,.3,1]);return}
  if(cab==='trancas'){casco(l,S,lg,linha(),(u)=>u<.2?.004:.007,()=>mescla(o.skin,h,.55));if(!lg)for(const x of[-.072,-.044,-.015,.015,.044,.072]){const P=[];for(let i=0;i<=7;i++){const t=i/7,a=mix(-.52,2.55,t),k=Math.sqrt(1-(x/.105)**2);let y=.030+.114*Math.cos(a)*k,z=-.010-.120*Math.sin(a)*k;P.push([x*1.03*(1-.25*smooth((t-.6)/.4)),y+.004*Math.cos(a),z-.005*Math.sin(a),.0135,i%2?.013:.009])}M(P,[0,.7,-.1],(j)=>j%2?h:h2)}
    for(const s of E){const P=[],n=lg?3:9;for(let i=0;i<=n;i++){const t=i/n,b=i%2;P.push([s*(.092+.020*Math.sin(t*2.6)),-.030-.225*t,-.062-.015*t,b?.019:.013,b?.017:.012])}M(P,[s,.1,-.3],j=>j%2?h:h2);const p=P[P.length-1];l.em(p[0],p[1]-.012,p[2],k=>k.torno([[.010,-.010],[.016,-.004],[.016,.006],[.010,.012]],6,'#e8b83c'))}return}
  if(cab==='dread'){casco(l,S,lg,linha(-.004),(u)=>e(.010+.010*Math.sin(u*3)),cC);const R=lg?[1.4,2.2,3.14]:MD?[1.2,1.55,1.95,2.35,2.75,3.14]:[1.18,1.42,1.68,1.95,2.24,2.54,2.84,3.14];
    for(const a0 of R)for(const s of a0>3.1?[1]:E){const a=a0*s,i=Math.round(a0*7),L=(a0<1.5?.17:.225)+.028*(i%3),p=B(a,.085,e(.012)),r=B(a,.030,.022),x=r[0]*1.07,z=r[2]*1.04,w=lg?.034:MD?.021:.0165;const P=[[p[0],p[1],p[2],.011],[r[0],r[1],r[2],w],[x,-.04,z,w*.92],[x*1.03,-L*.62,z-.006,w*1.04],[x*1.0,-L+.016,z-.008,w*.86],[x,-L,z-.008,.007]];l.tubo(P,lg?3:MD?4:5,(j,k)=>(j+k)%3?h:h2);if(!lg&&!MD&&i%2)l.em(x,-L*.72,z-.006,k=>k.torno([[.0175,-.008],[.0195,0],[.0175,.008]],6,'#e8b83c'))}
    if(!lg&&!ch)for(const [x,s] of[[-.05,-1],[-.02,-1],[.015,1],[.048,1]])l.tubo([[x,.130,-.04,.012],[x*1.1,.166,.02,.018],[x*1.3+s*.01,.156,.075,.017],[x*1.5+s*.022,.118,.106,.015],[x*1.6+s*.026,.086,.112,.007]],5,(j,k)=>(j+k)%3?h:h2);return}
  // rabo e coque: puxado para trás, com sulcos
  casco(l,S,lg,linha(),(u,a)=>e(.009+.007*Math.sin(u*3)),(u,a,j,i)=>i%2?h:h2);const fx=o.trim==='#121316'||!o.trim?'#c02a22':o.trim;
  if(cab==='coque'){if(ch)return;l.em(0,.158,-.050,k=>{k.bola(.058,.050,.058,(x,y,z)=>Math.abs(x+y*.6)<.35?h2:h,{det:lg?0:1,amassa:.05}).em(0,-.030,0,m=>m.torno([[.046,-.012],[.050,0],[.044,.012]],lg?6:10,fx,{tampa:false}))},-.35);if(!lg)soltos(S,M,E,h,h2)}
  if(cab==='rabo'){l.em(0,.045,-.128,k=>k.torno([[.028,-.012],[.034,0],[.028,.012]],lg?5:8,fx),-1.35);if(!lg&&!ch)soltos(S,M,E,h,h2)}
}
function fBarba(l,o,lg){const bb=o.barba||'nada';if(bb==='nada')return;const h=hexN(o.hair),h2=tom(h,lumi(h)<60?1.42:1.18),h3=tom(h,.8),S=cabS(o.queixo??1,lg),bc=o.boca??1;
  if(bb==='cheia'){const A=(lg?[-1.25,-.6,0,.6,1.25]:[-1.27,-1.05,-.82,-.62,-.44,-.24,0,.24,.44,.62,.82,1.05,1.27]),lo=a=>-.127+.032*smooth((Math.abs(a)-.6)/.6),hi=a=>reta([[0,-.089],[.24,-.088],[.44,-.058],[.62,-.042],[.9,-.024],[1.27,.030]],Math.abs(a));
    capa(l,S,A,lo,hi,lg?[0,.4,1]:[-.06,.12,.45,.80,1],(u,a)=>u>=1?-.003:u<0?-.004:(.012+.010*Math.sin(u*2.2+.4))*(1-.5*smooth((Math.abs(a)-.8)/.45)),(u,a,j,i)=>acaso(i,j,4)>.62?h2:h);
    if(!lg&&!MD)for(const [x,y,k] of[[-.036,-.118,.7],[-.013,-.126,1],[.013,-.126,1],[.036,-.118,.7]])mecha(l,[[x,y+.030,.098,.016,.010],[x,y+.002,.108,.017,.012],[x*.8,y-.026*k,.099,.004,.004]],[0,0,1],x>0&&x<.02||x<-.03?h2:h)}
  if(bb==='cavanhaque'){capa(l,S,[-.42,-.24,0,.24,.42],()=>-.126,a=>Math.abs(a)>.3?-.062:-.093,lg?[0,.5,1]:[0,.2,.65,1],u=>u<=0||u>=1?-.003:.011,(u,a,j,i)=>i%2?h2:h);mecha(l,[[0,-.108,.100,.018,.010],[0,-.128,.106,.014,.010],[0,-.146,.098,.003,.003]],[0,0,1],h)}
  // bigode em dois gomos
  const g=bb==='bigode'?1.25:.95;for(const s of[1,-1]){const p=S.p(s*.05,-.056,.004),q=S.p(s*.22,-.058,.007),r=S.p(s*(.40*bc**.4),-.066,.006),t=S.p(s*(.52*bc**.4),bb==='bigode'?-.052:-.080,.006);mecha(l,[[...p,.008*g,.007],[...q,.0115*g,.010],[...r,.008*g,.008],[...t,.0022,.002]],[0,0,1],s>0?(j,i)=>i>1?h2:h:(j,i)=>i>1?h:h2)}
}
function fOrelha(l,pele,lg){const c=hexN(pele),d=tom(c,.80);l.espelha((k,s)=>k.em(.0985,-.012,-.010,m=>{const P=[[-.004,-.034],[.010,-.030],[.019,-.004],[.022,.022],[.010,.036],[-.008,.032],[-.014,.0]];m.placa(P,.016,c,{lado:tom(c,.93)});if(!lg)m.em(.004,.004,.0084,q=>q.placa([[-.004,-.018],[.004,-.016],[.010,.006],[.008,.020],[-.002,.020],[-.007,.004]],.0012,d))},0,1.28,-.10))}
function fCabeca(l,o,lg){if(!lg)return fCabecaN(l,o);const p=hexN(o.skin),S=cabS(o.queixo??1,lg),ro=mescla(p,'#d8543f',.11),so=tom(p,.86),q=mescla(p,o.hair,.16),bb=o.barba,cl=lumi(p)>105;
  S.desenha(l,(a,y,j,i)=>{const A=ang(a);if(y<-.115)return so;if(cl&&A>.5&&A<1.0&&y>-.056&&y<-.012)return ro;if(A>.2&&A<.62&&y>-.018&&y<.030)return tom(p,.94);if((bb==='nada'||!bb)&&A<1.3&&y<-.068&&o.sombra)return q;return p},{topo:p,baixo:so});fOrelha(l,o.skin,lg);
  if(lg)return;
  // nariz
  const nz=o.nariz??1,w=.0165*nz,e=mix(.022,.040,(nz-.6)/1)*1.0,z0=S.p(0,.024)[2],z1=S.p(0,-.040)[2],c1=tom(p,1.07),c2=tom(p,.93),c3=tom(p,.80),T=[[-.0055,.026,z0+.001],[.0055,.026,z0+.001]],N=[[-w*.44,-.028,z1+e],[w*.44,-.028,z1+e]],K=[[-w*.40,-.038,z1+e*.86],[w*.40,-.038,z1+e*.86]];
  l.q([N[0],N[1],T[1],T[0]],c1).q([K[0],K[1],N[1],N[0]],tom(p,1.02));for(const s of[1,-1]){const i=s>0?1:0,A=[s*w,-.034,z1+e*.34],B=[s*w*1.02,-.043,z1+.001],C=[s*.013,.020,z0-.006],D=[s*w*1.05,-.030,z1-.003],Q=(P,c)=>l.q(s>0?P:P.reverse(),c);Q([N[1-1+i],A,C,T[i]],c2);Q([A,D,C],c2);Q([N[i],K[i],A],c2);Q([A,B,D],c2);Q([K[i],[s*w*.3,-.044,z1+.002],B,A],c3)}l.q([[-w*.3,-.044,z1+.002],[w*.3,-.044,z1+.002],K[1],K[0]],c3);
}
// olhos, sobrancelhas e boca
const olhoPos=(o,s)=>{const S=cabS(o.queixo??1),a=.415,p=S.p(a,.004,.0);return[s*.0415,.004,p[2]+.0065]};
function fOlhos(l,o,lg){if(!lg)return fOlhosN(l,o);const ir=hexN(o.iris||'#2c1a10'),e=o.olhos??1,p=hexN(o.skin),h=o.cabelo==='careca'&&(!o.barba||o.barba==='nada')?tom(o.hair,.9):hexN(o.hair),esc=o.acess==='escuro'||o.acess==='espelhado',ci=tom(mescla(p,'#1a0c08',.72),.7),h2=tom(h,lumi(h)<60?1.35:1.12),l0=l.vr;l.vr=0;
  const W=.0225*e,H=.0165*e,AM=[[-W,-.0005],[-W*.62,-H*.80],[W*.10,-H],[W*.72,-H*.72],[W*1.04,.002*e],[W*.70,H*.82],[W*.05,H*1.05],[-W*.62,H*.80]],ch=(m,P,z,c)=>{const cx=P.reduce((a,q)=>a+q[0],0)/P.length,cy=P.reduce((a,q)=>a+q[1],0)/P.length;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];m.t([cx,cy,z],[...a,z],[...b,z],c)}};
  for(const s of[1,-1]){const q=olhoPos(o,s);l.em(q[0],q[1],q[2],m=>{m.em(0,0,0,k=>{
      if(!esc){// moldura escura, branco, íris, pupila; o brilho fica sempre do mesmo lado
        ch(k,AM.map(([x,y])=>[x*1.10,y*1.12]),-.0006,ci);ch(k,AM,.0004,'#fbf8f1');const ix=-.0015*1,r=H*.80;ch(k,roda(r,lg?6:10,.31).map(([x,y])=>[x+ix,clamp(y+.0006,-H*.96,H*.94)]),.0014,ir);if(!lg){ch(k,roda(r*.62,8).map(([x,y])=>[x+ix,y-r*.30]),.0018,tom(ir,1.55));ch(k,roda(r*.56,8,.39).map(([x,y])=>[x+ix,y+.0006]),.0024,'#0d0807');ch(k,roda(r*.30,6).map(([x,y])=>[x*1+ix+r*.36*s,y+r*.42]),.0034,'#ffffff');ch(k,roda(r*.14,4).map(([x,y])=>[x+ix-r*.38*s,y-r*.40]),.0034,'#ffffff')}
        // pálpebra de cima com espessura e cílio
        if(!lg){const U=[AM[0],AM[7],AM[6],AM[5],AM[4]],V2=U.map(([x,y],i)=>[x*1.12,y+.0065*e+(i===0||i===4?-.004:0)]);for(let i=0;i<4;i++){const a=U[i],b=U[i+1],c=V2[i+1],d=V2[i];k.q([[...b,.0046],[...a,.0046],[...d,-.004],[...c,-.004]].reverse(),tom(p,.97));k.q([[a[0],a[1]-.0028*e,.0040],[b[0],b[1]-.0028*e,.0040],[...b,.0048],[...a,.0048]],ci)}}}
    });
      // sobrancelha
      const by=.0325+.008*(e-1),B=[[-.025,by+.0030,.0034],[-.006,by+.0075,.0050],[.016,by+.0060,.0044],[.031,by-.0045,.0014]],zz=[.0150,.0165,.0150,.0040];const T=B.map(([x,y,g],i)=>[[x,y-g,zz[i]],[x,y+g,zz[i]-.001],[x,y+g*.6,zz[i]-.012],[x,y-g*.6,zz[i]-.012]]);for(let i=0;i<3;i++){m.q([T[i][0],T[i+1][0],T[i+1][1],T[i][1]],i===1?h2:h);m.q([T[i][1],T[i+1][1],T[i+1][2],T[i][2]],h2);m.q([T[i][3],T[i+1][3],T[i+1][0],T[i][0]],h)}
      m.q([T[0][3],T[0][0],T[0][1],T[0][2]],h);m.q([T[3][0],T[3][3],T[3][2],T[3][1]],h)
    },0,.37*s,0,[s,1,1])}l.vr=l0}
function fPalpebra(l,o){return fPalpebraN(l,o);const e=(o.olhos??1),p=hexN(o.skin),W=.0246*e,H=.0195*e;l.varia(0);for(const s of[1,-1]){const q=olhoPos(o,s);l.em(q[0],q[1],q[2],m=>{const P=roda(1,8,.39).map(([x,y])=>[x*W,y*H]);for(let i=0;i<8;i++){const a=P[i],b=P[(i+1)%8];m.t([0,-.001,.0072],[...a,.0048],[...b,.0048],tom(p,.95))}m.q([[-W*.8,-H*.42,.0076],[0,-H*.72,.0084],[W*.85,-H*.42,.0076],[0,-H*.44,.0084]],tom(mescla(p,'#1a0c08',.72),.7))},0,.37*s,0,[s,1,1])}}
function fBoca(l,o,lg){if(!lg)return;const S=cabS(o.queixo??1),bc=o.boca??1,p=hexN(o.skin),w=.215*bc**.8,lb=mescla(p,'#c04a48',lumi(p)>120?.40:.30),es=tom(mescla(p,'#5a1616',.6),.55),y=-.074,g=.005*(.7+.3*bc);l.varia(0);
  if(lg){fita(l,S,[[-w,y+.003],[0,y-.002],[w,y+.003]],.004,es,.004);return}
  const c=[[-w*1.02,y+.0052],[-w*.55,y-.0002],[0,y-.0016],[w*.55,y-.0002],[w*1.02,y+.0052]];
  fita(l,S,c,.0016,es,.0054);
  // lábios com volume
  const up=[[-w,y+.0050,.002],[-w*.5,y+.0066+g*.4,.0045],[-w*.14,y+.0076+g*.5,.006],[0,y+.0058+g*.4,.006],[w*.14,y+.0076+g*.5,.006],[w*.5,y+.0066+g*.4,.0045],[w,y+.0050,.002]],m=x=>{const t=Math.abs(x)/w;return y-.0012+.0062*t*t*.9};
  for(let i=0;i<6;i++){const [a,b,t]=up[i],[a2,b2,t2]=up[i+1];l.q([S.p(a,m(a),.0062),S.p(a2,m(a2),.0062),S.p(a2,b2,t2*.45),S.p(a,b,t*.45)],tom(lb,.90))}
  const X=[-w*.86,-w*.45,0,w*.45,w*.86];for(let i=0;i<4;i++){const a=X[i],b=X[i+1],f=x=>y-.0022+.0062*(x/w)**2,d=x=>.0105*(1-(x/w)**2*.95)*(.8+.35*bc*.8);l.q([S.p(a,f(a)-d(a)*.5,.0082),S.p(b,f(b)-d(b)*.5,.0082),S.p(b,f(b),.0050),S.p(a,f(a),.0050)],lb);l.q([S.p(a,f(a)-d(a),.0008),S.p(b,f(b)-d(b),.0008),S.p(b,f(b)-d(b)*.5,.0082),S.p(a,f(a)-d(a)*.5,.0082)],tom(lb,.93))}}
// ---------- rosto esculpido: uma superfície só, com testa, órbitas, nariz com asas e narinas, maçãs, sulcos, lábios e queixo ----------
const lisa=(K,t)=>{const n=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(i<n-2&&K[i+1][0]<t)i++;const m=k=>k<=0||k>=n-1?(K[Math.min(n-1,k+1)][1]-K[Math.max(0,k-1)][1])/((K[Math.min(n-1,k+1)][0]-K[Math.max(0,k-1)][0])||1):(K[k+1][1]-K[k-1][1])/(K[k+1][0]-K[k-1][0]),a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h,v=u*u,w=v*u;return a[1]*(2*w-3*v+1)+b[1]*(3*v-2*w)+((w-2*v+u)*m(i)+(w-v)*m(i+1))*h};
const G1=(x,c,s)=>Math.exp(-(((x-c)/s)**2));
const ANG=[0,.02,.045,.07,.095,.12,.145,.172,.20,.235,.272,.312,.355,.40,.445,.49,.54,.60,.67,.75,.84,.95,1.08,1.24,1.45,1.72,2.05,2.42,2.8,Math.PI],ANGM=[0,.06,.12,.17,.24,.33,.43,.55,.72,.95,1.25,1.65,2.2,2.7,Math.PI];
const ALT=[-.128,-.1245,-.119,-.112,-.105,-.0985,-.093,-.089,-.0855,-.0825,-.0800,-.0778,-.0757,-.0738,-.0718,-.0697,-.0672,-.064,-.0595,-.0545,-.0495,-.0455,-.0425,-.0395,-.036,-.0315,-.026,-.0195,-.013,-.0075,-.0025,.0025,.0075,.0125,.018,.0245,.032,.041,.052,.066,.083,.101,.118,.132,.146],ALTM=[-.128,-.117,-.104,-.093,-.085,-.0785,-.0745,-.070,-.063,-.052,-.0435,-.034,-.020,-.007,.004,.015,.028,.045,.070,.105,.132,.146];
const fem=o=>o.sexo?(o.sexo==='m'?1:0):(o.ombros??1)<.95?1:0,idade=o=>{const h=hexN(o.hair),r=h>>16,g=h>>8&255,b=h&255;return lumi(h)>135&&Math.max(r,g,b)-Math.min(r,g,b)<34?1:0},crianca=o=>(o.alt??1)<.8?1:0;
// medidas do olho: centro do globo, raio e meia abertura
const OLX=.0372,OLY=.0045,olhoM=o=>{const e=o.olhos??1,c=crianca(o);return{R:.0182*(.8+.2*e),W:.0168*e*(1+.08*c),H:.0101*e*(1+.18*c+.06*fem(o)),x:OLX,y:OLY}};
const amendoa=(M,n)=>{const P=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2,c=Math.cos(t),s=Math.sin(t),x=c*M.W,k=Math.pow(Math.abs(s),.82)*Math.sign(s);P.push([x,k>0?k*M.H*.66*(1-.10*c)+.0009*c:k*M.H*.80+.0009*c])}return P};
const _fr=new Map();
function rostoF(o){const q=[o.queixo??1,o.nariz??1,o.boca??1,o.olhos??1,fem(o),idade(o),crianca(o)].map(v=>+(+v).toFixed(2)),K=q.join('|');if(_fr.has(K))return _fr.get(K);const [qx,nz,bc,ol,F,I,Cr]=q,M=olhoM(o),jw=mix(.80,1.22,(qx-.5)/1.1)*(F?.92:1),mw=.0235*Math.pow(bc,.55)*(Cr?.88:1),nw=(.88+.12*nz)*(F?.90:1)*(Cr?.88:1),nh=mix(.74,1.28,clamp((nz-.6)/1,0,1))*(F?.9:1)*(Cr?.72:1);
 const KW=[[-.128,.026*jw],[-.119,.048*jw],[-.104,.0665*jw],[-.085,.0795*mix(1,jw,.8)],[-.060,.0885*mix(1,jw,.45)],[-.030,.0965],[0,.1005],[.030,.1025],[.065,.1020],[.092,.0935],[.112,.079],[.130,.055],[.140,.034],[.146,.012]],KF=[[-.128,.066],[-.122,.080],[-.112,.0885],[-.098,.0905],[-.080,.0915],[-.055,.0925],[-.025,.0945],[.0,.0955],[.020,.0980],[.040,.1015],[.062,.1010],[.085,.0935],[.106,.079],[.124,.058],[.138,.032],[.146,.010]],KB=[[-.128,-.030],[-.112,.004],[-.088,.050],[-.055,.082],[-.02,.100],[.015,.110],[.050,.114],[.080,.108],[.105,.090],[.125,.066],[.139,.034],[.146,.010]],NZ=[[-.052,0],[-.0465,.0008],[-.0430,.0085],[-.0395,.0185],[-.0345,.0240],[-.0285,.0232],[-.0200,.0182],[-.0090,.0125],[.0030,.0080],[.0140,.0050],[.0250,.0025],[.0360,0]];
 const ybo=x=>-.0752+.0040*smooth(x/mw)*1.2;
 const f=(a0,y)=>{const a=ang(a0);let w=lisa(KW,y),fr=lisa(KF,y)+(y<-.07?(qx-1)*.010*smooth((-.07-y)/.03):0),b=lisa(KB,y);let n=y<-.09?2.1:2.36;let [x,z]=oval(a,w,fr,Math.max(.004,b),n);if(b<0&&z<0)z=-b;
   const X=x,fg=smooth((1.35-a)/.55);if(fg>0){let d=0;
    // arcada, glabela, órbita e têmpora
    d+=(.0052-.0026*F-.002*Cr)*G1(X,.036,.024)*G1(y,.0265+.004*(X/.05),.0085)+.0016*G1(X,0,.012)*G1(y,.028,.012);
    d-=.0098*G1(X,.0365,.0185)*G1(y,.0050,.0125);d-=.0052*G1(X,.0185,.0065)*G1(y,.0065,.0100);d-=.0030*G1(X,.088,.014)*G1(y,.040,.022);
    // maçã do rosto, bochecha e olheira
    d+=(.0044+.0010*F)*G1(X,.0560,.0230)*G1(y,-.0190,.0170);d-=(.0020-.0030*Cr)*G1(X,.0600,.0200)*G1(y,-.0560,.0230);d-=.0012*(1+I*1.4)*G1(X,.034,.016)*G1(y,-.0135,.0035);d+=.0030*Cr*G1(X,.050,.022)*G1(y,-.045,.02);
    // região da boca sai um pouco; sulco entre nariz e boca
    d+=.0050*G1(X,0,.030)*G1(y,-.0700,.0200);{const t=clamp((-.036-y)/.036,0,1),sx=mix(.0185,.0325,t*t*.6+t*.4),c=y<-.034&&y>-.080?smooth((-.034-y)/.008)*smooth((y+.080)/.012):0;d-=(.0016+.0020*I-.0008*Cr)*c*G1(X,sx,.0040);d+=.0012*c*G1(X,sx+.0085,.0060)}
    // nariz
    const h=lisa(NZ,y)*nh,wn=lisa([[-.05,.0125],[-.040,.0118],[-.032,.0108],[-.018,.0078],[0,.0066],[.02,.0070],[.036,.010]],y)*nw;d+=h*Math.exp(-Math.pow(X/wn,2.6)*.95);d+=.0092*nw*nh*G1(X,.0142*nw,.0052)*G1(y,-.0365,.0062);d+=.0016*nh*G1(X,0,.0060)*G1(y,-.0335,.0060);d-=.0060*nh*G1(X,.0070*nw,.0032)*G1(y,-.0432,.0024);d-=.0022*G1(X,.0205*nw,.0028)*G1(y,-.0365,.0070);
    // filtro labial, lábios, canto da boca, covinha e queixo
    d-=.0015*G1(X,0,.0030)*G1(y,-.0555,.0070);d+=.0008*G1(X,.0055,.0028)*G1(y,-.0565,.0070);
    const L=smooth((mw+.002-X)/.010),lv=(.78+.26*bc)*(1+.16*F)*(1-.22*I),ym=ybo(X),yu=ym+.0050*lv*(1-.10*G1(X,0,.0030)+.10*G1(X,.0065,.0035)),yl=ym-.0060*lv;d+=.0047*lv*L*G1(y,yu,.0040*lv)*(1-.4*X/mw)+.0060*lv*L*G1(y,yl,.0046*lv)*(1-.55*X/mw);d-=.0050*L*G1(y,ym,.0014);d-=.0022*G1(X,mw+.001,.0040)*G1(y,ym,.0045);
    d-=.0046*G1(X,0,.0160)*G1(y,-.0925,.0050);d+=(.0062*(.6+.4*qx)-.002*F)*G1(X,0,.0180)*G1(y,-.1090,.0100);d-=(F||Cr?0:.0011)*G1(X,0,.0028)*G1(y,-.1100,.0080);
    // rugas
    if(I){d-=.0010*G1(y,.052,.0020)*smooth((.052-X)/.02)+.0010*G1(y,.063,.0020)*smooth((.056-X)/.02)+.0009*G1(y,.074,.0020)*smooth((.050-X)/.02);d-=.0010*G1(X,.066,.008)*(G1(y,.012,.0018)+G1(y,.004,.0018)+G1(y,-.005,.0018))}
    // abre lugar para o globo do olho
    {const ex=(X-M.x)/(M.W*1.10),ey=(y-M.y)/(M.H*(y>M.y?1.18:.98)),r=ex*ex+ey*ey;if(r<1.0)d-=.0125*smooth((1.0-r)/.42)}
    z+=d*fg;x=X+(X>.03?d*.35*fg:0)}
   // mandíbula marcada e nuca
   const jl=G1(a,1.05,.32)*G1(y,-.078,.013)*(F||Cr?.35:1)*(.5+.5*qx);x*=1+.045*jl;z*=1+.02*jl;
   return[a0>Math.PI?-x:x,y,z]};
 f.M=M;f.mw=mw;f.ybo=ybo;f.nw=nw;f.F=F;f.I=I;f.Cr=Cr;f.lv=(.78+.26*bc)*(1+.16*F)*(1-.22*I);
 // ponto do rosto na posição (x,y) vista de frente
 f.em=(x,y,t=0)=>{let a=Math.asin(clamp(x/.105,-.95,.95));for(let k=0;k<9;k++){const p=f((a+Math.PI*2)%(Math.PI*2),y),e=x-p[0];if(Math.abs(e)<1e-5)break;a=clamp(a+e/.095,-1.4,1.4)}const p=f((a+Math.PI*2)%(Math.PI*2),y);return[p[0],p[1],p[2]+t]};
 if(_fr.size>200)_fr.clear();_fr.set(K,f);return f}
const corN=(a,b,t)=>mescla(a,b,clamp(t,0,1));
function fCabecaN(l,o){const F=rostoF(o),p=hexN(o.skin),L0=lumi(p),cl=smooth((L0-70)/70),A=volta(MD?ANGM:ANG),Y=MD?ALTM:ALT,lb=mescla(p,F.F?'#b8384a':'#b0484a',mix(.30,F.F?.52:.40,cl)),ro=mescla(p,'#e0523c',.20+.10*cl),es=mescla(p,'#4a1c14',.42),bb=o.barba,som=(bb&&bb!=='nada'||!F.F&&!F.Cr&&!F.I&&o.sombra!==0)?mescla(p,o.hair,bb&&bb!=='nada'?.30:.13):p,cb=mescla(p,o.hair,.55);
 // cor por vértice: bochecha e ponta do nariz coradas, pálpebra e olheira mais fundas, lábios, narinas e sombra da barba
 const cor=(a0,q)=>{const x=Math.abs(q[0]),y=q[1],a=ang(a0);if(q[2]<0||a>1.5){return y<-.112?tom(p,.90):p}let c=p;c=corN(c,ro,.62*G1(x,.054,.020)*G1(y,-.026,.016)+.42*G1(x,0,.012)*G1(y,-.034,.009)+.18*G1(x,0,.02)*G1(y,-.108,.010));c=corN(c,es,.30*G1(x,F.M.x,.019)*G1(y,.012,.009)+.17*G1(x,.033,.016)*G1(y,-.012,.006)+.20*G1(x,.0190,.006)*G1(y,.006,.010));c=corN(c,tom(p,1.12),.5*G1(x,0,.005)*G1(y,-.012,.020)+.35*G1(x,.055,.012)*G1(y,-.008,.007)+.3*G1(x,0,.03)*G1(y,.058,.02));
  if(som!==p)c=corN(c,som,smooth((-.040-y)/.022)*smooth((x-.006)/.012+(y<-.088?1:0))*(1-G1(x,0,.02)*G1(y,-.074,.010)));
  c=corN(c,es,.95*G1(x,.0070*F.nw,.0036)*smooth((-.0405-y)/.0022)*smooth((y+.0475)/.0022));
  // lábios com contorno macio
  const ym=F.ybo(x),L=smooth((F.mw+.0012-x)/.0045),u=ym+.0092*F.lv*(1-.55*(x/F.mw)**2-.12*G1(x,0,.0028)),b=ym-.0112*F.lv*(1-.72*(x/F.mw)**2),m=L*smooth((u-y)/.0016+.5)*smooth((y-b)/.0018+.5);c=corN(c,y>ym?tom(lb,.90):lb,m);c=corN(c,'#2a0c0c',.82*L*G1(y,ym,.0013));if(y<-.114)c=corN(c,tom(p,.84),smooth((-.114-y)/.010));return c};
 const S=Y.map(y=>A.map(a=>F(a,y))),K=S.map(r=>r.map((q,i)=>cor(A[i],q))),n=A.length,v0=l.vr;l.vr=0;
 for(let j=0;j<Y.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,a=S[j][i],b=S[j][k],d=S[j+1][k],e=S[j+1][i],ca=K[j][i],cb2=K[j][k],cd=K[j+1][k],ce=K[j+1][i];if((A[i]<Math.PI)===(j%2===0)){l.t(a,b,d,[ca,cb2,cd]);l.t(a,d,e,[ca,cd,ce])}else{l.t(b,d,e,[cb2,cd,ce]);l.t(b,e,a,[cb2,ce,ca])}}
 l.q([...S[S.length-1]],p);l.q([...S[0]].reverse(),tom(p,.84));l.vr=v0;fOrelhaN(l,o)}
// orelha com hélice, anti-hélice, concha e lóbulo
function fOrelhaN(l,o){const c=hexN(o.skin),d=mescla(c,'#5a2018',.34),r=mescla(c,'#d8543f',.20);l.espelha(k=>k.em(.0985,-.010,-.012,m=>{const B=[[.006,-.032],[.013,-.027],[.019,-.012],[.0245,.006],[.0245,.022],[.016,.033],[.003,.035],[-.008,.028],[-.011,.012],[-.009,-.008],[-.004,-.026]],n=B.length;const v=m.vr;m.vr=0;
   // concha funda no meio e borda alta
   for(let i=0;i<n;i++){const a=B[i],b=B[(i+1)%n],Q=(p,e,z)=>[.005+(p[0]-.005)*e,.002+(p[1]-.002)*e,z];m.t([.004,.0,.0005],Q(a,.45,.0015),Q(b,.45,.0015),d);m.q([Q(a,.45,.0015),Q(a,.74,.0062),Q(b,.74,.0062),Q(b,.45,.0015)],corN(d,c,.5));m.q([Q(a,.74,.0062),Q(a,1,.0085),Q(b,1,.0085),Q(b,.74,.0062)],i>3&&i<8?r:c);m.q([Q(a,1,.0085),Q(a,1.05,.002),Q(b,1.05,.002),Q(b,1,.0085)],c);m.q([Q(a,1.05,.002),Q(a,.85,-.008),Q(b,.85,-.008),Q(b,1.05,.002)],tom(c,.88))}
   if(!MD){m.tubo([[-.006,-.006,.0065,.0022],[.000,.008,.0075,.0026],[.008,.018,.0078,.0026],[.016,.022,.0076,.0018]],6,c);m.em(.009,-.028,.004,q=>q.bola(.0065,.0070,.0050,r,{det:1}))}m.vr=v},0,1.28,-.12))}
// olho de verdade: globo, íris com anéis, pupila, brilho, pálpebras com espessura, carúncula, cílios e sobrancelha fio a fio
const olhoPosN=(o,s)=>{const F=rostoF(o),M=F.M,z=F.em(M.x+M.W*1.22,M.y)[2],z2=F.em(M.x,M.y+M.H*1.75)[2];return[s*M.x,M.y,Math.min(z2-.0030,z+.0052)-M.R]};
function fOlhosN(l,o){const F=rostoF(o),M=F.M,p=hexN(o.skin),ir=hexN(o.iris||'#3a2212'),h=hexN(o.hair),h1=lumi(h)<60?tom(h,1.25):tom(h,.86),esc=o.acess==='escuro'||o.acess==='espelhado',es=mescla(p,'#2a0f0a',.72),pv=mescla(p,'#8a3a2a',.22),rosa=mescla(p,'#d86a60',.5),n=MD?12:20,v0=l.vr;l.vr=0;const c0=olhoPosN(o,1),AM=amendoa(M,n);
 for(const s of[1,-1])l.em(0,0,0,m=>{// tudo no lado esquerdo, espelhado
   const C=c0,R=M.R,B=(x,y,r=R)=>{const k=Math.sqrt(Math.max(1e-7,r*r-x*x-y*y));return[C[0]+x,C[1]+y,C[2]+k]},cor=[-.0007*s,-.0002]; // olhar levemente convergente
   if(!esc){const RA=[0,.165,.185,.36,.515,.560,.70,.88,1.12],CO=['#050303','#050303',tom(ir,1.9),tom(ir,1.45),tom(ir,.62),'#e9e4dc','#fbf8f2','#efe6de','#d8b8ac'],N=MD?12:22,P=(i,a)=>{const g=RA[i],x=Math.sin(g)*Math.cos(a)*R+(i<6?cor[0]:0),y=Math.sin(g)*Math.sin(a)*R+(i<6?cor[1]:0);return B(x,y,i>1&&i<5?R*.995:R)};
     for(let i=0;i<RA.length-1;i++)for(let k=0;k<N;k++){const a=k/N*Math.PI*2,b=(k+1)/N*Math.PI*2,raio=i===2||i===3?(k%2?1:.80):1,ca=typeof CO[i]==='string'&&i<2?CO[i]:tom(CO[i],raio),cb=i+1<2?CO[i+1]:tom(CO[i+1],i+1===3?raio:1);if(i)m.t(P(i,a),P(i+1,a),P(i+1,b),[ca,cb,cb]).t(P(i,a),P(i+1,b),P(i,b),[ca,cb,ca]);else m.t(P(0,0),P(1,a),P(1,b),CO[0])}
     // brilho sempre no mesmo lado da luz
     const br=(x,y,r,q)=>{for(let k=0;k<q;k++){const a=k/q*Math.PI*2,b=(k+1)/q*Math.PI*2;m.t(B(x,y,R*1.022),B(x+Math.cos(a)*r,y+Math.sin(a)*r,R*1.018),B(x+Math.cos(b)*r,y+Math.sin(b)*r,R*1.018),'#ffffff')}};br(.0026*s,.0026,.0020,10);if(!MD)br(-.0024*s,-.0026,.0007,6);
     // carúncula
     if(!MD)m.em(C[0]-M.W*.90,C[1]-.0004,B(-M.W*.86,0)[2]-.0002,q=>q.bola(.0022,.0020,.0016,rosa,{det:1}))}
   // pálpebras: da beirada molhada até encontrar o rosto
   const anel=[[1.0,.0002],[1.03,.0017],[1.16,.0022],[1.42,.0012],[1.80,null]],LV=anel.map(([k,t],j)=>AM.map(([x,y],i)=>{const up=y>0?1:0,ky=k*(up&&j>1?1+.10*(j-1):1),X=x*mix(1,k,j>1?.72:1),Yy=y*ky+(j===3&&up?.0012:0);if(t===null)return F.em(C[0]+X,C[1]+Yy,.0002);const q=B(X,Yy,R+t);if(j===3){const f=F.em(C[0]+X,C[1]+Yy);return[q[0],q[1],mix(q[2],f[2],.62)]}return q}));
   const CV=(j,i)=>{const up=AM[i][1]>.0005;if(j===0)return up?es:rosa;if(j===1)return up?es:mescla(p,rosa,.35);if(j===2)return up?mescla(p,es,.10):mescla(p,pv,.4);if(j===3)return up?mescla(p,es,.34):p;return p};
   for(let j=0;j<LV.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;m.t(LV[j][i],LV[j+1][i],LV[j+1][k],[CV(j,i),CV(j+1,i),CV(j+1,k)]).t(LV[j][i],LV[j+1][k],LV[j][k],[CV(j,i),CV(j+1,k),CV(j,k)])}
   // cílios
   if(!MD&&!esc){const q=F.F?.0058:.0034;for(let i=0;i<9;i++){const u=i/8,a=mix(.10,.92,u)*Math.PI,x=Math.cos(a)*M.W*1.02,y=Math.pow(Math.sin(a),.82)*M.H*.90+.0008*Math.cos(a),b=B(x,y,R+.0016),k=q*(.75+.45*(1-u)),dx=(x/M.W)*.62;m.t([b[0]-.0010,b[1],b[2]],[b[0]+.0010,b[1],b[2]],[b[0]+dx*k,b[1]+k*.55,b[2]+k*.95],es).t([b[0]+.0010,b[1],b[2]],[b[0]-.0010,b[1],b[2]],[b[0]+dx*k,b[1]+k*.55,b[2]+k*.95],es)}}
   // sobrancelha
   {const g=(F.F?.72:1)*(F.Cr?.8:1),e=o.olhos??1,by=.0238+.004*(e-1)+.0012*F.F,Q=u=>[mix(.0155,.0600,u),by+.0052*Math.sin(Math.min(1,u*1.45)*Math.PI*.5)-.0058*Math.max(0,u-.58)/.42*(1+.2*F.F)],N=MD?4:13,T=MD?.0036:.0026;
    const E=MD?4:8,fx=[];for(let i=0;i<=E;i++){const u=i/E,[x,y]=Q(u),w=.0045*g*(1-.62*Math.pow(u,2.2))*(u<.06?.7:1);fx.push([F.em(x,y-w,.0008),F.em(x,y+w,.0010)])}for(let i=0;i<E;i++)m.q([fx[i][0],fx[i+1][0],fx[i+1][1],fx[i][1]],h1);
    for(let i=0;i<N;i++){const u=i/(N-1)*.94,[x,y]=Q(u),[x2,y2]=Q(Math.min(1,u+.17)),d=((i*7)%5-2)*.00065*g,a=F.em(x,y-.0022*g+d,.0006),b=F.em((x+x2)/2,(y+y2)/2+.0010+d,T),c=F.em(x2,y2+.0014*g*(1-u)+d*.4,.0007);mecha(m,[[...a,.0011*g,.0008],[...b,.0019*g*(1-.35*u),.0014],[...c,.0004,.0004]],[.2,.15,1],i%3?h1:tom(h1,1.22))}}
  },0,0,0,[s,1,1]);l.vr=v0}
function fPalpebraN(l,o){const F=rostoF(o),M=F.M,p=hexN(o.skin),c0=olhoPosN(o,1),es=mescla(p,'#2a0f0a',.72),n=MD?10:16,AM=amendoa(M,n),v0=l.vr;l.vr=0;for(const s of[1,-1])l.em(0,0,0,m=>{const R=M.R+.0021,B=(x,y,r=R)=>[c0[0]+x,c0[1]+y,c0[2]+Math.sqrt(Math.max(1e-7,r*r-x*x-y*y))];for(let j=0;j<3;j++)for(let i=0;i<n;i++){const a=AM[i],b=AM[(i+1)%n],k0=j/3*1.05,k1=(j+1)/3*1.05,P=(q,k)=>B(q[0]*k,q[1]*k);if(!j)m.t(P(a,0),P(a,k1),P(b,k1),tom(p,.95));else m.q([P(a,k0),P(a,k1),P(b,k1),P(b,k0)],tom(p,.95))}
  for(let i=0;i<8;i++){const u=i/8*2-1,v=(i+1)/8*2-1,yy=t=>-M.H*.62*(1-t*t*.85),x=t=>t*M.W;m.q([B(x(u),yy(u)-.0010,R+.0006),B(x(v),yy(v)-.0010,R+.0006),B(x(v),yy(v)+.0008,R+.0006),B(x(u),yy(u)+.0008,R+.0006)],es)}},0,0,0,[s,1,1]);l.vr=v0}
function fAcess(l,o,lg){const A=o.acess,S=cabS(o.queixo??1);if(A==='escuro'||A==='espelhado'||A==='grau'){const ar=A==='espelhado'?'#eceff2':'#17181c',z=.110,P=A==='grau'?roda(.0275,lg?6:MD?12:26,.31).map(([x,y])=>[x*1.05,y*.95]):[[-.028,.014],[-.026,-.006],[-.012,-.021],[.014,-.022],[.030,-.008],[.034,.014],[.004,.018]];
    l.espelha((k,s)=>{k.em(.0415,.002,z,m=>{const n=P.length,E=P.map(([x,y])=>[x*1.17,y*1.17]);const cr=(p,t)=>[p[0],p[1],t];
        if(A!=='grau'){const g=A==='escuro'?y=>y>.006?'#4b5561':'#0f1115':y=>y>.008?'#ffe08a':y>-.008?'#ff9a2e':'#d8322a';for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];m.t([.003,0,.0045],cr(a,.002),cr(b,.002),[g(-.001),g(a[1]),g(b[1])])}}
        for(let i=0;i<n;i++){const j=(i+1)%n;m.q([cr(P[i],.0025),cr(E[i],.0025),cr(E[j],.0025),cr(P[j],.0025)],ar);if(!lg)m.q([cr(E[i],.0025),cr(E[i],-.004),cr(E[j],-.004),cr(E[j],.0025)],tom(ar,.8))}},0,.26);
      if(!lg)k.em(.0,0,0,m=>m.tubo([[.0745,.012,.098,.0032],[.100,.012,.070,.0032],[.106,.010,-.010,.0032],[.102,-.008,-.030,.0026]],4,ar))});l.em(0,.008,z+.004,m=>m.caixa(.024,.005,.004,ar))}
  if(lg)return;
  if(A==='brinco')l.espelha(k=>k.em(.112,-.058,-.008,m=>{const T=roda(.0125,8);for(let i=0;i<8;i++){const a=T[i],b=T[(i+1)%8],q=1.32;const f=(p,z,e)=>[z,p[1]*e,p[0]*e];m.q([f(a,.002,1),f(b,.002,1),f(b,.002,q),f(a,.002,q)].reverse(),'#f4c542').q([f(a,-.002,1),f(b,-.002,1),f(b,-.002,q),f(a,-.002,q)],'#d9a52e').q([f(a,.002,q),f(b,.002,q),f(b,-.002,q),f(a,-.002,q)].reverse(),'#ffd766').q([f(a,.002,1),f(b,.002,1),f(b,-.002,1),f(a,-.002,1)],'#c08a1c')}}));
  if(A==='palito')l.tubo([[.022,-.074,.100,.0022],[.044,-.088,.152,.0012]],4,'#e8c88e');
  if(A==='pintura'){for(const s of[1,-1]){fita(l,S,[[s*.42,-.022],[s*.70,-.018],[s*1.0,-.006]],.0045,'#b3261a',.0025);fita(l,S,[[s*.46,-.038],[s*.72,-.035],[s*.98,-.024]],.0045,'#b3261a',.0025)}fita(l,S,[[-.3,.062],[0,.058],[.3,.062]],.004,'#1d1512',.003)}}
function fBandana(l,o,lg){const c=hexN(o.bandana),c2=tom(c,.84),c3=tom(c,1.14),S=cabS(1,lg),A=lg?volta(AFL):ACA;capa(l,S,A,a=>.048+.010*Math.cos(a),a=>.088+.010*Math.cos(a),lg?[0,.5,1]:[0,.08,.5,.92,1],(u,a)=>u<=0||u>=1?.0:.0175+(u===.5?.004:0),(u,a,j,i)=>j%2?(i%3?c:c3):c2,{fecha:true})
  ;if(!lg)l.em(0,.064,-.136,k=>k.bola(.020,.017,.013,c2,{det:0}).em(.026,.004,.002,m=>m.placa([[-.018,0],[.012,-.016],[.018,.0],[.012,.017]],.012,c,{ch:.003})).em(-.026,.004,.002,m=>m.placa([[.018,0],[-.012,.017],[-.018,.0],[-.012,-.016]],.012,c,{ch:.003})))}
function fPontasBand(l,o){const c=hexN(o.bandana);for(const [x,L,k] of[[-.020,.21,.10],[.020,.17,-.14]])l.em(x,.0,0,m=>{const P=[[0,.005,0,.010,.003],[-.002,-.05,.004,.017,.004],[.003,-.11,-.004,.020,.004],[0,-L,.004,.022,.003]];mecha(m,P,[0,0,-1],(j,i)=>j%2?tom(c,.86):c)},0,0,k)}
function fCaudaCab(l,o,lg){const h=hexN(o.hair),h2=tom(h,lumi(h)<60?1.42:1.18);if(lg){mecha(l,[[0,.01,0,.024],[0,-.09,-.012,.044],[0,-.20,-.004,.034],[0,-.30,.004,.004]],[0,0,-1],h);return}
  for(const [x,z,L,w,q] of[[0,-.018,.31,.030,0],[-.022,-.004,.27,.026,1],[.022,-.004,.285,.026,1],[0,.012,.25,.030,0]])mecha(l,[[x*.3,.012,z*.3,.016,.012],[x,-.05,z-.012,w,.022],[x*1.3,-.14,z-.012,w*1.1,.022],[x*1.0,-L+.05,z*.8,w*.75,.016],[x*.5,-L,z*.4+.006,.003,.003]],[x*20,0,z<.0?-1:.6],(j,i)=>(i+q)%2?h:h2)}
// ---------- corpo e roupa ----------
// medidas do tronco (y a partir da base do pescoço): meia largura, frente, costas
const TW=[[-.62,.150],[-.52,.146],[-.46,.147],[-.38,.144],[-.30,.143],[-.22,.156],[-.15,.170],[-.085,.177],[-.030,.186],[.006,.176],[.028,.142],[.044,.098],[.060,.064],[.09,.062]],TF=[[-.62,.100],[-.52,.097],[-.46,.098],[-.38,.099],[-.30,.099],[-.22,.107],[-.15,.119],[-.085,.121],[-.030,.103],[.006,.088],[.028,.074],[.044,.066],[.060,.060],[.09,.058]],TB=[[-.62,.102],[-.52,.100],[-.46,.098],[-.38,.094],[-.30,.094],[-.22,.102],[-.15,.111],[-.085,.114],[-.030,.108],[.006,.096],[.028,.084],[.044,.074],[.060,.066],[.09,.062]];
// tronco com folga t, barriga ba e musculatura mu (0..2). Serve ao corpo, à roupa e às armaduras
function troncoF(t0=0,ba=0,mu=1,pele=2){return(a0,y)=>{const a=ang(a0),t=t0+(pele===2?.017*smooth((-y-.33)/.10):0),bg=gauss(0,y,0,-.36,1,.150)*ba;let w=curva(TW,y)+bg*.048+t,f=curva(TF,y)+bg*.115+t,b=curva(TB,y)+bg*.018+t;let[x,z]=oval(a,w,f,b,2.55);
  const k=(.35+.35*mu)*(pele===1?1.5:.8);z+=k*(.012*gauss(a,y,.50,-.095,.30,.045)-.007*gauss(a,y,0,-.095,.13,.07)-.006*gauss(a,y,.5,-.158,.5,.018)-.0075*gauss(a,y,Math.PI,-.12,.16,.13)+.004*gauss(a,y,.24,-.28,.12,.09)*(1-ba));return[a0>Math.PI?-x:x,y,z]}}
const YTR=[-.52,-.46,-.40,-.34,-.27,-.20,-.142,-.090,-.035,.004,.026,.044,.062],YTRL=[-.52,-.36,-.20,-.09,.004,.030,.062];
const _tr={};function tronco(t=0,ba=0,mu=1,pele=0,lg=0,ys){const k=[t,ba,mu,pele,lg,MD,ys?ys.join():''].join('|');return _tr[k]||(_tr[k]=new Casca(ys||(lg?YTRL:YTR),gira(lg?8:MD?13:20),troncoF(t,ba,mu,pele)))}
// repassa anéis finos entre os originais sem mudar as facetas
const refina=(ys,p)=>{const r=[];for(let i=0;i<ys.length-1;i++){const n=Math.max(1,Math.round((ys[i+1]-ys[i])/p));for(let k=0;k<n;k++)r.push(mix(ys[i],ys[i+1],k/n))}r.push(ys[ys.length-1]);return r};
const emP=(l,f)=>l.em(0,YP,0,f),emB=(l,f)=>l.em(0,YB,0,f);
const pTr=(x,y)=>{y-=YP;return y>-.32?[OS.abd,OS.peito,smooth((y+.32)/.18)]:[OS.bacia,OS.abd,smooth((y+.54)/.10)]};
const musc=o=>clamp(Math.round(((o.bulk||1)-.86)/.17),0,2);
const URUCUM='#9d2417';
function fTronco(l,o,lg){const est=o.estampa||'esporte',P=hexN(o.skin),nu=est==='sem',reg=est==='regata',ba=o.barriga||0,mu=musc(o),a0=hexN(o.shirt),tr=hexN(o.trim),pn=hexN(o.panel),s1=tom(P,.87),s2=tom(P,1.05);
  if(nu){const S=tronco(0,ba,mu,1,lg);emP(l,k=>{S.desenha(k,(a,y,j,i)=>{const A=ang(a);if(A<1.2&&y<-.142&&y>-.20)return s1;if(A>.25&&A<.9&&y>-.142&&y<-.035)return s2;if(A>2.9&&y<-.03)return s1;return P},{topo:P});if(lg)return;
      for(const s of[1,-1])cola(k,S,s*.60,-.112,roda(.0095,7),tom(P,.66),.002);cola(k,S,0,-.355,roda(.0075,6),tom(P,.55),.002);
      if(ba<.35){fita(k,S,[[0,-.17],[0,-.33]],.0022,s1,.0016);for(const y of[-.215,-.265,-.315])for(const s of[1,-1])fita(k,S,[[s*.05,y],[s*.40,y+.008]],.0022,s1,.0016);for(const s of[1,-1])fita(k,S,[[s*.46,-.19],[s*.50,-.27],[s*.40,-.40]],.0022,s1,.0016)}
      for(const s of[1,-1])fita(k,S,[[s*.12,-.003],[s*.55,.006],[s*.95,.010]],.003,s2,.003);
      if(o.pintura){for(const s of[1,-1]){fita(k,S,[[s*.05,-.06],[s*.42,-.045],[s*.85,-.03]],.0055,URUCUM,.003);fita(k,S,[[s*.05,-.085],[s*.42,-.070],[s*.85,-.055]],.0035,'#1d1512',.003);for(let i=0;i<4;i++){const a=.13+i*.19;cola(k,S,s*a,-.205,[[-.012,-.012],[.012,-.012],[0,.012]],i%2?'#1d1512':URUCUM,.003)}fita(k,S,[[s*.02,-.232],[s*.8,-.232]],.0035,URUCUM,.003);fita(k,S,[[s*.02,-.180],[s*.8,-.180]],.0035,URUCUM,.003)}
        fita(k,S,[[Math.PI-.7,-.05],[Math.PI,-.12],[Math.PI+.7,-.05]],.0055,URUCUM,.003);fita(k,S,[[Math.PI-.7,-.08],[Math.PI,-.15],[Math.PI+.7,-.08]],.0035,'#1d1512',.003)}
      if(o.pintura||o.colar){const c=['#e9dfc8','#c02a22','#1d1512'];for(let i=0;i<13;i++){const t=(i-6)/6,p=S.p(t*1.15,.022-.050*(1-t*t),.005);k.em(p[0],p[1],p[2],m=>m.bola(.0075,.0075,.006,c[i%3],{det:0}))}}});return}
  const ys=lg?YTRL:YTR,fino=est==='listrada'?refina(ys,lg?.08:.030):est==='xadrez'&&!lg?refina(ys,.034):ys,S=tronco(.006,ba,mu,0,lg,fino);
  const base=(a,y,j,i)=>{const A=ang(a);if(est==='listrada')return j%2?tr:a0;if(est==='xadrez'){const p=j%3===0,q=i%3===0;return p&&q?mescla(tr,'#000000',.25):p||q?mescla(a0,tr,.62):a0}
    if(est==='esporte'){if(A>1.28&&A<1.95&&y<-.03)return pn;return a0}if(est==='regata')return a0;return a0};
  emP(l,k=>{
    if(reg){// camiseta sem manga: pele no ombro e decote
      S.desenha(k,(a,y,j,i)=>{const A=ang(a);const alca=y>-.036;if(alca&&(A<.62||A>1.05)&&y>.002)return P;if(y>-.035&&A<.36)return P;if(A>1.12&&A<2.02&&y>-.090)return P;if(y>.03)return P;return a0},{topo:P});
      if(!lg)for(const s of[1,-1]){fita(k,S,[[0,-.036],[s*.36,-.034],[s*.42,-.010],[s*.62,.006]],.005,tr,.004);fita(k,S,[[s*1.10,.0],[s*1.12,-.05],[s*1.25,-.088],[s*1.57,-.092],[s*1.95,-.086],[s*2.05,-.04],[s*2.05,.0]],.005,tr,.004)}}
    else S.desenha(k,base,{topo:est==='social'||est==='esporte'?P:P});
    // barra solta por fora da calça
    const solta=soltaDe(o);if(solta){const Hs=[[-.585,.184,.126,.134,.020],[-.570,.184,.126,.134,.020],[-.500,.175,.121,.130,.015],[-.430,.160,.112,.119,.011],[-.355,.144,.099,.095,.0075]],K=lg?[Hs[0],Hs[3],Hs[4]]:Hs,B=new Casca(K.map(h=>h[0]),gira(lg?8:MD?13:20),(a0,y,j)=>{const a=ang(a0),h=K[j],bg=gauss(0,y,0,-.36,1,.15)*ba;let[x,z]=oval(a,h[1]+bg*.05+h[4]+(j<2?.004*Math.cos(a*6):0),h[2]+bg*.118+h[4]+(j<2?.004*Math.cos(a*6):0),h[3]+bg*.018+h[4],2.55);return[a0>Math.PI?-x:x,y,z]});B.desenha(k,(a,y,j,i)=>est==='listrada'?(j%2?a0:tr):est==='xadrez'?(i%3===0||j===2?mescla(a0,tr,.62):a0):est==='esporte'&&ang(a)>1.28&&ang(a)<1.95?pn:j===0&&!lg?tom(a0,.88):a0,{baixo:tom(a0,.45)});
      if(!lg&&!MD&&est==='florida')for(let i=0;i<8;i++){const a=.35+i*.79,y=-.47-(i%2)*.05,r=.022;cola(k,B,a,y,roda(r*1.12,10,i,r*.74),[tr,pn,'#ffffff'][i%3],.004);cola(k,B,a,y,roda(r*.3,5),'#ffd34d',.0056)}}
    if(lg)return;
    if(!reg){// gola
      const go=est==='social'||est==='xadrez'||est==='florida',c=est==='esporte'||est==='listrada'?tr:go?tom(a0,1.04):tom(a0,lumi(a0)<60?1.5:.85);
      if(go){// colarinho com duas pontas e carcela de botões
        for(const s of[1,-1]){const q=(a,y,t)=>S.p(s*a,y,t),F=(p,cc)=>k.q(s>0?p:p.reverse(),cc);F([q(.03,.012,.006),q(.52,-.052,.012),q(.80,-.006,.013),q(.55,.052,.008)],c);F([q(.80,-.006,.013),q(1.7,.020,.011),q(1.7,.062,.007),q(.55,.052,.008)],tom(c,.95));F([q(1.7,.020,.011),q(3.142,.022,.010),q(3.142,.066,.007),q(1.7,.062,.007)],tom(c,.9))}
        fita(k,S,[[0,.0],[0,-.14],[0,-.26],[0,-.38],[0,-.50]],.011,tom(a0,.93),.0028);for(let i=0;i<5;i++)cola(k,S,0,-.055-i*.085,roda(.0055,6),est==='xadrez'?'#fbf6ea':'#f4efe4',.0062);
        if(est==='social'||est==='xadrez'){cola(k,S,.52,-.135,[[-.027,-.030],[0,-.038],[.027,-.030],[.027,.027],[-.027,.027]],tom(a0,.94),.0045);cola(k,S,.52,-.114,ret(.028,.006),tom(a0,.82),.0062)}}
      else{const GK=[[.030,.100,.080,.090],[.054,.080,.072,.080],[.078,.069,.066,.071],[.079,.058,.055,.060]],G=new Casca(GK.map(g=>g[0]),gira(14),(a,y,j)=>{const g=GK[j],[x,z]=oval(ang(a),g[1],g[2],g[3],2.2);return[a>Math.PI?-x:x,y-.016*Math.cos(a),z]});G.desenha(k,(a,y,j)=>j===1?c:tom(c,.86))}}
    if(est==='esporte'){for(const s of[1,-1])fita(k,S,[[s*1.27,-.035],[s*1.27,-.20],[s*1.27,-.34],[s*1.27,-.50]],.0045,tr,.003);cola(k,S,.52,-.088,[[-.017,.014],[-.017,-.006],[0,-.018],[.017,-.006],[.017,.014]],tr,.0045);cola(k,S,.52,-.086,[[-.009,.008],[-.009,-.003],[0,-.010],[.009,-.003],[.009,.008]],a0,.0062)}
    if(est==='florida'){const F=[tr,pn,'#ffffff'];let n=0;const nf=MD?6:8;for(let j=0;j<(MD?4:5);j++)for(let i=0;i<nf;i++){const a=(i+(j%2)*.5)/nf*6.283+.12,y=-.45+j*(MD?.12:.098)+.02*(acaso(i,j,5)-.5);if(Math.abs(ang(a))<.13||y>-.03&&ang(a)<.8)continue;const r=.021+.006*acaso(i,j,2);if(!MD)cola(k,S,a,y,[[r*.9,-r*1.1],[r*1.7,-r*.7],[r*1.5,-r*.1]],'#2f8a4a',.0025);cola(k,S,a,y,roda(r*1.12,10,n,r*.74),F[n++%3],.0040);cola(k,S,a,y,roda(r*.30,5),'#ffd34d',.0056)}}
    if(est==='lisa'){for(const s of[1,-1])fita(k,S,[[s*1.0,.012],[s*1.25,-.030]],.002,tom(a0,.75),.003)}
    // pregas do tecido na cintura
    for(const [a,y,q] of[[.75,-.33,1],[-.8,-.36,-1],[2.3,-.34,1],[-2.2,-.31,-1]])if(!MD&&ba<.4&&lumi(a0)>60&&est!=='xadrez'&&est!=='listrada')cola(k,S,a,y,[[-.030*q,-.012],[.030*q,.008],[.028*q,.013]].sort((u,v)=>q>0?0:-1),tom(a0,.80),.0022)})}
const soltaDe=o=>!!(o.shorts||o.jeans)&&!['social','sem','lisa'].includes(o.estampa||'esporte');
const nuBraco=o=>o.estampa==='sem'||o.estampa==='regata',mLonga=o=>o.manga==='longa'&&!nuBraco(o);
function fCostas(l,o){const S=tronco(.006,o.barriga||0,musc(o)),ls=lumi(o.shirt),ct=Math.abs(lumi(o.trim)-ls)>48?hexN(o.trim):ls>120?hexN('#1c1e24'):hexN('#f6f2e8');emP(l,k=>escreve(k,S,o.back,Math.PI,-.115,o.back.length>5?.080:.095,o.back.length>6?.262:.235,ct,ls>120?tom(o.shirt,.70):mescla(o.shirt,'#000000',.55)))}
function fPescoco(l,o,lg){const P=hexN(o.skin);l.torno([[.066,-.01],[.060,.05],[.057,.09],[.060,.15]],lg?6:12,(j,i)=>j>1?tom(P,.80):j?tom(P,.90):P,{a0:-Math.PI/2,tampa:false})}
// calça: bacia
const YBA=[-.165,-.125,-.085,-.040,.010,.055,.098];
function baciaF(o,t=0){const ba=o.barriga||0,g=(o.jeans?.0:.004);return(a0,y)=>{const so=soltaDe(o)&&y>.03?-.012:0,a=ang(a0),w=reta([[-.165,.030],[-.125,.075],[-.085,.125],[-.040,.164],[.010,.170],[.055,.162],[.112,.158]],y)+so+t+g+ba*.022*smooth((y+.02)/.1),f=reta([[-.165,.045],[-.125,.080],[-.085,.099],[-.040,.108],[.010,.111],[.055,.107],[.112,.106]],y)+so+t+g+ba*.075*smooth((y+.0)/.11),b=reta([[-.165,.048],[-.125,.088],[-.085,.105],[-.040,.121],[.010,.126],[.055,.116],[.112,.110]],y)+so+t+g;let[x,z]=oval(a,w,f,b,2.6);z-=.008*gauss(a,y,2.55,-.03,.35,.05)-.006*gauss(a,y,Math.PI,-.05,.15,.06);return[a0>Math.PI?-x:x,y,z]}}
function fBacia(l,o,lg){const c=hexN(o.pants),c2=tom(c,.97),fx=hexN(o.belt),ba=o.barriga||0,S=new Casca(lg?[-.160,-.085,-.02,.098]:YBA,gira(lg?8:MD?13:20),baciaF(o)),solta=soltaDe(o);
  emB(l,k=>{S.desenha(k,(a,y)=>y<-.125?c2:c,{topo:c2,baixo:c2});
    const B=(y0,y1,t,cc)=>{const ys=lg?[y0,y1]:MD?[y0,(y0+y1)/2,y1]:[y0,y0+.004,y1-.004,y1],G=new Casca(ys,gira(lg?8:MD?13:20),(a,y)=>baciaF(o,(y===y0||y===y1)&&!lg?t*.55:t)(a,y));G.desenha(k,cc,{topo:tom(fx,.7),baixo:tom(fx,.7)});return G};
    if(lg){if(!solta)B(.062,.112,.010,fx);return}
    if(o.jeans){const co=tom(c,1.32),cs=tom(c,.74);
      for(const s of[1,-1]){const a=Math.PI+s*.62;cola(k,S,a,.0,[[-.040,.034],[-.040,-.028],[0,-.046],[.040,-.028],[.040,.034]],co,.0030);if(!MD)cola(k,S,a,.0,[[-.037,.031],[-.037,-.026],[0,-.043],[.037,-.026],[.037,.031]],tom(c,.93),.0045);fita(k,S,[[a-.27,.024],[a+.27,.024]],.0018,co,.0062);
        fita(k,S,[[s*.55,.058],[s*.62,.030],[s*.95,.012]],.0020,co,.0035);fita(k,S,[[s*1.57,.055],[s*1.57,-.07]],.0022,cs,.003)}
      fita(k,S,[[0,.055],[0,-.085]],.0022,cs,.003);fita(k,S,[[.0,-.05],[.13,-.03],[.15,.055]],.0016,co,.003);fita(k,S,[[Math.PI,.055],[Math.PI,-.10]],.0022,cs,.003);
      if(!solta){const G=B(.064,.104,.0085,(a,y,j)=>j===1?fx:tom(fx,.75));if(!MD)for(const a of[.55,1.35,2.5,3.78,4.93,5.73])cola(k,G,a,.084,ret(.006,.0245),c,.004);cola(k,G,0,.084,ret(.026,.021,.005),'#d9b64a',.005);cola(k,G,0,.084,ret(.017,.012),tom(fx,.6),.0068);cola(k,G,.012,.084,ret(.012,.0024),'#f3d673',.0085)}}
    else if(o.shorts){if(!solta)B(.068,.110,.006,(a,y,j)=>j===1?fx:tom(fx,.8));for(const s of[1,-1]){fita(k,S,[[s*1.50,.062],[s*1.50,-.08]],.006,hexN(o.trim),.003);fita(k,S,[[s*1.68,.062],[s*1.68,-.08]],.006,hexN(o.trim),.003)}if(!solta)for(const s of[1,-1])l.em(0,0,0,()=>k.tubo([[s*.006,.085,.122,.003],[s*.018,.06,.128,.003],[s*.014,.020,.126,.003]],4,'#f4f1ea'))}
    else{const G=B(.058,.106,.011,(a,y,j)=>j===1?fx:tom(fx,.78));if(!MD)fita(k,G,[[-.0,.070],[1.2,.071],[2.4,.070],[3.7,.071],[4.9,.070],[6.283,.070]],.0016,tom(fx,.72),.0015);
      const z=G.p(0,.082,.0)[2];if(!o.semNo)k.em(.002,.083,z+.006,m=>m.bola(.021,.018,.015,tom(fx,1.12),{det:0,amassa:.06}).em(-.022,.004,-.002,q=>q.placa([[-.018,-.014],[.012,-.010],[.012,.012],[-.016,.016]],.014,fx,{ch:.003})).em(.022,.002,-.002,q=>q.placa([[-.012,-.010],[.018,-.014],[.016,.016],[-.012,.012]],.014,fx,{ch:.003})));
      for(const [a,y,q] of[[.8,-.02,1],[-.7,-.03,-1],[2.4,-.03,1],[-2.5,-.02,-1],[.4,.02,-1]])fita(k,S,[[a-.16*q,y-.03],[a+.10*q,y+.022]],.0022,c2,.0025)}})}
// anéis de um membro. K: [[y,rx,rz,cz,osso...]] de cima para baixo; devolve anéis de baixo para cima
const aneis=(K,x,n,g=0,amp=0)=>K.map(([y,rx,rz=rx,cz=0,cx=0],j)=>Array.from({length:n},(_,i)=>{const a=g+i/n*Math.PI*2,r=1+(amp?amp*(acaso(i,j,7)-.5):0);return[x+cx+Math.sin(a)*rx*r,y,cz+Math.cos(a)*rz*r]})).reverse();
const pBraco=(E,A)=>(x,y)=>[E,A,smooth((YC+.040-y)/.080)],pPerna=(C,K)=>(x,y)=>[C,K,smooth((YJ+.055-y)/.110)];
function fBraco(l,o,lg,s){const P=hexN(o.skin),nua=nuBraco(o),lon=mLonga(o),mu=musc(o),q=.92+.08*mu,x=s*XO,Y=YO,n=lg?5:MD?8:12,P2=tom(P,.93),est=o.estampa||'esporte',a0=hexN(o.shirt),tr=hexN(o.trim),e=s;
  // braço de pele: deltoide, bíceps, cotovelo, antebraço e punho
  if(!lon){const K=[[Y+.045,.020,.022],[Y+.031,.042,.044],[Y+.003,.055*q,.057*q],[Y-.045,.056*q,.058*q,.0,e*.002],[Y-.090,.046*q,.052*q,.002],[Y-.150,.045*q,.052*q,.004],[Y-.215,.040,.043,.001],[YC+.022,.0385,.040,-.002],[YC-.018,.041,.041,.0],[YC-.065,.044*q,.044*q,.003,e*.002],[YC-.125,.039*q,.039*q,.002],[YC-.185,.0315,.030],[YC-.232,.0275,.026],[YC-.268,.0265,.025]];
    const L=lg?[0,2,5,8,9,13].map(i=>K[i]):K;const vis=nua?L:L.filter(k=>k[0]<Y-.06);tece(l,aneis(vis,x,n,.31),(j,i)=>i===Math.round(n/2)?P2:P,{topo:P,baixo:P});
    l.em(x,YC,0,k=>k.bola(.040,.043,.040,P,{det:0}));
    if(o.pintura&&!lg){const S=new Casca([Y-.30,Y-.150,Y-.090,Y-.045],gira(10),(a,y)=>{const r=y>-.1+Y?.057*q:.048*q;return[Math.sin(a)*r+0,y,Math.cos(a)*r*1.08]});l.em(x,0,0,k=>{for(const [y,w,c] of[[Y-.108,.006,URUCUM],[Y-.124,.0035,'#1d1512'],[Y-.140,.006,URUCUM]])fita(k,S,gira(9).concat([6.283]).map(a=>[a,y]),w,c,.004)})}}
  if(nua)return;
  // manga
  const co=(j,i)=>a0,pat=(j,i,L)=>est==='listrada'?(j%2?tr:a0):est==='xadrez'?(j%3===0||i%3===0?mescla(a0,tr,j%3===0&&i%3===0?.9:.62):a0):a0;
  if(lon){const K=[[Y+.049,.022,.025],[Y+.035,.046,.049],[Y+.004,.060*q,.062*q],[Y-.045,.061*q,.064*q],[Y-.10,.054*q,.060*q],[Y-.16,.052*q,.057*q],[Y-.215,.049,.052],[Y-.250,.050,.051,-.004],[YC+.010,.046,.049,-.002],[YC-.030,.050,.050],[YC-.080,.050*q,.050*q,.002],[YC-.140,.046,.045],[YC-.190,.043,.041],[YC-.205,.037,.036]];
    const L=lg?[0,2,5,8,10,13].map(i=>K[i]):K,N=L.length-2;tece(l,aneis(L,x,n,.31,lg?0:.05),(j,i)=>pat(j,i),{topo:a0});l.em(x,YC,0,k=>k.bola(.048,.049,.048,a0,{det:0}));
    // punho dobrado
    const cu=tom(a0,lumi(a0)<60?1.45:.84);tece(l,aneis([[YC-.196,.034,.033],[YC-.200,.041,.040],[YC-.240,.040,.039],[YC-.246,.030,.029]],x,n,.31),cu,{baixo:P});
    if(!lg)l.em(x,YC-.268,0,k=>k.torno([[.026,0],[.028,.04]],8,P))}
  else{const K=[[Y+.050,.022,.025],[Y+.036,.047,.050],[Y+.005,.061*q,.063*q],[Y-.045,.063*q,.066*q,0,e*.003],[Y-.100,.062*q,.066*q,0,e*.004],[Y-.150,.063*q,.067*q,0,e*.004]],L=lg?[K[0],K[2],K[5]]:est==='listrada'?K.concat():K;
    tece(l,aneis(L,x,n,.31,lg?0:.03),(j,i)=>{if(est==='esporte'&&!lg){const m=((i+.5)/n*6.283+.31)%6.283,t=s>0?1.57:4.71;if(Math.abs(m-t)<.33)return tr}return pat(j,i)},{topo:a0});
    const cu=est==='esporte'||est==='listrada'?tr:tom(a0,lumi(a0)<60?1.45:.86);tece(l,aneis([[Y-.148,.063*q,.067*q,0,e*.004],[Y-.151,.0675*q,.0715*q,0,e*.004],[Y-.172,.0675*q,.0715*q,0,e*.004],[Y-.174,.052*q,.055*q,0,e*.002]],x,n,.31),(j)=>j===0?tom(a0,.5):cu,{baixo:tom(a0,.45)})}}
// faixa de pano no punho
function fFaixa(l,o,lg,s){const w=hexN(o.wrap),w2=tom(w,.84),x=s*XO;if(lg){tece(l,aneis([[YC-.178,.036,.035],[YC-.262,.033,.032]],x,5,.31),w,{baixo:w2});return}const K=[];for(let i=0;i<(MD?3:4);i++){const y=YC-.172-i*(MD?.031:.024),r=.0365-.0010*i;K.push([y,r,r*.97],[y-(MD?.026:.0195),r+.0012,(r+.0012)*.97])}tece(l,aneis(K,x,MD?7:8,.31),(j)=>j%2?w2:w,{baixo:w2,topo:w2})}
// mão fechada: +y vai do punho aos nós dos dedos, −z é a palma, +x o polegar (mão esquerda)
function fMao(l,o,lg,dedos){const P=hexN(o.skin),a=tom(P,.86),b=tom(P,1.05),fx=o.semFaixaPunho?0:hexN(o.wrap);
  if(lg){tece(l,[[-.028,.024,.024],[.02,.036,.026],[.085,.036,.030],[.098,.026,.018]].map(([y,w,d])=>[[w,y,d],[w,y,-d],[-w,y,-d],[-w,y,d]]),fx?(j=>j?P:fx):P,{topo:P,baixo:P});return}
  l.torno([[.024,-.034],[.027,-.012],[.027,.012]],8,fx||P);
  // costas da mão
  tece(l,[[-.004,.026,.022,-.020],[.022,.036,.026,-.018],[.052,.040,.029,-.010],[.078,.039,.026,.0]].map(([y,w,d,e])=>[[w-.007,y,d],[w,y,d-.010],[w,y,e],[w-.008,y,e-.006],[-w+.008,y,e-.006],[-w,y,e],[-w,y,d-.010],[-w+.007,y,d]]),(j,i)=>fx&&j===1?fx:i===7?b:P,{topo:P,baixo:P});
  // quatro dedos dobrados
  const D=dedos?[0,3]:MD?[9]:[0,1,2,3];for(const i of D){const X=MD&&!dedos?0:.0295-i*.0196,w=MD&&!dedos?.0385:.0092,L=[[.066,.017,.012],[.086,.016,.013],[.099,-.001,.012],[.080,-.027,.011],[.050,-.030,.009]],c=i%2?P:tom(P,.95),k0=i===3?.92:1;const R=L.map(([y,z,r],q)=>{const p=L[Math.max(0,q-1)],n=L[Math.min(4,q+1)],dy=n[0]-p[0],dz=n[1]-p[1],m=Math.hypot(dy,dz),ny=-dz/m,nz=dy/m;return[[X+w,y*k0+ny*r*.6,z+nz*r*.6],[X+w,y*k0-ny*r*.6,z-nz*r*.6],[X-w,y*k0-ny*r*.6,z-nz*r*.6],[X-w,y*k0+ny*r*.6,z+nz*r*.6]]});tece(l,R,(j,q)=>j<2?b:c,{topo:a,baixo:P})}
  if(dedos)for(const i of[1,2]){const X=.0295-i*.0196;l.tubo([[X,.070,.012,.0105],[X*1.05,.105,.014,.0102],[X*1.1,.140,.010,.0092],[X*1.1,.160,.006,.004]],5,i%2?P:b)}
  // polegar por cima
  l.tubo([[.026,.004,-.004,.011],[.040,.026,-.018,.0125],[.034,.050,-.034,.0115],[.014,.062,-.042,.0105],[.002,.064,-.042,.005]],5,(j)=>j>2?b:P)}
function fPerna(l,o,lg,s,arm){const c=hexN(o.pants),c2=tom(c,.86),P=hexN(o.skin),P2=tom(P,.93),x=s*XQ,Y=YB,J=YJ,n=lg?6:MD?9:14,t=o.calcado,cano=t==='bota'||t==='coturno',e=s,g=.2856;
  if(o.shorts){// coxa, joelho e panturrilha à mostra
    const K=[[Y-.20,.070,.073],[Y-.28,.064,.068,.002],[Y-.36,.055,.060,.003],[J+.035,.050,.055,.004],[J-.0,.049,.055,.006],[J-.050,.049,.054,-.002],[J-.105,.054,.060,-.010,e*.003],[J-.170,.051,.056,-.012,e*.002],[J-.250,.040,.043,-.007],[J-.330,.033,.036,-.002],[J-.390,.032,.036],[J-.425,.033,.038]];
    tece(l,aneis(lg?[0,2,4,6,9,11].map(i=>K[i]):K,x,lg?5:MD?7:9,g),(j,i)=>P,{topo:P,baixo:P});if(!lg){l.em(x,J+.004,.036,k=>k.bola(.034,.038,.024,tom(P,1.03),{det:MD?0:1}))}l.em(x,J,0,k=>k.bola(.049,.053,.053,P,{det:0}));
    const z=soltaDe(o)?.86:1,C=[[Y+.088*z,.034,.036],[Y+.060*z,.076*z,.080*z],[Y+.012,.092*z,.098*z],[Y-.07,.096*(z+.04*(z<1)),.100*(z+.04*(z<1))],[Y-.17,.099,.103,0,e*.004],[Y-.235,.103,.107,0,e*.006]],tr=hexN(o.trim),ml=i=>{const m=((i+.5)/n*6.283+g)%6.283;return Math.abs(m-(s>0?1.57:4.71))<.40};
    tece(l,aneis(lg?[C[0],C[2],C[5]]:C,x,n,g,lg?0:.03),(j,i)=>ml(i)?tr:c,{topo:c});tece(l,aneis([[Y-.234,.103,.107,0,e*.006],[Y-.237,.107,.111,0,e*.006],[Y-.258,.107,.111,0,e*.006],[Y-.260,.074,.077,0,e*.003]].slice(lg?1:0),x,n,g),(j)=>tr===c?tom(c,.86):tr,{baixo:tom(c,.42)});
    if(cano)fCano(l,o,lg,x);else if(t==='tenis')tece(l,aneis([[J-.315,.034,.037],[J-.320,.040,.043],[J-.345,.040,.043],[J-.425,.038,.043]],x,lg?5:9,g),(j)=>j===1?hexN(o.trim):'#f4f4f2',{topo:'#ddd'});return}
  if(o.jeans){const K=[[Y+.086,.030,.033],[Y+.058,.074,.077],[Y+.010,.089,.100,-.006],[Y-.07,.089,.101,-.008],[Y-.16,.082,.087,.002],[Y-.26,.073,.079,.003],[Y-.35,.067,.073,.003],[J+.045,.062,.068,.004],[J+.012,.065,.070,.004],[J-.025,.060,.066,.0],[J-.09,.064,.070,-.007],[J-.18,.062,.067,-.009],[J-.28,.056,.060,-.004],[J-.345,.058,.062],[J-.368,.056,.060]];
    let L=cano?K.slice(0,12):K;if(lg)L=[0,2,5,8,10,cano?11:14].map(i=>K[i]);tece(l,aneis(L,x,n,g,lg?0:.045),(j,i)=>c,{topo:c});l.em(x,J,.0,k=>k.bola(.061,.063,.065,c,{det:0}));
    if(!lg){const S=new Casca(L.map(k=>k[0]).reverse(),Array.from({length:n},(_,i)=>g+i/n*6.283185),(a,y,j,i)=>{const r=aneis(L,0,n,g,.045);return r[j][i]});l.em(x,0,0,k=>{fita(k,S,[[s*1.57,Y-.02],[s*1.57,Y-.26],[s*1.57,J],[s*1.57,L[L.length-1][0]+.01]],.0022,tom(c,.72),.0032);})}
    if(cano)fCano(l,o,lg,x);else tece(l,aneis([[J-.364,.056,.060],[J-.366,.063,.067],[J-.392,.063,.067],[J-.394,.044,.048]].slice(lg?1:0),x,n,g),(j)=>tom(c,1.30),{baixo:tom(c,.4)});return}
  // kimono: largo, com pregas e barra aberta
  const ap=arm?.80:1,K=[[Y+.090,.034,.036],[Y+.062,.078,.082],[Y+.012,.094,.105,-.006],[Y-.07,.098,.109,-.007],[Y-.16,.096,.101],[Y-.25,.092,.098],[Y-.34,.086,.092],[J+.040,.080,.086],[J+.005,.085,.091,.003],[J-.035,.078,.084],[J-.10,.084*ap,.088*ap,-.004],[J-.18,.090*ap,.093*ap,-.005,e*.003],[J-.26,.094*ap,.097*ap,-.003,e*.004],[J-.330,.097*ap,.100*ap,0,e*.005]];
  const L=lg?[0,2,5,8,10,13].map(i=>K[i]):K;tece(l,aneis(L,x,n,g,lg?0:.075),(j,i)=>!lg&&acaso(i,j,3)>.80?tom(c,.94):c,{topo:c});l.em(x,J,0,k=>k.bola(.078,.080,.084,c,{det:0}));
  tece(l,aneis([[J-.329,.097*ap,.100*ap,0,e*.005],[J-.331,.1005*ap,.1035*ap,0,e*.005],[J-.353,.1005*ap,.1035*ap,0,e*.005],[J-.355,.060,.062,0,e*.003]].slice(lg?1:0),x,n,g),(j)=>tom(c,.93),{baixo:tom(c,.40)});
  if(!cano)tece(l,aneis([[J-.30,.034,.038],[J-.39,.032,.036],[J-.425,.033,.038]],x,lg?4:8,g),P,{baixo:P});else fCano(l,o,lg,x)}
function fCano(l,o,lg,x){const b=o.calcado==='bota',c=hexN(b?'#6b4025':'#26282d'),K=b?[[YJ-.150,.060,.064,-.008],[YJ-.156,.071,.075,-.008],[YJ-.185,.071,.075,-.008],[YJ-.192,.066,.070,-.007],[YJ-.27,.060,.064,-.004],[YJ-.35,.052,.058],[YJ-.425,.050,.058]]:[[YJ-.180,.056,.060,-.007],[YJ-.186,.066,.070,-.007],[YJ-.205,.066,.070,-.007],[YJ-.212,.061,.065,-.006],[YJ-.30,.055,.059,-.002],[YJ-.36,.050,.056],[YJ-.425,.049,.057]];
  tece(l,aneis(lg?[K[1],K[3],K[6]]:K,x,lg?5:10,.31),(j,i)=>!lg&&j===K.length-3?tom(c,b?1.35:1.5):!lg&&j===3&&b?tom(c,1.12):c,{topo:tom(c,.5),baixo:c});if(lg)return;
  const S=new Casca(K.map(k=>k[0]).reverse(),gira(10).map(a=>a+.31),(a,y,j)=>{const k=K[K.length-1-j];return[Math.sin(a)*k[1],y,(k[3]||0)+Math.cos(a)*k[2]]});l.em(x,0,0,k=>{if(b){fita(k,S,[[1.57,YJ-.20],[1.57,YJ-.41]],.003,tom(c,.7),.003);fita(k,S,[[-1.57,YJ-.20],[-1.57,YJ-.41]],.003,tom(c,.7),.003);fita(k,S,[0,1,2,3,4,5,6,7,8].map(i=>[i/8*6.283,YJ-.375]),.006,tom(c,.66),.004);cola(k,S,1.2,YJ-.375,ret(.010,.010,.003),'#d9b64a',.007)}
    else for(let i=0;i<5;i++){const y=YJ-.235-i*.036;fita(k,S,[[-.42,y+.006],[0,y-.004],[.42,y+.006]],.0028,'#8d949c',.005)}})}
// pé: +z ponta, sola em y = 0 (desce .066 na montagem)
const peA=(z,w,h,cx=0,y0=0,n=8)=>{const k=[[1,.18],[.86,.62],[.42,1],[-.42,1],[-.86,.62],[-1,.18],[-.72,0],[.72,0]];return k.map(([a,b])=>[cx+a*w,y0+b*(h-y0),z])};
// anéis ao longo de z: de trás para a frente
function tecePe(l,L,cor,op){const f=typeof cor==='function'?cor:()=>cor,n=L[0].length;for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;const a=L[j][i],b=L[j][k],d=L[j+1][k],e=L[j+1][i];l.q([a,e,d,b].reverse(),f(j,i))}l.q([...L[0]].reverse(),f(0,3));l.q([...L[L.length-1]],f(L.length-2,3));return l}
function fPe(l,o,lg,chi){const t=o.calcado,P=hexN(o.skin),nu=!['tenis','bota','coturno'].includes(t),y0=chi?.016:0;
  if(nu){const p2=tom(P,.92),K=[[-.068,.016,.034],[-.058,.028,.056],[-.030,.034,.082],[.005,.034,.094],[.045,.037,.076],[.085,.043,.054,.002],[.120,.047,.039,.003],[.146,.045,.031,.004]].map(([z,w,h,cx=0])=>peA(z,w,h+y0,cx,y0));tecePe(l,lg?[K[0],K[2],K[4],K[7]]:K,(j,i)=>i===6?tom(P,.85):P);
    if(lg){l.em(.004,y0,.146,k=>k.caixa(.084,.026,.036,P));return}
    for(const [x,w,L,h] of MD?[[-.028,.0150,.044,.026],[.012,.0235,.036,.020]]:[[-.030,.0125,.044,.026],[-.0095,.0088,.041,.021],[.0085,.0082,.035,.020],[.0245,.0078,.029,.019],[.0392,.0072,.022,.018]]){const z=.136-(x>.02?(x-.02)*.55:0),R=[[z,w*.9,h*1.1],[z+L*.55,w,h],[z+L*.9,w*.86,h*.82],[z+L,w*.45,h*.45]].map(([z,w,h])=>[[x+w,y0+h*.4,z],[x+w*.6,y0+h,z],[x-w*.6,y0+h,z],[x-w,y0+h*.4,z],[x-w*.6,y0,z],[x+w*.6,y0,z]]);tecePe(l,R,P);l.q([[x-w*.55,y0+h*.96+.001,z+L*.62],[x+w*.55,y0+h*.96+.001,z+L*.62],[x+w*.5,y0+h*.80+.0012,z+L*.92],[x-w*.5,y0+h*.80+.0012,z+L*.92]],mescla(P,'#ffe9dc',.45))}return}
  const c=hexN(t==='bota'?'#6b4025':t==='coturno'?'#26282d':o.corTenis||'#e9e9ea'),so=t==='tenis'?'#ffffff':t==='bota'?'#2a1a10':'#101114',tr=hexN(o.trim),al=t==='tenis'?0:.010;
  // sola com salto
  const SO=[[-.080,.026],[-.066,.040],[-.02,.041],[.030,.040],[.090,.052],[.140,.053],[.176,.040],[.190,.020]],F=(z,w,h0,h1)=>[[w,h0,z],[w+.003,(h0+h1)/2,z],[w,h1,z],[-w,h1,z],[-w-.003,(h0+h1)/2,z],[-w,h0,z]];
  tecePe(l,(lg?[SO[0],SO[4],SO[7]]:SO).map(([z,w],i)=>F(z,w+.004,!lg&&t!=='tenis'&&z>-.01&&z<.05?.012:0,.024)),so);
  const K=[[-.074,.022,.052],[-.064,.036,.088],[-.030,.041,.104],[.010,.041,.106],[.046,.041,.090],[.088,.047,.070],[.130,.050,.056],[.162,.042,.046],[.180,.022,.034]].map(([z,w,h])=>peA(z,w,h+al,0,.018));tecePe(l,lg?[K[0],K[2],K[4],K[6],K[8]]:K,(j,i)=>!lg&&j>=6?tom(c,t==='tenis'?.90:1.30):!lg&&j<1?tom(c,.8):c);if(lg)return;
  if(t==='tenis'){for(let i=0;i<4;i++){const z=.040+i*.019,h=.0955-i*.0088+al;l.em(0,h,z,k=>k.caixa(.050,.005,.007,'#ffffff'),.45)}for(const s of[1,-1]){const Q=p=>s>0?p:p.reverse();l.q(Q([[s*.0425,.040,-.004],[s*.0425,.072,-.022],[s*.0425,.076,-.008],[s*.0455,.036,.034]].reverse()),tr);l.q(Q([[s*.0440,.036,.024],[s*.0425,.070,.006],[s*.0425,.072,.020],[s*.0480,.034,.060]].reverse()),tr)}l.em(0,.108,.022,k=>k.caixa(.044,.016,.010,c,{ch:.003}),-.5)}
  else if(t==='coturno')for(let i=0;i<3;i++){const z=.044+i*.020,h=.103-i*.0095;l.em(0,h,z,k=>k.caixa(.046,.0045,.006,'#8d949c'),.45)}
  else l.em(0,.092,.060,k=>k.caixa(.082,.006,.012,tom(c,.66),{ch:.002}),.42)}
// chinela no pé: sola clara, palmilha preta, tiras em V e o pino entre os dedos
const SOLA=[[-.078,.022],[-.066,.036],[-.030,.041],[.030,.038],[.085,.046],[.130,.054],[.168,.050],[.190,.034],[.198,.014]];
function solaP(l,K,y0,y1,c,ct,e=0){const F=(z,w,y)=>[[w+e,y,z],[-w-e,y,z]];for(let j=0;j<K.length-1;j++){const [z,w]=K[j],[Z,W]=K[j+1],a=F(z,w,y1),b=F(Z,W,y1),d=F(z,w,y0),g=F(Z,W,y0);l.q([a[0],a[1],b[1],b[0]],ct);l.q([d[1],d[0],g[0],g[1]],c);l.q([d[0],a[0],b[0],g[0]],c);l.q([a[1],d[1],g[1],b[1]],c)}const p=K[0],q=K[K.length-1];l.q([[-p[1]-e,y0,p[0]],[-p[1]-e,y1,p[0]],[p[1]+e,y1,p[0]],[p[1]+e,y0,p[0]]],c);l.q([[q[1]+e,y0,q[0]],[q[1]+e,y1,q[0]],[-q[1]-e,y1,q[0]],[-q[1]-e,y0,q[0]]],c)}
function fChinelaPe(l){solaP(l,SOLA,0,.011,'#f1e6cd','#f1e6cd',.004);solaP(l,SOLA,.011,.0175,'#22242a','#22242a',.002);for(const s of[1,-1])l.tubo([[-.012,.044,.140,.0055],[s*.016-.004,.068,.108,.0075],[s*.036,.064,.066,.0085],[s*.043,.036,.032,.0085],[s*.043,.012,.018,.007]],5,'#1b1c21');l.tubo([[-.012,.010,.142,.0045],[-.012,.040,.144,.0055],[-.012,.052,.136,.006]],5,'#1b1c21')}
function fPonta(l,o){const a=hexN(o.belt),b=tom(a,.80);mecha(l,[[0,.0,0,.013,.004],[0,-.08,.003,.0165,.005],[0,-.150,0,.0165,.005],[0,-.182,0,.0165,.005]],[0,0,1],j=>j>1?b:a)}
const viva=c=>{if(!c)return c;const h=hexN(c),r=h>>16,g=h>>8&255,b=h&255,l=(r*2+g*3+b)/6;if(l>=46)return h;const q=(46-l)*.55;return Math.round(r+q)<<16|Math.round(g+q)<<8|Math.round(b+q*1.12)};
const chaveCorpo=o=>['skin','hair','iris','cabelo','barba','acess','estampa','manga','shirt','panel','trim','back','pants','belt','wrap','barriga','nariz','queixo','rosto','olhos','boca','calcado','corTenis','shorts','jeans','bandana','semFaixaPunho','pintura','chinelaPe','semNo'].map(k=>o[k]??'').join('|')+'m'+musc(o)+(o.jeito==='chinelinho'?'c':'')+fem(o);
const MONTADOS=new Map();
// monta a malha da pessoa. nv: 0 perto, 1 simples (inimigos), 2 longe
function vestePessoa(o,nv){const eq=o.eq||{},K=chaveCorpo(o)+'#'+['cabeca','peito','costas','bracos','pernas'].map(k=>eq[k]||'').join(',')+'#'+(o.arma||'')+(o.armaCor||'')+(o.pulso||'')+'#'+nv;let g=MONTADOS.get(K);if(g)return g;
  g=duplo(pecasPessoa(o,nv),pecasPessoa(o,2));if(MONTADOS.size>160){const [k0,g0]=MONTADOS.entries().next().value;MONTADOS.delete(k0);g0.dispose()}MONTADOS.set(K,g);return g}
function pecasPessoa(o,nv){const eq=o.eq||{};o={...o};for(const k of['shirt','panel','pants','hair','belt','trim','wrap'])o[k]=viva(o[k]);const q2=(v,d=.1)=>Math.round((v??1)/d)*d;if(nv){for(const k of['nariz','queixo','olhos','boca'])o[k]=q2(o[k],.2);o.barriga=q2(o.barriga||0,.25)}
  nivel(nv===1?1:0);const L=[],lg=nv===2?1:0,R=(...k)=>k.map(q=>typeof o[q]==='number'?+o[q].toFixed(3):o[q]??'').join('|'),p=(k,f,b,w,t,op)=>L.push([peca((lg?'~':MD?'"':'')+k,f,w,op),b,t]),mu=musc(o),ch=eq.cabeca&&ARMADURAS[eq.cabeca].slot==='cabeca'?1:0;
  // cabeça: miolo, cabelo, barba e rosto são peças à parte, para reaproveitar entre as pessoas
  const fx=R('nariz','queixo','boca','olhos')+fem(o)+idade(o)+crianca(o);p('cab'+R('skin','barba','hair')+fx+(o.sombra??''),l=>fCabeca(l,o,lg),OS.cab,0,0,lg?{ao:.32,aoT:.009}:{ao:0,liso:-1});if(o.cabelo!=='careca')p('cbl'+R('hair','cabelo')+ch+(o.cabelo==='moicano'||o.cabelo==='trancas'?o.skin:'')+(o.cabelo==='coque'||o.cabelo==='rabo'?o.trim:''),l=>fCabelo(l,o,lg,ch),OS.cab,0,0,{ao:.50,aoT:.010});
  if(o.barba&&o.barba!=='nada')p('brb'+R('hair','barba','queixo','boca'),l=>fBarba(l,o,lg),OS.cab,0,0,{ao:.4,aoT:.010});
  p('olh'+R('skin','iris','hair')+fx+(o.acess==='escuro'||o.acess==='espelhado'?1:0)+(o.cabelo==='careca'?1:0),l=>fOlhos(l,o,lg),OS.cab,0,0,{ao:0});p('boc'+R('skin','boca','queixo'),l=>fBoca(l,o,lg),OS.cab,0,0,{ao:0});
  if(o.acess&&o.acess!=='nada')p('ace'+R('acess','queixo'),l=>fAcess(l,o,lg),OS.cab,0,0,{ao:0});
  if(!lg)p('pal'+R('skin')+fx,l=>fPalpebra(l,o),OS.palp,0,0,{ao:0});
  if(o.bandana){p('ban'+o.bandana,l=>fBandana(l,o,lg),OS.cab);if(!lg&&o.cabelo!=='rabo')p('bnt'+o.bandana,l=>fPontasBand(l,o),OS.solto)}if(o.cabelo==='rabo')p('rab'+o.hair,l=>fCaudaCab(l,o,lg),OS.solto);
  p('pes'+o.skin,l=>fPescoco(l,o,lg),OS.pesc);
  const cam=R('estampa','shirt','trim','panel','skin','pintura','barriga')+mu+(o.shorts||o.jeans?1:0);p('tro'+cam,l=>fTronco(l,o,lg),0,pTr,0,{ao:.35,aoT:.016});p('bac'+R('pants','belt','trim','jeans','shorts','barriga','semNo')+soltaDe(o)+(o.estampa==='sem'?1:0),l=>fBacia(l,o,lg),0,()=>[0,0,0],0,{ao:.35,aoT:.014});
  if(o.back&&o.estampa!=='sem'&&!eq.costas&&!eq.peito&&!lg)p('txt'+R('back','trim','shirt','barriga')+mu,l=>fCostas(l,o),0,pTr,0,{ao:0});
  for(const [s,a,b,m] of[[1,OS.bE,OS.aE,OS.mE],[-1,OS.bD,OS.aD,OS.mD]]){p('bra'+R('estampa','shirt','trim','skin','pintura','manga')+mu+s,l=>fBraco(l,o,lg,s),a,pBraco(a,b),0,{ao:.35,aoT:.013});if(!o.semFaixaPunho)p('fai'+o.wrap+s,l=>fFaixa(l,o,lg,s),b,()=>[b,b,0]);p('mao'+R('skin','semFaixaPunho','wrap'),l=>fMao(l,o,lg),m,0,s<0?{e:[-1,1,1]}:0,{ao:.5,aoT:.006})}
  if(!lg)p('ded'+R('skin','semFaixaPunho','wrap'),l=>fMao(l,o,0,1),OS.dedos,0,0,{ao:.5,aoT:.006});
  for(const [s,a,b,d] of[[1,OS.cE,OS.kE,OS.pE],[-1,OS.cD,OS.kD,OS.pD]]){p('per'+R('pants','trim','jeans','shorts','skin','calcado')+(eq.pernas?1:0)+soltaDe(o)+s,l=>fPerna(l,o,lg,s,eq.pernas),a,pPerna(a,b),0,{ao:.35,aoT:.015});const chi=o.chinelaPe&&(s>0||o.jeito!=='chinelinho'),e=s<0?[-1,1,1]:[1,1,1];p('pe'+R('skin','calcado','corTenis','trim')+(chi?1:0),l=>fPe(l,o,lg,chi),d,0,{o:[0,-.066,0],e},{ao:.4,aoT:.008});if(chi&&!lg)p('chpe',fChinelaPe,d,0,{o:[0,-.068,0],e},{ao:.4,aoT:.008})}
  if(!o.shorts&&!o.jeans&&!lg&&!o.semNo)for(const b of[OS.ptE,OS.ptD])p('pt'+o.belt,l=>fPonta(l,o),b,0,0,{ao:0});
  // armadura e arma entram na mesma malha
  const pc=(id,A,b,t,ba)=>L.push([geoItem(id,A,lg,ba),b,t]);const E=(k,b,t,ba)=>{if(eq[k])pc('eq_'+eq[k],ARMADURAS[eq[k]],b,t,ba)},bq=Math.round((o.barriga||0)*4)/4;
  E('cabeca',OS.cab);if(eq.peito)L.push([geoVeste('eq_'+eq.peito,ARMADURAS[eq.peito],lg,bq),0]);E('costas',OS.peito,null,eq.costas==='mochila'?bq:0);if(o.pulso){pc('pulsoO',TRILHO,OS.aD,{e:[-1,1,1]});if(o.pulso>1)pc('pulsoO',TRILHO,OS.aE)}E('bracos',OS.aE);if(eq.bracos)pc('eq_'+eq.bracos,ARMADURAS[eq.bracos],OS.aD,{e:[-1,1,1]});E('pernas',OS.kE);if(eq.pernas)pc('eq_'+eq.pernas,ARMADURAS[eq.pernas],OS.kD,{e:[-1,1,1]});
  if(eq.cabeca==='mascara')for(const [b,e] of[[OS.pE,[1,1,1]],[OS.pD,[-1,1,1]]])pc('nadadeira',ARMADURAS._nad,b,{o:[0,-.066,0],e});
  const A=ARMAS[o.arma];if(A&&A.modelo)pc(A.gk||A.uma||o.arma,A,OS.arma,o.armaCor?{c:(h=>[(h>>16)*149,(h>>8&255)*149,(h&255)*149])(hexN(o.armaCor))}:undefined);if(A&&A.modelo2)pc((A.par&&ARMAS[A.par].gk||A.par||o.arma)+'_2',{modelo:A.modelo2},OS.arma2);
  nivel(0);return junta(L,REP)}
// ---------- itens prontos ----------
// a versão de longe usa as mesmas formas com menos lados e sem os detalhes finos
let _lpl=null;const LPL=()=>_lpl||(_lpl=class extends LP{get leve(){return 1}torno(p,n,c,o){return super.torno(p,Math.max(4,Math.round(n*.55)),typeof c==='function'?(j,i)=>c(j,Math.round(i/.55)):c,o)}tubo(p,n,c,o){if(p.length>5)p=p.filter((q,i)=>i%2===0||i===p.length-1);return super.tubo(p,Math.max(3,Math.round(n*.55)),c,o)}bola(a,b,d,c,o={}){return super.bola(a,b,d,c,{...o,det:Math.max(0,(o.det??1)-1)})}caixa(w,h,d,c,o={}){return super.caixa(w,h,d,c,{...o,ch:0})}placa(p,e,c,o={}){return super.placa(p,e,c,{...o,ch:0})}});
// mi: modelo de item. f(l, barriga, longe)
const mi=(f,op)=>(ba,lg)=>{const l=new(lg?LPL():LP)(5);l.varia(.03);f(l,ba||0,lg?1:0);const g=new THREE.Group();g.add(l.mesh({ao:lg?.25:.45,...op}));return g};
const PRONTAS={};function geoItem(id,A,longe,ba=0){const k=id+(ba?'b'+ba:'')+(longe?'~':'');if(PRONTAS[k])return PRONTAS[k];const G=A.modelo(ba,longe);G.updateMatrixWorld(true);const L=[];G.traverse(e=>{if(e.isMesh){const g=e.geometry.clone();g.applyMatrix4(e.matrixWorld);L.push([g,0])}});return PRONTAS[k]=junta(L)}
// roupa de tronco: mesma peça, mas dobrando junto com a cintura
function geoVeste(id,A,lg,ba){const k='v_'+id+'b'+ba+(lg?'~':'');if(PRONTAS[k])return PRONTAS[k];const g=geoItem(id,A,lg,ba).clone(),P=g.attributes.position.array;for(let i=1;i<P.length;i+=3)P[i]+=YP;return PRONTAS[k]=pesa(g,pTr)}
function pecaPronta(id,A){const G=new THREE.Group(),m=new THREE.Mesh(geoItem(id,A),MATV);m.castShadow=m.receiveShadow=true;G.add(m);return G}
// ---------- o personagem ----------
let CK=1.15;PZ.cabeca=k=>{CK=k}; // cabeça um pouco maior que a real
class Corpo{
  constructor(o){
    this.o=o;this.B=(o.bulk||1)*(o.alt||1);this.y0=0;this.mao=1;this.group=new THREE.Group();if((o.estampa||'esporte')==='sem')o.shirt=o.skin;
    this.oss=new Ossos(24);const m=this.malha=new THREE.SkinnedMesh(new THREE.BufferGeometry(),matPele());m.bind(this.oss,new THREE.Matrix4());m.castShadow=m.receiveShadow=true;m.boundingSphere=new THREE.Sphere(V(),1.7*(o.alt||1));this.group.add(m);
    const eu=this;m.onBeforeRender=(r,c,cam)=>{const e=cam.matrixWorld.elements,s=m.boundingSphere.center,d=Math.hypot(e[12]-s.x,e[13]-s.y,e[14]-s.z)*cam.fov/58;eu.longe=Fino.desenha(m,d,eu.o.leve?9.5:19,eu.dono&&(eu.dono.eu||eu.dono.mito||eu.o.criatura||Cena.on))};m.onBeforeShadow=()=>Fino.sombra(m,eu.longe||eu.o.leve);
    // pontos de encaixe (vazios) e estado que outros arquivos leem
    const G=()=>{const g=new THREE.Group();g.matrixAutoUpdate=false;this.group.add(g);return g};
    this.head=G();this.cabeca=new THREE.Group();this.head.add(this.cabeca);this.hands=[{visible:true},{visible:true}];this.dedos={visible:false};this.pecas={peito:G(),bE:G(),bD:G(),pE:G(),pD:G(),costas:G()};this.armG=G();this.arm2=G();
    this.punho=.5;this.naMao=1;this.giro=0;this.desl=0;this.dF=null;this.nF=null;this.dF2=null;this.dArma=null;this.nArma=null;this.arma=null;
    this.ex=[V(),V()];this.cx=[V(),V()];this.exOn=false;this.pis=1+Math.random()*3;this.pt=[0,1,2].map(()=>({p:V(),v:V(),on:false}));this.vMao=V();this.pega=V();this.dP=V(0,0,1);this._pP=V();this.pP=null;this._d=V();this._n=V();this.sv=V();this.svOn=false;this.pw=V();this.pwOn=false;this.J=pts(20);
    this.setArma(o.arma,true);this.setEq(o.eq||{})}
  // inimigos (leve) são montados aos poucos, um por quadro, para não travar a entrada
  remonta(){const o=this.o;if(o.leve){this.falta=1;this.malha.visible=!!this.malha.geometry.nP}else this.malha.geometry=vestePessoa(o,0);this.temRabo=o.cabelo==='rabo'||!!o.bandana;this.temPonta=!o.shorts&&!o.jeans&&!o.semNo}
  setArma(id,adia){const A=ARMAS[id];this.o.arma=id;this.arma=A&&A.modelo?this.armG:null;this.duas=!!(A&&A.modelo2);this.pulso=A&&A.pulso?1:0;this.duasP=!!(this.pulso&&this.duas&&!A.par);this.mao=A&&A.esq?0:1;this.eA=(A&&A.escala||1)*(this.o.alt||1);this.lug=A&&(A.tipo==='tiro'&&A.curta||(A.tipo==='lamina'||A.tipo==='chata'||A.tipo==='dupla')&&(A.comp||0)<=.36)?'cinto':id==='arco'||A&&A.uma==='arco'?'arco':'costas';if(!this.duas)this.pP=null;if(!adia)this.remonta()}
  // eq: {cabeca,peito,bracos,pernas,costas} com ids de armadura
  setEq(eq){this.o.eq=eq;this.remonta()}
  add(o){this.group.add(o)}
  reset(){this.exOn=this.svOn=this.pwOn=false;for(const t of this.pt)t.on=false}
  // J: 20 Vector3 em coordenadas do mundo; look: ponto para onde olha (ou null)
  update(J,dt,look){
    Fino.troca(this.malha);
    if(this.falta){const t=performance.now();if(t-Corpo.t0>12){Corpo.t0=t;Corpo.n=0}if(Corpo.n++<1){this.falta=0;this.malha.geometry=vestePessoa(this.o,1);this.malha.visible=true}}
    const o=this.o,O=this.oss,B=this.B,al=o.alt||1,S=Corpo.S,{a,b,c,lat,sl,up,fw,sf,q,u,w,x,y,z,x2,y2,z2,p}=S,om=o.ombros??1,qd=o.quadril??1,cin=o.cintura??1,zPg=o.pescG??1,zCt=o.cabT??1,zRa=o.rostoA??1,zBg=o.bracoG??1,zMt=o.maoT??1,zCg=o.coxaG??1,zPn=o.pantG??1,zPt=o.peT??1,zPf=o.peitoF??1;
    lat.subVectors(J[1],J[2]).normalize();sl.subVectors(J[4],J[5]).normalize();up.subVectors(J[3],J[0]).normalize();fw.crossVectors(lat,up).normalize();
    // peito: eixo dos ombros; cintura: meio do caminho; bacia: eixo do quadril, puxada pelas coxas
    sf.crossVectors(sl,up).normalize();y.crossVectors(sf,sl);O.poe(OS.peito,sl,y,sf,J[3],B*om,al,B*zPf);x.copy(sl).addScaledVector(up,-sl.dot(up)).normalize();
    y.copy(lat).addScaledVector(up,-lat.dot(up)).normalize();x2.addVectors(x,y);if(x2.lengthSq()<.1)x2.copy(y);x2.normalize();z.crossVectors(x2,up);O.poe(OS.abd,x2,up,z,J[0],B*mix(cin,om,.12),al,B*mix(1,cin,.5)*mix(1,zPf,.4));
    a.subVectors(J[12],J[1]).normalize();b.subVectors(J[13],J[2]).normalize();u.addVectors(a,b).multiplyScalar(-.22).add(up).normalize();y.copy(lat).addScaledVector(u,-lat.dot(u)).normalize();z.crossVectors(y,u);O.poe(OS.bacia,y,u,z,J[0],B*mix(qd,1,.25),al,B*mix(1,qd,.4));
    const bx=S.bx.copy(y),by=S.by.copy(u),bz=S.bz.copy(z);
    // pescoço e cabeça
    const hu=S.hu.subVectors(J[18],J[3]).normalize(),hf=S.hf.subVectors(J[19],J[18]).normalize();if(look){c.subVectors(look,J[18]).normalize();hf.lerp(c,.72).normalize()}
    hf.addScaledVector(hu,-hf.dot(hu)*.75).normalize();const hx=S.hx.crossVectors(hu,hf).normalize(),hy=S.hy.crossVectors(hf,hx).normalize(),hc=S.hc.copy(J[18]).addScaledVector(hu,.020*al);
    z.crossVectors(x,hu).normalize();y.crossVectors(hu,z);O.poe(OS.pesc,y,hu,z,J[3],B*zPg,al,B*zPg);const rl=o.rosto??1;O.poe(OS.cab,hx,hy,hf,hc,al*rl*CK*zCt,al*CK*zCt*zRa,al*CK*zCt);
    // piscar: a pálpebra só existe nos quadros em que o olho fecha
    this.pis-=dt;if(this.pis<0)this.pis=1.8+Math.random()*3.6;if(this.pis<.13||this.dorme)O.poe(OS.palp,hx,hy,hf,hc,al*rl*CK*zCt,al*CK*zCt*zRa,al*CK*zCt);else O.some(OS.palp);
    // braços
    const kE=1-Math.exp(-dt*22);
    for(let m=0;m<2;m++){const s=m?-1:1,E=J[6+m],W=J[8+m],H=J[10+m];p.copy(J[4+m]).addScaledVector(sl,s*((om-1)*.12-.008)*al).addScaledVector(up,-.012*al);
      y.subVectors(p,E);const l1=y.length()||.01;y.divideScalar(l1);y2.subVectors(E,W);const l2=y2.length()||.01;y2.divideScalar(l2);
      // eixo da dobra do cotovelo; com o braço reto, o lado de fora do ombro
      c.crossVectors(y,y2);const sn=c.length();q.copy(sl).addScaledVector(up,s*.75).addScaledVector(sf,s*.12);q.addScaledVector(y,-q.dot(y)).normalize();if(sn>.02){c.divideScalar(-sn);if(c.dot(q)<-.3)c.negate();q.lerp(c,smooth((sn-.18)/.4))}
      const ex=this.ex[m];if(!this.exOn)ex.copy(q);else{ex.addScaledVector(y,-ex.dot(y)).normalize();ex.lerp(q,kE)}ex.addScaledVector(y,-ex.dot(y));if(ex.lengthSq()<.01)ex.copy(q);ex.normalize();
      z.crossVectors(ex,y);O.poe(OS.bE+m,ex,y,z,p,B*zBg,l1/.29,B*zBg);x2.copy(ex).addScaledVector(y2,-ex.dot(y2)).normalize();z2.crossVectors(x2,y2);O.poe(OS.aE+m,x2,y2,z2,E,B*mix(1,zBg,.75),l2/.26,B*mix(1,zBg,.75));
      // mão
      const hy2=S.hy2.subVectors(H,W).normalize().lerp(b.subVectors(W,E).normalize(),.45).normalize();x.copy(up).multiplyScalar(-.25).addScaledVector(sl,.9).addScaledVector(sf,.35*s);x.addScaledVector(hy2,-x.dot(hy2)).normalize();z.crossVectors(x,hy2);const mv=this.hands[m].visible;
      if(mv)O.poe(OS.mE+m,x,hy2,z,W,1.04*B*zMt,1.04*B*zMt,1.04*B*zMt);else O.some(OS.mE+m);if(m===0){if(this.dedos.visible)O.poe(OS.dedos,x,hy2,z,W,1.04*B*zMt,1.04*B*zMt,1.04*B*zMt);else O.some(OS.dedos)}
      if(this.pulso&&(m===1||this.duasP)){ // lâmina de pulso: corre por dentro do braço e aponta para onde o antebraço aponta
        const k=m?this:this.esqP||(this.esqP={_d:V(),pega:V()}),d=k._d,n=k.nArma||(k.nArma=V()),f=smooth(clamp(m?this.naMao:this.naMao2??this.naMao,0,1));d.copy(y2).negate().addScaledVector(hy2,.22).normalize();n.copy(x2).multiplyScalar(m?1:-1);n.addScaledVector(d,-n.dot(d)).normalize();k.pega.copy(W).addScaledVector(n,.057*B).addScaledVector(d,(.012-.255*(1-f))*al);if(m)this.dArma=d;x.crossVectors(d,n);if(f<.03)O.some(m?OS.arma:OS.arma2);else O.poe(m?OS.arma:OS.arma2,x,d,n,k.pega,al,al,al)}
      else if(this.arma&&m===this.mao&&this.naMao>.01){ // empunha: a arma sai pelo lado do polegar; `punho` é o estalo do pulso
        const d=this._d,n=this._n,n2=this.nArma||(this.nArma=V());this.dArma=d;
        d.crossVectors(hy2,sl).addScaledVector(up,.25);d.addScaledVector(hy2,-d.dot(hy2)).normalize().multiplyScalar(Math.cos(this.punho)).addScaledVector(hy2,Math.sin(this.punho)).normalize();n.copy(hy2).addScaledVector(d,-hy2.dot(d)).normalize();if(this.giro)d.applyAxisAngle(n,this.giro);if(this.dF){d.copy(this.dF);n.copy(this.nF)}
        x.copy(d).multiplyScalar(m?-1:1);z.crossVectors(x,n);if(!this.giro&&mv)O.poe(OS.mE+m,x,n,z,W,1.04*B*zMt,1.04*B*zMt,1.04*B*zMt);
        // a face da arma acompanha o lado para onde a mão varre
        if(!this.pwOn){this.pw.copy(W);this.pwOn=true}const vw=this.vMao.subVectors(W,this.pw).multiplyScalar(1/Math.max(dt,.004));this.pw.copy(W);const nv=u.copy(vw).addScaledVector(d,-vw.dot(d)),f=clamp((nv.length()-2)/4,0,1)*.75;nv.normalize();if(!this.svOn){this.sv.copy(n);this.svOn=true}nv.lerpVectors(n,nv,f);this.sv.lerp(nv,1-Math.exp(-dt*30));n2.copy(this.sv).addScaledVector(d,-this.sv.dot(d)).normalize();
        if(this.dF)n2.copy(n);this.pega.copy(W).addScaledVector(n,.052).addScaledVector(d,.012+this.desl)}
      if(m===0&&this.duas&&!this.duasP){const d=this.dP.copy(this.dF2||hy2).normalize(),n=u.set(0,1,0).lerp(up,.4);n.addScaledVector(d,-n.dot(d));if(n.lengthSq()<.02)n.copy(sf).addScaledVector(d,-sf.dot(d));n.normalize();z.crossVectors(n,d);if(mv&&(this.naMao2??this.naMao)>.35)O.poe(OS.mE,n,d,z,W,1.04*B*zMt,1.04*B*zMt,1.04*B*zMt);
        p.copy(W).addScaledVector(d,.055).addScaledVector(n,.045);const k=1.25*al,g1=smooth(this.naMao2??this.naMao);if(g1<.999){c.copy(up).multiplyScalar(-1).addScaledVector(bz,-.12);d.lerp(c,1-g1).normalize();n.lerp(bz,1-g1);n.addScaledVector(d,-n.dot(d));if(n.lengthSq()<.01)n.copy(bz).addScaledVector(d,-bz.dot(d));n.normalize();c.copy(J[1]).addScaledVector(bx,.085*B*(o.quadril??1)).addScaledVector(by,.045*al).addScaledVector(bz,.02*B);p.lerp(c,1-g1)}x.crossVectors(d,n);O.poe(OS.arma2,x,d,n,p,k,k,k);this.pP=this._pP.copy(p).addScaledVector(d,.25)}}
    if(!this.duas)O.some(OS.arma2);
    // pernas
    for(let m=0;m<2;m++){const s=m?-1:1,K=J[12+m],A=J[14+m],T=J[16+m];p.copy(J[1+m]).addScaledVector(lat,s*(qd-1)*.09*al);y.subVectors(p,K);const l1=y.length()||.01;y.divideScalar(l1);y2.subVectors(K,A);const l2=y2.length()||.01;y2.divideScalar(l2);
      c.crossVectors(y,y2);const sn=c.length();q.copy(lat).addScaledVector(up,s*.35);q.addScaledVector(y,-q.dot(y)).normalize();if(sn>.02){c.divideScalar(sn);if(c.dot(q)>-.2)q.lerp(c,smooth((sn-.2)/.45)*.9)}
      const ex=this.cx[m];if(!this.exOn)ex.copy(q);else{ex.addScaledVector(y,-ex.dot(y)).normalize();ex.lerp(q,kE)}ex.addScaledVector(y,-ex.dot(y));if(ex.lengthSq()<.01)ex.copy(q);ex.normalize();
      z.crossVectors(ex,y);O.poe(OS.cE+m,ex,y,z,p,B*zCg,l1/.44,B*zCg);x2.copy(ex).addScaledVector(y2,-ex.dot(y2)).normalize();z2.crossVectors(x2,y2);O.poe(OS.kE+m,x2,y2,z2,K,B*zPn,l2/.43,B*zPn);
      const fz=z.subVectors(T,A).normalize(),fy=y.copy(y2);if(A.y-this.y0<.16&&Math.abs(fz.y)<.75){fz.y*=.25;fz.normalize();fy.lerp(S.cima,.75)}fy.addScaledVector(fz,-fy.dot(fz)).normalize();x.crossVectors(fy,fz).normalize();O.poe(OS.pE+m,x,fy,fz,A,1.04*al*zPt,al,1.04*al*zPt)}
    this.exOn=true;
    // arma na mão ou presa nas costas
    if(this.pulso){}else if(this.arma){const e=this.eA,w1=smooth(this.naMao);if(w1>.999){y.copy(this.dArma);z.copy(this.nArma);p.copy(this.pega)}
      else{if(this.lug==='cinto'){p.copy(J[2]).addScaledVector(lat,-.095*B*(o.quadril??1)).addScaledVector(up,.085*al).addScaledVector(fw,-.035*B);y.copy(up).multiplyScalar(-1).addScaledVector(fw,-.30).normalize();z.copy(lat).negate()}else{p.copy(J[0]).addScaledVector(up,(this.lug==='arco'?.30:.04)*al).addScaledVector(fw,-.185*B);y.copy(up).addScaledVector(lat,.35).normalize();z.copy(fw).negate()}z.addScaledVector(y,-z.dot(y)).normalize();if(w1>.001){x.crossVectors(y,z);S.m.makeBasis(x,y,z);S.q0.setFromRotationMatrix(S.m);x.crossVectors(this.dArma,this.nArma);S.m.makeBasis(x,this.dArma,this.nArma);S.q1.setFromRotationMatrix(S.m);S.q0.slerp(S.q1,w1);y.set(0,1,0).applyQuaternion(S.q0);z.set(0,0,1).applyQuaternion(S.q0);p.lerp(this.pega,w1)}}
      x.crossVectors(y,z);O.poe(OS.arma,x,y,z,p,e,e,e)}else O.some(OS.arma);
    // pontas da faixa e rabo de cavalo: pêndulos simples
    const h=Math.min(dt,.033);
    if(this.temPonta)for(let m=0;m<2;m++){const s=m?-1:1;p.copy(J[0]).addScaledVector(by,.085*al).addScaledVector(bz,.135*B+(o.barriga||0)*.06).addScaledVector(bx,s*.016);this.pendulo(this.pt[m],p,.17*al,h,J[0],bz,.150*B+(o.barriga||0)*.05,by);y.subVectors(p,this.pt[m].p).normalize();y.addScaledVector(bx,-s*.16).normalize();x.copy(bx).addScaledVector(y,-bx.dot(y)).normalize();z.crossVectors(x,y);O.poe(OS.ptE+m,x,y,z,p,al,al,al)}
    if(this.temRabo){p.copy(hc).addScaledVector(hy,(o.bandana?.075:.045)*al).addScaledVector(hf,-.152*al);w.copy(hf).negate();this.pendulo(this.pt[2],p,.24*al,h,hc,w,.165*al,up);y.subVectors(p,this.pt[2].p).normalize();x.copy(hx).addScaledVector(y,-hx.dot(y)).normalize();z.crossVectors(x,y);O.poe(OS.solto,x,y,z,p,al,al,al)}else O.some(OS.solto);
    O.sujo();this.malha.boundingSphere.center.copy(J[0]);
    const cp=(g,i)=>{O.copia(i,g.matrix.elements);g.matrixWorldNeedsUpdate=true};cp(this.head,OS.cab);if(this.cabeca.children.length||this.usaPecas){const P=this.pecas;cp(P.peito,OS.peito);cp(P.costas,OS.peito);cp(P.bE,OS.aE);cp(P.bD,OS.aD);cp(P.pE,OS.kE);cp(P.pD,OS.kD)}if(this.arma)cp(this.armG,OS.arma);if(this.duas)cp(this.arm2,OS.arma2)}
  // t.p segue o ponto p a uma distância L, cai com o peso e não entra no corpo (plano de normal n a `r` do centro c)
  pendulo(t,p,L,h,c,n,r,up){const S=Corpo.S,d=S.a;if(!t.on||t.p.distanceToSquared(p)>1){t.on=true;t.p.copy(p).addScaledVector(up,-L);t.v.copy(t.p)}
    d.subVectors(t.p,t.v).multiplyScalar(.93);t.v.copy(t.p);t.p.add(d);t.p.y-=9.8*h*h;for(let i=0;i<2;i++){d.subVectors(t.p,p);const l=d.length()||1e-5;t.p.copy(p).addScaledVector(d,L/l);d.subVectors(t.p,c);const f=d.dot(n);if(f<r)t.p.addScaledVector(n,r-f)}if(t.p.y<this.y0+.02)t.p.y=this.y0+.02}
}
Corpo.t0=0;Corpo.n=0;
Corpo.S={cima:V(0,1,0),m:new THREE.Matrix4(),q0:new THREE.Quaternion(),q1:new THREE.Quaternion()};for(const k of'a b c lat sl up fw sf q u w x y z x2 y2 z2 p bx by bz hu hf hx hy hc hy2'.split(' '))Corpo.S[k]=V();
Object.assign(PZ,{_hx,_hc,lumi,reta,G2,gira,oval,tece,Casca,cola,ret,roda,fita,capa,mecha,pesa,_mp,YB,YP,XO,YO,YC,XQ,YJ,REP,TRA,escreve,MD,nivel,AF,AFL,volta,ang,cabF,AFM,YCABM,YCAB,YCABL,_cb,cabS,LIN,linha,ACA,ACAM,ACAL,topoC,UC,UCL,UCM,casco,fCabelo,fBarba,fOrelha,fCabeca,olhoPos,fOlhos,fPalpebra,fBoca,fAcess,fBandana,fPontasBand,fCaudaCab,TW,TF,TB,troncoF,YTR,YTRL,_tr,tronco,refina,emP,emB,pTr,musc,URUCUM,fTronco,soltaDe,nuBraco,mLonga,fCostas,fPescoco,YBA,baciaF,fBacia,aneis,pBraco,pPerna,fBraco,fFaixa,fMao,fPerna,fCano,peA,tecePe,fPe,SOLA,solaP,fChinelaPe,fPonta,chaveCorpo,MONTADOS,_lpl,LPL,mi,geoVeste});
return{REP,V,clamp,mix,smooth,gauss,canvasTex,pts,prof,funde,hexN,tom,mescla,acaso,curva,PECAS,peca,junta,duplo,matPele,OS,Ossos,viva,vestePessoa,pecasPessoa,PRONTAS,geoItem,pecaPronta,CK,Corpo}})();
