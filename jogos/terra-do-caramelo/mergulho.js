// Traje de mergulho: máscara com respirador, cilindro nas costas, nadadeiras e roupa de borracha. O ar dura quatro vezes mais e o nado fica mais rápido
const ROUPA_MERGULHO={estampa:'lisa',manga:'longa',shirt:'#1d3f55',panel:'#ff8a2a',trim:'#ff8a2a',pants:'#1d3f55',belt:'#ff8a2a',wrap:'#1d3f55',jeans:1,shorts:0,back:'',bandana:'',acess:'nada',semFaixaPunho:1,calcado:'descalco2',chinelaPe:0,pintura:0};
{const mod=f=>(ba,lg)=>{const l=new LP(5);l.varia(.03);f(l,lg);const g=new THREE.Group();g.add(new THREE.Mesh(l.malha({ao:.35,aoT:.012,liso:.4}),MATV));return g},{fita,cabS}=PZ,
 masc=(l,lg)=>{const F=[[-.082,.034],[-.078,-.022],[-.030,-.034],[-.012,-.016],[.012,-.016],[.030,-.034],[.078,-.022],[.082,.034],[.040,.046],[-.040,.046]],Z=(x,e)=>.128-Math.abs(x)*Math.abs(x)*4.2+e;
   const n=F.length,A=(k,e)=>F.map(([x,y])=>[x*k,y*k+.004,Z(x*k,e)]),a=A(1.12,-.030),b=A(1.12,.006),d=A(.92,.012);for(let i=0;i<n;i++){const j=(i+1)%n;l.q([a[j],a[i],b[i],b[j]],'#ff8a2a').q([a[i],a[j],b[j],b[i]],'#ff8a2a');l.q([b[j],b[i],d[i],d[j]],'#22252b').q([b[i],b[j],d[j],d[i]],'#22252b');l.t([0,.006,.140],d[j],d[i],i<2||i>7?'#bff0ff':'#8fd8f0').t([0,.006,.140],d[i],d[j],'#8fd8f0')}
   // tira em volta da cabeça
   const T=[];for(let i=0;i<=12;i++){const t=Math.PI*.10+i/12*Math.PI*1.8;T.push([Math.sin(t)*.118,.012,Math.cos(t)*.122-.004,.0075])}l.tubo(T,lg?4:5,'#22252b');
   // respirador na boca e mangueira até as costas
   l.em(0,-.072,.118,q=>q.torno([[.022,-.014],[.030,0],[.022,.014]],8,'#ffc93c',{topo:'#22252b'}),Math.PI/2);l.tubo([[.028,-.074,.112,.009],[.115,-.085,.085,.009],[.150,-.130,-.02,.009],[.105,-.200,-.115,.009]],lg?4:6,'#22252b')},
 cil=(l,lg)=>{for(const s of[1,-1]){l.em(s*.064,-.44,-.185,q=>q.torno([[.035,0],[.060,.03],[.060,.33],[.040,.385],[.018,.40],[.018,.43]],lg?7:10,(j)=>j>=3?'#aab4bd':j===1?'#ffc93c':'#e8b22c'));l.em(s*.064,-.30,-.185,q=>q.torno([[.0625,0],[.0625,.035]],lg?7:10,'#22252b'))}l.em(0,-.022,-.185,q=>q.torno([[.020,-.09],[.020,.09]],6,'#8d969e'),0,0,Math.PI/2);l.em(0,-.40,-.128,q=>q.caixa(.24,.34,.035,'#22252b',{ch:.012}));
   for(const s of[1,-1])l.tubo([[s*.10,-.36,-.115,.013],[s*.150,-.12,-.09,.013],[s*.125,.028,.0,.014],[s*.120,-.09,.110,.013],[s*.135,-.32,.105,.012]],lg?4:5,'#22252b')},
 nad=(l)=>{const P=[[-.052,-.06],[-.060,.05],[-.075,.20],[-.105,.44],[-.055,.52],[0,.49],[.055,.52],[.105,.44],[.075,.20],[.060,.05],[.052,-.06]];l.em(0,.012,0,q=>q.placa(P,.022,'#ff8a2a',{ch:.004,lado:'#c9601a'}),Math.PI/2);for(const x of[-.042,0,.042])l.tubo([[x*.8,.028,.10,.007],[x*1.6,.026,.44,.004]],4,'#c9601a');l.em(0,.05,.02,q=>q.caixa(.112,.030,.10,'#22252b',{ch:.008}))};
 Object.assign(ARMADURAS,{
  mergulho:{nome:'Traje de mergulho',slot:'traje',def:6,raro:3,desc:'Máscara, cilindro e nadadeiras. O ar dura 4 vezes mais e você nada mais rápido. Cobre a armadura enquanto estiver vestido.',modelo:mod((l,lg)=>{masc(l,lg);l.em(.02,-.02,-.02,k=>cil(k,lg));l.em(-.24,-.44,.02,k=>nad(k));l.em(.26,-.44,.02,k=>nad(k))})},
  mascara:{nome:'Máscara',slot:'cabeca',def:0,raro:0,desc:'',modelo:mod(masc)},
  cilindro:{nome:'Cilindro',slot:'costas',def:0,raro:0,desc:'',modelo:mod(cil)}});
 ARMADURAS._nad={modelo:mod(nad)};Object.defineProperty(ARMADURAS,'_nad',{enumerable:false})}
