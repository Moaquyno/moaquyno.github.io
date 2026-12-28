// As três criaturas criadas pelos Primeiros, no mesmo esqueleto dos vídeos: Mapinguari, Cuca e Lobisomem
const Criaturas=(()=>{const {mecha,pesa,tora,olhoA,roda}=PZ,T2=Math.PI*2;
 const peso=(x,y)=>y>1.11?[OS.abd,OS.peito,smooth((y-1.11)/.18)]:[OS.bacia,OS.abd,smooth((y-.86)/.12)];
 const olho=(l,x,y,z,r,ir,pu='#120b08',yaw=0,fenda=0)=>{const v=l.vr;l.vr=0;const d=(R,Z,c,ex=1,ox=0,oy=0,n=10)=>{for(let i=0;i<n;i++){const a=i/n*T2,b=(i+1)/n*T2;l.t([ox,oy,Z+R*.12],[ox+Math.cos(a)*R*ex,oy+Math.sin(a)*R,Z],[ox+Math.cos(b)*R*ex,oy+Math.sin(b)*R,Z],c)}};l.em(x,y,z,()=>{d(r*1.22,0,'#1a100c');d(r,.004,'#f8f1d8');d(r*.72,.009,ir);d(r*.50,.012,tom(ir,1.35));d(r*(fenda?.50:.36),.016,pu,fenda?.36:1);d(r*.16,.021,'#ffffff',1,r*.26,r*.28,6)},0,yaw);l.vr=v};
 // pelo: fileiras de mechas em volta de um perfil [raio,y], de cima para baixo
 const pelo=(l,pf,n,F,{L=.16,w=.05,ex=1,ez=.9,abre=.5,pula}={})=>{pf.forEach(([r,y],j)=>{for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*T2,s=Math.sin(a),c=Math.cos(a);if(pula&&pula(a>Math.PI?a-T2:a,y))continue;const x=s*r*ex,z=c*r*ez,q=hs(i*7+j,j*3+n),k=L*(.75+q*.5),cc=F[(i*3+j*2)%F.length];mecha(l,[[x*.90,y+.03,z*.90,w*.8,.02],[x*(1+abre*.10),y-k*.35,z*(1+abre*.10),w,.024],[x*(1+abre*.22),y-k*.8,z*(1+abre*.22),w*.6,.016],[x*(1+abre*.18),y-k*1.1,z*(1+abre*.18),.003,.003]],[s,.25,c],cc)}})};
 const garra=(l,x,y,z,k,c,L=.07)=>l.tubo([[x,y,z,.013*k],[x,y-L*.5,z+L*.35,.010*k],[x,y-L,z+L*.35,.002]],4,c);
 const luz=PRIM.luz;
 // membro peludo ou escamoso: perfil [y,raio] para baixo a partir da junta
 const membro=(l,pf,c,n=8,ez=1)=>l.torno(pf.map(([y,r])=>[r,y]).reverse(),n,c,{ez});
 const G={
 mapinguari:lg=>{const L=[],F=['#7a3a20','#8f4a28','#6a2f1b','#a4592f'],F2=['#5a2816','#6a321c'],pc=(b,f,w)=>{const l=new LP(b*7+5);l.varia(.05);f(l);const g=l.malha({ao:.4,aoT:.03});if(w)pesa(g,w);L.push([g,w?0:b])},m=lg?6:12;
  pc(0,l=>{l.torno([[.18,.74],[.31,.82],[.38,.96],[.40,1.10],[.39,1.25],[.40,1.38],[.33,1.50],[.18,1.58],[.10,1.62]],lg?7:12,(j,i)=>F[(i+j)%4],{ez:.86});
    if(!lg)pelo(l,[[.36,1.52],[.40,1.42],[.41,1.30],[.41,1.18],[.40,1.05],[.37,.93],[.32,.84]],13,F,{L:.17,w:.075,ez:.88,pula:(a,y)=>Math.abs(a)<.62&&y<1.30&&y>.86});
    // boca na barriga
    l.em(0,1.09,.335,q=>{const P=roda(1,lg?8:14);q.vr=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],f=(p,R,z,H=1)=>[p[0]*R,p[1]*R*.62*H,z-Math.abs(p[0])*R*.35];q.t([0,0,-.05],f(a,.200,-.01),f(b,.200,-.01),'#3a0d10');q.q([f(a,.195,.0),f(a,.235,.030),f(b,.235,.030),f(b,.195,.0)],'#c4544a');q.q([f(a,.235,.030),f(a,.262,-.01),f(b,.262,-.01),f(b,.235,.030)],'#8f3630')}
     q.em(0,-.055,.01,e=>e.bola(.10,.035,.06,'#e2707a',{det:lg?0:1}));if(!lg)for(let i=0;i<7;i++){const x=(i-3)*.052,k=1-Math.abs(i-3)*.12;for(const s of[1,-1])q.em(x,s*.108*Math.sqrt(1-(x/.21)**2),.018-Math.abs(x)*.35,e=>e.torno([[.024*k,0],[.001,.078*k]],4,'#f6ecd0'),s>0?Math.PI:0)}});
    // placas dos Primeiros presas nas costas
    for(const [x,y,h] of[[0,1.40,.20],[-.15,1.26,.15],[.15,1.26,.15]])l.em(x,y,-.36,q=>{q.placa([[-.07,-h/2],[.07,-h/2],[.09,0],[.05,h/2],[-.05,h/2],[-.09,0]],.05,PRIM.p,{ch:.015}).em(0,0,-.03,e=>e.caixa(.03,h*.6,.012,luz))})},peso);
  pc(OS.pesc,l=>{l.torno([[.24,-.06],[.22,.08],[.17,.2]],lg?6:10,F2[0]);if(!lg)pelo(l,[[.22,.14]],10,F,{L:.20,w:.08})});
  pc(OS.cab,l=>{l.bola(.165,.17,.165,(x,y)=>y>.3?F[1]:F[0],{det:lg?1:2,amassa:.05});l.em(0,-.09,.05,q=>q.bola(.12,.085,.12,F[3],{det:1}));
    if(!lg){pelo(l,[[.14,.13],[.165,.05],[.17,-.03]],10,F,{L:.16,w:.055,ez:1,pula:(a,y)=>Math.abs(a)<.95});for(const s of[1,-1]){mecha(l,[[s*.13,.11,0,.03,.02],[s*.21,.17,-.01,.045,.02],[s*.25,.12,-.02,.004,.004]],[0,.4,1],F2[1]);l.tubo([[s*.07,.13,.05,.026],[s*.11,.23,.03,.020],[s*.09,.31,.07,.003]],5,'#e6d6b0')}
     mecha(l,[[-.12,.075,.13,.02,.02],[0,.115,.172,.045,.035],[.12,.075,.13,.02,.02]],[0,1,.6],F2[0])}
    olho(l,0,.015,.155,.078,'#3fdc7a','#0b130c');l.em(0,-.115,.16,q=>q.placa([[-.05,-.006],[.05,-.006],[.03,.008],[-.03,.008]],.01,'#3a1a12'))});
  pc(OS.palp,l=>l.em(0,.015,.182,q=>q.placa(roda(.092,10),.012,F[2])));
  for(const [b,a,h,s] of[[OS.bE,OS.aE,OS.mE,1],[OS.bD,OS.aD,OS.mD,-1]]){pc(b,l=>{membro(l,[[.07,.10],[0,.135],[-.12,.118],[-.29,.092]],(j,i)=>F[(i+j)%4],lg?5:9);if(!lg)pelo(l,[[.125,.03],[.118,-.08],[.10,-.18]],7,F,{L:.13,w:.06,ez:1})});
   pc(a,l=>{membro(l,[[.02,.095],[-.10,.112],[-.20,.095],[-.27,.075]],(j,i)=>F[(i+j+1)%4],lg?5:9);if(!lg)pelo(l,[[.10,-.03],[.108,-.13]],7,F,{L:.14,w:.06,ez:1});l.torno([[.088,-.235],[.094,-.205],[.088,-.18]],8,PRIM.p);l.em(0,-.222,.09,q=>q.caixa(.05,.03,.02,luz))});
   pc(h,l=>{l.em(0,.05,0,q=>q.bola(.075,.075,.055,F2[1],{det:1}));for(const x of[-.05,-.017,.017,.05])l.tubo([[x,.09,.01,.024],[x*1.25,.15,.03,.022],[x*1.3,.19,.06,.016]],5,F2[0])&&l.tubo([[x*1.3,.19,.06,.015],[x*1.3,.24,.10,.010],[x*1.3,.25,.15,.001]],4,'#efe2bd');l.tubo([[s*.06,.03,.02,.022],[s*.10,.07,.06,.016],[s*.09,.09,.11,.002]],4,'#efe2bd')})}
  for(const [c,k,p] of[[OS.cE,OS.kE,OS.pE],[OS.cD,OS.kD,OS.pD]]){pc(c,l=>{membro(l,[[.06,.15],[-.06,.165],[-.24,.135],[-.44,.10]],(j,i)=>F[(i+j)%4],lg?5:9);if(!lg)pelo(l,[[.155,-.05],[.14,-.20],[.115,-.33]],8,F,{L:.16,w:.07,ez:1})});
   pc(k,l=>{membro(l,[[.03,.105],[-.14,.115],[-.32,.082],[-.42,.080]],(j,i)=>F[(i+j)%4],lg?5:8);if(!lg)pelo(l,[[.108,-.06],[.105,-.20]],7,F,{L:.17,w:.065,ez:1})});
   // pés virados para trás, como conta a lenda
   pc(p,l=>{tora(l,[[-.20,-.035,.07,.030],[-.10,-.025,.085,.045],[.02,-.005,.07,.065],[.07,-.01,.045,.05]],lg?5:8,F2[1]);if(!lg)for(const x of[-.055,-.018,.018,.055])l.tubo([[x,-.035,-.18,.018],[x*1.1,-.045,-.23,.012],[x*1.1,-.06,-.27,.002]],4,'#efe2bd')})}
  return junta(L,REP)},
 cuca:lg=>{const L=[],P='#4f8a4a',P2='#3f7340',B='#d8d79a',R='#5a2f7a',R2='#47235f',D='#e0a93a',H=['#2f6b3a','#4f9a48','#235230'],pc=(b,f,w)=>{const l=new LP(b*7+9);l.varia(.04);f(l);const g=l.malha({ao:.4,aoT:.025});if(w)pesa(g,w);L.push([g,w?0:b])};
  pc(0,l=>{// vestido roxo com barra dourada e xale
    l.torno([[.40,.30],[.42,.34],[.36,.55],[.28,.78],[.205,.95],[.165,1.08],[.185,1.22],[.215,1.36],[.17,1.46],[.09,1.52]],lg?8:14,(j,i)=>j===0?D:j===4?D:(i+j)%2?R:R2,{ez:.84});
    if(!lg){for(let i=0;i<14;i++){const a=i/14*T2;l.t([Math.sin(a)*.42,.33,Math.cos(a)*.355],[Math.sin(a+.22)*.42,.33,Math.cos(a+.22)*.355],[Math.sin(a+.11)*.45,.20,Math.cos(a+.11)*.38],i%2?D:R)}
     // barriga de escamas claras
     for(let j=0;j<4;j++)l.em(0,1.36-j*.055,.183-j*.004,q=>q.placa([[-.07+j*.006,-.022],[.07-j*.006,-.022],[.085-j*.006,.018],[-.085+j*.006,.018]],.02,j%2?B:'#c8c784'));
     pelo(l,[[.235,1.44],[.25,1.34]],12,['#7a3f9a','#8f52b0','#6a3488'],{L:.12,w:.07,ez:.82,pula:a=>Math.abs(a)<.45});
     // cinto de poções
     l.torno([[.20,.985],[.212,1.0],[.205,1.03]],14,'#6b4326',{ez:.86,tampa:false});for(const [a,c] of[[-.9,'#5adf6a'],[-.35,'#ff6a4a'],[.35,'#58b0ff'],[.9,'#d07aff']])l.em(Math.sin(a)*.225,.93,Math.cos(a)*.20,q=>q.torno([[.018,-.03],[.036,-.01],[.032,.025],[.012,.045],[.014,.065]],7,(j)=>j>2?'#c9a24e':c));
     for(const s of[1,-1])l.em(s*.10,1.40,-.17,q=>q.placa([[-.03,-.07],[.03,-.07],[.04,.06],[-.04,.06]],.03,PRIM.p).em(0,-.02,-.02,e=>e.caixa(.014,.07,.01,luz)))}},(x,y)=>y<.80?[OS.bacia,OS.bacia,0]:peso(x,y));
  pc(OS.pesc,l=>l.torno([[.10,-.02],[.085,.10],[.095,.2]],lg?6:9,(j,i)=>i%2?P:P2));
  pc(OS.cab,l=>{// cabeça de jacaré
    tora(l,[[-.13,.03,.07,.07],[-.08,.045,.115,.105],[.02,.045,.125,.105],[.09,.025,.108,.082],[.17,-.005,.082,.055],[.26,-.02,.070,.044],[.33,-.018,.060,.044],[.365,-.02,.036,.028]],lg?6:11,(j,i,s)=>s>.5?(j%2?P2:P):s<-.35?B:(i+j)%3?P:P2,{q:2.4});
    tora(l,[[-.04,-.055,.10,.035],[.09,-.066,.088,.030],[.20,-.066,.068,.024],[.31,-.058,.052,.022],[.345,-.055,.03,.014]],lg?5:9,(j,i,s)=>s<0?B:'#a8434a',{q:2.4});
    for(const s of[1,-1]){l.em(s*.062,.135,.055,q=>q.bola(.040,.036,.042,P,{det:1}));olho(l,s*.080,.140,.090,.030,'#ffd23a','#1a0f08',s*.35,1);
     if(!lg){for(let i=0;i<7;i++){const z=.10+i*.036,x=.082-.0045*i;l.em(s*x,-.030,z,q=>q.torno([[.001,-.036],[.010,0]],4,'#fffbe6'));if(i%2)l.em(s*x*.9,-.058,z+.018,q=>q.torno([[.009,0],[.001,.030]],4,'#fffbe6'))}l.em(s*.026,.022,.345,q=>q.bola(.016,.012,.016,P2,{det:0}));mecha(l,[[s*.03,.185,.085,.010,.010],[s*.075,.198,.075,.016,.012],[s*.125,.165,.045,.003,.003]],[0,1,.4],'#1d4426');l.tubo([[s*.125,.02,-.01,.006],[s*.135,-.05,0,.006]],4,D)&&l.em(s*.135,-.075,0,q=>q.bola(.022,.022,.022,'#ff5a7a',{det:0}))}}
    // cabelo de lodo comprido
    if(lg)l.em(0,.05,-.08,q=>q.bola(.15,.17,.11,H[0],{det:1}));else for(let i=0;i<17;i++){const a=mix(-2.25,2.25,i/16),s=-Math.sin(a),c=Math.cos(a),x=s*.115,z=-.045-Math.max(0,c)*.085,k=.34+.10*hs(i,3);mecha(l,[[x*.35,.155,-.01,.028,.02],[x*1.0,.125,z+.01,.036,.026],[x*1.35,-.02,z-.03,.040,.028],[x*1.5,-k*.6,z-.035+.02*(i%2),.034,.024],[x*1.35,-k,z-.02,.004,.004]],[s,.25,-Math.max(.2,c)],H[i%3])}
    if(!lg)for(const [x,c] of[[-.07,'#ff8a3a'],[.0,'#ffd23f'],[.07,'#ff5a7a']])l.em(x,.17,.0,q=>q.torno([[.03,0],[.034,.014],[.012,.022]],6,c),.5)});
  pc(OS.palp,l=>{for(const s of[1,-1])l.em(s*.080,.142,.108,q=>q.placa(roda(.036,8),.012,P2),0,s*.35)});
  for(const [b,a,h,s] of[[OS.bE,OS.aE,OS.mE,1],[OS.bD,OS.aD,OS.mD,-1]]){pc(b,l=>{l.torno([[.075,-.27],[.085,-.18],[.09,-.05],[.105,.01],[.07,.06]],lg?6:9,(j,i)=>(i+j)%2?R:R2)});
   pc(a,l=>{l.torno([[.036,-.26],[.048,-.18],[.054,-.05],[.05,.03]],lg?5:8,(j,i)=>(i+j)%2?P:P2);l.torno([[.115,-.10],[.118,-.085],[.07,.02]],lg?6:10,(j)=>j?R:D,{tampa:false});if(!lg)l.torno([[.044,-.225],[.05,-.215],[.05,-.20],[.044,-.19]],8,D)});
   pc(h,l=>{l.em(0,.04,0,q=>q.bola(.040,.050,.026,P,{det:1}));[-.030,-.010,.010,.030].forEach((x,i)=>{const X=x*s;l.tubo([[x,.07,0,.012],[x*1.3,.115,.012,.011],[x*1.4,.145,.035,.009]],4,P2).tubo([[x*1.4,.145,.035,.009],[x*1.4,.175,.055,.001]],4,'#7a2f8f');/* anel e dedo que brilham: anelar da mão esquerda */if(s>0&&i===2)l.em(x*1.3,.115,.012,q=>q.torno([[.016,-.010],[.019,0],[.016,.010]],7,luz)).tubo([[x*1.3,.12,.013,.013],[x*1.4,.147,.036,.011],[x*1.4,.18,.058,.001]],5,luz)});l.tubo([[s*.034,.03,.01,.012],[s*.062,.06,.03,.009],[s*.066,.085,.05,.001]],4,P2)})}
  for(const [c,k,p] of[[OS.cE,OS.kE,OS.pE],[OS.cD,OS.kD,OS.pD]]){pc(c,l=>membro(l,[[.02,.10],[-.2,.092],[-.44,.066]],R2,lg?5:8));pc(k,l=>membro(l,[[.02,.068],[-.13,.072],[-.36,.048],[-.42,.048]],(j,i)=>(i+j)%2?P:P2,lg?5:8));
   pc(p,l=>{tora(l,[[-.07,-.03,.035,.035],[.0,-.015,.05,.05],[.10,-.035,.062,.032],[.16,-.045,.056,.020]],lg?5:8,P);if(!lg)for(const x of[-.04,0,.04])l.tubo([[x,-.045,.15,.014],[x*1.15,-.05,.20,.010],[x*1.15,-.063,.235,.001]],4,'#7a2f8f')})}
  // rabo em quatro gomos (ossos soltos)
  RABO.forEach((b,i)=>pc(b,l=>{const r=[.135,.105,.075,.045][i],r2=[.105,.075,.045,.008][i],n=lg?5:9;l.torno([[r2,-RL.cuca[i]-.02],[r,.02]],n,(j,k)=>(k+i)%2?P:P2);if(!lg)for(let j=0;j<3;j++)l.em(0,-RL.cuca[i]*(j+.5)/3,-mix(r,r2,(j+.5)/3)*.95,q=>q.torno([[.035-.006*i,0],[.001,.07-.012*i]],4,'#2f5a33',{ex:.6}),-Math.PI/2)}));
  return junta(L,REP)},
 lobisomem:lg=>{const L=[],F=['#5f5a58','#716a66','#4e4a4a','#857c74'],C='#b8ab98',J='#4a3a2c',pc=(b,f,w)=>{const l=new LP(b*7+13);l.varia(.05);f(l);const g=l.malha({ao:.4,aoT:.025});if(w)pesa(g,w);L.push([g,w?0:b])};
  pc(0,l=>{l.torno([[.15,.80],[.185,.88],[.175,.99],[.17,1.08],[.21,1.18],[.265,1.30],[.27,1.40],[.21,1.49],[.12,1.56]],lg?7:12,(j,i)=>i<2||i>9&&!lg?C:F[(i+j)%4],{ez:.80,a0:0});
    if(!lg){pelo(l,[[.25,1.47],[.28,1.38],[.265,1.27],[.215,1.16],[.18,1.05]],12,F,{L:.15,w:.065,ez:.84,pula:(a,y)=>Math.abs(a)<.5&&y<1.4});pelo(l,[[.20,1.40],[.21,1.32],[.19,1.24],[.165,1.15]],14,[C,'#cabda8','#a89a86'],{L:.10,w:.045,ez:.96,pula:a=>Math.abs(a)>.5});
     l.torno([[.185,.80],[.195,.86],[.185,.93]],12,'#2f241b',{ez:.86,tampa:false});l.em(0,.865,.165,q=>q.caixa(.06,.045,.02,'#b8a468'));
     // cicatriz e placa dos Primeiros no peito
     l.em(.09,1.345,.222,q=>q.torno([[.045,0],[.045,.016],[.03,.022]],6,PRIM.p,{topo:luz}),Math.PI/2-.1)}
    l.torno([[.19,.72],[.20,.80],[.185,.90]],lg?7:12,J,{ez:.86})},peso);
  pc(OS.pesc,l=>{l.torno([[.15,-.05],[.13,.08],[.11,.19]],lg?6:9,F[0]);if(!lg)pelo(l,[[.13,.17],[.15,.07]],10,F,{L:.17,w:.07,abre:.9})});
  pc(OS.cab,l=>{tora(l,[[-.12,.035,.06,.065],[-.07,.045,.108,.105],[.01,.040,.115,.108],[.07,.015,.092,.085],[.12,-.015,.062,.055],[.20,-.030,.050,.042],[.255,-.030,.040,.034],[.275,-.028,.024,.022]],lg?6:10,(j,i,s)=>s<-.2?C:s>.6?F[2]:F[(i+j)%4],{q:2.2});tora(l,[[.02,-.070,.070,.030],[.12,-.085,.048,.024],[.21,-.085,.036,.018],[.235,-.082,.02,.012]],lg?5:8,(j,i,s)=>s>.2?'#8a2f34':C,{q:2.2});l.em(0,.0,.272,q=>q.bola(.024,.019,.018,'#17110f',{det:lg?0:1}));
    for(const s of[1,-1]){olho(l,s*.052,.058,.088,.024,'#ffb52a','#140b06',s*.42);mecha(l,[[s*.06,.11,-.02,.032,.018],[s*.095,.19,-.03,.040,.018],[s*.115,.27,-.035,.003,.003]],[0,.1,1],(j,i)=>i>1?'#c98f86':F[2]);
     if(!lg){mecha(l,[[s*.018,.082,.105,.010,.010],[s*.055,.098,.098,.016,.013],[s*.10,.108,.060,.003,.003]],[0,1,.4],F[2]);l.em(s*.038,-.055,.232,q=>q.torno([[.001,-.050],[.011,0]],4,'#fffbe6'));for(let i=0;i<4;i++)l.em(s*.046,-.055,.20-i*.026,q=>q.torno([[.001,-.024],[.008,0]],4,'#fffbe6'));l.em(s*.034,-.078,.215,q=>q.torno([[.009,0],[.001,.040]],4,'#fffbe6'));for(let i=0;i<4;i++)mecha(l,[[s*.095,.04-i*.028,.02,.024,.016],[s*.145,.0-i*.035,-.03,.028,.018],[s*.175,-.06-i*.035,-.06,.003,.003]],[s,.2,.3],F[(i+1)%4])}}
    if(!lg)pelo(l,[[.10,.13],[.115,.06],[.115,-.02]],8,F,{L:.17,w:.055,ez:1.1,pula:a=>Math.abs(a)<1.4});l.tubo([[0,-.066,.10,.018],[0,-.072,.19,.020],[0,-.086,.25,.014],[0,-.11,.265,.003]],5,'#e0707a')});
  pc(OS.palp,l=>{for(const s of[1,-1])l.em(s*.052,.06,.104,q=>q.placa(roda(.030,8),.012,F[2]),0,s*.42)});
  for(const [b,a,h,s] of[[OS.bE,OS.aE,OS.mE,1],[OS.bD,OS.aD,OS.mD,-1]]){pc(b,l=>{membro(l,[[.06,.07],[0,.098],[-.12,.088],[-.29,.062]],(j,i)=>F[(i+j)%4],lg?5:9);if(!lg)pelo(l,[[.09,.03],[.086,-.10]],7,F,{L:.12,w:.05,ez:1})});
   pc(a,l=>{membro(l,[[.02,.064],[-.09,.076],[-.20,.055],[-.26,.046]],(j,i)=>F[(i+j)%4],lg?5:8);if(!lg)pelo(l,[[.07,-.02],[.072,-.12]],7,F,{L:.13,w:.045,ez:1});if(s<0)l.torno([[.056,-.235],[.062,-.21],[.056,-.185]],8,'#8a939a')});
   pc(h,l=>{l.em(0,.04,0,q=>q.bola(.050,.058,.034,F[2],{det:1}));for(const x of[-.036,-.012,.012,.036]){l.tubo([[x,.075,0,.015],[x*1.3,.125,.015,.014],[x*1.4,.155,.04,.011]],5,F[2]);l.tubo([[x*1.4,.155,.04,.011],[x*1.45,.20,.06,.007],[x*1.45,.225,.095,.001]],4,'#1f1a18')}l.tubo([[s*.045,.03,.015,.015],[s*.08,.065,.04,.010],[s*.08,.09,.07,.001]],4,'#1f1a18')})}
  for(const [c,k,p] of[[OS.cE,OS.kE,OS.pE],[OS.cD,OS.kD,OS.pD]]){pc(c,l=>{membro(l,[[.03,.11],[-.10,.118],[-.30,.096],[-.44,.082]],(j,i)=>tom(J,[1,1.12,.9][(i+j)%3]),lg?5:9)});
   pc(k,l=>{l.torno([[.085,-.17],[.092,-.08],[.082,.03]],lg?5:8,J);if(!lg)for(let i=0;i<8;i++){const a=i/8*T2;l.t([Math.sin(a)*.086,-.165,Math.cos(a)*.086],[Math.sin(a+.7)*.086,-.165,Math.cos(a+.7)*.086],[Math.sin(a+.35)*.09,-.25-hs(i,3)*.05,Math.cos(a+.35)*.09],tom(J,i%2?1.1:.9))}membro(l,[[-.10,.07],[-.24,.062],[-.36,.045],[-.43,.05]],(j,i)=>F[(i+j)%4],lg?5:8);if(!lg)pelo(l,[[.07,-.22]],7,F,{L:.13,w:.045,ez:1})});
   pc(p,l=>{tora(l,[[-.07,-.03,.035,.035],[.0,-.01,.052,.055],[.10,-.030,.062,.036],[.17,-.045,.056,.022]],lg?5:8,F[2]);if(!lg)for(const x of[-.04,-.013,.013,.04])l.tubo([[x,-.045,.16,.014],[x*1.15,-.05,.21,.010],[x*1.15,-.063,.25,.001]],4,'#1f1a18')})}
  RABO.forEach((b,i)=>pc(b,l=>{const r=[.055,.085,.095,.080][i],r2=[.085,.095,.080,.01][i];l.torno([[r2,-RL.lobisomem[i]-.02],[r,.02]],lg?5:8,(j,k)=>F[(k+i)%4]);if(!lg)pelo(l,[[r*1.02,-.02],[(r+r2)/2*1.05,-RL.lobisomem[i]*.5]],7,F,{L:.15,w:.05,ez:1})}));
  return junta(L,REP)}};
 const RABO=[OS.ptE,OS.ptD,OS.solto,OS.dedos],RL={cuca:[.26,.26,.26,.28],lobisomem:[.19,.21,.21,.19]};
 const KB={mapinguari:1.34,lobisomem:1.20,cuca:1.06};
 const GEO={},geo=id=>GEO[id]||(GEO[id]=duplo(G[id](0),G[id](1)));
 class CorpoCriatura extends Corpo{
  remonta(){this.malha.geometry=geo(this.o.criatura);this.temRabo=this.temPonta=0;if(RL[this.o.criatura]&&!this.rb){this.rb=RABO.map(()=>({p:V(),v:V()}));this.rbY=0;this.rbG=0}}
  update(J,dt,look){const o=this.o,id=o.criatura,al=o.alt||1;
   // braços mais compridos que os de gente
   const kb=KB[id]||1.06;for(const [a,b,c,d] of[[4,6,8,10],[5,7,9,11]]){const A=J[a],B=J[b],C=J[c],D=J[d],S=CorpoCriatura.t;S[0].subVectors(B,A).multiplyScalar(kb-1);S[1].subVectors(C,B).multiplyScalar(kb-1).add(S[0]);B.add(S[0]);C.add(S[1]);D.add(S[1]);for(const q of[B,C,D])if(q.y<this.y0+.06)q.y=this.y0+.06}
   super.update(J,dt,look);const O=this.oss;
   if(this.rb){const by=Corpo.S.by,bz=Corpo.S.bz,bx=Corpo.S.bx,S=CorpoCriatura.t,p=S[2],y=S[3],x=S[4],z=S[5],h=Math.min(dt,.033),L=RL[id];p.copy(J[0]).addScaledVector(bz,-.10*al).addScaledVector(by,.02);const g=this.rabada||0; // rabada: o rabo estica e segue o giro do corpo
    for(let i=0;i<4;i++){const b=this.rb[i],l=L[i]*al*(1+.35*g);if(!b.on||b.p.distanceToSquared(p)>4){b.on=1;b.p.copy(p).addScaledVector(bz,-l*.7).addScaledVector(by,-l*.7);b.v.copy(b.p)}
     y.subVectors(b.p,b.v).multiplyScalar(.90);b.v.copy(b.p);b.p.add(y);b.p.y-=(9.8-7*g)*h*h*(id==='cuca'?1.2:.8);b.p.addScaledVector(bz,-(.55-.10*i+g*1.6)*h*al*1.5).addScaledVector(bx,Math.sin(performance.now()/380-i*.8)*h*.30*al);y.subVectors(b.p,p);const m=y.length()||1e-4;b.p.copy(p).addScaledVector(y,l/m);if(b.p.y<this.y0+.07)b.p.y=this.y0+.07;
     y.subVectors(p,b.p).normalize();x.copy(bx).addScaledVector(y,-bx.dot(y)).normalize();z.crossVectors(x,y);O.poe(RABO[i],x,y,z,p,al*1.15,al*(1+.35*g),al*1.15);p.copy(b.p)}O.sujo()}}
 }
 CorpoCriatura.t=Array.from({length:6},()=>V());
 const V0={mapinguari:{alt:1.62,bulk:1.18},cuca:{alt:1.36,bulk:1.08},lobisomem:{alt:1.42,bulk:1.06}};
 return{Corpo:CorpoCriatura,geo,G,V0,RL,KB,olho,visual:id=>({...visual({}),criatura:id,arma:'punhos',semFaixaPunho:1,...V0[id]})}})();
