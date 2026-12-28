// Recife dos Corais: jardins de coral, vila sobre a água, rochas para escalar e um segundo naufrágio. Vem depois de lugares2.js
Object.assign(PLANTAS,{
 // coral-cérebro: bola com sulcos claros
 coralCer:{r:0,agua:1,v:[['#e9b04a','#fbe08a'],['#58b89a','#b4ecc4'],['#c06ad0','#f0b8f4']].map((F,s)=>l=>{l.varia(.05);const n=9,m=5;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const P=(a,b)=>{const u=a/n*TAU,v=b/m*Math.PI*.52,r=.62*(1+.05*Math.sin(a*3+b*2+s));return[Math.cos(u)*Math.cos(v)*r,Math.sin(v)*r*.86-.08,Math.sin(u)*Math.cos(v)*r]};l.q([P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)],(i+j*2)%3?F[0]:F[1])}}),far:[l=>l.bola(.6,.5,.6,'#d6b060',{det:0})]},
 // coral-mesa: pratos em andares
 coralMesa:{r:0,agua:1,v:[['#ff8f6a','#ffd0a8'],['#4fb7d8','#b8eaf4'],['#f2c24a','#fff0b0']].map((F,s)=>l=>{l.varia(.05);for(let k=0;k<3;k++){const y=.22+k*.34,R=.95-k*.24,x=Math.cos(k*2.2+s)*.18,z=Math.sin(k*2.2+s)*.18;l.tubo([[x*.4,-.1,z*.4,.10],[x,y,z,.07]],5,F[0]);const n=10,T=i=>{const r=R*(.84+hs(i,k+s*5)*.32),a=i/n*TAU;return[x+Math.cos(a)*r,y+.10,z+Math.sin(a)*r]};for(let i=0;i<n;i++){l.t([x,y+.04,z],T(i+1),T(i),i%2?F[0]:F[1]);l.t([x,y-.03,z],T(i),T(i+1),tom(F[0],.72))}}}),far:[l=>l.torno([[.1,-.1],[.9,.4],[.7,.5]],6,'#f0a880')]},
 // gorgônia: leque rendado
 gorgonia:{r:0,agua:1,v:['#d84aa0','#8a5ae0','#ff7a3a'].map((c,s)=>l=>{l.varia(.05);const c2=tom(c,1.25),ram=(x,y,a,L,r,n)=>{const X=x+Math.sin(a)*L,Y=y+Math.cos(a)*L,Z=Math.sin(a*3+n+s)*.05;l.tubo([[x,y,0,r],[X,Y,Z,r*.72]],4,n>1?c:c2);if(n){ram(X,Y,a-.42,L*.78,r*.72,n-1);ram(X,Y,a+.38,L*.80,r*.72,n-1);if(n>1)ram(X,Y,a-.02,L*.7,r*.66,n-2)}};ram(0,-.1,0,.42,.055,3);ram(0,.1,-.6,.40,.045,2);ram(0,.1,.62,.40,.045,2)}),far:[l=>{l.t([0,0,0],[.8,1.3,0],[-.8,1.3,0],'#c85aa8').t([0,0,0],[-.8,1.3,0],[.8,1.3,0],'#c85aa8')}]},
 // coral chifre-de-veado
 coralChifre:{r:0,agua:1,v:[['#4a8ff0','#cfe6ff'],['#ffd25a','#fff4c4'],['#ff7f9a','#ffe0e6']].map((F,s)=>l=>{l.varia(.05);for(let i=0;i<9;i++){const a=i*2.4+s,r=.10+i*.045,x=Math.cos(a),z=Math.sin(a),h=.55+hs(i,s+3)*.55;l.tubo([[x*r*.5,-.1,z*r*.5,.075],[x*r*1.6,h*.55,z*r*1.6,.06],[x*r*2.1,h,z*r*2.1,.03]],5,(j)=>j?F[1]:F[0]);l.tubo([[x*r*1.5,h*.5,z*r*1.5,.05],[x*r*1.5-z*.18,h*.82,z*r*1.5+x*.18,.022]],4,(j)=>F[1])}}),far:[l=>l.torno([[.35,-.1],[.6,.5],[.2,.9]],5,'#a8c8f0')]},
 esponja:{r:0,agua:1,v:[['#ff9a3a','#5a2a10'],['#b65ae0','#3a1450'],['#7fd04a','#24400f']].map((F,s)=>l=>{l.varia(.05);for(let i=0;i<5;i++){const a=i*1.4+s,x=Math.cos(a)*.26*(i?1:0),z=Math.sin(a)*.26*(i?1:0),h=.5+hs(i,s+9)*.8,r=.12+hs(i,s)*.06;l.em(x,-.1,z,q=>q.torno([[r*.7,0],[r,h*.5],[r*1.15,h],[r*.75,h+.02]],8,(j)=>j>1?F[1]:F[0],{topo:F[1]}))}}),far:[l=>l.torno([[.2,0],[.3,.9]],5,'#e09050')]},
 anemona:{r:0,agua:1,v:[['#ff6fa8','#fff0a8'],['#5ad0c0','#f4ffd8']].map((F,s)=>l=>{l.varia(.05);l.torno([[.30,-.1],[.26,.14],[.32,.20]],9,F[0]);for(let i=0;i<20;i++){const a=i*2.4,r=.05+Math.sqrt(i/20)*.26,x=Math.cos(a),z=Math.sin(a);l.tubo([[x*r,.18,z*r,.030],[x*r*1.35,.36,z*r*1.35,.028],[x*r*1.7,.50+hs(i,s)*.08,z*r*1.7,.020]],4,(j)=>j?F[1]:F[0])}})}});
{const MAD2='#a9744a',PIL='#6b4a2e';
 // tablado: tábuas à vista e colisão marcada como convés (dá para pôr gente em cima)
 const deck=(k,w,d,a,b,y,e='b')=>{k.S.em(a,y-.2,b,q=>Canteiro.desenha(q,w,.2,d,ctTabu(MAD2,e)));k.L.em(a,y-.2,b,q=>q.caixa(w,.2,d,MAD2));k.cols.push([a,b,w/2,d/2,y-.26,y,'deck'])},
 est=(k,a,b,t=1.5,y=-4.2)=>k.S.tubo([[a,y,b,.17],[a,t,b,.13]],6,PIL),
 boia=(k,a,b,c)=>k.D.em(a,-.1,b,q=>{q.torno([[.02,-.3],[.34,-.05],[.30,.25],[.10,.55],[.04,.9]],9,(j)=>j===1?'#fff6e3':c)}),
 // rocha chata: o topo é liso e a colisão é o próprio círculo
 rocha=(k,a,b,r,y,sd=0,C=['#5f7a74','#86a08e','#c9c09a'])=>{const n=11,A=(R,h)=>Array.from({length:n},(_,i)=>{const t=-i/n*TAU,q=R*(.88+hs(i+sd*7,sd)*.22);return[a+Math.cos(t)*q,h,b+Math.sin(t)*q]});k.S.loft([A(r*1.75,-6),A(r*1.35,-2.4),A(r*1.06,-.5),A(r*1.10,.2),A(r*1.12,y-.35),A(r*1.03,y)],(j)=>j<2?C[0]:j===2?'#4c6660':C[1],{topo:C[2]});k.L.em(a,-4,b,q=>q.torno([[r*1.5,0],[r*1.05,y+4]],7,C[1]));k.cir.push([a,b,r,y])};
 Object.assign(CONSTR,{
 vilarec:[20,k=>{const Y=1.2;
  deck(k,15,8,0,0,Y);deck(k,3,12,0,10,Y,'a');deck(k,11,3,0,16.4,Y);deck(k,8,6.4,-12.5,-3.4,Y);deck(k,8,6.4,12.5,-3.4,Y);deck(k,7,6,0,-8.6,Y);
  // píer baixo: sai da água sem escalar
  deck(k,3,3.4,7,17,.55);deck(k,3,3.4,-7,17,.55);
  for(const [a,b] of[[-7,-3.6],[7,-3.6],[-7,3.6],[7,3.6],[-1.3,6],[1.3,6],[-1.3,10],[1.3,10],[-1.3,14],[1.3,14],[-5.2,17.6],[5.2,17.6],[-16,-6],[-16,-.6],[-9.2,-6],[-9.2,-.6],[16,-6],[16,-.6],[9.2,-6],[9.2,-.6],[-3,-11.2],[3,-11.2]])est(k,a,b,(Math.abs(a)<1.4||b>17)?2.1:1.3);
  for(const [a,b] of[[-1.3,6],[1.3,10],[-1.3,14],[5.2,17.6],[-5.2,17.6]])k.lampiao(a,2.2,b);
  // casas coloridas
  casa(k,5,2.5,4,'#ff9f7a',-13,Y,-4,[['d',.2,1.3,2.1],['f',0,1.1,1,.9],['e',0,1,1,.9]],{cor:'#2f7f9a',mat:'ripa',mold:W0,dentro:'#fff0dc',piso:[MAD2,'#96643e']});k.tel(6.2,5.2,1.5,-13,Y+2.5,-4,{tipo:'palha',emp:'#ff9f7a'});
  casa(k,5,2.5,4,'#ffd75e',13,Y,-4,[['e',.2,1.3,2.1],['f',0,1.1,1,.9],['d',0,1,1,.9]],{cor:'#c2391f',mat:'ripa',mold:W0,dentro:'#fff0dc',piso:[MAD2,'#96643e']});k.tel(6.2,5.2,1.5,13,Y+2.5,-4,{tipo:'palha',emp:'#ffd75e'});
  casa(k,5.4,2.5,4.2,'#6fd0c4',0,Y,-8.8,[['f',0,1.4,2.1],['d',0,1,1,.9],['e',0,1,1,.9]],{cor:'#7a2f7a',mat:'ripa',mold:W0,dentro:'#fff0dc',piso:[MAD2,'#96643e']});k.tel(6.6,5.4,1.5,0,Y+2.5,-8.8,{tipo:'palha',emp:'#6fd0c4'});
  k.barril(-6.4,Y,-3).barril(-5.4,Y,-3.3).caixote(1,1,1,6.2,Y,-3).saco(5,Y,-3.2).banco(1.8,-3.6,Y,3.2).vaso(6.6,Y,3.2,1).vaso(-6.6,Y,3.2,1);k.rede(3.6,6.6,2.4,2.2,['#ff6f61','#fff6e3','#2fa7c7'],.9);for(const a of[3.6,6.6]){k.S.tubo([[a,Y,2.2,.07],[a,Y+2,2.2,.05]],6,PIL)}
  k.tabuleta(3.2,.8,0,Y+2.6,-6.4,'#1c6f8a').txt('RECIFE',0,Y+2.75,-6.34,'#fff0c0');
  boia(k,11,14,'#ff5a3a');boia(k,-11,14,'#ff5a3a');boia(k,0,24,'#ffb52a');k.bau(2.2,Y,-7.6,0,2)}],
 arrecife:[9,k=>{rocha(k,0,0,4.6,1.35,1);rocha(k,-2.4,-1.8,2.7,2.95,2);rocha(k,-3.2,-2.9,1.4,4.5,3);rocha(k,5.2,3.4,1.9,.75,4);rocha(k,4.4,-3.6,2.2,2.1,5);rocha(k,-6.4,2.6,1.7,1.1,6);
  k.S.varia(.06);for(const [a,b,y] of[[1.6,1.8,1.35],[-1.4,2.6,1.35],[4.6,-4.2,2.1]])k.S.em(a,y,b,q=>{for(let i=0;i<7;i++)q.lamina(0,0,i*.9,.5+hs(i,3)*.4,.05,.3,'#4c9a3c','#a4d060')});k.S.varia(.035);k.bau(-3.2,4.5,-2.9,.6,2)}],
 arrecife2:[8,k=>{rocha(k,0,0,3.4,1.0,11,['#7a6a70','#b09a98','#e0c8a8']);rocha(k,2.2,-1.8,2.2,2.6,12,['#7a6a70','#b09a98','#e0c8a8']);rocha(k,-3.6,2.4,1.7,1.9,13,['#7a6a70','#b09a98','#e0c8a8']);rocha(k,-5.6,-1.6,1.3,.7,14,['#7a6a70','#b09a98','#e0c8a8'])}]});
 for(const t of['vilarec','arrecife','arrecife2']){NOVOS.add(t);SOBREAGUA.add(t)}}
{const [vx,vz]=Mundo.VILAREC,L=[['vilarec',vx,vz,Math.PI],['arrecife',150,494,.4],['arrecife',-176,500,2.2],['arrecife2',-54,520,.8],['arrecife2',58,474,2.6],['arrecife2',196,526,1.2],['naufragio',172,528,1.1]];for(const l of L){LUGARES.push(l);RECBAU.add(l[0]+'@'+l[1])}}
