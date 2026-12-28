// Poses: leitura dos clipes, IK e ajustes de corpo
const TAU=Math.PI*2;
// ---------- poses ----------
const BONES=[[0,3,.5],[3,4,.19],[3,5,.19],[4,6,.29],[6,8,.26],[8,10,.09],[5,7,.29],[7,9,.26],[9,11,.09],[0,1,.1],[0,2,.1],[1,12,.44],[12,14,.43],[14,16,.17],[2,13,.44],[13,15,.43],[15,17,.17],[3,18,.24],[18,19,.11]];
const SW=[0,2,1,3,5,4,7,6,9,8,11,10,13,12,15,14,17,16,18,19];
const P=()=>new Float32Array(60);
const _sf=new Float32Array(60),_sl=new Float32Array(60);
function sample(name,t,out,loop,flip){const C=CLIPS[name],f=C.f,n=f.length;let x=t*C.fps,i;
  if(loop){x=((x%n)+n)%n;i=Math.floor(x);if(i>=n)i=0}else{x=clamp(x,0,n-1);i=Math.min(n-2,Math.floor(x))}
  const u=x-i,a=f[loop?(i+n-1)%n:Math.max(0,i-1)],b=f[i],c=f[loop?(i+1)%n:i+1],d=f[loop?(i+2)%n:Math.min(n-1,i+2)],u2=u*u,u3=u2*u,o=flip?_sf:out,
   wa=.5*(-u+2*u2-u3),wb=.5*(2-5*u2+3*u3),wc=.5*(u+4*u2-3*u3),wd=.5*(u3-u2);
  for(let k=0;k<60;k++)o[k]=a[k]*wa+b[k]*wb+c[k]*wc+d[k]*wd;
  if(flip)for(let j=0;j<20;j++){const s=SW[j]*3,k=j*3;out[k]=-o[s];out[k+1]=o[s+1];out[k+2]=o[s+2]}return out}
function lerpP(a,b,t,o,from=0,to=60){for(let k=from;k<to;k++)o[k]=a[k]+(b[k]-a[k])*t;return o}
const _BA=new Uint8Array(BONES.map(b=>b[0]*3)),_BB=new Uint8Array(BONES.map(b=>b[1]*3)),_BL=new Float32Array(BONES.map(b=>b[2])),_GJ=[14,15,16,17,12,13,0,10,11,18,3,4,5,6,7].map(j=>j*3+1),_GR=[.066,.066,.024,.024,.07,.07,.12,.05,.05,.12,.11,.07,.07,.05,.05];
function fixLen(p){const o=_sl;o.set(p);for(let i=0;i<19;i++){const a=_BA[i],b=_BB[i],x=o[b]-o[a],y=o[b+1]-o[a+1],z=o[b+2]-o[a+2],m=_BL[i]/(Math.sqrt(x*x+y*y+z*z)||1);p[b]=p[a]+x*m;p[b+1]=p[a+1]+y*m;p[b+2]=p[a+2]+z*m}}
function ground(p){let m=9;for(let i=0;i<15;i++){const y=p[_GJ[i]]-_GR[i];if(y<m)m=y}for(let k=1;k<60;k+=3)p[k]-=m}
// pé apoiado fica plano; quanto mais alto o tornozelo, mais ele mantém o ângulo do vídeo
function pes(p,chuta){const m=Math.min(p[43],p[46]);if(p[1]-m<.45)return;for(let q=0;q<2;q++){if(chuta===q+1)continue;const a=(14+q)*3,t=(16+q)*3,w=1-smooth((p[a+1]-m-.05)/.25);if(w<=0)continue;
  let x=p[t]-p[a],z=p[t+2]-p[a+2],l=Math.sqrt(x*x+z*z);if(l<.05){x=0;z=1;l=1}const y=mix(p[t+1]-p[a+1],-.042,w),h=Math.sqrt(Math.max(.0004,.17*.17-Math.min(y*y,.028)));p[t]=p[a]+x/l*h;p[t+1]=p[a+1]+y;p[t+2]=p[a+2]+z/l*h}}
// IK de dois ossos: leva a ponta (c) até o alvo, com peso w
function ik(p,a,b,c,e,L1,L2,tx,ty,tz,w){a*=3;b*=3;c*=3;e*=3;const ax=p[a],ay=p[a+1],az=p[a+2],cx=p[c],cy=p[c+1],cz=p[c+2],ex=p[e]-cx,ey=p[e+1]-cy,ez=p[e+2]-cz;
  let dx=cx+(tx-cx)*w-ax,dy=cy+(ty-cy)*w-ay,dz=cz+(tz-cz)*w-az;const D=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-5,k=Math.max(Math.abs(L1-L2)+.02,Math.min(D,(L1+L2)*.992));dx/=D;dy/=D;dz/=D;
  const x=(L1*L1-L2*L2+k*k)/(2*k),h=Math.sqrt(Math.max(0,L1*L1-x*x));let qx=p[b]-ax,qy=p[b+1]-ay,qz=p[b+2]-az;const t=qx*dx+qy*dy+qz*dz;qx-=dx*t;qy-=dy*t;qz-=dz*t;let m=Math.sqrt(qx*qx+qy*qy+qz*qz);if(m<1e-4){qx=0;qy=-1;qz=0;m=1}
  m=h/m;p[b]=ax+dx*x+qx*m;p[b+1]=ay+dy*x+qy*m;p[b+2]=az+dz*x+qz*m;p[c]=ax+dx*k;p[c+1]=ay+dy*k;p[c+2]=az+dz*k;p[e]=p[c]+ex;p[e+1]=p[c+1]+ey;p[e+2]=p[c+2]+ez}
const UP=[3,4,5,6,7,8,9,10,11,18,19];
function rotUp(p,ax,ang,list=UP,piv=0){const c=Math.cos(ang),s=Math.sin(ang),ox=p[piv*3],oy=p[piv*3+1],oz=p[piv*3+2];for(let i=0;i<list.length;i++){const j=list[i],x=p[j*3]-ox,y=p[j*3+1]-oy,z=p[j*3+2]-oz;let X=x,Y=y,Z=z;
  if(ax===0){Y=y*c-z*s;Z=y*s+z*c}else if(ax===1){X=x*c+z*s;Z=-x*s+z*c}else{X=x*c-y*s;Y=x*s+y*c}p[j*3]=X+ox;p[j*3+1]=Y+oy;p[j*3+2]=Z+oz}}

// ---------- marcha: medidas de cada clipe de andar ou correr (velocidade do pé no chão, meio da passada, instante do pé esquerdo à frente) ----------
const _MA={};function marcha(n){if(_MA[n])return _MA[n];const F=CLIPS[n].f,q=F.length,M=_MA[n]={T:q/20,z:0,y0:9,f0:0,a0:0,x:[0,0]};let mx=-9;for(let i=0;i<q;i++){const f=F[i];M.y0=Math.min(M.y0,f[43],f[46]);if(f[44]-f[47]>mx){mx=f[44]-f[47];M.f0=i/q}}
  let amp=0;for(const k of[43,46]){let lo=9,hi=-9;for(const f of F){M.x[k>43?1:0]+=f[k-1]/q;lo=Math.min(lo,f[k+1]);hi=Math.max(hi,f[k+1])}amp+=(hi-lo)/2;M.z+=(hi+lo)/4}
  M.a0=amp;return M}
// pernas do clipe p levadas para a direção `a` (0 frente, ±90° lado), passada k, base larga b e quadril baixo d
// no apoio o pé recua em velocidade constante (igual à do corpo), então não escorrega; no ar ele volta à frente
// ph: fase do passo (0 = pé esquerdo à frente); ap: parte do ciclo com o pé no chão
function passada(p,M,a,k,ph,ap,b=1,d=0){const h=a*.55,c=Math.cos(h),s=Math.sin(h),dx=Math.sin(a)*k,dz=Math.cos(a)*k,lf=Math.min(1,.45+.55*k);
  for(let i=0;i<2;i++){const H=(1+i)*3,K=(12+i)*3,A=(14+i)*3,T=(16+i)*3,f=ph+.15+i*.5,e=f-Math.floor(f),n=e<ap?0:(e-ap)/(1-ap),sx=(M.x[i]+(p[A]-M.x[i])*(n>0?.6*Math.sin(Math.PI*n):0))*b,z=M.a0*(n>0?smooth(n)-.5:.5-e/ap),y=M.y0+(n>0?Math.max((p[A+1]-M.y0)*lf*Math.min(1,n*6,(1-n)*5),.085*lf*Math.sin(Math.PI*n)):(p[A+1]-M.y0)*.15)+d,X=sx*c+M.z*s+dx*z,Z=M.z*c-sx*s+dz*z;
   for(let q=0;q<4;q++){const o=q?q===1?K:q===2?A:T:H,x=p[o],w=p[o+2];p[o]=x*c+w*s;p[o+2]=w*c-x*s}ik(p,1+i,12+i,14+i,16+i,.44,.43,X,y,Z,1)}}
