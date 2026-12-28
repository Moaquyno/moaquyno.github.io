// Imagem do jogo: cor, céu em degradê com sol e halo, serras e nuvens facetadas, luz quente, sombra nítida e névoa por bioma.
// Tudo sem passe extra: a curva de cor entra no próprio material e a vinheta é um elemento de tela.
const Grafico=(()=>{
 // ---------- cel shading: a luz do sol cai em três tons chapados, com brilho de contorno nos personagens ----------
 // ---------- luz global: a cor do chão iluminado volta para as faces de baixo e a copa da mata tapa a luz do céu ----------
 const C=THREE.ShaderChunk,GI={uGI:{value:null},uGIp:{value:new THREE.Vector4(1/1120,1,0,0)},uGIs:{value:new THREE.Color(1,1,1)}};
 {const t=new THREE.DataTexture(new Uint8Array([110,120,80,255]),1,1);t.needsUpdate=true;GI.uGI.value=t}
 C.lights_lambert_pars_fragment=C.lights_lambert_pars_fragment.replace('void RE_Direct_Lambert(',`uniform sampler2D uGI;uniform vec4 uGIp;uniform vec3 uGIs;
#define CEL_GI
#if NUM_HEMI_LIGHTS > 0
vec3 celHemi(const in HemisphereLight h,const in vec3 n){vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),wn=normalize(n*mat3(viewMatrix));vec4 g=texture2D(uGI,clamp(wp.xz*uGIp.x+.5,.002,.998));float up=wn.y*.5+.5;
 float a=mix(up,floor(up*3.+.5)/3.,.12);return h.skyColor*mix(.30,1.,a)*mix(1.,g.a,uGIp.y)+uGIs*g.rgb*(1.05-a*.80)*(1.+.25*wn.x);}
#endif
void RE_Direct_Lambert(`).replace('vec3 irradiance = dotNL * directLight.color;',`vec3 cs=directLight.color;float so=1.;
#if NUM_DIR_LIGHTS > 0
 float mx=max(directionalLights[0].color.g,1e-4);so=clamp(directLight.color.g/mx,0.,1.);cs=directionalLights[0].color;so=smoothstep(.25,.75,so);
#endif
 // luz realista com alma de HQ: o volume vem de um degradê macio e a borda da sombra continua desenhada, com três tons por baixo
 float fw=clamp(fwidth(dotNL)*1.2,.006,.10);float nl=dot(geometryNormal,directLight.direction);float li=smoothstep(.05-fw,.05+fw,dotNL)*so;
 float cel=li*(.50+smoothstep(.34-fw,.34+fw,dotNL)*.17+smoothstep(.66-fw,.66+fw,dotNL)*.20+smoothstep(.93-fw,.93+fw,dotNL)*.06);
#ifdef CEL_ARO
 {float s2=smoothstep(-.10,.24,nl);li=mix(li,s2*so,.75);}float wr=saturate((nl+.16)/1.16);float real=mix(li,smoothstep(0.,.10,nl)*so,.5)*(.34+.62*pow(wr,1.05));const float KR=.80;
#else
 float real=smoothstep(0.,.12,nl)*so*(.30+.62*nl);const float KR=.62;
#endif
 float tn=mix(cel,real,KR);float pele=0.;
#ifdef CEL_ARO
 // pele: a luz entra e sai avermelhada na virada para a sombra
 {vec3 q=material.diffuseColor*3.14159;pele=smoothstep(.02,.10,q.r-q.g)*smoothstep(-.01,.05,q.g-q.b)*(1.-smoothstep(.30,.62,q.r-q.b));}
#endif
 vec3 irradiance=cs*tn+dot(cs,vec3(.33))*vec3(.050,.050,.130)*(1.-li);
 irradiance+=cs*mix(vec3(.10,.030,-.012),vec3(.26,.055,.015),pele)*mix(so,1.,.25*pele)*smoothstep(-.18,.04,nl)*(1.-smoothstep(.06,.34,nl));
#ifdef CEL_ARO
 {vec3 Hh=normalize(directLight.direction+geometryViewDir);float nh=saturate(dot(geometryNormal,Hh)),nv=saturate(dot(geometryNormal,geometryViewDir)),fr=pow(1.-nv,4.);
 // brilho: largo e fraco na roupa, oleoso na pele, e um risco fino de contorno contra a luz
 reflectedLight.directDiffuse+=cs*so*li*(mix(.030,.055,pele)*pow(nh,mix(14.,26.,pele))+mix(.0,.05,pele)*pow(nh,90.));
 float ar=smoothstep(.50,.86,1.-nv)*smoothstep(-.25,.30,nl);reflectedLight.directDiffuse+=cs*ar*(.030+.14*material.diffuseColor)*(.35+.65*so)+hemisphereLights[0].skyColor*fr*.045*(.5+geometryNormal.y*.5);}
#endif`);
 C.lights_fragment_begin=C.lights_fragment_begin.replace('irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );',`
#ifdef CEL_GI
 irradiance += celHemi( hemisphereLights[ i ], geometryNormal );
#else
 irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
#endif
`);
 // a sombra some de leve antes da borda do quadrado que acompanha o jogador, para nunca aparecer uma linha no chão
 {const a='return shadow;',i=C.shadowmap_pars_fragment.indexOf('float getShadow('),j=C.shadowmap_pars_fragment.indexOf(a,i);if(i>=0&&j>0)C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.slice(0,j)+'vec2 bq=min(shadowCoord.xy,1.-shadowCoord.xy);return mix(1.,shadow,smoothstep(0.,.10,min(bq.x,bq.y)));'+C.shadowmap_pars_fragment.slice(j+a.length)}
 const liga=(s,aro)=>{Object.assign(s.uniforms,GI);if(aro)s.fragmentShader='#define CEL_ARO\n'+s.fragmentShader};
 THREE.MeshLambertMaterial.prototype.onBeforeCompile=function(s){liga(s,this.aro)};THREE.MeshLambertMaterial.prototype.customProgramCacheKey=function(){return this.aro?'aro':'cel'};
 // curva de cor: fiel às cores das facetas, só amacia o que estoura; um toque de saturação e calor
 THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping( vec3 color ) {
  color*=toneMappingExposure;float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),mix(vec3(l),color,1.04));
  float p=max(color.r,max(color.g,color.b));if(p>.72){float n=1.-.0784/(p+.28-.72);color*=n/p;color=mix(color,vec3(n),.16*(1.-1./(.35*(p-n)+1.)));}
  return color;}`);
 // ar de cada bioma, na ordem de BIOMAS: névoa (= horizonte), meio e alto do céu, cor e força do sol, força da luz do céu
 const AR=[['#cfeaf5','#93d0f1','#3d97e6','#ffe9bc',2.95,1.58],['#bfe0c8','#93cdc2','#4a9dba','#ffebb8',2.7,1.62],['#f8dfb4','#bcd8e4','#4595e0','#ffdc9e',3.15,1.5],['#d5edf2','#93d2f3','#3896ea','#ffe9ba',2.95,1.58],['#d5f1f5','#88d6f5','#2f9bef','#ffecc4',3.0,1.62],['#c8dfd9','#9dcbdb','#5c9fcc','#ffe6c0',2.75,1.62],['#c6f3ef','#7fdcee','#25a2ea','#fff0c8',3.05,1.68]].map(a=>[...a.slice(0,4).map(c=>new THREE.Color(c)),a[4],a[5]]);
 // noite: horizonte, meio e alto do céu, luar; e o tom quente do nascer e do pôr do sol
 const NOI=['#31477e','#1c2f66','#0b1538','#a9c0ff'].map(c=>new THREE.Color(c)),POR=['#ff9d5c','#e07a8a','#5a5fa8','#ffb070'].map(c=>new THREE.Color(c));
 const DIR=new THREE.Vector3(25,40,21).normalize(),PERTO=.34,LONGE=1.22;
 const srgb=(c,v)=>{const q=x=>x<.0031308?x*12.92:1.055*Math.pow(x,.41666)-.055;return v.set(q(c.r),q(c.g),q(c.b))};
 function fazCeu(cena){const U={h:{value:new THREE.Vector3()},m:{value:new THREE.Vector3()},a:{value:new THREE.Vector3()},s:{value:DIR.clone()},t:{value:0},n:{value:0}};
  const m=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
   fragmentShader:`uniform vec3 h,m,a,s;uniform float n;varying vec3 d;float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}void main(){vec3 v=normalize(d);float k=clamp(v.y,0.,1.);vec3 c=mix(h,m,smoothstep(.01,.26,k));c=mix(c,a,smoothstep(.16,.78,k));
    // clarão quente perto do sol, halo macio e disco redondo
    float z=max(dot(v,s),0.),r=acos(min(z,1.));c+=vec3(1.,.80,.46)*(.26*exp(-r*4.2)+.12*exp(-r*1.5))*(1.-n)+vec3(.45,.58,1.)*(.30*exp(-r*3.4))*n;
    // de dia o sol; de noite a lua cheia, maior, com manchas, e as estrelas
    float R=mix(.055,.105,n);c=mix(c,mix(vec3(1.,.93,.66),vec3(.72,.80,1.),n),.62*(1.-smoothstep(R,R*2.,r))*(1.-n*.6));vec3 cl=mix(vec3(1.,.985,.88),vec3(.97,.97,.90),n);vec2 q=vec2(dot(v,normalize(cross(s,vec3(0.,1.,0.)))),v.y-s.y)/R;float ma=smoothstep(.34,.30,length(q-vec2(-.30,.25)))+smoothstep(.24,.20,length(q-vec2(.32,-.10)))+smoothstep(.18,.14,length(q-vec2(-.10,-.45)));cl-=n*.13*min(ma,1.);c=mix(c,cl,1.-smoothstep(R*.94,R*1.0,r));
    vec3 g=floor(v*95.);float e=hh(g);if(n>.02&&e>.9935&&k>.04){vec3 o=fract(v*95.)-.5;c+=vec3(.95,.97,1.)*n*smoothstep(.30,.05,length(o))*(.4+.6*hh(g+3.))*step(R*2.,r);}
    gl_FragColor=vec4(c,1.);}`}));m.frustumCulled=false;m.renderOrder=-100;m.name='ceu';cena.add(m);return U}
 // serras facetadas no horizonte, em três planos que clareiam com a distância; ao sul, mar com ilhas de pedra
 function fazSerras(cena,U,av){const P=[],N=[],K=[],A=V(),B=V(),C=V(),n=V();let sm=913;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,tab=Array.from({length:256},R),ru=x=>{const i=Math.floor(x),f=smooth(x-i);return mix(tab[i&255],tab[i+1&255],f)};
  const tri=(a,b,c,k)=>{A.set(...a);B.set(...b);C.set(...c);n.crossVectors(B.clone().sub(A),C.clone().sub(A)).normalize();if(n.y<0){n.negate();[b,c]=[c,b]}const v=k+(R()-.5)*.12;for(const p of[a,b,c]){P.push(...p);N.push(n.x,n.y,n.z);K.push(v,Math.max(0,p[1]))}};
  for(const [r,alt,ns,k,f] of av?[[1.55,.34,120,0,17],[1.25,.22,104,1,23],[1,.13,92,2,29]]:[[1.55,.17,96,0,5],[1.25,.12,84,1,9],[1,.075,72,2,12]]){const q=[];for(let i=0;i<=ns;i++){const u=(i%ns)/ns*TAU,sul=av?0:smooth((Math.sin(u)-.25)/.45),h=alt*(.30+.95*Math.pow(ru(u*f/TAU*3+k*31),1.5)+.28*ru(u*f/TAU*11+k*17))*(1-sul)*(i%2?1:.86),j=(i<ns&&i>0?(R()-.5)*.6/ns*TAU:0),ca=Math.cos(u+j),sa=Math.sin(u+j),m=.34+.22*ru(i*.9+k*7);q.push([[ca*r*.86,-.03,sa*r*.86],[ca*r*.93,h*m,sa*r*.93],[ca*r,h,sa*r]])}
   for(let i=0;i<ns;i++)for(let j=0;j<2;j++){const a=q[i][j],b=q[i+1][j],c=q[i+1][j+1],d=q[i][j+1];if(a[1]+b[1]+c[1]+d[1]<=.0)continue;(i+j)%2?(tri(a,b,c,k),tri(a,c,d,k)):(tri(a,b,d,k),tri(b,c,d,k))}}
  // ilhas: morros de pedra arredondados
  for(const [u,l,h,k] of av?[]:[[1.18,.10,.115,1.6],[1.36,.13,.05,1.5],[1.98,.16,.06,1.2],[2.12,.075,.085,1.5],[.86,.12,.045,1]]){const n0=7,L=[[1,-.02],[.86,.42],[.56,.82],[.2,1]].map(([e,y],j)=>Array.from({length:n0},(_,i)=>{const a=i/n0*TAU+j*.3,ox=Math.cos(a)*l*e*(.9+.2*R()),oz=Math.sin(a)*l*.6*e;return[Math.cos(u)*1.1+ox,y*h,Math.sin(u)*1.1+oz]}));for(let j=0;j<3;j++)for(let i=0;i<n0;i++){const e=(i+1)%n0;tri(L[j][i],L[j][e],L[j+1][e],k);tri(L[j][i],L[j+1][e],L[j+1][i],k)}for(let i=1;i<n0-1;i++)tri(L[3][0],L[3][i],L[3][i+1],k)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('k',new THREE.Float32BufferAttribute(K,2));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,fog:false,depthTest:false,depthWrite:false,vertexShader:`attribute vec2 k;uniform vec3 s,h,m,a;varying vec3 c;void main(){vec3 p=position;p.xz-=cameraPosition.xz*.00042;p.y-=cameraPosition.y*.0006;float l=clamp(dot(normal,s),0.,1.);vec3 z=mix(m,a,.55)*vec3(.60,.80,.80);z=mix(z,vec3(.36,.56,.46),.18+k.x*.17);z*=.74+.50*l;
    float n=clamp(.80-k.x*.17,0.,1.);n=mix(1.,n,smoothstep(.0,.045+.02*k.x,k.y));c=mix(z,h,n);c=mix(c,c*vec3(1.05,1.01,.94),l);vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);gl_Position=q.xyww;}`,fragmentShader:'varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}'}));m.frustumCulled=false;m.renderOrder=-90;m.name='serras';m.visible=!av;cena.add(m);return m}
 // nuvens: flocos facetados de base achatada; andam e dão a volta em torno da câmera no próprio shader
 function fazNuvens(cena,U,n){let sm=77;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,FO=[[[0,0,0,5.2,3.6,3.8],[-4.6,-.4,.6,3.4,2.4,2.8],[4.8,-.3,-.4,3.8,2.7,2.9],[8.2,-.7,.3,2.2,1.5,1.9],[-7.6,-.8,0,2,1.3,1.7],[1.8,1.6,.8,3.2,2.6,2.6]],[[0,0,0,4.4,2.8,3.4],[4,-.3,.8,3,2.1,2.5],[-3.6,.2,-.5,3.4,2.6,2.7],[-6.8,-.6,.4,2,1.4,1.8]],[[0,0,0,6.4,2.2,3.6],[-5.6,-.3,.6,3.6,1.5,2.4],[5.8,-.2,-.3,4,1.7,2.6],[2,.9,0,3.4,1.8,2.4]]];
  const mat=new THREE.ShaderMaterial({uniforms:U,fog:false,vertexShader:'attribute vec4 inst;uniform float t,n;uniform vec3 s,h,m;varying vec3 c;varying float k;void main(){vec2 o=inst.xz+vec2(t*1.5,t*.45)-cameraPosition.xz;o=mod(o,760.)-380.;vec3 p=position*inst.w;vec3 w=vec3(o.x+cameraPosition.x,inst.y,o.y+cameraPosition.z)+p;float l=dot(normal,s),y=normal.y;vec3 so=mix(mix(m,h,.55),vec3(.80,.86,.96),.55);float tn=l*.75+y*.35;c=mix(so,vec3(1.,.985,.95),smoothstep(-.12,-.08,tn)*.5+smoothstep(.30,.34,tn)*.5);c=mix(c,vec3(1.),.25*max(l,0.));c=mix(c,c*vec3(.30,.36,.58)+h*.12,n);k=smoothstep(170.,378.,length(o));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
   fragmentShader:'uniform vec3 h;varying vec3 c;varying float k;void main(){gl_FragColor=vec4(mix(c,h,k),1.);if(k>.995)discard;}'});
  FO.forEach((f,q)=>{const l=new LP(q*31+5).varia(0);for(const [x,y,z,a,b,c] of f)l.em(x,y,z,e=>e.bola(a,b,c,'#ffffff',{det:1,amassa:.09,corta:-.42}),0,R()*6);const g0=l.malha({ao:0}),g=new THREE.InstancedBufferGeometry();g.index=g0.index;for(const k of['position','normal'])g.setAttribute(k,g0.attributes[k]);const N=Math.ceil(n/3),a=new Float32Array(N*4);for(let i=0;i<N;i++)a.set([R()*760,78+R()*70,R()*760,2+R()*2.6],i*4);g.setAttribute('inst',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=N;const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.renderOrder=-50;m.name='nuvens';cena.add(m)})}
 let vin=null;
 const _nh=new THREE.Color('#8fa9f0');
 // ---------- imagem final: contorno de tinta pela profundidade, água por cima da câmera e clarão ----------
 let post=null;function fazPost(){const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{c:{value:null},d:{value:null},px:{value:new THREE.Vector2()},q:{value:new THREE.Vector2()},t:{value:0},ag:{value:0},fl:{value:new THREE.Vector4()},ct:{value:1},fo:{value:0},so:{value:1},hq:{value:1},bl:{value:null},ao:{value:null}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`precision highp float;uniform sampler2D c;uniform highp sampler2D d;uniform vec2 px,q;uniform float t,ag,ct,fo,so,hq;uniform sampler2D bl,ao;uniform vec4 fl;varying vec2 v;
float Q(vec2 u){return q.x-texture2D(d,u).r*q.y;}
void main(){vec2 u=v;if(ag>0.)u+=ag*vec2(sin(v.y*22.+t*1.7),cos(v.x*19.+t*1.3))*.0022;vec4 k=texture2D(c,u);vec3 o=k.rgb;float a=Q(u),D=1./a;
 if(so>0.&&D<38.){vec2 h2=px*.9;float s=(texture2D(ao,u+h2).r+texture2D(ao,u-h2).r+texture2D(ao,u+vec2(h2.x,-h2.y)).r+texture2D(ao,u-vec2(h2.x,-h2.y)).r)*.25;s=mix(1.,s,smoothstep(38.,16.,D)*smoothstep(.62,.95,k.a));vec3 c2=o*mix(vec3(.50,.40,.52),vec3(1.),s);o=mix(o,c2,so*.85);}
 if(ct>0.){float l=mix(1.25,.70,smoothstep(3.,34.,D));vec2 p=px*l;float w=Q(u+vec2(p.x,0.)),e=Q(u-vec2(p.x,0.)),n=Q(u+vec2(0.,p.y)),s=Q(u-vec2(0.,p.y));vec2 g=p*.72;float w2=Q(u+g),e2=Q(u-g),n2=Q(u+vec2(g.x,-g.y)),s2=Q(u-vec2(g.x,-g.y));
  // um chão visto de raspão muda de profundidade por igual: só conta como borda o que quebra essa inclinação
  #define BO(i,j) (abs(i+j-2.*a)*smoothstep(.22,.55,abs(i+j-2.*a)/(abs(i-j)+1e-6)))
  float mm=max(max(max(w,e),max(n,s)),a),x=max(BO(w,e),BO(n,s))/mm,y=max(BO(w2,e2),BO(n2,s2))/mm;
  float dm=min(D,1./mm);float r=(smoothstep(.05,.15,x)+smoothstep(.05,.15,y))*.5;r*=1.-smoothstep(24.,75.,dm)*.92;r*=smoothstep(.62,.95,k.a);float lu=dot(o,vec3(.3,.6,.1));o=mix(o,mix(vec3(lu),o,1.7)*vec3(.24,.17,.21)+vec3(.020,.008,.026),r*ct*.95);}
 if(ag>0.){float f=1.-exp(-min(D,90.)*.055);vec3 A=mix(vec3(.10,.52,.62),vec3(.02,.20,.38),smoothstep(0.,1.,1.-v.y));o=mix(o*vec3(.62,.92,1.02),A,f*ag);o+=ag*.05*smoothstep(.6,1.,sin(v.x*14.+v.y*5.+t*.8)*sin(v.x*9.-t*.5)+v.y*.6);}
 // brilho do sol que vaza e retícula de revista só nas sombras de perto
 o+=texture2D(bl,v).rgb*hq;
 if(hq>0.&&D<26.){float lu=dot(o,vec3(.3,.59,.11));vec2 g=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/max(3.2,px.y*0.+1./(px.y*190.));float d=length(fract(g)-.5),m=smoothstep(.42,.12,lu);float p=smoothstep(.06,-.06,d-.40*m);o*=1.-.13*p*m*smoothstep(26.,9.,D)*smoothstep(.02,.10,lu)*step(.5,k.a);o=mix(vec3(dot(o,vec3(.3,.59,.11))),o,1.02);o=mix(o,o*o*(3.-2.*o),.22);}
 o=mix(o,fl.rgb,fl.a);o*=1.-fo;gl_FragColor=vec4(o,1.);}`}),me=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();me.frustumCulled=false;s.add(me);// brilho: clareia só o que passa do limite, num quadro pequeno, com dois borrões
 const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',b1=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{c:{value:null},d:{value:new THREE.Vector2()},e:{value:1}},vertexShader:vs,fragmentShader:'precision mediump float;uniform sampler2D c;uniform vec2 d;uniform float e;varying vec2 v;vec3 L(vec2 u){vec3 x=texture2D(c,u).rgb;float l=max(x.r,max(x.g,x.b));return e>.5?x*smoothstep(.90,1.04,l)*.26:x;}void main(){vec3 s=L(v)*.227;s+=(L(v+d*1.38)+L(v-d*1.38))*.316;s+=(L(v+d*3.23)+L(v-d*3.23))*.0702;gl_FragColor=vec4(s,1.);}'}),m2=new THREE.Mesh(new THREE.PlaneGeometry(2,2),b1),s2=new THREE.Scene();m2.frustumCulled=false;s2.add(m2);const pr=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);pr.needsUpdate=true;
 // a sombra de contato é calculada com metade da largura e da altura (um quarto das contas) e espalhada na imagem final
 const b2=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{d:{value:null},px:m.uniforms.px,q:m.uniforms.q},vertexShader:vs,fragmentShader:`precision highp float;uniform highp sampler2D d;uniform vec2 px,q;varying vec2 v;
float Q(vec2 u){return q.x-texture2D(d,u).r*q.y;}
// sombra de contato: compara pares opostos, então parede lisa e chão inclinado não escurecem, só o canto e o encontro das peças
float SO(vec2 u,float D){float R=clamp(.055*q.x/q.x/D*1.,.0,1.),s=0.,W=0.;float rx=clamp(.42/D,.004,.050);float asp=px.x/px.y;float ph=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*1.5708;
 for(int i=0;i<6;i++){float a=ph+float(i)*.5236,r=rx*(.35+.65*fract(float(i)*.618+.3));vec2 d=vec2(cos(a)*asp,sin(a))*r;float A=1./Q(u+d),B=1./Q(u-d),e=D-(A+B)*.5;float k=smoothstep(.55,.10,abs(D-A))*smoothstep(.55,.10,abs(D-B));s+=k*smoothstep(.006,.10,e/(.35+.03*D));W+=1.;}return 1.-s/W;}
void main(){float D=1./Q(v);gl_FragColor=vec4(D<38.?SO(v,D):1.);}`}),m3=new THREE.Mesh(new THREE.PlaneGeometry(2,2),b2),s3=new THREE.Scene();m3.frustumCulled=false;s3.add(m3);
 return{b2,s3,m,s,b1,s2,pr,cam:new THREE.Camera(),rt:null,am:-1}}
 const G={AR,DIR,GI,liga,hora:9,forca:null,noite:0,ag:0,ct:1,so:1,hq:1,eco:0,fl:[1,1,1,0],fo:0,am:4,
  noiteDe:h=>h<5?1:h<6.6?1-smooth((h-5)/1.6):h<18.2?0:h<19.8?smooth((h-18.2)/1.6):1,por:h=>Math.max(0,1-Math.abs(h-6)/1.3,1-Math.abs(h-18.3)/1.4),
  // desenha a cena num quadro intermediário (já com a cor final) e passa o contorno por cima
  desenha(rd,cena,cam){const P=post||(post=fazPost()),z=rd.getDrawingBufferSize(P.z||(P.z=new THREE.Vector2()));if(!P.rt||P.rt.width!==z.x||P.rt.height!==z.y||P.am!==G.am){if(P.rt){P.rt.depthTexture.dispose();P.rt.dispose()}const r=P.rt=new THREE.WebGLRenderTarget(z.x,z.y,{samples:G.am,depthBuffer:true});P.am=G.am;r.depthTexture=new THREE.DepthTexture(z.x,z.y);r.texture.colorSpace=THREE.SRGBColorSpace;r.texture.internalFormat='RGBA8';r.texture.generateMipmaps=false;r.isXRRenderTarget=true;P.m.uniforms.c.value=r.texture;P.m.uniforms.d.value=r.depthTexture}
   const U=P.m.uniforms;U.q.value.set(1/cam.near,1/cam.near-1/cam.far);const e=Math.max(1,z.y/620);U.px.value.set(e/z.x,e/z.y);U.t.value=performance.now()/1000%600;U.ag.value=G.ag;U.ct.value=G.ct;U.fl.value.set(...G.fl);U.fo.value=G.fo;rd.setRenderTarget(P.rt);rd.clear();rd.render(cena,cam);const i=rd.info.render;G.info={calls:i.calls,tri:i.triangles};U.so.value=G.so;U.hq.value=G.hq;if(G.so>0){const w=z.x>>1,h=z.y>>1;if(!P.ao||P.ao.width!==w||P.ao.height!==h){P.ao&&P.ao.dispose();P.ao=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:false})}P.b2.uniforms.d.value=P.rt.depthTexture;rd.setRenderTarget(P.ao);rd.render(P.s3,P.cam);U.ao.value=P.ao.texture}else U.ao.value=P.pr;if(G.hq>0){const w=z.x>>2,h=z.y>>2;if(!P.ba||P.ba.width!==w||P.ba.height!==h){for(const k of['ba','bb'])P[k]&&P[k].dispose();const O={depthBuffer:false,generateMipmaps:false};P.ba=new THREE.WebGLRenderTarget(w,h,O);P.bb=new THREE.WebGLRenderTarget(w,h,O)}const B=P.b1.uniforms;for(const [t,c,x,y,e] of[[P.ba,P.rt.texture,2/w,0,1],[P.bb,P.ba.texture,0,2/h,0],[P.ba,P.bb.texture,5/w,0,0],[P.bb,P.ba.texture,0,5/h,0]]){B.c.value=c;B.d.value.set(x,y);B.e.value=e;rd.setRenderTarget(t);rd.render(P.s2,P.cam)}U.bl.value=P.bb.texture}else U.bl.value=P.pr;rd.setRenderTarget(null);rd.render(P.s,P.cam)},
  luzes(cena,rd,toque){rd.toneMapping=THREE.CustomToneMapping;rd.toneMappingExposure=1;rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;cena.background=null;
   const U=fazCeu(cena);G.serras=[fazSerras(cena,U),fazSerras(cena,U,1)];fazNuvens(cena,U,toque?18:27);cena.fog=new THREE.Fog('#cdeaf6',60,230);
   const hemi=new THREE.HemisphereLight('#d6e8ff','#c4a57e',1.58),sol=new THREE.DirectionalLight('#ffe9bc',2.95),sh=sol.shadow;sol.castShadow=true;sh.bias=-.0007;sh.normalBias=.075;sh.camera.near=1;sh.camera.far=110;cena.add(hemi,sol,sol.target);
   // materiais "standard" que sobrarem ganham um reflexo simples do céu
   {const t=canvasTex(8,32,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#3d9be9');q.addColorStop(.48,'#cdeaf6');q.addColorStop(.52,'#b9b48a');q.addColorStop(1,'#7d7a5a');g.fillStyle=q;g.fillRect(0,0,w,h)});t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.PMREMGenerator(rd);cena.environment=p.fromEquirectangular(t).texture;p.dispose();t.dispose()}
   const dx=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),DIR).normalize(),dy=new THREE.Vector3().crossVectors(DIR,dx),c=new THREE.Vector3(),n=new THREE.Color(),me=new THREE.Color(),al=new THREE.Color(),so=new THREE.Color();let q=toque?1:2,R=22,tx=.04,nf=0,pr=true;
   const luz={sol,hemi,cena,
    // 0 baixa (sem sombra), 1 média, 2 alta
    qualidade(k){q=k;R=k>1?27:20;const T=k>1?2048:1024,a=sh.camera;a.left=a.bottom=-R;a.right=a.top=R;a.updateProjectionMatrix();tx=2*R/T;if(sh.mapSize.x!==T){sh.mapSize.set(T,T);if(sh.map){sh.map.dispose();sh.map=null}}sol.castShadow=k>0;rd.shadowMap.needsUpdate=true;G.vinheta(k>0);G.so=k>0?1:0;G.hq=k>0?1:0;return luz},
    passo(t,px,py,pz,w,cor,dt=.016){U.t.value=t;n.setRGB(0,0,0);me.setRGB(0,0,0);al.setRGB(0,0,0);so.setRGB(0,0,0);let is=0,ih=0;for(let i=0;i<AR.length;i++){const k=w?w[i]:i?0:1,A=AR[i];if(!k)continue;const s=(d,o)=>{d.r+=o.r*k;d.g+=o.g*k;d.b+=o.b*k};s(n,A[0]);s(me,A[1]);s(al,A[2]);s(so,A[3]);is+=A[4]*k;ih+=A[5]*k}if(cor)n.lerp(cor,.35);{const N=G.noite=G.forca??G.noiteDe(G.hora),p=G.forca!=null?0:G.por(G.hora);U.n.value=N;if(p>0){n.lerp(POR[0],p*.62);me.lerp(POR[1],p*.45);al.lerp(POR[2],p*.4);so.lerp(POR[3],p*.7)}if(N>0){const k=N*.96;n.lerp(NOI[0],k);me.lerp(NOI[1],k);al.lerp(NOI[2],k);so.lerp(NOI[3],k);is*=1-N*.56;ih*=1-N*.34}hemi.color.set('#d6e8ff').lerp(_nh,N);GI.uGIs.value.copy(so).multiplyScalar(is*.62)}
     const e=pr?1:Math.min(1,dt*1.5);pr=false;cena.fog.color.lerp(n,e);luz.me.lerp(me,e);luz.al.lerp(al,e);sol.color.lerp(so,e);sol.intensity+=(is-sol.intensity)*e;hemi.intensity+=(ih-hemi.intensity)*e;srgb(cena.fog.color,U.h.value);srgb(luz.me,U.m.value);srgb(luz.al,U.a.value);
     if(typeof Vida!=='undefined'&&Vida.vista){cena.fog.near=Vida.vista*PERTO;cena.fog.far=Vida.vista*LONGE}
     // sombra encaixada na grade do próprio mapa: não treme quando o jogador anda
     c.set(px,py,pz);const u=Math.round(c.dot(dx)/tx)*tx-c.dot(dx),v=Math.round(c.dot(dy)/tx)*tx-c.dot(dy);c.addScaledVector(dx,u).addScaledVector(dy,v);sol.target.position.copy(c);sol.position.copy(c).addScaledVector(DIR,56);
     // na qualidade média a sombra é refeita quadro sim, quadro não
     if(nf++%(q>1?1+G.eco:2+(G.eco>0?1:0))===0)rd.shadowMap.needsUpdate=true},
    me:new THREE.Color('#8fd0f2'),al:new THREE.Color('#3d9be9')};
   return luz.qualidade(q)},
  // escurece de leve os cantos com um elemento de tela (custo quase zero); some na qualidade baixa
  vinheta(on){const c=document.getElementById('cv');if(!c||!c.parentNode)return;if(!vin){vin=document.createElement('div');vin.id='vin';vin.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,transparent 58%,rgba(38,20,8,.30) 100%)';c.after(vin)}vin.style.display=on?'':'none'}};
 return G})();
