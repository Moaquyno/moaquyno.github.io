// Chinela e faquinha em facetas. Chinela: origem na pegada (ponta dos dedos); +Y vai da mão para o calcanhar; a sola olha para +Z, o lado que bate.
const {fazChinela,fazFaquinha}=(()=>{const {reta,roda,mi}=PZ;
// Outras armas entram em ARMAS (itens.js) com o mesmo encaixe na mão.
function modelaChinela(l,lg){const y0=-.020,F=(t,k=1)=>.285*(.93-t)*k,W=[[0,.018],[.035,.031],[.12,.040],[.24,.0425],[.42,.0345],[.58,.035],[.76,.0425],[.90,.040],[.97,.029],[1,.016]],cr='#f7ecd2',cr2='#e6d6b2',pt='#23252b',pt2='#33363e',K=lg?W.filter((_,i)=>i%3===0):W;
  // camadas: sola clara com frisos, friso colorido e palmilha escura
  const cam=(z0,z1,e,c,ct,cb)=>{for(let i=0;i<K.length-1;i++){const [t,w]=K[i],[u,v]=K[i+1],a=F(t),b=F(u),A=w+e,B=v+e;l.q([[A,a,z0],[-A,a,z0],[-B,b,z0],[B,b,z0]].reverse(),ct);l.q([[A,a,z1],[-A,a,z1],[-B,b,z1],[B,b,z1]],cb);l.q([[A,a,z0],[B,b,z0],[B,b,z1],[A,a,z1]].reverse(),c);l.q([[-A,a,z0],[-A,a,z1],[-B,b,z1],[-B,b,z0]].reverse(),c)}const f=(w,y,q)=>{const P=[[-w,y,z0],[w,y,z0],[w,y,z1],[-w,y,z1]];l.q(q?P:P.reverse(),c)};f(K[0][1]+e,F(K[0][0]),0);f(K[K.length-1][1]+e,F(K[K.length-1][0]),1)};
  cam(-.011,-.002,.0,pt,pt,pt);cam(-.002,.0035,.0012,'#1f4fa3','#1f4fa3','#1f4fa3');cam(.0035,.0165,.0025,cr,cr2,cr);
  if(!lg){for(let i=0;i<9;i++){const t=.10+i*.095,w=reta(W,t)*.80;l.em(0,F(t),.0165,k=>k.caixa(w*2,.0072,.0024,cr2),0,0,0)}
    for(let i=0;i<6;i++){const t=.34+i*.095,w=reta(W,t)*.70;l.em(0,F(t),-.0135,k=>k.caixa(w*2,.004,.0026,pt2))}
    l.em(0,F(.90),-.0118,k=>k.placa(roda(.0135,8),.0022,'#ffd23e')).em(0,F(.90),-.0130,k=>k.placa(roda(.0065,6),.0022,'#1f4fa3'))}
  // tiras em V, grossas, e o pino entre os dedos
  const py=F(.205);for(const s of[1,-1]){const T=lg?[[0,py,-.036,.0075],[s*.024,F(.40),-.052,.0085],[s*.036,F(.60),-.010,.008]]:[[s*.001,py+.004,-.034,.0068],[s*.010,F(.28),-.046,.0082],[s*.022,F(.40),-.051,.0095],[s*.032,F(.52),-.040,.0095],[s*.0365,F(.62),-.018,.0085],[s*.0365,F(.65),-.006,.0075]];l.tubo(T,lg?4:6,(j,i)=>i%3===0?pt2:'#17181c')}
  l.tubo([[0,py,-.004,.0065],[0,py,-.022,.0055],[0,py+.002,-.036,.0072],[0,py+.003,-.043,.0045]],lg?4:6,'#17181c');if(!lg)l.em(0,py,.0165,k=>k.placa(roda(.0085,8),.005,pt))}
const fazChinela=(ba,lg)=>mi(l=>modelaChinela(l,lg),{aoT:.006})(0,lg);
// lâmina: P=[[y, costas, fio]...]; e: meia espessura; fio claro, chanfro e costas escuras
function lamina(l,P,e,c='#c6d0d8',cf='#f7fbfd',cd='#8e99a3',m=.55){const A=P.map(([y,d,f])=>{const b=mix(d,f,m);return[[e*.8,y,d],[e,y,b],[0,y,f],[-e,y,b],[-e*.8,y,d]]});for(let j=0;j<A.length-1;j++)for(let i=0;i<5;i++){const k=(i+1)%5,q=[A[j][i],A[j+1][i],A[j+1][k],A[j][k]];l.q(q,i===1||i===2?cf:i===4?cd:c)}l.q([...A[0]],cd);l.q([...A[A.length-1]].reverse(),cf)}
// cabo com amarração: voltas de c2 sobre c
function punhoA(l,y0,y1,r,c,c2,n=5,ez=1.15,lados=8){const p=[],h=(y1-y0)/n;for(let i=0;i<n;i++){const y=y0+i*h;p.push([r*.93,y+h*.04],[r*1.07,y+h*.5],[r*.93,y+h*.96])}l.torno(p,lados,(j,i)=>Math.floor(j/3+.01)%2?c2:c,{ez})}
function modelaFaquinha(l,lg){punhoA(l,-.058,.046,.0135,'#c42a22','#1d1d21',lg?2:6,1.35,lg?5:8);l.em(0,-.074,0,k=>k.torno([[.008,0],[.0165,.006],[.0165,.013],[.011,.019]],lg?5:8,'#e8b83c',{ez:1.2}));l.em(0,.044,0,k=>k.caixa(.024,.014,.066,'#e8b83c',{ch:.004,az:.86}));lamina(l,[[.056,-.0165,.0215],[.10,-.0185,.0245],[.155,-.0185,.0250],[.195,-.0165,.0205],[.225,-.0070,.0135],[.247,.0045,.0060]],.0052);if(!lg)for(const s of[1,-1])l.q((s>0?p=>p:p=>p.reverse())([[s*.0056,.072,-.010],[s*.0056,.165,-.010],[s*.0056,.165,-.0045],[s*.0056,.072,-.0045]]),'#9aa7b1')}
const fazFaquinha=(ba,lg)=>mi(l=>modelaFaquinha(l,lg),{aoT:.006})(0,lg);
Object.assign(PZ,{modelaChinela,lamina,punhoA,modelaFaquinha});
return{fazChinela,fazFaquinha}})();
