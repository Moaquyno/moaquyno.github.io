// Agarrar e subir bordas, na água e em terra, como no vídeo: 1) a mão pega a quina; 2) os dois braços deitam em cima e o queixo fica na altura da borda,
// olhando para os lados; 3) um antebraço cruza na frente, o peito sobe, o braço estica, o joelho entra e ele fica de pé. Vem depois de humano.js
{const H=Humano.prototype,ALC=1.55, // altura da borda acima dos pés quando está pendurado
 // topo mais alto onde dá para ficar de pé neste ponto, até ymax
 topo=(x,z,y,ymax)=>{let h=Mundo.hAt(x,z);if(h>ymax)return null;for(const o of Mundo.perto(x,z)){if(o.y1>ymax||o.y1<=h||o.tipo==='cerca')continue;const dx=x-o.x,dz=z-o.z;if(o.c?o.r>.45&&dx*dx+dz*dz<o.r*o.r:Math.abs(dx*o.c1-dz*o.s1)<=o.hx&&Math.abs(dx*o.s1+dz*o.c1)<=o.hz)h=o.y1}
  // precisa caber o corpo em cima
  for(const o of Mundo.perto(x,z)){if(o.y1<=h+.5||o.y0>=h+1.5)continue;const dx=x-o.x,dz=z-o.z;if(o.c?dx*dx+dz*dz<(o.r+.05)**2:Math.abs(dx*o.c1-dz*o.s1)<=o.hx+.05&&Math.abs(dx*o.s1+dz*o.c1)<=o.hz+.05)return null}return h},
 _q=[0,0];
 // procura uma quina na direção (fx,fz) com o topo entre y+a e y+b
 H.achaBorda=function(fx,fz,a,b,alc=1.25){let ant=null;for(let d=.10;d<=alc;d+=.08){const x=this.x+fx*d,z=this.z+fz*d,t=topo(x,z,this.y,this.y+b);if(t===null)continue;if(t>this.y+a){const t2=topo(x+fx*.42,z+fz*.42,this.y,t+.7);if(t2===null||t2<t-.35)continue;return{x,z,y:t,fx,fz,d,fim:[x+fx*.46,Math.max(t2,t),z+fz*.46]}}}return null};
 // direção: a do analógico; se estiver parado, a do corpo. Tenta também um pouco para os lados
 H.buscaBorda=function(a,b,alc){const m=Math.hypot(this.mv.x,this.mv.z),w0=m>.25?Math.atan2(this.mv.x,this.mv.z):this.yaw;for(const s of[0,.35,-.35,.7,-.7]){const B=this.achaBorda(Math.sin(w0+s),Math.cos(w0+s),a,b,alc);if(B){
   // vira de frente para a parede de verdade (normal pela diferença dos lados)
   const p={x:B.x-B.fx*.34,z:B.z-B.fz*.34};return B}}return null};
 // começa. rapido: borda baixa, sem ficar pendurado
 H.agarra=function(B){const ht=B.y-this.y,baixa=ht<1.12&&this.estado!=='nada';this.go('borda');this.bo={...B,fase:baixa?'sobe':'vai',t:0,p0:[this.x,this.y,this.z],y0:this.yaw,D:baixa?.62+ht*.22:0,baixa,ht,quer:0,agua:Mundo.hAt(this.x,this.z)<-1.2&&this.y<.4};this.bo.D1=.16+Math.max(0,ht-ALC)*.17;this.vx=this.vz=this.wx=this.wz=0;this.vy=0;this.vn=0;this.agacha=false;this.guarda=false;this.chao=true;this.mergulho=0;this.blD=.14;this.sp=0;this.submerso=false;som(this.bo.agua?'agua':'vento',.45);return true};
 H.larga=function(){const B=this.bo;this.x-=B.fx*.18;this.z-=B.fz*.18;this.vy=0;this.bordaT=this.fase;if(Mundo.hAt(this.x,this.z)<-1.25&&this.y<.3){this.go('nada');this.y=Math.min(this.y,SUPN);this.vn=-.5}else{this.chao=false;this.go('ar')}this.blD=.16};
 H.vaiBorda=function(dt){const B=this.bo;B.t+=dt;this.st=Math.min(100,this.st+dt*8);const fr=this.mv.x*B.fx+this.mv.z*B.fz,w=Math.atan2(B.fx,B.fz);this.yaw+=giroAte(this.yaw,w)*(1-Math.exp(-dt*14));
  const px=B.x-B.fx*.24,pz=B.z-B.fz*.24,py=B.y-ALC;
  if(B.fase==='vai'){const u=smooth(clamp(B.t/B.D1,0,1)),uh=B.desce?smooth(clamp(B.t/B.D1*1.7,0,1)):u,uy=B.desce?smooth(clamp((B.t/B.D1-.38)/.62,0,1)):u;this.x=mix(B.p0[0],px,uh);this.z=mix(B.p0[2],pz,uh);this.y=mix(B.p0[1],py,uy);if(B.t>=B.D1){B.fase='fica';B.t=0;som('plaft',.35)}}
  else if(B.fase==='fica'){this.x=px;this.z=pz;this.y=py+Math.sin(this.fase*2)*.012;if((this.sobeA||0)<0||(fr<-.45&&!(this.arv&&this.arv.has('loc_d2')))){this.larga();this.anima(dt);return}if(fr<-.3&&B.quer){B.quer=0;this.x-=B.fx*.2;this.z-=B.fz*.2;this.yaw=w+Math.PI;this.vy=6.8;this.chao=false;this.vx=-B.fx*7;this.vz=-B.fz*7;this.wx=-B.fx*3;this.wz=-B.fz*3;this.bordaT=this.fase;this.pul2=0;this.go('ar');som('vento',1);this.anima(dt);return}
   // andar de lado pendurado, enquanto houver borda
   {const tx=B.fz,tz=-B.fx,s=this.mv.x*tx+this.mv.z*tz;B.mexe=(B.mexe||0)+((Math.abs(s)>.35&&Math.abs(fr)<.6?Math.sign(s):0)-(B.mexe||0))*(1-Math.exp(-dt*10));if(Math.abs(s)>.35&&Math.abs(fr)<.6&&B.t>.2){const nx=B.x+tx*Math.sign(s)*dt*1.25,nz=B.z+tz*Math.sign(s)*dt*1.25;let ok=null;for(let d=-.28;d<=.30;d+=.04){const q=topo(nx+B.fx*d,nz+B.fz*d,this.y,B.y+.3);if(q!==null&&q>B.y-.22){ok=[d,q];break}}if(ok&&ok[0]>-.27&&Math.abs(ok[1]-B.y)<.3){B.x=nx+B.fx*ok[0];B.z=nz+B.fz*ok[0];B.y=ok[1];B.fim=[B.x+B.fx*.46,Math.max(ok[1],topo(B.x+B.fx*.42,B.z+B.fz*.42,this.y,ok[1]+.7)??ok[1]),B.z+B.fz*.46];B.pa=(B.pa||0)+dt*7}}}
   if(B.t>.34&&(fr>.3||B.quer||(this.sobeA||0)>0&&B.t>.5)){B.fase='sobe';B.t=0;B.D=1.18;som('vento',.3)}}
  else{// subida: o corpo passa por cima da quina
   const u=clamp(B.t/B.D,0,1),K=B.baixa?[[0,0,0],[.45,.35,.20],[.75,.85,.62],[1,1,1]]:[[0,0,0],[.22,.13,.02],[.46,.42,.10],[.68,.70,.42],[.86,.90,.80],[1,1,1]];let i=0;while(i<K.length-2&&K[i+1][0]<u)i++;const a=K[i],b=K[i+1],q=(u-a[0])/(b[0]-a[0]),s=q*q*(3-2*q)*.5+q*.5,ky=mix(a[1],b[1],s),kh=mix(a[2],b[2],s),E=B.fim,x0=B.baixa?B.p0[0]:px,z0=B.baixa?B.p0[2]:pz,y0=B.baixa?B.p0[1]:py;
   this.x=mix(x0,E[0],kh);this.z=mix(z0,E[2],kh);this.y=mix(y0,E[1],ky);B.u=u;if(u>=1){this.y=Mundo.chao(E[0],E[2],E[1]+.1);this.go('livre');this.chao=true;this.vy=0;this.blD=.20;som('passo',1.6);if(B.agua&&this.aoSair)this.aoSair();this.anima(dt);return}}
  this.anima(dt)};
 const m3=(K,u)=>{let i=0;while(i<K.length-2&&K[i+1][0]<u)i++;const a=K[i],b=K[i+1],q=smooth(clamp((u-a[0])/(b[0]-a[0]),0,1));return a.slice(1).map((v,k)=>mix(v,b[k+1],q))};
 // pose: tudo medido a partir da quina. T = altura da borda e Z = distância dela, vistos do corpo
 H.poseBorda=function(p,t){const B=this.bo;if(!B)return;const es=this.esc||1;sample('paradoA',.2,p,false);const T=(B.y-this.y)/es,Z=((B.x-this.x)*B.fx+(B.z-this.z)*B.fz)/es,h0=p[1],f=this.fase,x0=p[0],z0=p[2];for(let k=0;k<60;k+=3){p[k]-=x0;p[k+2]-=z0}
  const cot=(a,b,c,h,s,ex,ey,ez,hx,hy,hz,w=1)=>{ // cotovelo e mão em pontos dados
    p[b*3]=mix(p[b*3],ex,w);p[b*3+1]=mix(p[b*3+1],ey,w);p[b*3+2]=mix(p[b*3+2],ez,w);ik(p,a,b,c,h,.29,.26,hx,hy,hz,w);p[h*3]=p[c*3]-s*.045;p[h*3+1]=p[c*3+1]+.005;p[h*3+2]=p[c*3+2]+.07},
   perna=(h,k,a,o,s,x,y,z,ponta=-.02,jz=.3)=>{p[k*3+2]=p[h*3+2]+jz;ik(p,h,k,a,o,.44,.43,x,y,z,1);p[o*3]=p[a*3];p[o*3+1]=p[a*3+1]+ponta;p[o*3+2]=p[a*3+2]+.13};
  if(B.fase==='vai'&&B.desce){// vira de costas para o vazio, agacha com as mãos na quina e escorrega o corpo para baixo
   const u=clamp(B.t/B.D1,0,1),a=1-smooth((u-.35)/.5);rotUp(p,0,.95*a);for(const [q,b,c,h,s] of EIXOS)cot(q,b,c,h,s,s*.34,T+.20*a,Z-.02,s*.22,T+.045,Z+.12);const g=smooth(u/.35)*a;for(const [h,k,q,o,s] of PES)perna(h,k,q,o,s,s*.11,a>.5?Math.max(.07,h0-mix(.86,.62,g)):h0-.78,s>0?.04:-.10,-.05,.3);return}
  if(B.fase==='vai'){const u=smooth(clamp(B.t/B.D1,0,1));rotUp(p,0,-.08);for(const [a,b,c,h,s] of EIXOS)cot(a,b,c,h,s,s*.30,p[a*3+1]+.18*u,.12,s*.22,mix(p[a*3+1]+.30,T+.03,u),mix(.30,Z+.10,u));for(const [h,k,a,o,s] of PES)perna(h,k,a,o,s,s*.10,h0-mix(.78,.80,u)-(s>0?0:.06),s>0?.12:-.06,-.08);return}
  if(B.fase==='fica'){const u=smooth(clamp(B.t/.22,0,1)),ol=Math.sin(f*1.25)*.75*u,ch=B.agua?1:0;
   for(const [a,b,c,h,s] of EIXOS)cot(a,b,c,h,s,s*mix(.32,.43,u),mix(T-.12,T+.05,u),mix(Z-.05,Z+.05,u),s*mix(.22,.15,u)+(B.mexe||0)*.10*Math.max(0,Math.sin((B.pa||0)+(s>0?0:Math.PI))),T+.045+Math.abs(B.mexe||0)*.05*Math.max(0,Math.sin((B.pa||0)+(s>0?0:Math.PI))),Z+mix(.10,.19,u));
   for(const [h,k,a,o,s] of PES){const g=ch?Math.sin(f*3.2+(s>0?0:Math.PI))*.16:Math.sin(f*1.1+s)*.035;perna(h,k,a,o,s,s*.09,h0-(s>0?.80:.74),(s>0?.02:.13)+g,-.09,.35)}
   rotUp(p,0,-.10,CAB,3);rotUp(p,1,ol,CAB,3);return}
  // sobe
  const u=B.u||0;if(B.baixa){const le=Math.sin(Math.min(1,u/.8)*Math.PI)*.85;rotUp(p,0,le);const w=1-smooth((u-.55)/.25);for(const [a,b,c,h,s] of EIXOS)if(w>0)cot(a,b,c,h,s,s*.30,T+.22,Z-.02,s*.20,T+.03,Z+.12,w);
    const kd=smooth(u/.45),ke=smooth((u-.35)/.45);perna(1,12,14,16,1,.10,mix(.07,Math.max(.07,T+.09),kd),mix(.0,Math.max(.10,Z+.22),kd)*(1-smooth((u-.8)/.2)*.7),-.02,.4);perna(2,13,15,17,-1,-.10,mix(.07,Math.max(.07,T+.09),ke),mix(-.12,mix(Z+.12,-.06,smooth((u-.75)/.25)),ke),-.03,.35);return}
  // quadros do vídeo: peito passando do braço cruzado; braço esticado; joelho dentro; agachado; em pé
  const [le]=m3([[0,0],[.22,.42],[.46,.98],[.68,1.02],[.86,.55],[1,0]],u);rotUp(p,0,le);rotUp(p,0,-le*.55,CAB,3);
  {// braço esquerdo cruzado na frente do peito, apoiado do cotovelo à mão; depois empurra com o punho fechado
   const [ex,ey,ez,hx,hy,hz]=m3([[0,.43,.05,.05,.15,.045,.19],[.20,.30,.06,.12,-.12,.05,.20],[.44,.31,.20,.02,.12,.04,.17],[.70,.30,.26,.04,.20,.04,.16],[1,.32,.40,.10,.24,.30,.20]],u),w=1-smooth((u-.80)/.16);if(w>0)cot(4,6,8,10,1,ex,T+ey,Z+ez,hx,T+hy,Z+hz,w)}
  {const [ex,ey,ez,hx,hy,hz]=m3([[0,-.43,.05,.05,-.15,.045,.19],[.20,-.40,.16,.0,-.27,.035,.12],[.44,-.36,.30,-.02,-.26,.035,.14],[.62,-.34,.30,.02,-.26,.035,.16],[1,-.32,.40,.10,-.24,.30,.20]],u),w=1-smooth((u-.66)/.16);if(w>0)cot(5,7,9,11,-1,ex,T+ey,Z+ez,hx,T+hy,Z+hz,w)}
  // joelho direito entra por cima da quina, o pé planta e a outra perna vem atrás
  {const [y,z,jz]=m3([[0,-1.48,.05,.35],[.30,-1.0,-.02,.40],[.52,-.30,-.10,.55],[.66,.09,.20,.60],[.86,.09,.30,.40],[1,.07,.42,.2]],u);perna(2,13,15,17,-1,-.13,T+y,Z+z,-.03,jz)}
  {const [y,z,jz]=m3([[0,-1.44,.13,.35],[.46,-.98,-.16,.10],[.70,-.52,-.26,.15],[.86,.10,.10,.45],[1,.07,.52,.2]],u);perna(1,12,14,16,1,.12,T+y,Z+z,-.05,jz)}};
 // perto de uma beirada com vazio na frente: dá para descer e ficar pendurado
 H.beirada=function(){if(this.estado!=='livre'||!this.chao)return null;let R=null,mb=9;for(let i=0;i<16;i++){const w=i*Math.PI/8,fx=Math.sin(w),fz=Math.cos(w);for(let d=.15;d<=.95;d+=.10){const x=this.x+fx*d,z=this.z+fz*d,t=topo(x,z,this.y,this.y+.45);if(t===null)break;if(t<this.y-1.75){const t2=topo(x+fx*.35,z+fz*.35,this.y,this.y+.45);if(t2===null||t2>this.y-1.75)break;let a=d-.10,b=d;for(let k=0;k<4;k++){const m=(a+b)/2,q=topo(this.x+fx*m,this.z+fz*m,this.y,this.y+.45);if(q!==null&&q<this.y-1.75)b=m;else a=m}if(b<mb-.004){mb=b;R={x:this.x+fx*(b+.02),z:this.z+fz*(b+.02),y:this.y,fx:-fx,fz:-fz,d,fim:[this.x+fx*(b-.44),this.y,this.z+fz*(b-.44)]}}break}}}return R};
 H.pendura=function(B){this.agarra(B);Object.assign(this.bo,{fase:'vai',desce:1,baixa:false,ht:ALC,D1:.78,D:0,t:0});this.blD=.2};
 // ligações com o resto do personagem
 const up0=H.update;H.update=function(dt){if(this.estado==='borda'){this.fase+=dt;this.t+=dt;this.bl=Math.min(1,this.bl+dt/this.blD);this.inv=Math.max(0,this.inv-dt);this.buf=null;this.vaiBorda(dt);return}
  up0.call(this,dt);
  // no ar, indo na direção de uma borda ao alcance das mãos: agarra sozinho
  if(this.estado==='ar'&&this.eu&&!this.mergulho&&this.fase-(this.bordaT||-9)>.45&&this.vy<3.2){const m=Math.hypot(this.mv.x,this.mv.z);if(m>.35){const B=this.achaBorda(this.mv.x/m,this.mv.z/m,.95,2.05,.85);if(B)this.agarra(B)}}};
 const nada0=H.nada;H.nada=function(dt){// na superfície, encostando numa borda (píer, rocha, barranco, casco): agarra e sobe
  const m=Math.hypot(this.mv.x,this.mv.z),q=(this.sobeA||0)>0;if(this.y>SUPN-.45&&(m>.3||q)&&!(this.sobeA<0)&&this.fase-(this.bordaT||-9)>.5){const B=this.buscaBorda(.95,q?3.1:2.35,.95);if(B&&(B.y>.12)){this.ox=Math.max(this.ox||0,30);this.agarra(B);this.anima(dt);return}}nada0.call(this,dt)};
 // botão Pular de frente para um muro
 H.escalaBorda=function(){const B=this.buscaBorda(.55,this.arv&&this.arv.has('loc_d3')?4.8:3.5,1.15);return B?this.agarra(B):false}}
