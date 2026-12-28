// Os três guardiões novos: Ipupiara (fundo do mar), Bradador (campo) e Baitatá (cobra de fogo das praias). Modelos, animações, golpes e cérebros
Object.assign(MITOS,{
 ipupiara:{nome:'Ipupiara, o Senhor do Fundo',hp:800,forca:14,vel:1.0,rel:{nome:'Escama do Ipupiara',cor:'#4fc3dc',desc:'Uma escama fria, com o barulho do mar dentro.'}},
 bradador:{nome:'Bradador, o Grito do Campo',hp:740,forca:14,vel:1.08,rel:{nome:'Eco do Bradador',cor:'#e8e0c8',desc:'Uma cabaça lacrada. Se encostar no ouvido, ela grita baixinho.'}},
 baitata:{nome:'Baitatá, o Boitatá das Praias',hp:820,forca:15,vel:1.05,rel:{nome:'Brasa do Baitatá',cor:'#ff8a2a',desc:'Um olho de fogo que não queima quem respeita o mar.'}}});
// quem é quem: aparece ao lado do rosto quando a câmera chega perto
const FICHA={
 mapinguari:['Mapinguari','O Guardião da Mata','Um olho só e uma boca na barriga. Já foi pajé, e pisa ao contrário para ninguém achar sua casa.'],
 cuca:['Cuca','A Senhora do Brejo','Cozinha sonhos ruins desde antes de existir panela. Some na fumaça e joga poção.'],
 lobisomem:['Lobisomem','O Uivo do Cerrado','De dia, Sebastião, que conserta rádio. De noite, dentes, garras e uma rabada que derruba boi.'],
 ipupiara:['Ipupiara','O Senhor do Fundo','Metade homem, metade peixe, inteiro fome. Puxa quem nada sozinho para o fundo do mar.'],
 bradador:['Bradador','O Grito do Campo','Nem a terra quis guardar este corpo. Toda sexta ele atravessa o campo gritando.'],
 baitata:['Baitatá','O Boitatá das Praias','Cobra de fogo que comeu a luz de mil olhos. Queima quem suja a areia.'],
 mata:['Zé Arapuca','Caçador-Mor','Vende bicho por quilo e diz que é amor pela natureza. Dorme abraçado na borduna.'],
 sertao:['Coronel Bigodão','Dono de tudo que a vista alcança','Cobra pedágio até de tatu. O bigode tem seguro.'],
 planicie:['Seu Tonho Furioso','O Terror da Colheita','Nasceu com raiva e piorou. Transformou o abacaxi em arma e a feira em guerra.'],
 praia:['Mister Protetor Solar','Dono da Faixa de Areia','Aluga sombra por minuto. Nunca viu lixeira na vida.'],
 pinheiros:['Charqueiro-Mor','O Gancho do Pantanal','Seca tudo ao sol: carne, roupa e esperança. O gancho puxa quem foge.'],
 recife:['Capitão Arrastão','Rei da Pesca Ilegal','Sua rede leva peixe, coral, bote e até âncora. Só não levou um banho.']};
{const {mecha,tora,roda,pesa}=PZ,T2=Math.PI*2,luz=PRIM.luz;
 const peso=(x,y)=>y>1.11?[OS.abd,OS.peito,smooth((y-1.11)/.18)]:[OS.bacia,OS.abd,smooth((y-.86)/.12)];
 const olho=Criaturas.olho,membro=(l,pf,c,n=8,ez=1)=>l.torno(pf.map(([y,r])=>[r,y]).reverse(),n,c,{ez}),RB=[OS.ptE,OS.ptD,OS.solto,OS.dedos];
 const base=(L,sd,va=.04)=>(b,f,w)=>{const l=new LP(b*7+sd);l.varia(va);f(l);const g=l.malha({ao:.4,aoT:.025});if(w)pesa(g,w);L.push([g,w?0:b])};
 const nad=(l,P,c,c2)=>{for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[d,e]=P[i+1];l.q([a,d,e,b],i%2?c:c2).q([b,e,d,a],i%2?c2:c)}}; // barbatana: tiras entre raiz e ponta, dos dois lados
 Object.assign(Criaturas.G,{
 ipupiara:lg=>{const L=[],A='#1f7f8c',A2='#17646f',B='#cfe8c8',F='#ff8a5a',F2='#ffb27a',pc=base(L,21),esc=(j,i,s)=>(i+j)%3?A:(j%2?A2:'#2a94a0');
  pc(0,l=>{l.torno([[.16,.76],[.215,.84],[.225,.96],[.215,1.08],[.25,1.20],[.305,1.32],[.31,1.41],[.24,1.50],[.13,1.57]],lg?7:16,(j,i)=>i>9&&i<15&&!lg?(j%2?B:'#b8d8b4'):esc(j,i),{ez:.80});
    if(!lg){for(let j=0;j<5;j++)for(let i=0;i<11;i++){const a=Math.PI*.42+i/10*Math.PI*1.16+(j%2)*.13,y=1.42-j*.10,r=.27-.02*j;const s=Math.sin(a),c=Math.cos(a);mecha(l,[[s*r*1.0,y+.03,c*r*.84,.040,.012],[s*r*1.06,y-.03,c*r*.88,.044,.018],[s*r*1.08,y-.09,c*r*.90,.006,.006]],[s,.3,c],j%2?A2:'#2a94a0')}
     for(const s of[1,-1])for(let i=0;i<3;i++)l.em(s*.235,1.40-i*.045,.09-i*.012,q=>q.placa([[-.05,-.010],[.05,-.010],[.05,.010],[-.05,.010]],.012,'#7a1f2c'),0,s*1.2);
     l.em(0,1.30,-.255,q=>{q.placa([[-.09,-.11],[.09,-.11],[.11,.03],[.06,.13],[-.06,.13],[-.11,.03]],.05,PRIM.p,{ch:.015}).em(0,0,-.03,e=>e.caixa(.03,.13,.012,luz))});for(const [x,y,z] of[[.15,.93,.16],[-.18,1.02,.10],[.22,1.24,.06]])l.em(x,y,z,q=>q.torno([[.035,0],[.026,.03],[.012,.034]],7,'#d8d0c0'),.9)}
    nad(l,[1.52,1.40,1.26,1.10,.95].map((y,i)=>[[0,y,-.20-.02*i%2],[0,y+.05,-.20-[.10,.26,.30,.22,.05][i]]]),F,F2)},peso);
  pc(OS.pesc,l=>l.torno([[.16,-.05],[.13,.08],[.13,.19]],lg?6:11,(j,i)=>esc(j,i)));
  pc(OS.cab,l=>{tora(l,[[-.13,.03,.07,.08],[-.08,.04,.125,.125],[.0,.035,.135,.125],[.08,.01,.115,.095],[.15,-.015,.088,.062],[.19,-.025,.05,.035]],lg?6:12,(j,i,s)=>s<-.35?B:esc(j,i),{q:2.2});tora(l,[[-.04,-.080,.115,.040],[.08,-.105,.105,.040],[.17,-.105,.080,.032],[.205,-.095,.04,.018]],lg?5:10,(j,i,s)=>s>.3?'#8a2f3c':B,{q:2.3});
    for(const s of[1,-1]){olho(l,s*.088,.060,.095,.040,'#ffe14a','#101820',s*.62);if(!lg){for(let i=0;i<6;i++){const u=i/5,x=.092-.035*u,z=.075+.105*u;l.em(s*x,-.045,z,q=>q.torno([[.001,-.050],[.011,0]],5,'#fffbe6'));l.em(s*x*.92,-.085,z+.01,q=>q.torno([[.010,0],[.001,.042]],5,'#fffbe6'))}
      /* bigodes de peixe */l.tubo([[s*.06,-.03,.17,.012],[s*.14,-.08,.20,.010],[s*.19,-.20,.16,.007],[s*.17,-.32,.14,.002]],5,'#e8c89a').tubo([[s*.04,-.12,.18,.009],[s*.07,-.20,.20,.006],[s*.06,-.28,.18,.002]],5,'#e8c89a')}
     nad(l,[[.10,.10],[.02,.16],[-.06,.15],[-.13,.08]].map(([y,k],i)=>[[s*.115,y,-.03],[s*(.13+k),y+.05,-.10]]),F,F2)}
    nad(l,[[.10,.10],[.05,.19],[-.03,.22],[-.10,.17],[-.15,.06]].map(([z,k])=>[[0,.13-Math.abs(z)*.25,z],[0,.15+k,z-.06]]),F,F2);
    /* isca de luz */if(!lg)l.tubo([[0,.14,.08,.012],[0,.30,.16,.009],[0,.33,.27,.006]],5,A2).em(0,.31,.29,q=>q.bola(.030,.034,.030,'#fff6a8',{det:1}))});
  pc(OS.palp,l=>{for(const s of[1,-1])l.em(s*.088,.062,.118,q=>q.placa(roda(.046,9),.012,A2),0,s*.62)});
  for(const [b,a,h,s] of[[OS.bE,OS.aE,OS.mE,1],[OS.bD,OS.aD,OS.mD,-1]]){pc(b,l=>{membro(l,[[.06,.08],[0,.112],[-.12,.098],[-.29,.068]],esc,lg?5:11)});
   pc(a,l=>{membro(l,[[.02,.072],[-.09,.090],[-.20,.066],[-.27,.050]],esc,lg?5:10);nad(l,[[.0,.03],[-.08,.15],[-.17,.17],[-.25,.05]].map(([y,k])=>[[s*.05,y,-.03],[s*(.06+k*.5),y-.03,-.04-k]]),F,F2);l.torno([[.060,-.245],[.070,-.22],[.062,-.195]],10,PRIM.p)});
   pc(h,l=>{l.em(0,.04,0,q=>q.bola(.056,.062,.036,A2,{det:1}));const D=[-.052,-.018,.018,.052];for(const x of D){l.tubo([[x,.075,0,.015],[x*1.6,.14,.015,.012],[x*1.9,.20,.03,.008]],6,A);l.tubo([[x*1.9,.20,.03,.009],[x*2.0,.25,.06,.001]],5,'#f4e8c0')}nad(l,D.map(x=>[[x,.075,0],[x*1.75,.175,.02]]),F2,F);l.tubo([[s*.05,.03,.015,.015],[s*.09,.065,.04,.009],[s*.10,.10,.06,.001]],5,A)})}
  for(const [c,k,p] of[[OS.cE,OS.kE,OS.pE],[OS.cD,OS.kD,OS.pD]]){pc(c,l=>membro(l,[[.04,.13],[-.08,.138],[-.26,.108],[-.44,.080]],esc,lg?5:11));pc(k,l=>{membro(l,[[.03,.082],[-.13,.096],[-.32,.060],[-.42,.055]],esc,lg?5:10);nad(l,[[-.05,.02],[-.16,.12],[-.28,.12],[-.38,.02]].map(([y,e])=>[[0,y,-.07],[0,y-.04,-.08-e]]),F,F2)});
   pc(p,l=>{l.em(0,-.02,.0,q=>q.bola(.055,.045,.075,A2,{det:1}));const D=[-.09,-.045,0,.045,.09];for(const x of D)l.tubo([[x*.4,-.03,.03,.018],[x*1.2,-.045,.16,.012],[x*1.7,-.055,.27,.004]],5,A);nad(l,D.map(x=>[[x*.4,-.032,.04],[x*1.6,-.055,.255]]),F,F2)})}
  RB.forEach((b,i)=>pc(b,l=>{const r=[.15,.115,.080,.045][i],r2=[.115,.080,.045,.03][i],n=lg?5:10;l.torno([[r2,-.26],[r,.02]],n,(j,k)=>esc(i,k),{ez:.85});if(i===3)nad(l,[[-.34,-.02],[-.20,-.20],[0,-.10],[.20,-.20],[.34,-.02]].map(([x,y])=>[[x*.12,-.18,0],[x,-.36+y,-.04]]),F,F2);else nad(l,[[-.02,.10],[-.13,.16],[-.24,.09]].map(([y,k])=>[[0,y,-r*.8],[0,y-.03,-r*.8-k]]),F,F2)}));
  return junta(L,REP)},
 bradador:lg=>{const L=[],C=['#b8a27c','#a08a66','#c9b58e'],O='#e4d8b8',T='#6b6250',T2c='#585040',pc=base(L,33,.05),cc=(j,i)=>C[(i+j)%3];
  pc(0,l=>{l.torno([[.10,.78],[.15,.84],[.115,.95],[.10,1.05],[.135,1.17],[.20,1.30],[.205,1.40],[.16,1.48],[.08,1.55]],lg?6:13,cc,{ez:.70});
    if(!lg){for(let j=0;j<5;j++)for(const s of[1,-1])l.tubo([[0,1.42-j*.062,.150,.012],[s*.10,1.43-j*.062,.140,.016],[s*.185,1.40-j*.065,.03,.014],[s*.13,1.42-j*.06,-.11,.010]],6,O);l.tubo([[0,1.47,.13,.018],[0,1.16,.12,.013]],6,O);
     // buraco que brilha no peito
     l.em(0,1.12,.085,q=>q.bola(.055,.07,.03,'#ffd98a',{det:1}));for(const [x,y] of[[.08,1.05],[-.09,1.0],[.05,.93]])l.em(x,y,.10,q=>q.bola(.03,.025,.02,'#6a7a48',{det:0}));
     // placa dos Primeiros nas costas
     l.em(0,1.34,-.145,q=>q.placa([[-.06,-.10],[.06,-.10],[.08,.05],[-.08,.05]],.04,PRIM.p,{ch:.01}).em(0,-.02,-.025,e=>e.caixa(.022,.10,.01,luz)))}
    // mortalha rasgada
    l.torno([[.255,.50],[.215,.70],[.185,.86],[.165,.92]],lg?7:15,(j,i)=>i%3?T:T2c,{ez:.80,tampa:false});l.torno([[.165,.92],[.185,.86],[.215,.70],[.255,.50]].map(([r,y])=>[r-.012,y]).reverse(),lg?7:15,T2c,{ez:.80,tampa:false});if(!lg)for(let i=0;i<15;i++){const a=i/15*T2,b=(i+.95)/15*T2,k=.16+hs(i,3)*.22,P=(t,y,r)=>[Math.sin(t)*r,y,Math.cos(t)*r*.8];l.t(P(a,.51,.255),P((a+b)/2,.51-k,.275),P(b,.51,.255),i%3?T:T2c).t(P(b,.51,.255),P((a+b)/2,.51-k,.275),P(a,.51,.255),T2c)}
    l.torno([[.215,1.30],[.225,1.42],[.15,1.52]],lg?7:15,(j,i)=>(i+j)%3?T:T2c,{ez:.78,tampa:false});if(!lg)for(let i=0;i<13;i++){const a=i/13*T2;mecha(l,[[Math.sin(a)*.205,1.36,Math.cos(a)*.16,.05,.02],[Math.sin(a)*.235,1.24,Math.cos(a)*.185,.045,.02],[Math.sin(a)*.235,1.13-hs(i,5)*.14,Math.cos(a)*.19,.004,.004]],[Math.sin(a),.1,Math.cos(a)],i%2?T:T2c)}},(x,y)=>y<.80?[OS.bacia,OS.bacia,0]:peso(x,y));
  pc(OS.pesc,l=>{l.torno([[.055,-.04],[.045,.08],[.055,.20]],lg?5:9,cc);if(!lg)for(let i=0;i<4;i++)l.em(0,i*.045,-.045,q=>q.bola(.018,.016,.018,O,{det:0}))});
  pc(OS.cab,l=>{// crânio comprido, com a boca aberta demais
    l.em(0,.055,-.015,q=>q.bola(.108,.125,.125,cc,{det:lg?1:2,amassa:.03}));for(const s of[1,-1]){l.em(s*.046,.035,.095,q=>q.bola(.036,.042,.026,'#1a120e',{det:1}));l.em(s*.046,.035,.118,q=>q.bola(.013,.013,.008,'#ffcf5a',{det:0}));if(!lg)mecha(l,[[s*.015,.085,.108,.010,.010],[s*.05,.092,.104,.018,.014],[s*.095,.065,.065,.004,.004]],[0,1,.6],C[1])}
    l.em(0,-.004,.118,q=>q.t([-.014,-.02,0],[.014,-.02,0],[0,.018,.004],'#1a120e'));
    l.em(0,-.115,.062,q=>{q.bola(.060,.082,.040,'#2a1012',{det:lg?0:1});if(!lg)for(let i=0;i<6;i++){const x=(i-2.5)*.018;q.em(x,.075-Math.abs(x)*.5,.030,e=>e.torno([[.001,-.030],[.008,0]],5,O));q.em(x,-.078+Math.abs(x)*.5,.028,e=>e.torno([[.008,0],[.001,.028]],5,O))}});l.tubo([[-.085,-.02,.02,.018],[-.075,-.14,.045,.018],[0,-.205,.075,.022],[.075,-.14,.045,.018],[.085,-.02,.02,.018]],lg?4:7,C[1]);
    if(!lg)for(let i=0;i<14;i++){const a=mix(-2.4,2.4,i/13),s=-Math.sin(a),c=Math.cos(a),k=.30+.22*hs(i,3);mecha(l,[[s*.06,.165,-.03-c*.03,.014,.012],[s*.125,.10,-.05-Math.max(0,c)*.08,.018,.012],[s*.15,-.08,-.07-Math.max(0,c)*.08,.016,.010],[s*.17,-k,-.06,.002,.002]],[s,.2,-Math.max(.2,c)],i%2?'#d8d0b8':'#b8ae90')}});
  for(const [b,a,h,s] of[[OS.bE,OS.aE,OS.mE,1],[OS.bD,OS.aD,OS.mD,-1]]){pc(b,l=>{membro(l,[[.05,.05],[0,.066],[-.10,.050],[-.22,.038],[-.29,.046]],cc,lg?5:9);if(!lg)mecha(l,[[s*.05,.03,0,.05,.04],[s*.07,-.10,0,.05,.03],[s*.06,-.24,0,.003,.003]],[s,.1,.2],T)});
   pc(a,l=>{membro(l,[[.02,.044],[-.08,.046],[-.20,.030],[-.27,.032]],cc,lg?5:9);if(!lg)l.tubo([[s*.02,-.02,.035,.010],[s*.015,-.24,.028,.008]],5,O)});
   pc(h,l=>{l.em(0,.04,0,q=>q.bola(.036,.048,.022,C[1],{det:1}));for(const x of[-.030,-.010,.010,.030]){l.tubo([[x,.07,0,.010],[x*1.5,.135,.010,.009],[x*1.7,.19,.035,.007]],6,C[0]);l.tubo([[x*1.7,.19,.035,.008],[x*1.8,.25,.085,.001]],5,'#3a3026')}l.tubo([[s*.03,.03,.01,.010],[s*.06,.07,.03,.008],[s*.07,.12,.06,.001]],5,'#3a3026')})}
  for(const [c,k,p] of[[OS.cE,OS.kE,OS.pE],[OS.cD,OS.kD,OS.pD]]){pc(c,l=>membro(l,[[.02,.066],[-.12,.062],[-.30,.044],[-.44,.052]],cc,lg?5:9));pc(k,l=>{membro(l,[[.03,.052],[-.12,.050],[-.32,.032],[-.42,.036]],cc,lg?5:9);if(!lg)l.tubo([[0,-.02,.048,.010],[0,-.36,.034,.008]],5,O)});
   pc(p,l=>{tora(l,[[-.07,-.03,.028,.030],[.0,-.018,.036,.040],[.09,-.036,.044,.022],[.14,-.045,.040,.014]],lg?5:9,C[1]);if(!lg)for(const x of[-.03,-.01,.01,.03])l.tubo([[x,-.045,.13,.011],[x*1.2,-.052,.19,.001]],5,'#3a3026')})}
  return junta(L,REP)},
 // cobra: a cabeça e vinte gomos. Cada gomo aponta para +y (rumo à cabeça)
 baitata:lg=>{const L=[],C=['#e8451f','#ff7a24','#c22f1a'],B='#ffd25a',Fg=['#ffb52a','#ffe27a','#ff7a24'],N=Cobra.CH.length;
  Cobra.CH.forEach((b,i)=>{const l=new LP(i*7+41);l.varia(.05);if(!i){// cabeça: focinho para +z
    tora(l,[[-.30,.02,.18,.17],[-.18,.06,.29,.24],[.0,.07,.33,.25],[.16,.03,.29,.20],[.34,-.02,.22,.14],[.50,-.05,.15,.10],[.56,-.06,.08,.05]],lg?7:14,(j,i,s)=>s<-.4?B:(i+j)%3?C[1]:C[0],{q:2.2});tora(l,[[-.10,-.17,.25,.06],[.16,-.20,.23,.06],[.36,-.19,.17,.05],[.48,-.17,.09,.03]],lg?6:12,(j,i,s)=>s>.2?'#7a1f1a':B,{q:2.2});
    for(const s of[1,-1]){Criaturas.olho(l,s*.225,.16,.20,.095,'#fff27a','#2a0d06',s*.62,1);if(!lg){for(const [x,z,k] of[[.15,.42,.15],[.10,.48,.11],[.19,.30,.09]]){l.em(s*x,-.11,z,q=>q.torno([[.001,-k],[.022,0]],6,'#fffbe6'))}l.em(s*.05,.02,.545,q=>q.bola(.022,.018,.018,'#3a120a',{det:0}));mecha(l,[[s*.06,.27,.18,.03,.03],[s*.20,.30,.14,.05,.035],[s*.36,.24,.02,.005,.005]],[0,1,.3],C[2])}
     // juba de chamas
     for(let j=0;j<(lg?3:7);j++){const a=.15+j*.36,x=s*Math.sin(a)*.30,y=Math.cos(a)*.26+.04;l.torno&&mecha(l,[[x*.9,y*.9,-.12,.05,.05],[x*1.5,y*1.45+.03,-.30,.06,.04],[x*1.75,y*1.8+.10,-.55-.1*(j%2),.004,.004]],[x,y,.4],Fg[j%3])}}
    if(!lg)l.tubo([[0,-.12,.40,.026],[0,-.13,.62,.018]],6,'#ff4a5a').tubo([[0,-.13,.62,.014],[.05,-.12,.76,.002]],5,'#ff4a5a').tubo([[0,-.13,.62,.014],[-.05,-.12,.76,.002]],5,'#ff4a5a');
    l.em(0,.24,.04,q=>q.torno([[.06,0],[.07,.03],[.03,.06]],6,PRIM.p,{topo:luz}))}
   else{const r=Cobra.raio(i),r2=Cobra.raio(i+1),h=Cobra.S,n=lg?6:13;l.torno([[r2*1.0,-h*.62],[r2*1.05,-h*.40],[(r+r2)/2*1.06,-h*.05],[r*1.04,h*.22]],n,(j,k)=>{const u=((k+.5)/n+.0)%1,v=Math.abs(u-.75);return v<.13?(j%2?B:'#ffc040'):(k+j+i)%4===0?C[2]:i%4===0?'#7a1c16':(k+j)%2?C[0]:C[1]},{ez:.94});if(!lg||i%2)for(let j=0;j<(lg?1:3);j++)mecha(l,[[0,h*(.12-j*.24),-r*.86,.045,.05],[0,h*(.05-j*.24),-r*1.35,.05,.04],[.02*(j-1),h*(-.18-j*.24),-r*(1.9+.35*hs(i,j)),.004,.004]],[0,.5,-1],Fg[(i+j)%3]);
    if(i===N-1)for(let j=0;j<6;j++){const a=j/6*T2;mecha(l,[[Math.cos(a)*.03,-h*.4,Math.sin(a)*.03,.03,.03],[Math.cos(a)*.13,-h*.9,Math.sin(a)*.13,.045,.03],[Math.cos(a)*.10,-h*1.6,Math.sin(a)*.10,.004,.004]],[Math.cos(a),0,Math.sin(a)],Fg[j%3])}}
   const g=l.malha({ao:.3,aoT:.04});L.push([g,b])});return junta(L,REP)}});
 Object.assign(Criaturas.V0,{ipupiara:{alt:1.44,bulk:1.10},bradador:{alt:1.50,bulk:.94},baitata:{alt:1.30,bulk:1}});
 Criaturas.RL.ipupiara=[.24,.24,.24,.26];Object.assign(Criaturas.KB,{ipupiara:1.16,bradador:1.42})}
// ---------- corpo de cobra: pescoço em pé que dá o bote e corpo que segue o rastro na areia ----------
const Cobra=(()=>{const CH=[OS.cab,OS.pesc,OS.peito,OS.abd,OS.bacia,OS.bE,OS.bD,OS.aE,OS.aD,OS.mE,OS.mD,OS.cE,OS.cD,OS.kE,OS.kD,OS.pE,OS.pD,OS.ptE,OS.ptD,OS.solto,OS.dedos],N=CH.length,NP=7,S=.46,raio=i=>i<1?.24:mix(.23,.34,smooth((i-1)/6))*(1-smooth((i-9)/(N-8))*.90);
 const a=V(),b=V(),c=V(),x=V(),y=V(),z=V(),up=V(0,1,0);
 class CorpoCobra extends Corpo{
  remonta(){this.malha.geometry=Criaturas.geo('baitata');this.temRabo=this.temPonta=0;if(!this.q){this.q=Array.from({length:N},()=>V());this.f=Math.random()*9;this.hd=V();this.on=0}this.malha.boundingSphere.radius=9}
  update(J,dt){Fino.troca(this.malha);const h=this.dono,O=this.oss,al=this.o.alt||1,E=S*al,Q=this.q;this.f+=dt;const e=h?h.estado:'livre',m=h&&h.m,t=h?h.t:0,yw=h?h.yaw:0,s=Math.sin(yw),k=Math.cos(yw),X=h?h.x:J[0].x,Y=h?h.y:J[0].y,Z=h?h.z:J[0].z,f=this.f;
   // para onde vai a cabeça: [à frente, altura, lado]
   let H=[.75,1.95+.10*Math.sin(f*1.7),.28*Math.sin(f*1.1)],pc=.18,giro=0;
   if(e==='golpe'&&m){if(m.c==='baiL'){const T=m.toques||[m.pre];let u=0;for(const q of T)u=Math.max(u,t<q?smooth((t-q+.13)/.12):1-smooth((t-q-.06)/.22));const r=t<T[0]?smooth(t/(T[0]*.6))*(1-u):0;H=[mix(.75-r*.95,2.75,u),mix(1.95+r*.55,.95,u),mix(H[2],0,u)];pc=mix(.18-r*.2,.25,u)}
    else if(m.rabada){const u=clamp((t-m.pre+.45)/.95,0,1);giro=smooth(u)*TAU*1.15;H=[.35,1.45+.4*Math.sin(u*Math.PI),0]}
    else{const u=smooth(t/m.pre)*(1-smooth((t-m.pre-m.act)/.5));H=[mix(.75,.35,u),mix(1.95,3.0,u)+.06*Math.sin(f*26)*u,0];pc=mix(.18,t>m.pre?.5:-.55,u)}}
   else if(e==='dor'){H=[-.05,1.6,.5*Math.sin(t*20)];pc=-.4}
   else if(e==='tonto'){H=[1.0+.2*Math.sin(f*2.2),1.0+.12*Math.sin(f*3),.5*Math.sin(f*1.6)];pc=.6}
   else if(e==='fora'||e==='clipe'){const u=e==='fora'||h.cc&&h.cc.cai?smooth(t/1.1):0;H=[mix(.75,2.1,u),mix(2.3+.2*Math.sin(f*9),.24,u),mix(.1*Math.sin(f*7),.35,u)];pc=u?.05:-.25}
   else if(e==='ato'){H=[.6,2.2+.1*Math.sin(f*1.4),.15*Math.sin(f)]}
   const kh=this.on?1-Math.exp(-dt*(e==='golpe'?24:7)):1;a.set(X+(s*H[0]+k*H[2])*al,Y+H[1]*al,Z+(k*H[0]-s*H[2])*al);if(!this.on||this.hd.distanceTo(a)>8)this.hd.copy(a);else this.hd.lerp(a,kh);
   // pescoço: curva da cabeça até a base no chão
   b.set(X-s*.55*al,Y+raio(NP)*al*.9,Z-k*.55*al);const px=X-s*.75*al,pz=Z-k*.75*al;c.set(px,Y+1.5*al*clamp(H[1]/1.95,.3,1.3),pz);const hx=this.hd.x-s*.55*al,hz=this.hd.z-k*.55*al,hy=this.hd.y+.05;
   for(let i=0;i<=NP;i++){const u=i/NP,v=1-u,A=v*v*v,B=3*v*v*u,C=3*v*u*u,D=u*u*u;const q=Q[i];q.set(A*this.hd.x+B*hx+C*c.x+D*b.x,A*this.hd.y+B*hy+C*c.y+D*b.y,A*this.hd.z+B*hz+C*c.z+D*b.z)}
   // resto do corpo: segue o rastro, ondulando; na rabada ele abre num arco que varre em volta
   const w0=yw+Math.PI;for(let i=NP+1;i<N;i++){const q=Q[i],p=Q[i-1];if(giro>0){const n=(i-NP)/(N-NP),w=w0+giro-n*1.1*(1-0),R=(.55+n*4.1)*al;const tx=X+Math.sin(w)*R,tz=Z+Math.cos(w)*R;const kk=1-Math.exp(-dt*26);q.x+=(tx-q.x)*kk;q.z+=(tz-q.z)*kk}
    else if(!this.on||q.distanceTo(p)>5)q.set(p.x-s*E,Y,p.z-k*E);else{const n=i-NP,am=Math.sin(f*(2+Math.min(3,h?h.sp||0:0))-n*.75)*dt*1.1*al;q.x+=k*am;q.z-=s*am}
    x.subVectors(q,p);x.y=0;const l=x.length()||1e-4;if(!(giro>0)||l>E*1.25)q.set(p.x+x.x/l*E,0,p.z+x.z/l*E);const g=Mundo.chao(q.x,q.z,Y+.6);q.y=Math.max(g,Y-1.2)+raio(i)*al*.92}
   this.on=1;
   // ossos
   for(let i=1;i<N;i++){const q=Q[i],p=Q[i-1];y.subVectors(p,q);const l=y.length()||1e-4;y.divideScalar(l);
    // costas para cima no chão e para trás no pescoço
    z.copy(up).multiplyScalar(-1);if(i<=NP){a.set(s,0,k);z.lerp(a,1-smooth((i-3)/4))}z.addScaledVector(y,-z.dot(y));if(z.lengthSq()<1e-3)z.set(s,0,k).addScaledVector(y,-(y.x*s+y.z*k));z.normalize();x.crossVectors(y,z);b.addVectors(p,q).multiplyScalar(.5);O.poe(CH[i],x,y,z,b,al,al*l/E*1.02,al)}
   // cabeça
   const tgt=pc;z.set(s*Math.cos(tgt),-Math.sin(tgt),k*Math.cos(tgt));const vi=h&&h.olha||h&&h.alvo;if(vi&&e==='livre'){a.set(vi.x-this.hd.x,(vi.y||0)+1.3-this.hd.y,vi.z-this.hd.z).normalize();if(a.x*s+a.z*k>.2)z.lerp(a,.6).normalize()}x.crossVectors(up,z).normalize();y.crossVectors(z,x);O.poe(CH[0],x,y,z,this.hd,al,al,al);
   O.some(OS.arma);O.some(OS.arma2);O.some(OS.palp);O.sujo();this.malha.boundingSphere.center.set(X,Y+1,Z);
   // juntas que o resto do jogo lê (mira, golpes, câmera)
   J[18].copy(this.hd);J[19].copy(this.hd).addScaledVector(z,.55*al);for(const j of[10,11])J[j].copy(J[19]);for(const j of[6,7,8,9])J[j].copy(Q[2]);J[0].copy(Q[NP]);J[3].copy(Q[4]);for(const j of[12,13])J[j].copy(Q[NP]);
   if(h&&(this.br=(this.br||0)-dt)<0&&h.modo!=='longe'){this.br=.10;const i=1+Math.random()*(N-2)|0;Vida.efeito('pingo',Q[i],null,{cor:Math.random()<.5?'#ff8a2a':'#ffd23f',sobe:1})}}}
 return{CH,N,S,raio,Corpo:CorpoCobra}})();
Criaturas.especial={baitata:Cobra.Corpo};
// ---------- animações criadas por mim, em poses-chave ----------
{const GARRA={E:[34,6,.46,.7],D:[-34,6,.46,.7],T:[0,16,0,0],C:[-4,0],q:[0,.84,0],e:[.20,0,.20,16,0],d:[-.20,0,-.18,-28,6]},Z=(n,b,k)=>{CLIPS[n]=HabFx.grava({...GARRA,...b},k)};
 const unha=(a,b,c,d,f)=>[[0,{}],[a,{D:[-100,38,.50,1],T:[-24,8,0,-46],q:[0,.86,-.06],C:[-6,24]}],[b,{D:[36,-34,.55,.4],T:[20,44,0,48],q:[0,.74,.20],d:[-.16,0,.24,-6,0]},.1],[c,{E:[104,40,.50,1],T:[26,10,0,48],q:[0,.86,.10],C:[-6,-24],D:[0,-30,.42]}],[d,{E:[-38,-34,.55,.4],T:[-20,46,0,-48],q:[0,.72,.28],e:[.18,0,.40,8,0]},.1],[f,{}]];
 Z('ipuL',{},[...unha(.30,.48,.76,.95,1.10),[1.6,{...GARRA}]]);
 Z('ipuH',{},[[0,{}],[.55,{E:[26,78,.55,.5],D:[-26,78,.55,.5],T:[0,-20,0,0],q:[0,.92,-.08],C:[-24,0]}],[.92,{E:[22,84,.55,.5],D:[-22,84,.55,.5],T:[0,-24,0,0]},.9],[1.10,{E:[14,-42,.55,.3],D:[-14,-42,.55,.3],T:[0,62,0,0],q:[0,.62,.12],C:[-30,0],e:[.26,0,.34,16,0]},.2],[1.55,{T:[0,56,0,0],q:[0,.64,.12]},.9],[2.2,{...GARRA}]]);
 Z('ipuE',{},[[0,{}],[.65,{E:[120,-10,.55,1],D:[-120,-10,.55,1],T:[0,34,0,0],q:[0,.68,0],C:[-20,0]},.8],[.95,{E:[88,14,.55,1],D:[-88,14,.55,1],T:[0,6,0,0],q:[0,.86,0],G:[0,0,0],p:0},.1],[3.0,{G:[0,1440,0],E:[86,24,.55,1],D:[-86,4,.55,1]},0],[3.35,{G:[0,1440,0],E:[60,0,.5],D:[-60,0,.5],T:[0,24,0,0],q:[0,.78,0]}],[3.9,{...GARRA,G:[0,1440,0]}]]);
 Z('ipuX',{},[[0,{q:[0,.62,0],T:[0,50,0,0],E:[30,-40,.5],D:[-30,-40,.5]}],[.7,{q:[0,.90,0],T:[0,-10,0,0],E:[86,20,.55,1],D:[-86,20,.55,1],C:[-26,0]}],[1.9,{T:[0,-14,0,0],E:[90,30,.55,1],D:[-90,30,.55,1]},.9],[2.6,{...GARRA}]]);
 const SECO={E:[24,-20,.44,.5],D:[-24,-20,.44,.5],T:[0,26,0,0],C:[10,0],q:[0,.80,0]};
 Z('braL',SECO,[...unha(.22,.36,.56,.70,.86),[1.3,{...GARRA,...SECO}]]);
 Z('braH',SECO,[[0,{}],[.50,{q:[0,.56,-.12],T:[0,52,0,0],E:[130,-30,.5,1],D:[-130,-30,.5,1],C:[-34,0]},.8],[.72,{q:[0,.92,.10],T:[0,20,0,0],E:[24,70,.55],D:[-24,70,.55],e:[.14,.3,-.1,10,20],d:[-.14,.4,-.2,-10,30],p:0}],[1.0,{q:[0,.58,.20],T:[0,64,0,0],E:[18,-40,.55],D:[-18,-40,.55],C:[-30,0],e:[.24,0,.36,14,0],d:[-.22,0,-.10,-20,0]},.2],[1.4,{q:[0,.60,.2],T:[0,60,0,0]},.9],[2.0,{...GARRA,...SECO}]]);
 Z('braE',SECO,[[0,{}],[.60,{q:[0,.72,-.10],T:[0,44,0,0],E:[20,20,.24,.9],D:[-20,20,.24,.9],C:[34,0]},.7],[.95,{q:[0,.90,0],T:[0,-26,0,0],E:[104,-26,.55,1],D:[-104,-26,.55,1],C:[-44,0]},.2],...[1.15,1.35,1.55,1.75,1.95,2.15,2.35,2.55].map((t,i)=>[t,{T:[i%2?3:-3,-26+(i%2)*5,0,i%2?6:-6],C:[-44,i%2?8:-8]}]),[3.2,{...GARRA,...SECO}]]);
 Z('braX',SECO,[[0,{q:[0,.60,0],T:[0,70,0,0],C:[40,0],E:[10,-60,.5],D:[-10,-60,.5]}],[.9,{q:[0,.86,0],T:[-10,30,8,0],C:[10,20],E:[30,-50,.5],D:[-50,-30,.5]}],[1.5,{q:[0,.90,0],T:[0,-22,0,0],C:[-40,0],E:[100,-24,.55,1],D:[-100,-24,.55,1]}],[2.6,{T:[0,-26,0,4]},.9],[3.1,{...GARRA,...SECO}]]);
 for(const n of['baiL','baiH','baiE'])CLIPS[n]=CLIPS.braX}
const reto=T=>[[0,0],[T,T]];
Object.assign(GOLPES,{
 ipuL:{c:'ipuL',pre:.48,act:.55,rec:.50,mapa:reto(1.6),toques:[.48,.95],f:.95,st:0,al:1.45,av:1.2,alvo:'barriga',kb:4,stun:.42,fiel:.3,largo:1,aberto:1},
 ipuH:{c:'ipuH',pre:1.10,act:.14,rec:.90,mapa:reto(2.2),f:2.1,st:0,al:1.6,av:1.5,alvo:'cabeca',kb:7,stun:.9,fiel:0,largo:1,aberto:1,tremor:1,derruba:1,onda:4.8},
 ipuE:{c:'ipuE',pre:.95,act:2.3,rec:.65,mapa:reto(3.9),f:0,st:0,al:0,av:0,lanca:3,solto:1,fiel:0},
 braL:{c:'braL',pre:.36,act:.42,rec:.42,mapa:reto(1.3),toques:[.36,.70],f:.85,st:0,al:1.55,av:1.5,alvo:'cabeca',kb:2.6,stun:.36,fiel:.35,largo:1,aberto:1},
 braH:{c:'braH',pre:1.0,act:.14,rec:.80,mapa:reto(2.0),f:2.0,st:0,al:1.6,av:5.2,pulo:.9,alvo:'cabeca',kb:7,stun:.9,fiel:0,largo:1,aberto:1,tremor:1,derruba:1,onda:3.6},
 braE:{c:'braE',pre:.95,act:1.7,rec:.55,mapa:reto(3.2),f:0,st:0,al:0,av:0,lanca:4,solto:1,fiel:0},
 baiL:{c:'baiL',pre:.55,act:.62,rec:.50,mapa:reto(1.6),toques:[.55,1.02],f:1.05,st:0,al:2.4,av:.4,alvo:'cabeca',kb:4,stun:.45,fiel:0,largo:1,aberto:1},
 baiH:{c:'baiH',pre:.95,act:.5,rec:.70,mapa:reto(2.1),f:0,st:0,al:0,av:0,solto:1,rabada:4.8,fiel:0},
 baiE:{c:'baiE',pre:1.0,act:1.5,rec:.60,mapa:reto(3.1),f:0,st:0,al:0,av:0,lanca:5,solto:1,fiel:0}});
// ---------- especiais e cérebros ----------
const Guardioes=(()=>{let cena=null,eu=null;const V1=[];const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);let gA=null;
 const anel=c=>{gA=gA||new THREE.RingGeometry(.90,1,40).rotateX(-Math.PI/2);const m=new THREE.Mesh(gA,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));cena.add(m);return m},fora=q=>{for(const m of q.m){cena.remove(m);m.material.dispose()}};
 const vivo=h=>h.hp>0&&h.modo==='luta';
 function solta(h,M){
  if(M.lanca===3){// redemoinho: puxa para o meio; rolar escapa
   som('agua',1.4);som('vento',1.2);V1.push({t:0,T:2.2,h,tq:0,m:[0,1,2,3].map(()=>anel('#8fe8ff')),p(q,dt){const d=dist(h,eu),u=q.t/q.T;q.m.forEach((m,i)=>{const v=(1-((q.t*.9+i*.25)%1));m.position.set(h.x,h.y+.15+i*.35,h.z);m.scale.setScalar(.6+v*8);m.material.opacity=.75*(1-v)*(1-u*.4)});if(d<11&&d>.9&&eu.estado!=='rolar'&&eu.estado!=='esquiva'){const f=Math.min(4.6,2.2+(11-d)*.4)*dt/d;eu.x+=(h.x-eu.x)*f+(h.z-eu.z)*f*.35;eu.z+=(h.z-eu.z)*f-(h.x-eu.x)*f*.35}q.tq-=dt;if(q.tq<0){q.tq=.42;Vida.efeito('espuma',{x:h.x+(Math.random()-.5)*3,y:h.y+1,z:h.z+(Math.random()-.5)*3,n:8,f:9});if(d<2.7&&Math.abs(eu.y-h.y)<2)if(Vida.fere(eu,h.forca*.62,{alvo:'barriga',kb:3.4,stun:.25,perigo:1},h,{longe:1})!=='esquiva')Chefoes.mal(eu,'lento',2)}}})}
  else if(M.lanca===4){// o grito: anéis de som. Pule por cima ou role na hora
   som('uivo',1.8);som('rosnado',1.4);const n=h.furia2?5:3;for(let i=0;i<n;i++)V1.push({t:-i*.48,T:1.55,h,x:h.x,z:h.z,y:h.y,ja:0,m:[anel('#ffe9a8'),anel('#ff9a5a')],p(q){const r=.8+q.t*10.5,d=Math.hypot(eu.x-q.x,eu.z-q.z);q.m.forEach((m,i)=>{m.visible=q.t>0;m.position.set(q.x,q.y+.25+i*.4,q.z);m.scale.setScalar(Math.max(.01,r-i*.25));m.material.opacity=.9*(1-q.t/q.T)});if(q.t>0&&!q.ja&&Math.abs(d-r)<.6){q.ja=1;if(eu.y-q.y<.55&&eu.estado!=='rolar'&&eu.estado!=='esquiva'){if(Vida.fere(eu,h.forca*.95,{alvo:'cabeca',kb:5,stun:.5,perigo:1},h,{longe:1})!=='esquiva'&&Math.random()<.6)Chefoes.mal(eu,'confuso',2.6)}}}});Cena.treme(.1)}
  else if(M.lanca===5){// chuva de brasas em roda, com um lado aberto, e bolas miradas
   som('raio',1.2);som('rosnado',1.2);const p=h.J[19].clone(),w=Math.random()*TAU,n=h.furia2?13:10;for(let i=0;i<n;i++){const a=w+i/n*TAU*.82,r=3.2+(i%3)*2.4;Vida.depois(i*.07,()=>vivo(h)&&Chefoes.joga(h,h.J[19].clone(),{x:h.x+Math.sin(a)*r,y:h.y,z:h.z+Math.cos(a)*r},'queima',{gota:1,T:.7,r:1.25,d:h.forca*.75,poca:1.25}))}for(let i=0;i<3;i++)Vida.depois(.25+i*.38,()=>vivo(h)&&Chefoes.joga(h,h.J[19].clone(),{x:eu.x+(eu.wx||0)*.5,y:eu.y,z:eu.z+(eu.wz||0)*.5},'queima',{gota:1,r:1.4,d:h.forca*.8,poca:1.2}))}}
 const IA={ipupiara:{L:'ipuL',H:'ipuH',E:'ipuE',p:2.3,l:2.9,h:4.2,e:8},bradador:{L:'braL',H:'braH',E:'braE',p:2.2,l:2.8,h:6.2,e:13},baitata:{L:'baiL',H:'baiH',E:'baiE',p:2.9,l:3.7,h:4.6,e:13}};
 // decide o golpe: normal de perto, forte de média distância e especial de tempos em tempos
 function pensa(h,dt,d,dx,dz,q){const A=IA[h.mito],F=q.F,R=Math.random();if(d>A.p)q.vai(1,d>A.p+2.6);else if(d<A.p*.62)q.vai(-.75);else q.roda(.6);if(h.mito==='bradador'&&d>5&&h.cd>.2&&Math.sin(h.fase*2)>.4)q.roda(1);
  if(h.cd<0&&q.perto){if(h.esp<0&&d<A.e)q.especial(A.E,2.6);else if(d<A.l)R<.64?q.bate(A.L,(h.furia2?.9:1.3)):q.bate(A.H,1.9,1);else if(d<A.h&&R<.05)q.bate(A.H,1.9,1)}}
 return{IA,pensa,solta,inicia(c,j){for(const q of V1)fora(q);V1.length=0;cena=c;eu=j},
 passo(dt){for(let i=V1.length-1;i>=0;i--){const q=V1[i];q.t+=dt;if(q.t>=q.T||!vivo(q.h)){fora(q);V1.splice(i,1);continue}q.p(q,dt)}
  // quem luta no fundo do mar anda no chão, devagar, e respira nos bicos de ar da arena
  const I=Chefoes.ativos.ipupiara;if(!eu.fundo&&eu.estado==='livre')eu.submerso=false;if(eu.fundo&&!I){eu.fundo=0;eu.submerso=true}if(eu.fundo){eu.submerso=true;eu.ox=Math.min(100,(eu.ox??100)+dt*30);if(Math.random()<dt*2){const a=Math.random()*6|0,w=a/6*TAU+.3;Vida.efeito('espuma',{x:I.arena.x+Math.cos(w)*10.5,y:I.y+1,z:I.arena.z+Math.sin(w)*10.5,n:5,f:6})}}}}})();
