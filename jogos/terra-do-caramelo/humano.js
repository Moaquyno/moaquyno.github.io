// Personagem humano: locomoção livre, golpes, escalada, montaria, furtividade. Serve para o jogador e para os inimigos.
const GOLPES={
 soco:{c:'soco',alt:'soco2',pre:.20,act:.08,rec:.24,f:1,st:7,al:1.10,av:.5,alvo:'cabeca',kb:1.3,stun:.30},
 pesado:{c:'pesado',pre:.50,act:.10,rec:.38,f:2.4,st:20,al:1.25,av:.8,alvo:'cabeca',kb:3.4,stun:.55},
 chute:{c:'chute',pre:.40,act:.14,rec:.36,f:1.7,st:12,al:1.32,av:.5,alvo:'coxa',perna:1,kb:2,stun:.38},
 chutepesado:{c:'chutepesado',pre:.42,act:.12,rec:.42,f:2.3,st:20,al:1.45,av:.8,alvo:'barriga',perna:1,kb:4.8,stun:.55},
 leve:{c:'leve1',alt:'leve2',pre:.25,act:.10,rec:.28,f:1,st:9,al:1.12,av:.6,alvo:'cabeca',kb:1.8,stun:.34,arma:1},
 duplo:{c:'pesadoA',pre:.42,act:.54,rec:.34,mapa:[[0,.05],[.40,1.0],[.50,1.18],[.64,1.45],[.82,1.80],[.92,1.98],[1.30,2.5]],toques:[.45,.87],f:1.3,st:22,al:1.2,av:.9,alvo:'cabeca',kb:2.8,stun:.5,arma:1},
 estoca:{c:'soco2',pre:.27,act:.10,rec:.28,f:1,st:10,al:1.0,av:.7,alvo:'cabeca',kb:2.2,stun:.34,arma:1,ponta:1},
 varre:{c:'leve1',alt:'leve2',pre:.36,act:.12,rec:.36,f:1.7,st:18,al:1.1,av:.6,alvo:'cabeca',kb:3.6,stun:.5,arma:1,aberto:1},
 varreG:{c:'leve2',alt:'leve1',pre:.36,act:.12,rec:.34,f:1,st:13,al:1.1,av:.6,alvo:'cabeca',kb:2.8,stun:.42,arma:1,aberto:1},
 marreta:{c:'pesado',pre:.58,act:.12,rec:.46,f:2.0,st:24,al:1.15,av:.9,alvo:'cabeca',kb:5.4,stun:.7,arma:1},
 pega:{c:'agarraF',pre:.32,act:.12,rec:.34,mapa:[[0,.05],[.32,.85],[.44,.95],[.78,.2]],pega:'fim',f:0,st:20,al:1.15,av:.6,arma:1},
 // golpes gravados para cada classe
 coronha:{c:'polC',pre:.42,act:.12,rec:.40,f:.85,st:16,al:1.32,av:.7,alvo:'cabeca',kb:4.2,stun:.6,arma:1,fiel:.45,aberto:1},
 facao1:{c:'cangL',alt:'cangL2',pre:.32,act:.11,rec:.30,f:1.05,st:10,al:1.05,av:.7,alvo:'cabeca',kb:2.4,stun:.38,arma:1,fiel:.6},
 facaoP:{c:'cangH',pre:.62,act:.12,rec:.42,f:2.6,st:24,al:1.1,av:1.5,alvo:'cabeca',kb:5,stun:.7,arma:1,fiel:.5,aberto:1,salto:.44,tremor:1},
 lanca1:{c:'indL',alt:'indL2',pre:.30,act:.12,rec:.30,f:1.05,st:10,al:1.0,av:.9,alvo:'barriga',kb:2.6,stun:.36,arma:1,ponta:1,fiel:0},
 lancaG:{c:'indH',pre:.28,act:.86,rec:.28,mapa:[[0,0],[1.42,2.9]],toques:[.34,.62,.92,1.10],f:.85,st:26,al:.75,av:.7,alvo:'cabeca',kb:2.4,stun:.5,arma:1,fiel:0,aberto:1,helice:1},
 pa1:{c:'churL',alt:'churL2',pre:.38,act:.12,rec:.34,f:1.05,st:13,al:1.05,av:.7,alvo:'cabeca',kb:3.2,stun:.45,arma:1,fiel:.55,aberto:1},
 paP:{c:'churH',alt:'churG',pre:.52,act:.12,rec:.44,mapaAlt:[[0,.35],[.30,1.1],[.70,2.35],[.86,2.55],[1.04,2.9],[1.5,3.4]],toquesAlt:[.42,.62,1.04],preAlt:1.04,f:2.0,st:24,al:1.05,av:.9,alvo:'cabeca',kb:5,stun:.65,arma:1,fiel:.4,aberto:1,tremor:1},
 carioca1:{c:'cariL',pre:.26,act:.34,rec:.36,mapa:[[0,.15],[.26,.62],[.40,.85],[.56,1.0],[.70,1.15],[.96,1.6]],toques:[.26],tiros:[.58],ft:.55,f:.9,st:13,al:1.0,av:.7,alvo:'cabeca',kb:1.4,stun:.42,arma:1,fiel:.9},
 cariocaP:{c:'cariH',pre:.20,act:1.24,rec:.34,mapa:[[0,.1],[.20,.4],[.36,.7],[.54,1.0],[.74,1.5],[.92,1.85],[1.08,2.1],[1.44,2.8],[1.78,3.2]],toques:[.20,.36,.54,.74,.92],tiros:[1.12,1.28,1.44],ft:.5,f:.5,st:30,al:1.05,av:.8,alvo:'barriga',kb:.7,stun:.5,arma:1,fiel:.95},
 // capoeirista: sequência na ordem do vídeo (queixada, chapa baixa com a mão no chão, queixada alta, giro de braço, cotovelo)
 capo1:{c:'cap1',pre:.32,act:.13,rec:.34,mapa:[[0,.12],[.32,.66],[.45,.84],[.79,1.3]],f:1.5,st:8,al:1.35,av:.6,alvo:'cabeca',perna:'D',alto:1,kb:2.2,stun:.38,fiel:.62,aberto:1},
 capo2:{c:'cap2',pre:.40,act:.13,rec:.36,mapa:[[0,.15],[.40,1.0],[.53,1.16],[.89,1.75]],f:1.65,st:9,al:1.40,av:.7,alvo:'coxa',perna:'D',kb:2.4,stun:.42,fiel:.8},
 capo3:{c:'cap3',pre:.30,act:.13,rec:.32,mapa:[[0,.18],[.30,.70],[.43,.84],[.75,1.2]],f:1.6,st:9,al:1.35,av:.6,alvo:'cabeca',perna:'D',alto:1,kb:2.2,stun:.38,fiel:.62,aberto:1},
 capo4:{c:'cap4',pre:.22,act:.10,rec:.28,mapa:[[0,.1],[.22,.44],[.32,.56],[.60,1.0]],f:1.45,st:7,al:1.12,av:.6,alvo:'cabeca',kb:1.6,stun:.36,fiel:.85},
 capo5:{c:'cap5',pre:.26,act:.10,rec:.38,mapa:[[0,.2],[.26,.55],[.36,.68],[.74,1.2]],f:2.3,st:9,al:1.10,av:.8,alvo:'cabeca',esq:1,kb:4,stun:.55,fiel:.85},
 capoF:{c:'capF',pre:.50,act:.13,rec:.42,mapa:[[0,.2],[.32,.66],[.50,.88],[.63,1.0],[1.05,1.75]],f:3.7,st:20,al:1.50,av:1.3,alvo:'barriga',perna:'D',kb:6.5,stun:.8,fiel:.9},
 // motoboy: a bolsa gira pela alça (arco: volta em torno do corpo; alto: por cima), e a moto arremessada
 bolsa1:{c:'mot1',pre:.40,act:.14,rec:.32,mapa:[[0,.3],[.40,.95],[.54,1.12],[.86,1.4]],f:1.05,st:9,al:1.05,av:.7,alvo:'cabeca',kb:2.6,stun:.4,arma:1,fiel:.5,aberto:1,arco:[-2.7,0,1.5,-.5]},
 bolsa2:{c:'mot2',pre:.38,act:.13,rec:.32,mapa:[[0,.15],[.38,.88],[.51,1.02],[.83,1.3]],f:1.1,st:9,al:1.05,av:.7,alvo:'cabeca',kb:2.6,stun:.4,arma:1,fiel:.5,aberto:1,arco:[3.6,0,-1.3,.35]},
 bolsa3:{c:'mot3',pre:.44,act:.12,rec:.40,mapa:[[0,.2],[.44,.88],[.56,1.06],[.96,1.38]],f:1.6,st:12,al:1.05,av:.9,alvo:'cabeca',kb:4.4,stun:.6,arma:1,fiel:.5,arco:[3.5,.1,-.9,0],alto:1},
 motoF:{c:'motoF',pre:1.0,act:.06,rec:.44,mapa:[[0,.3],[.52,.3],[1.0,1.24],[1.5,1.75]],f:3.1,st:24,al:1.6,av:0,alvo:'barriga',kb:8,stun:1,arma:1,fiel:0,moto:1,solto:1},
 // Mapinguari: dois socos cruzados, martelada com os dois braços e o jogador batido no chão
 mapL:{c:'mapL',pre:.80,act:.95,rec:.55,mapa:[[0,.60],[.55,1.05],[.80,1.38],[.95,1.60],[1.40,2.20],[1.70,2.56],[1.85,2.74],[2.3,3.15]],toques:[.80,1.70],f:1,st:0,al:1.35,av:1.6,alvo:'cabeca',kb:4.5,stun:.5,fiel:.35,aberto:1},
 mapH:{c:'mapH',pre:1.20,act:.12,rec:.80,mapa:[[0,.30],[.32,.55],[.85,1.25],[1.02,1.50],[1.20,1.76],[1.32,1.86],[2.1,2.29]],f:2.2,st:0,al:1.55,av:1.5,alvo:'cabeca',kb:7,stun:.9,fiel:0,aberto:1,tremor:1,derruba:1,onda:4.6},
 mapE:{c:'mapE',pre:.62,act:.16,rec:.7,mapa:[[0,.05],[.62,.52],[.78,.85],[1.5,1.2]],pegaJ:'mapE2',f:0,st:0,al:1.75,av:2.6,fiel:.2},
 mapE2:{c:'mapE',pre:.7,act:3.3,rec:.8,mapa:[[0,.85],[.30,2.55],[.62,3.10],[.86,3.46],[1.15,3.80],[1.60,4.35],[1.92,4.80],[2.2,5.0],[2.65,6.46],[3.0,6.92],[3.2,7.05],[3.5,7.35],[3.86,7.78],[4.8,8.18]],toques:[.86,1.92,3.0,3.86],segura:1,balanca:1,f:.62,st:0,al:3,av:0,alvo:'barriga',kb:7,stun:.9,fiel:0},
 // Cuca: arremesso de poção (duas mãos diferentes), caldeirão e vassourada
 cucL:{c:'cucL',pre:.66,act:.12,rec:.45,mapa:[[0,.45],[.45,1.05],[.66,1.32],[.78,1.50],[1.23,2.0]],f:0,st:0,al:0,av:0,lanca:1,solto:1,fiel:0},
 cucL2:{c:'cucL2',pre:.52,act:.12,rec:.45,mapa:[[0,.20],[.40,.66],[.52,.86],[.70,1.15],[1.09,1.6]],f:0,st:0,al:0,av:0,lanca:1,solto:1,fiel:0},
 cucH:{c:'cucH',pre:1.05,act:.2,rec:.7,mapa:[[0,.10],[.6,.85],[.9,1.20],[1.05,1.55],[1.35,1.95],[1.95,2.3]],f:0,st:0,al:0,av:0,lanca:2,solto:1,caldeirao:1,fiel:0},
 cucE:{c:'cucE',pre:.95,act:2.05,rec:.6,mapa:[[0,.45],[.55,1.15],[.80,1.60],[.95,1.85],[1.30,2.10],[1.50,2.50],[1.72,2.80],[2.05,3.10],[2.55,3.62],[2.86,3.95],[3.1,4.18],[3.6,4.41]],toques:[.90,1.66,2.86],f:1.0,st:0,al:.95,av:2.2,alvo:'cabeca',kb:5,stun:.6,arma:1,aberto:1,fiel:0,derruba:0},
 // Lobisomem: agarradas com as garras, rabada girando e a bocada que sacode e joga
 lobL:{c:'lobL',pre:.52,act:.12,rec:.30,mapa:[[0,.45],[.36,.80],[.52,.97],[.70,1.14],[.94,1.4]],f:.9,st:0,al:1.25,av:2.2,alvo:'cabeca',kb:2.6,stun:.4,fiel:.3,aberto:1},
 lobL2:{c:'lobL2',pre:.42,act:.12,rec:.34,mapa:[[0,.40],[.28,.72],[.42,.92],[.58,1.10],[.88,1.4]],f:1,st:0,al:1.25,av:2.0,alvo:'cabeca',esq:1,kb:3,stun:.42,fiel:.3,aberto:1},
 lobH:{c:'lobH',pre:.92,act:.42,rec:.62,mapa:[[0,.75],[.55,1.20],[.80,1.55],[.92,1.80],[1.12,2.15],[1.34,2.50],[1.96,3.0]],f:0,st:0,al:0,av:.6,solto:1,rabada:2.9,fiel:0},
 lobE:{c:'lobE',pre:.55,act:.20,rec:.75,mapa:[[0,.70],[.30,.98],[.55,1.25],[.75,1.5],[1.5,2.0]],pegaJ:'lobE2',f:0,st:0,al:1.9,av:3.6,pulo:.55,fiel:0},
 lobE2:{c:'lobE',pre:.5,act:2.4,rec:.7,mapa:[[0,1.25],[.35,1.65],[.70,1.95],[1.05,2.15],[1.40,2.40],[1.75,2.62],[2.1,3.0],[2.45,3.55],[2.75,3.85],[3.6,4.6]],toques:[.45,.95,1.45,1.9,2.72],segura:1,balanca:'boca',f:.48,st:0,al:3,av:0,alvo:'cabeca',kb:9,stun:1,fiel:0,sacode:1},
 fim:{c:'agarraC',pre:.4,act:.6,rec:.5,mapa:[[0,.68],[.16,1.2],[.32,1.72],[.44,1.9],[.60,2.25],[.76,1.72],[.88,1.9],[1.02,2.25],[1.5,2.8]],toques:[.44,.60,.88],f:.9,al:2,av:0,alvo:'cabeca',kb:4,stun:.6,segura:1,arma:1}};
const ESTILO={maos:{p:'guarda',l:'soco',h:'pesado'},lamina:{p:'paradoA',l:'leve',h:'duplo'},chata:{p:'paradoA',l:'leve',h:'duplo'},haste:{p:'paradoA',l:'estoca',h:'varre',duas:1},grande:{p:'paradoA',l:'varreG',h:'marreta',duas:1},arco:{p:'paradoA',mira:1},tiro:{p:'paradoA',mira:1,h:'coronha'},dupla:{p:'cariP',l:'carioca1',h:'cariocaP'}};
// `l` pode ser uma lista: o combo segue a ordem enquanto os toques emendam
// golpes próprios de algumas armas
const KIT={bolsa:{l:['bolsa1','bolsa2','bolsa3'],h:'bolsa3',p:'motoP'},facao:{l:'facao1',h:'facaoP'},lanca:{l:'lanca1',h:'lancaG',maos2:1},pacarvao:{l:'pa1',h:'paP',p:'churP'},pa:{l:'pa1',h:'paP',p:'churP'},fuzil:{maos2:1,p:'polP'},espingarda:{maos2:1,p:'polP'}};
// jeito de cada classe: esquiva para cada lado [clipe, início, fim], rolamento e andar
const JEITO={
 policial:{e:[['polE',.20,1.25],['polE',.20,1.25]],eD:.56,salto:.30,r:{c:'polR',D:.86,v:5.2,m:[[0,.15],[.30,.95],[.55,1.35],[.86,2.15]]},anda:'polA'},
 cangaceiro:{e:[['cangEB',.15,1.05],['cangEA',.10,1.15]],eD:.52,r:{c:'cangR',D:.98,v:4.6,i:[0,.75],f:[2.62,3.2],lado:1}},
 indigena:{e:[['indEA',.15,1.25],['indEB',.32,1.08]],eD:.52,r:{c:'indR',D:.92,v:5.6,i:[0,.42],f:[.42,.05],lado:1,estrela:1}},
 churrasqueiro:{e:[['churEA',.05,1.05],['churEB',.25,1.2]],eD:.56,salto:.34,r:{c:'churR',D:.96,v:4.8,i:[.1,.85],f:[2.62,3.3]}},
 carioca:{e:[['cariE2',.22,1.0],['cariE',.25,1.1]],eD:.54,r:{c:'cariR',D:1.12,v:4.4,m:[[0,.1],[.20,1.0],[.48,1.65],[.74,2.4],[1.12,3.35]]}},
 capoeirista:{p:'ginga',g:1,armas:{punhos:{l:['capo1','capo2','capo3','capo4','capo5'],h:'capoF'}},e:[0,0],eD:.84,estrela:[.62,2.6,.95],r:{D:.98,v:0,estrela2:[.55,2.7,1.15]}},
 motoboy:{moto:1,armas:{bolsa:{h:'motoF'}},e:[0,0],eD:.66,r:{D:1.18,v:7,moto:1,inv:.62}}};
const CAB=[18,19],EIXOS=[[4,6,8,10,1],[5,7,9,11,-1]],PES=[[1,12,14,16,1],[2,13,15,17,-1]];
const JARMA={facao:'cangaceiro',lanca:'indigena',fuzil:'policial',espingarda:'policial',pa:'churrasqueiro',pacarvao:'churrasqueiro',facapistola:'carioca',bolsa:'motoboy'};
const _f2=[0,0],PERNAS=[0,1,2,12,13,14,15,16,17],TODAS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
const PULSO={maos:.5,lamina:.95,chata:.55,haste:.42,grande:.22,arco:.5,tiro:1.0,dupla:.95};
const giroAte=(a,b)=>((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI;
// tempo do clipe a partir do mapa [tempo do golpe, tempo do vídeo]
const toqueW=(T,t)=>{let m=0;for(const h of T)m=Math.max(m,t<h?smooth((t-h+.13)/.11):1-smooth((t-h-.04)/.12));return m};
function doMapa(K,t){let i=0;while(i<K.length-2&&K[i+1][0]<t)i++;const a=K[i],b=K[i+1];return mix(a[1],b[1],clamp((t-a[0])/(b[0]-a[0]),0,1))}
const BN0={vida:0,forca:0,vel:0,def:0,critico:0,energia:0,folego:0,postura:0,parry:0,contra:0,esquiva:0,furtivo:0,tiro:0,roubo:0,carga:0,combo:0,hab:0,custo:0};
class Humano{
 constructor(o,cena){this.cena=cena;this.pose=P();this.prev=P();this.last=P();this.ante=P();this.vel=P();this.J=pts(20);this.pt=[{x:0,z:0,on:0,ox:0,oz:0,ps:0},{x:0,z:0,on:0,ox:0,oz:0,ps:0}];this.ph=Math.random();this.gp=Math.random();this.mA=0;this.incl=0;this.lod=1;this.yawA=0;this.raio=.32;this.humano=1;
  Object.assign(this,{x:0,y:0,z:0,yaw:0,vx:0,vy:0,vz:0,wx:0,wz:0,hpM:100,hp:100,st:100,estado:'livre',t:0,m:null,buf:null,bufT:0,fase:Math.random()*2,anda:0,cor:0,ag:0,cic:0,sp:0,guarda:false,gW:0,gT:9,inv:0,alt:false,feito:true,nh:0,bl:1,blD:.12,rx:0,rxv:0,ry:0,ryv:0,rz:0,rzv:0,hx:0,hxv:0,preso:null,chao:true,agacha:false,mv:{x:0,z:0},corre:false,alvo:null,forca:10,def:0,velX:1,seq:0,punhoA:.5});
  this.bn=BN0;this.pst=0;this.pstM=60;this.postT=0;this.contra=0;this.carga=0;this.segura=false;this.ritmo=0;this.hitS=[];this.veste(o);sample('paradoA',0,this.pose,true);this.last.set(this.pose)}
 veste(o){if(this.corpo){this.cena.remove(this.corpo.group);this.corpo.group.traverse(e=>{if(e.isMesh&&e.geometry.attributes.position&&e.geometry.attributes.position.usage===THREE.DynamicDrawUsage)e.geometry.dispose()})}this.o=o;this.esc=o.alt||1;this.corpo=o.criatura?new((Criaturas.especial||{})[o.criatura]||Criaturas.Corpo)(o):new Corpo(o);this.corpo.dono=this;this.cena.add(this.corpo.group);this.setArma(o.arma||'punhos')}
 setArma(id){this.arma=ARMAS[id];this.armaId=id;this.jt=JEITO[this.o.jeito]||(this.o.jeito?null:JEITO[JARMA[id]])||null;const J=this.jt;this.est={...ESTILO[this.arma.tipo],...KIT[id],...(J&&J.armas&&J.armas[id])};if(J&&J.p&&!this.est.mira)this.est.p=J.p;this.ci=0;if(typeof Bolsa!=='undefined')Bolsa.troca(this);this.dL=null;this.corpo.setArma(id)}
 fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}
 go(e){if(this.estado==='habil'&&this.hb){const H=this.hb;this.hb=null;if(H.fim)H.fim(this)}this.prev.set(this.last);if(this.estado==='golpe')this.fimG=this.fase;for(let k=0;k<60;k++)this.vel[k]=clamp((this.last[k]-this.ante[k])*(this.idt||0),-5,5);this.bl=0;this.estado=e;this.t=0;this.blD=.12}
 // habilidade da árvore: HABILS[id] em habil.js cuida do movimento (passo), da pose e dos acertos
 usa(id){const H=typeof HABILS!=='undefined'&&HABILS[id];if(!H||!this.livre()||!this.chao)return false;this.go('habil');this.hb=H;this.hbo={vx:0,vz:0,oy:0,n:0};this.agacha=false;this.guarda=false;this.mirando=false;this.blD=.1;if(H.inicia)H.inicia(this);return true}
 // apertar o golpe na hora em que o anterior termina dá ritmo: mais rápido e mais forte. Apertar sem parar zera.
 pede(a){if((a==='leve'||a==='pesado')&&this.estado==='golpe'&&this.m&&this.time===1){const f=this.m.pre+this.m.act,d=this.t-f;if(d>-.05&&d<.17)this.ritmo=Math.min(3,this.ritmo+1);else if(d<-.05)this.ritmo=0}this.buf=a;this.bufT=.34}
 livre(){return this.estado==='livre'||this.estado==='golpe'&&this.t>this.m.pre+this.m.act+.05}
 tenta(a){if(a==='rolar'&&this.estado==='golpe'&&this.time===1&&this.m&&!this.m.moto&&!this.m.segura&&this.t<this.m.pre*.6&&this.st>16){this.st-=6;this.estado='livre'} // desiste do golpe antes de sair
  if(this.estado==='ar'&&this.time===1&&(a==='leve'||a==='pesado')&&!this.mergulho&&this.st>12){this.mergulho=1;this.st-=12;this.vy=Math.min(this.vy,1.5);som('vento',.8);return true}
  if(!this.livre())return false;
  if(a==='rolar'){if(this.st<12||!this.chao)return false;this.st-=12*(1-this.bn.folego);const m=Math.hypot(this.mv.x,this.mv.z),Q=this.travado&&this.alvo&&this.alvo.hp>0?this.alvo:null;if(m>.25&&Q){ // mira travada: para a frente rola, para os lados e para trás esquiva sem perder o alvo de vista
    this.dir=Math.atan2(this.mv.x,this.mv.z);const w=Math.atan2(Q.x-this.x,Q.z-this.z),d=giroAte(w,this.dir);if(Math.abs(d)<.95){this.yaw=this.dir;this.go('rolar');this.blD=.1}else{this.go('esquiva');this.lado=Math.sin(d)>0?1:-1;this.blD=.08}}
   else if(m>.25){this.dir=Math.atan2(this.mv.x,this.mv.z);if(!this.guarda){this.yaw=this.dir;this.go('rolar');this.blD=.08}else{this.go('esquiva');this.lado=Math.sin(giroAte(this.yaw,this.dir))>0?1:-1;this.blD=.06}}else{this.dir=this.yaw+Math.PI;this.go('esquiva');this.lado=1;this.blD=.06}this.inv=this.estado==='rolar'&&(this.jt&&this.jt.r.inv||.42)+this.bn.esquiva;this.beta=giroAte(this.yaw,this.dir);this.gu=0;som('vento',.4);if(this.jt&&this.jt.moto)Moto.monta(this);return true}
  if(a==='pulo'){return this.pula()}
  if(a==='tiro'){if(!this.podeTiro()||this.st<4)return false;this.st-=4;this.miraF=this.mirando?1.35:.72;this.go('mira');this.feito=false;this.blD=.1;return true}
  const E=this.est;if(E.mira&&!(a==='pesado'&&E.h)&&a!=='agarra'||this.mirando&&E.l&&a!=='rolar'){if(this.st<6)return false;this.st-=6;this.miraF=this.mirando?1.35:.62;this.go('mira');this.feito=false;this.blD=.1;return true}
  let n=a==='leve'?E.l:E.h;if(a==='agarra')n=this.arma.tipo==='maos'?'chutepesado':'pega';
  const emenda=this.a===a&&(this.estado==='golpe'||this.fase-(this.fimG||-9)<.38);if(Array.isArray(n)){this.ci=emenda?(this.ci+1)%n.length:0;n=n[this.ci]}
  if(n==='soco'&&this.a==='leve'&&this.estado==='golpe'&&this.seq%3===2)n=this.seq%6===5&&GOLPES.joelhoN?'joelhoN':'chute';if(this.capoeira&&n!=='capoF'&&a==='pesado'&&this.seq%2===0)n='chutepesado';
  let M=GOLPES[n];if(this.time===2&&a==='pesado'&&!M.pega&&Math.random()<.5)M={...M,perigo:1};if(this.st<M.st*.5)return false;this.arr=this.estado==='livre'&&this.sp>4?1:0;this.carga=0;this.hitS.length=0;this.zv=null;this.seq=this.estado==='golpe'?this.seq+1:1;this.st=Math.max(0,this.st-M.st*(1-this.bn.folego));if(this.estado!=='golpe'&&this.fase-(this.fimG||-9)>.5)this.ritmo=0;
  this.alt=M.alt&&this.a===a&&this.estado==='golpe'?!this.alt:false;this.a=a;this.go('golpe');this.m=this.alt&&M.mapaAlt?{...M,mapa:M.mapaAlt,toques:M.toquesAlt,pre:M.preAlt,f:M.f*.75}:M;this.nt=0;this.trT=null;if(E.mira)this.mirando=false;this.clip=this.alt?M.alt:M.c;this.blD=this.seq>1?.12:.09;if(M.moto)Moto.monta(this);this.feito=false;this.nh=0;this.wo=false;this.guarda=false;return true}
 pula(){if(!this.chao||this.estado!=='livre')return false;const f=this.fwd();
  // parede, muro ou barranco na frente: agarra a borda e sobe (borda.js)
  if(this.escalaBorda())return true;
  if(this.st<8)return false;this.st-=8;this.vy=5.6;this.chao=false;this.go('ar');this.blD=.08;this.agacha=false;som('vento',.35);return true}
 // golpe direto pelo nome (chefões e cenas)
 golpeia(n,o={}){const M=GOLPES[n];this.go('golpe');this.m=o.perigo||M.perigo?{...M,...o,perigo:1}:{...M,...o};this.a='esp';this.alt=false;this.clip=M.c;this.nt=0;this.trT=null;this.carga=0;this.hitS.length=0;this.zv=null;this.blD=.16;this.feito=false;this.nh=0;this.wo=false;this.guarda=false;return this}
 // gesto em laço de quem está parado: ATOS[nome](pose,tempo,pessoa)
 age(n,o){if(this.estado==='ato'&&this.at===n)return;this.go('ato');this.at=n;this.ato=ATOS[n];this.blD=.3;if(o)Object.assign(this,o)}
 clipe(c,v=1,o={}){this.go('clipe');this.cc={c,v,...o};this.blD=.18}
 toma(d,M,de,o={}){if(this.estado==='fora'||this.inv>0&&!o.certo)return 'esquiva';const f=this.fwd(),dx=this.x-de.x,dz=this.z-de.z,D=Math.hypot(dx,dz)||1,ux=dx/D,uz=dz/D,frente=-(ux*f[0]+uz*f[1])>-.1;
  const bl=this.guarda&&this.estado==='livre'&&frente&&this.st>3&&!M.segura&&!M.perigo;if(bl&&this.gT<.20+this.bn.parry&&!o.longe){this.st=Math.min(100,this.st+25);this.go('parry');this.inv=.35;return 'parry'}
  d*=100/(100+this.def*3.2);if(this.escudo>0){som('bloq',.8);return 'bloq'}
  this.hp-=bl?d*.15:d;if(bl){this.st=Math.max(0,this.st-d*1.3);if(this.st<=3){this.go('dor');this.stun=1;this.blD=.08;this.quebrou=1}}const ult=o.ult!==false,k=(bl?.4:.62)*(d>16?1.4:1),s=de.alt?1:-1;if(!bl&&!this.o.criatura)Mov.dorDe(this,M.alvo,frente,d,s);if(this.estado!=='preso'||ult){const q=(M.kb||2)*(bl?.5:1)/(this.pesado||1);this.vx+=ux*q;this.vz+=uz*q}
  if(M.alvo==='barriga'){this.rxv+=11*k;this.hxv+=4*k}else if(M.alvo==='coxa'){this.rzv+=7*k*s;this.rxv+=3*k}else{this.hxv-=12*k;this.ryv+=8*k*s;this.rxv-=4*k}
  if(this.hp<=0){this.hp=0;this.cai(ux,uz);return 'fora'}
  if(!bl&&!(this.estado==='preso'&&!ult)&&!(this.firme&&d<this.hpM*.06)&&!(this.estado==='habil'&&this.hb&&this.hb.firme)&&this.estado!=='montado'&&this.estado!=='escala'&&this.estado!=='borda'&&this.estado!=='tombo'&&this.estado!=='tonto'){this.preso=null;if(this.moto)Moto.larga(this);this.go('dor');this.stun=(M.stun||.35)*(this.pesado?.6:1);this.blD=.06}
  return bl?'bloq':'dano'}
 // jogado no chão: cai, fica um instante e levanta sozinho
 derruba(ux,uz){if(this.hp<=0||this.estado==='fora')return;this.preso=null;this.guarda=false;this.agacha=false;this.go('tombo');this.blD=.12;this.bum=0;this.vx+=ux*3;this.vz+=uz*3}
 cai(ux=0,uz=0){if(this.o.criatura){this.preso=null;if(this.o.criatura==='baitata'){this.clipe('braX',1);this.estado='fora';return}this.clipe(this.o.criatura==='mapinguari'?'mapF':this.o.criatura==='lobisomem'?'lobF':'derC',1);this.estado='fora';return}const jc=this.estado==='tombo'&&this.t>.6&&this.t<1.7;this.preso=null;this.guarda=false;this.agacha=false;{const f=this.fwd(),tr=ux*f[0]+uz*f[1]>.25;if(this.o.derrota==='derF')this.clipe('derF',1.7);else this.clipe(tr?'morT':'morC',1,{fl:((this.seq||0)+(this.id||0))%2})}this.estado='fora';if(jc)this.t=9;this.blD=.14;this.vx+=ux*1.6;this.vz+=uz*1.6;this.bum=0}
 update(dt){
  const e0=this.estado;if(this.moto&&!['golpe','rolar','esquiva','arranca'].includes(e0))Moto.larga(this);this.t+=dt*(e0==='golpe'&&!this.m.moto?this.arma.vel*(this.furia?1.15:1)*(1+this.ritmo*.06)*(this.time===2&&this.t<this.m.pre?.80:1):1);this.contra=Math.max(0,this.contra-dt);if((this.postT-=dt)<0&&this.pst>0)this.pst=Math.max(0,this.pst-dt*this.pstM*.22);
  // segurar o golpe forte carrega: o tempo do golpe para no alto
  if(e0==='golpe'&&this.a==='pesado'&&this.segura&&this.time===1&&!this.m.moto&&!this.m.pega&&!this.m.segura){const p=(this.m.toques?this.m.toques[0]:this.m.pre)*.55;if(this.t>=p&&this.carga<1&&this.t<p+.12){this.t=p;const c0=this.carga;this.carga=Math.min(1,this.carga+dt*1.35*(1+this.bn.carga));if(this.carga>=1&&c0<1)this.cheia=1}}this.bl=Math.min(1,this.bl+dt/this.blD);this.inv=Math.max(0,this.inv-dt);this.gT=this.guarda?this.gT+dt:0;this.bufT-=dt;if(this.bufT<=0)this.buf=null;if(this.escudo>0)this.escudo-=dt;
  if(this.buf&&this.tenta(this.buf))this.buf=null;const travado=this.travado&&this.alvo&&this.alvo.hp>0;
  if(this.lento>0)this.lento-=dt;if(this.estado==='nada'){this.nada(dt);return}
  const L=this.estado==='livre',mm=Math.min(1,Math.hypot(this.mv.x,this.mv.z)),A=this.alvo;let tx=0,tz=0;
  if(this.estado==='montado'){this.anima(dt);return}
  if(this.estado==='escala'){const u=clamp(this.t/this.eD,0,1),a=this.e0,b=this.e1,v=smooth(u/.72),h=smooth((u-.5)/.5);this.y=mix(a[1],b[1],v)+(v>.98?0:0);this.x=mix(a[0],b[0],h);this.z=mix(a[2],b[2],h);this.wx=this.wz=0;if(u>=1){this.y=b[1];this.go('livre');this.chao=true;this.vy=0;this.blD=.16}this.anima(dt);return}
  this.st=Math.min(100,this.st+dt*(L?(this.guarda?9:this.corre&&mm>.5&&!this.pressa?4:24):6)*(this.pressa?1.6:1));
  if(L){const tr=A&&(this.guarda||travado)&&!this.mirando;const s=(this.mirando?1.35:this.agacha?1.5:this.guarda?1.5+(travado?.4:0):this.corre?5.2*(this.pressa?1.3:1):mix(1.2,3.1,mm))*this.velX*(this.agua?.55:this.fundo&&this.eu?.88:1)*(this.lento>0?.5:1)*(tr&&this.corre?.80+.20*clamp((this.mv.x*(A.x-this.x)+this.mv.z*(A.z-this.z))/(Math.hypot(A.x-this.x,A.z-this.z)*mm||1)+.6,0,1):1);if(mm>.08){tx=this.mv.x/mm*s*Math.min(1,mm*1.4);tz=this.mv.z/mm*s*Math.min(1,mm*1.4)}
   let w=null;if(this.mirando&&this.dirMira)w=Math.atan2(this.dirMira.x,this.dirMira.z);else if(tr)w=Math.atan2(A.x-this.x,A.z-this.z);else if(mm>.08)w=Math.atan2(this.mv.x,this.mv.z);if(w!==null)this.yaw+=giroAte(this.yaw,w)*(1-Math.exp(-dt*(tr?12:11)))}
  else if(this.estado==='ar'){tx=this.wx;tz=this.wz;if(mm>.1){tx=mix(this.wx,this.mv.x*4.6,.06);tz=mix(this.wz,this.mv.z*4.6,.06);this.yaw+=giroAte(this.yaw,Math.atan2(this.mv.x,this.mv.z))*(1-Math.exp(-dt*5))}}
  else if(this.estado==='golpe'){const M=this.m,f=this.fwd();if(M.moto){const d=A&&A.hp>0?Math.hypot(A.x-this.x,A.z-this.z):9;if(A&&A.hp>0)this.yaw+=giroAte(this.yaw,Math.atan2(A.x-this.x,A.z-this.z))*(1-Math.exp(-dt*10));if(this.t>.14&&this.t<.54){const s=Math.min(7.5,Math.max(0,(d-2.4)*5));tx=f[0]*s;tz=f[1]*s}}
   else if(A&&A.hp>0){const dx=A.x-this.x,dz=A.z-this.z,d=Math.hypot(dx,dz);if(this.t<M.pre)this.yaw+=giroAte(this.yaw,Math.atan2(dx,dz))*(1-Math.exp(-dt*16));const q=M.al+(this.arma.comp||0)*(M.arma?1:0);if(this.t<M.pre+M.act*.4&&this.t>M.pre*.25&&d>.85+(A.raio||.3)*.6){const s=Math.min(this.arr?8.5:6.5,M.av/(M.pre*.6)*(this.arr?1.6:1)+Math.max(0,d-q)*4.5);tx=f[0]*s;tz=f[1]*s}}else if(this.t<M.pre){tx=f[0]*M.av/M.pre;tz=f[1]*M.av/M.pre}}
  else if(this.estado==='rolar'){const r=this.jt&&this.jt.r,s=r?r.moto?(this.t<r.D*.8?r.v:r.v*Math.max(.1,1-(this.t-r.D*.8)/(r.D*.2))):r.estrela2?this.estrelaV(r.estrela2,r.D):(this.t<r.D*.74?r.v:1.3):this.t<.62?5.6:1.4;tx=Math.sin(this.dir)*s;tz=Math.cos(this.dir)*s}
  else if(this.estado==='golpe2'){}
  else if(this.estado==='esquiva'){const E=this.jt&&this.jt.estrela,s=E?this.estrelaV(E,this.jt.eD):this.jt&&this.jt.moto?7.2*smooth(this.t/.07)*Math.max(0,1-this.t/this.jt.eD):5*Math.max(0,1-this.t/(this.jt?this.jt.eD*.85:.40));if(travado)this.yaw+=giroAte(this.yaw,Math.atan2(A.x-this.x,A.z-this.z))*(1-Math.exp(-dt*12));tx=Math.sin(this.dir)*s;tz=Math.cos(this.dir)*s}
  else if(this.estado==='habil'){const H=this.hb;if(H.passo)H.passo(this,dt);if(this.hb){const q=this.hbo;tx=q.vx;tz=q.vz;if(H.inv&&this.t>=H.inv[0]&&this.t<H.inv[1])this.inv=Math.max(this.inv,.05)}}
  else if(this.estado==='arranca'){tx=Math.sin(this.yaw)*15;tz=Math.cos(this.yaw)*15}
  else if(this.estado==='mira'&&this.mirando&&this.dirMira)this.yaw+=giroAte(this.yaw,Math.atan2(this.dirMira.x,this.dirMira.z))*(1-Math.exp(-dt*18));
  else if(this.estado==='mira'&&A)this.yaw+=giroAte(this.yaw,Math.atan2(A.x-this.x,A.z-this.z))*(1-Math.exp(-dt*18));
  const k=1-Math.exp(-dt*(this.estado==='ar'?2:this.estado==='habil'?40:L?mm>.08?10:14:this.jt&&this.jt.estrela&&(this.estado==='rolar'||this.estado==='esquiva')?60:16));this.wx+=(tx-this.wx)*k;this.wz+=(tz-this.wz)*k;const fr=Math.exp(-dt*6);this.vx*=fr;this.vz*=fr;
  this.x+=(this.wx+this.vx)*dt;this.z+=(this.wz+this.vz)*dt;this.sp=Math.hypot(this.wx,this.wz);
  this.bat=Mundo.colide(this,.34,this.y);const lm=462;this.x=clamp(this.x,-lm,lm);this.z=clamp(this.z,-lm,546);
  // gravidade
  const h=Mundo.chao(this.x,this.z,this.y+(this.chao?.25:0));this.agua=h<-.25&&this.y<.2&&!this.fundo;
  if(this.chao){if(this.y-h>.75){this.chao=false;this.vy=0;if(L){this.go('ar')}}else this.y+=(h-this.y)*(1-Math.exp(-dt*22))}
  if(!this.chao){this.vy-=(this.fundo?8.5:this.leveza?4.6:14.5)*dt;this.y+=this.vy*dt;if(this.mergulho)this.vy-=16*dt;if(this.y<=h){const q=-this.vy;this.y=h;this.chao=true;this.vy=0;if(this.mergulho){this.mergulho=0;if(this.aoMergulho)this.aoMergulho(q)}if(this.estado==='ar'){this.go('livre');this.blD=.10;this.pouso=clamp(q/9,.35,1.25);this.pousoT=0;this.pePulo=!this.pePulo}som('passo',2);if(q>12.5&&this.aoCair)this.aoCair((q-12.5)*9)}}
  if(this.eu&&!this.fundo&&h<-1.25&&this.y<-.62&&this.estado!=='preso'&&this.estado!=='fora'&&this.estado!=='clipe'){this.go('nada');this.vn=this.vy*.35;this.vy=0;this.chao=true;this.blD=.25;this.ox=this.ox??100;if(this.aoMolhar)this.aoMolhar()}
  if(this.y<-1.0&&this.estado!=='nada'&&!this.fundo){this.y=-1.0;this.chao=true;this.vy=0}
  // fins de estado
  const T=this.t;if(this.estado==='tonto'&&T>=(this.tonto||2.6)){this.go('livre');this.blD=.25}if(this.estado!=='ar')this.mergulho=0;
  if(this.estado==='habil'&&(!this.hb||T>=this.hb.dur)){this.go('livre');this.blD=.2}
  if(this.estado==='golpe'&&T>=this.m.pre+this.m.act+this.m.rec){this.go('livre');this.blD=this.m.moto?.26:.22}
  if(this.estado==='tombo'){if(!this.bum&&T>.60){this.bum=1;som('queda',.6)}if(T>=2.15){this.go('livre');this.blD=.22;this.inv=.3}}
  if(this.estado==='preso'){const q=this.preso;const bal=q&&q.estado==='golpe'&&q.m.balanca;if(bal&&T<8){const H=q.J[bal==='boca'?19:11],k=1-Math.exp(-dt*26),y=Math.max(Mundo.chao(this.x,this.z,this.y+.6),H.y-(bal==='boca'?.75:1.0)),f=q.fwd(),D=bal==='boca'?.25:.12;this.x+=(H.x+f[0]*D-this.x)*k;this.z+=(H.z+f[1]*D-this.z)*k;this.y+=(y-this.y)*k;this.wx=this.wz=0;this.chao=true;this.tomba=clamp(1.5-(H.y-q.y-1.0)*.9,-.3,1.7)}else if(!q||!(q.estado==='golpe'&&q.m.segura||q.estado==='furtivo')||T>3.6){this.tomba=0;this.preso=null;this.go('livre')}else if(q.duo){}else if(!bal){const f=q.fwd(),kk=1-Math.exp(-dt*18),D=q.estado==='furtivo'?.42:.78;this.x+=(q.x+f[0]*D-this.x)*kk;this.z+=(q.z+f[1]*D-this.z)*kk;if(q.estado==='furtivo')this.yaw=q.yaw}}
  if(this.estado==='parry'&&T>=.30){this.go('livre')}if(this.estado==='esquiva'&&T>=(this.jt?this.jt.eD:.40)){this.go('livre');this.blD=.16}if(this.estado==='rolar'&&T>=(this.jt&&this.jt.r?this.jt.r.D:.82)){this.go('livre');this.blD=.14}if(this.estado==='dor'&&T>=this.stun){this.go('livre');this.blD=.2}
  if(this.estado==='mira'&&T>=(this.miraT||.42)+(this.arma.rec||.30)*(this.recM||1)){this.go('livre');this.blD=.2}if(this.estado==='arranca'&&T>=.55){this.go('livre')}if(this.estado==='giro'&&T>=.75){this.go('livre')}if(this.estado==='pisada'&&T>=.80){this.go('livre')}if(this.estado==='usa'&&T>=.7){this.go('livre')}
  if(this.estado==='fora'&&!this.bum&&T*this.cc.v>({derF:2.45,morC:.9,morT:.86}[this.cc.c]||this.cc.bum||1.85)){this.bum=1;som('queda',.7)}
  if(this.estado==='furtivo'&&this.duo)Duo.lugar(this.duo);
  // passos
  if(this.chao&&this.sp>1&&!this.agacha){const q=Math.floor(this.ph*2);if(q!==this.pq){this.pq=q;if(this.eu)som('passo',this.cor>.5?1.6:.9)}}
  this.anima(dt)}
 // velocidade do corpo tirada do caminho da estrela no vídeo, para as mãos não escorregarem no chão
 estrelaV(E,D){const X=CLIPS.estrela.dx,x=clamp(mix(E[0],E[1],this.t/D)*20,0,X.length-1.001),i=Math.floor(x);return (X[i+1]-X[i])*20*(E[1]-E[0])/D*E[2]}
 estrela(p,E,D){const b=this.beta,e=b>=0,o=giroAte(0,b-(e?1:-1)*Math.PI/2),u=this.t/D;sample('estrela',mix(E[0],E[1],clamp(u,0,1)),p,false,!e);rotUp(p,1,o*smooth(u/.16)*(1-smooth((u-.80)/.2)),TODAS)}
 // rolamento de cada classe: começo e fim do vídeo, com o giro do corpo no meio
 rola(p,t){const r=this.jt.r,D=r.D,B=Humano.B,A=Humano.A;if(r.m){let i=0;while(i<r.m.length-2&&r.m[i+1][0]<t)i++;const a=r.m[i],b=r.m[i+1];sample(r.c,mix(a[1],b[1],clamp((t-a[0])/(b[0]-a[0]),0,1)),p,false);return}
  const u=clamp(t/D,0,1);sample(r.c,mix(r.i[0],r.i[1],clamp(u/.26,0,1)),p,false);const wf=smooth((u-.62)/.2);if(wf>0){sample(r.c,mix(r.f[0],r.f[1],clamp((u-.68)/.32,0,1)),B,false);lerpP(p,B,wf,p)}
  const tk=smooth((u-.10)/.18)*(1-smooth((u-.66)/.2));
  if(r.estrela){const w=smooth(u/.18)*(1-smooth((u-.74)/.22));fixLen(p);for(const [a,b,c,h,s] of EIXOS)ik(p,a,b,c,h,.29,.26,s*.30,p[13]+.50,p[14]+.02,w);for(const [h,k,a,o,s] of[[1,12,14,16,1],[2,13,15,17,-1]])ik(p,h,k,a,o,.44,.43,s*.62,p[1]-.60,p[2],w)}
  else{let cy=0,cz=0,cx=0;for(let j=0;j<20;j++){cx+=p[j*3]/20;cy+=p[j*3+1]/20;cz+=p[j*3+2]/20}sample('rolar',.68,A,false);let ay=0,az=0;for(let j=0;j<20;j++){ay+=A[j*3+1]/20;az+=A[j*3+2]/20}for(let j=0;j<20;j++){p[j*3]=mix(p[j*3],cx+A[j*3]*.75,tk);p[j*3+1]=mix(p[j*3+1],cy+(A[j*3+1]-ay)*.76,tk);p[j*3+2]=mix(p[j*3+2],cz+(A[j*3+2]-az)*.7,tk)}}
  if(r.lado)rotUp(p,1,-Math.PI/2*smooth(u/.16)*(1-smooth((u-.80)/.18)),TODAS);
  const a=(r.estrela?smooth((u-.10)/.72):smooth((u-.14)/.58))*TAU;let cy=0,cz=0;for(let j=0;j<20;j++){cy+=p[j*3+1]/20;cz+=p[j*3+2]/20}const c=Math.cos(a),s=Math.sin(a);for(let j=0;j<20;j++){const y=p[j*3+1]-cy,z=p[j*3+2]-cz;p[j*3+1]=cy+y*c-z*s;p[j*3+2]=z*c+y*s}}
 anima(dt){
  this.fase+=dt;if(this.semAnima){this.idt=0;return}
  const C=this.corpo,p=this.pose,A=Humano.A,B=Humano.B,e=this.estado,t=this.t,es=this.esc,tp=this.arma.tipo,jt=this.jt,perto=this.lod<2,nm=this.o.criatura?1:smooth(Mov.saque(this,dt,e));
  // estalo do pulso
  {const M=this.m;let a=PULSO[tp];if(e==='golpe'&&!M.pega){let n;if(M.toques){for(const h of M.toques)if(h>t-.10){n=h;break}}else if(M.pre+.03>t-.10)n=M.pre+.03;a=M.ponta?1.42:n===undefined?.8:t<n-.12?-.15:t<n+.03?(tp==='lamina'?.75:.45):1.2}else if(this.cor>.5&&this.est.duas)a=.15;C.punho+=(a-C.punho)*(1-Math.exp(-dt*(e==='golpe'?30:12)));C.dF=null;C.dF2=null;C.desl=0}
  const f0=Math.sin(this.yaw),f1=Math.cos(this.yaw);let gy=clamp(giroAte(this.yawA,this.yaw)/Math.max(dt,.004),-8,8);this.yawA=this.yaw;
  const duo=e==='preso'&&this.preso&&this.preso.duo?1:e==='furtivo'&&this.duo?2:0;
  if(duo){this.anda=0;this.cor=0;this.ag*=Math.exp(-dt*10);this.gW=0;this.idA=null;if(duo===1)Duo.vitima(this,p);else Duo.autor(this,p,t)}else if(e==='livre'||e==='dor'||e==='preso'||e==='mira'||e==='usa'){
   const id=this.o.criatura?'paradoA':(this.calmo=e==='livre'&&!this.emLuta&&!this.guarda&&!this.mirando&&this.modo!=='luta'&&!(this.fimG>this.fase-1.8))?Mov.descanso(this):jt&&jt.g&&!this.est.mira&&!(this.guarda&&tp==='maos')?'ginga':tp==='maos'&&(this.guarda||this.emLuta)?'guarda':this.est.p&&(this.emLuta||tp!=='tiro')?this.est.p:'paradoA',gin=id==='ginga';
   if(id!==this.idA||!!this.emLuta!==this.lutA){this.rp=.7;this.lutA=!!this.emLuta}if(id!==this.idA){if(this.idA&&this.anda<.5&&this.bl>=1){this.prev.set(this.last);this.vel.fill(0);this.bl=0;this.blD=.24}this.idA=id}
   // direção do movimento no referencial do corpo: anda de frente, de lado ou de costas com as pernas certas
   const vf=this.wx*f0+this.wz*f1,vl=this.wx*f1-this.wz*f0,sp=this.sp;let tras=this.tras||0;
   if(sp>.35){const a=Math.atan2(vl,vf),aa=Math.abs(a);tras=this.tras=aa>(tras?1.45:1.95)?1:0;const m=tras?a-Math.sign(a)*Math.PI:a;this.mA+=(m-this.mA)*(1-Math.exp(-dt*13))}else this.mA*=Math.exp(-dt*6);
   this.anda+=(clamp(sp/.9,0,1)-this.anda)*(1-Math.exp(-dt*(sp<.3?9:12)));this.cor+=((!this.agacha&&!this.guarda&&!this.mirando&&!this.agua?smooth((sp-2.2)/1.3):0)-this.cor)*(1-Math.exp(-dt*8));
   if(gin&&this.anda<.06){this.gp+=dt/2.6*(this.emLuta?1.14:1);this.ph=this.gp-.25}
   if(this.anda>.01){const an=jt&&jt.anda&&!tras&&Math.abs(this.mA)<.7?jt.anda:'andar',Ma=marcha(an),Mc=marcha('correr'),v=Math.max(.25,sp/es),ap=mix(.60,.40,this.cor),va=Ma.a0/(ap*Ma.T),vc=Mc.a0/(ap*Mc.T),ka=clamp(Math.pow(v/va,.5),.5,1.35),kc=clamp(Math.pow(v/vc,.5),.6,1.6),r=mix(v/(va*ka*Ma.T),Math.min(2.4,v/(vc*kc*Mc.T)),this.cor)*(tras?-1:1);
    this.ph+=dt*r;if(gin)this.gp=this.ph+.25;const ph=this.ph;this.cic=ph*Ma.T;
    if(this.cor<.99||this.ag>.02){sample(an,(ph+Ma.f0)*Ma.T,A,true);if(perto||this.lod<3&&Math.abs(this.mA)>.3){passada(A,Ma,this.mA,clamp(v*ap/(Ma.a0*Math.abs(r)),.3,1.8),ph,ap,gin?1.5:1,gin?.07:0)}}
    if(this.cor>.01){sample('correr',(ph+Mc.f0)*Mc.T,B,true);if(perto||this.lod<3&&Math.abs(this.mA)>.3)passada(B,Mc,this.mA,clamp(v*ap/(Mc.a0*Math.abs(r)),.3,1.8),ph,ap)}}
   if(gin)sample('ginga',this.gp*2.6,p,true);else{const n=CLIPS[id].f.length/20-.05,u=(this.fase*.8)%(2*n);sample(id,u<n?u:2*n-u,p,false)}
   if(this.anda>.01){const w=this.anda,wu=w*(gin?.12:this.calmo||this.o.criatura?0:.18);for(let i=0;i<9;i++){const j=PERNAS[i]*3;p[j]+=(A[j]-p[j])*w;p[j+1]+=(A[j+1]-p[j+1])*w;p[j+2]+=(A[j+2]-p[j+2])*w}for(let i=0;i<11;i++){const j=UP[i]*3;p[j]+=(A[j]-p[j])*wu;p[j+1]+=(A[j+1]-p[j+1])*wu;p[j+2]+=(A[j+2]-p[j+2])*wu}
    if(this.cor>.01){const c=this.cor,cu=this.o.criatura?c:0;for(let i=0;i<9;i++){const j=PERNAS[i]*3;p[j]+=(B[j]-p[j])*c;p[j+1]+=(B[j+1]-p[j+1])*c;p[j+2]+=(B[j+2]-p[j+2])*c}for(let i=0;i<11;i++){const j=UP[i]*3;p[j]+=(B[j]-p[j])*cu;p[j+1]+=(B[j+1]-p[j+1])*cu;p[j+2]+=(B[j+2]-p[j+2])*cu}}}
   if(this.cor>.05&&!tras)rotUp(p,0,(this.o.criatura?.13:.25)*this.cor*Math.cos(this.mA));if(this.anda>.02&&!this.o.criatura&&!gin&&this.ag<.95)Mov.balanca(this,p,this.ph,this.anda,this.cor,sp/es,Math.max(this.calmo?1:0,this.cor*(tras?.5:1))*(1-this.ag)*(LONGAS[this.armaId]&&C.naMao>.5?0:1),tras?-1:1);
   if((this.emLuta||this.guarda)&&!gin&&!this.o.criatura&&!this.calmo)Mov.base(this,p,(1-this.anda)*(1-this.ag),e==='mira'||this.mirando?.55:1);if(e==='livre'||e==='usa')Mov.pousa(this,p,dt);if(e==='dor'&&!this.o.criatura&&this.ag<.5)Mov.dor(this,p,t);
   // respiração: peito sobe e desce, mais forte com pouco fôlego
   if(perto){const c=1-(this.st===undefined?1:this.st/100),q=Math.sin(this.fase*(2.1+3*c)),m=(1-this.anda*.7)*(.012+.020*c);rotUp(p,0,-q*m);const o=q*m*.55;p[13]+=o;p[16]+=o;p[55]+=o*.5}
   this.gW+=((this.guarda&&e==='livre'?1:0)-this.gW)*(1-Math.exp(-dt*18));
   this.ag+=((this.agacha?1:0)-this.ag)*(1-Math.exp(-dt*11));
   if(this.ag>.02){if(this.anda<=.01)A.set(p);Mov.agacha(this,p,A,this.ag)}
  }else{this.gW*=Math.exp(-dt*14);this.ag*=Math.exp(-dt*10);this.idA=null;if(e!=='ar'&&e!=='rolar'){this.anda=0;this.cor*=Math.exp(-dt*12)}
   if(e==='golpe'){const M=this.m,h=CLIPS[this.clip].hit,T=(CLIPS[this.clip].f.length-1)/20;let c;if(M.mapa)c=doMapa(M.mapa,t);else if(t<M.pre)c=h*Math.pow(t/M.pre,1.25);else if(t<M.pre+M.act)c=h+(t-M.pre)*.25;else c=mix(h+M.act*.25,T,smooth((t-M.pre-M.act)/M.rec)*.9);sample(this.clip,c,p,false);Mov.golpe(this,p,t)}
   else if((e==='esquiva'||e==='rolar'||e==='arranca')&&jt&&jt.moto)Moto.pose(this,p,t);
   else if(e==='esquiva'&&jt&&jt.estrela)this.estrela(p,jt.estrela,jt.eD);
   else if(e==='rolar'&&jt&&jt.r.estrela2)this.estrela(p,jt.r.estrela2,jt.r.D);
   else if(e==='tombo')sample('tomba',t,p,false);
   else if(e==='esquiva'&&this.jt){const q=this.jt.e[this.lado>0?0:1];sample(q[0],mix(q[1],q[2],clamp(t/this.jt.eD,0,1)),p,false)}
   else if(e==='esquiva')sample(tp==='maos'?'esquiva':this.lado>0?'esquivaA':'esquivaB',Math.min(.75,.1+t*1.8),p,false,tp==='maos'&&this.lado>0);
   else if(e==='parry')sample('parry',.25+t*2,p,false);
   else if(e==='clipe'||e==='fora'){const q=this.cc,T=(CLIPS[q.c].f.length-1)/20;let u=t*q.v+(q.t0||0);if(q.hi&&u>q.hi){const D=q.hi-q.lo;const w=(u-q.hi)%(2*D);u=w<D?q.hi-w:q.lo+w-D}sample(q.c,Math.min(u,T),p,false,!!q.fl)}
   else if(e==='furtivo')sample('puxa',Math.min(1.9,.15+t*1.25),p,false);
   else if(e==='escala'){sample('escalar',clamp(t/this.eD,0,1)*1.75+.25,p,false)}
   else if(e==='ar')Mov.ar(this,p,t);
   else if(e==='arranca'){this.cic+=dt*2.6;sample('correr',this.cic,p,true);rotUp(p,0,.35)}
   else if(e==='giro'){sample(jt&&jt.g?'cap1':'chute',jt&&jt.g?.68:.62,p,false);const a=t/.75*TAU*2;rotUp(p,1,-a,TODAS)}
   else if(e==='pisada'){const u=t/.80;sample('pulo',u<.45?.45:.2,p,false);if(u>.4)for(const j of TODAS)p[j*3+1]-=0;this.sobe=Math.max(0,Math.sin(Math.min(1,u/.55)*Math.PI))*.9}
   else if(e==='ato'){sample('paradoA',.2+.3*Math.sin(this.fase*.7),p,false);this.ato(p,t,this)}
   else if(e==='borda')this.poseBorda(p,t);
   else if(e==='nada')this.poseNada(p,t);
   else if(e==='tonto'&&this.o.criatura){const c=this.o.criatura==='mapinguari'?'mapD':this.o.criatura==='lobisomem'?'lobD':'mapD',T=(CLIPS[c].f.length-1)/20,u=t%(2*T-.2);sample(c,u<T?u:2*T-.2-u,p,false,this.o.criatura==='cuca')}
   else if(e==='tonto'){const L=(CLIPS.implora.f.length-1)/20;sample('implora',Math.min(L,t<.35?t*.9:.32+((t-.35)*.55)%Math.max(.2,L-.4)),p,false);const w=Math.sin(t*3.1)*.09;rotUp(p,2,w);rotUp(p,1,Math.sin(t*2.1)*.14)}
   else if(e==='habil'&&this.hb)this.hb.pose(this,p,t);
   else if(e==='montado'){sample('paradoA',.2,p,false)}
   else if(e==='rolar'&&this.jt&&this.jt.r)this.rola(p,t);
   else if(e==='rolar'){const T=t*1.12;
     if(T<.20)sample('rolar',.25+T/.20*.40,p,false);else{sample('rolar',.68,p,false);const u=smooth((T-.20)/.50),tk=Math.sin(Math.PI*clamp((T-.14)/.66,0,1));let cy=0,cz=0;for(let j=0;j<20;j++){cy+=p[j*3+1]/20;cz+=p[j*3+2]/20}for(let j=0;j<20;j++){p[j*3]*=1-.25*tk;p[j*3+1]=cy+(p[j*3+1]-cy)*(1-.24*tk);p[j*3+2]=cz+(p[j*3+2]-cz)*(1-.32*tk)}
      const a=u*TAU,c=Math.cos(a),s=Math.sin(a);for(let j=0;j<20;j++){const y=p[j*3+1]-cy,z=p[j*3+2]-cz;p[j*3+1]=cy+y*c-z*s;p[j*3+2]=z*c+y*s}if(T>.50){A.set(p);sample('relax',0,A,false);const cy2=A[1];Mov.agacha(this,A,A,1);lerpP(p,A,smooth((T-.50)/.16),p);if(T>.70){sample('correr',.1,B,true);lerpP(p,B,smooth((T-.70)/.22),p)}}}}}
  if(e==='golpe'&&this.m.moto)Moto.poseGolpe(this,p,t);
  fixLen(p);const cs=f1,sn=f0,f=_f2;f[0]=sn;f[1]=cs;const lw=(v)=>[v.x*cs-v.z*sn,v.y,v.x*sn+v.z*cs]; // mundo -> corpo
  if(this.gW>.02&&tp!=='maos'){const G=Humano.C;sample('guardaD',.3+.5*Math.abs(Math.sin(this.fase)),G,false);lerpP(p,G,this.gW,p);fixLen(p);ik(p,4,6,8,10,.29,.26,p[54]+.035,p[55]-.10,p[56]+.19,this.gW)}
  else if(this.gW>.02){const w=this.gW;rotUp(p,0,.16*w);for(const [a,b,c,h,s] of EIXOS)ik(p,a,b,c,h,.29,.26,p[54]+s*.055,p[55]-.06,p[56]+.20,w)}
  C.dedos.visible=tp!=='maos'&&!this.est.duas&&!this.est.mira&&(this.gW>.45||e==='parry');C.hands[0].visible=!C.dedos.visible;
  if(e==='preso'&&this.preso&&this.preso.m&&this.preso.m.balanca){const w=Math.sin(t*17)*.35;for(const [a,b,c,h,q] of EIXOS)ik(p,a,b,c,h,.29,.26,q*.42,p[a*3+1]+.18+w*q,p[a*3+2]+.25,.9);rotUp(p,2,w*.4);rotUp(p,0,this.tomba||0,TODAS);p.sf=1}else if(e==='preso'&&!duo){rotUp(p,0,this.preso&&this.preso.estado==='furtivo'?-.35:-.18+.05*Math.sin(t*22));rotUp(p,0,-.25,CAB,3)}
  if(e==='golpe'&&this.m.sacode&&t>.35&&t<2.3){const w=smooth((t-.35)/.2)*(1-smooth((t-2.1)/.2));rotUp(p,1,Math.sin(t*8.5)*.55*w);rotUp(p,0,.20*w)}
  if(C.rabada!==undefined||e==='golpe'&&this.m.rabada)C.rabada=e==='golpe'&&this.m.rabada?smooth((t-.45)/.3)*(1-smooth((t-1.4)/.3)):0;
  if(e==='furtivo'&&!duo){ik(p,4,6,8,10,.29,.26,-.06,1.42,.36,smooth(t/.18));const w=smooth((t-.45)/.14)*(1-smooth((t-.8)/.2));ik(p,5,7,9,11,.29,.26,.0,1.22,.40,w)}
  const al=this.alvo,dist=al?Math.max(.45,(Math.hypot(al.x-this.x,al.z-this.z)-(al.raio||.3)*.55)/es):1.1,ya=al?clamp((al.y+(al.altura||1.5)-this.y)/es,.42,1.62):1.45;
  if(e==='golpe'&&(this.m.pega||this.m.segura)){const M=this.m,w=M.segura?1-smooth((t-(M.pre+M.act))/.2):t<M.pre+M.act?smooth((t-.10)/.22):1-smooth((t-M.pre-M.act)/.2);ik(p,4,6,8,10,.29,.26,0,1.36,Math.min(dist-.05,.62),w)}
  if(e==='golpe'&&!this.m.pega){const M=this.m,a=(M.fiel??1)*(M.toques?toqueW(M.toques,t):t<M.pre?smooth((t-M.pre*.45)/(M.pre*.55)):1-smooth((t-M.pre-M.act)/(M.rec*.55)));
   if(a>.01){if(!M.perna){const Rr=this.clip!=='soco'&&!M.esq,sh=Rr?5:4,s=Rr?-1:1;rotUp(p,1,(Rr?.42:-.42)*a*(M.arma&&!M.ponta?.35:1)*(M.fiel?.4:1));rotUp(p,0,(.13+Math.max(0,1.35-ya)*.62)*a);const cm=(this.arma.comp||0)*(M.arma?1:0),d=clamp(dist-(M.arma?cm*.75+.05:.02),.30,.74),y=M.arma&&!M.ponta?ya-.05:ya+(al?0:.1);ik(p,sh,sh+2,sh+4,sh+6,.29,.26,s*.02,y,d,a);const q=(sh+4)*3,H=(sh+6)*3,v=[s*.02-p[sh*3],y-p[sh*3+1],d+.2-p[sh*3+2]],l=Math.hypot(...v)||1;for(let i=0;i<3;i++)p[H+i]=mix(p[H+i],p[q+i]+v[i]/l*.09,a)}
    else{const Rr=this.clip==='chute'||M.perna==='D',hp=Rr?2:1,y=M.alto?clamp(ya,.5,1.55):clamp(M.alvo==='coxa'?Math.min(ya*.62,.80):Math.min(ya,1.12),.35,1.2);ik(p,hp,hp+11,hp+13,hp+15,.44,.43,Rr?-.06:0,y,Math.min(dist+.05,1.05),a*(Rr?.9:1));const an=(hp+13)*3,to=(hp+15)*3,v=Rr?[.55,.25,.6]:[0,.95,.32],l=Math.hypot(...v);for(let i=0;i<3;i++)p[to+i]=mix(p[to+i],p[an+i]+v[i]/l*.17,a)}}}
  // arco e espingarda
  const mirar=e==='mira'||this.mirando&&(e==='livre')||this.est.mira&&this.emLuta&&e==='livre'&&this.cor<.3&&!this.guarda&&tp!=='tiro'&&this.armaId!=='arco',wl=(v)=>V(v[0]*cs+v[2]*sn,v[1],-v[0]*sn+v[2]*cs);
  this.mw=(this.mw||0)+((mirar?1:0)-(this.mw||0))*(1-Math.exp(-dt*(e==='mira'?26:14)));let usou=false;
  if(this.mw>.02&&(this.est.mira||tp==='dupla'||this.arma.par)&&['livre','mira','dor'].includes(e)){const w=this.mw*(tp==='arco'&&e!=='mira'&&!this.mirando?.75:1),pm=this.miraT||.42,pux=e==='mira'?(t<pm?smooth(t/pm):Math.max(0,1-(t-pm)*14)):0;const dir=this.dirMira||V(f[0],0,f[1]),dl=lw(dir);const el=clamp(dir.y,-.6,.6),rc=e==='mira'&&t>pm?Math.max(0,1-(t-pm)*4.2):0;usou=true;
   if(tp==='arco'&&this.armaId==='arco'){const px=this.pux=e==='mira'?(t<pm?Math.max(this.mirando?.92:0,smooth(t/(pm*.8))):0):this.mirando&&(this.recA||0)<=0?.92*smooth(this.mw):0;Pegada.arco(this,p,w,dl,px);C.dF=V(0,1,0).addScaledVector(dir,-el).normalize();C.nF=dir.clone()}
   else if(tp==='arco'){rotUp(p,1,.5*w);ik(p,4,6,8,10,.29,.26,.06,1.46+el*.5,.56,w);ik(p,5,7,9,11,.29,.26,mix(.02,-.10,pux),1.47+el*.15,mix(.44,.14,pux),w);C.dF=V(0,1,0).addScaledVector(dir,-el).normalize();C.nF=dir.clone()}
   else if(LONGAS[this.armaId]){const R=(this.arma.rec||.3)*(this.recM||1),rl=e==='mira'&&t>pm+.22?clamp((t-pm-.22)/(R-.22),0,1):0;fixLen(p);const d=Pegada.mira(this,p,w,dl,rc,rl);C.dF=wl(d).normalize();C.nF=V(0,1,0).addScaledVector(C.dF,-C.dF.y).normalize();this.dL=d}
   else if(tp==='dupla'||this.arma.par){ik(p,4,6,8,10,.29,.26,p[12]+dl[0]*.52-.10*w,p[13]+dl[1]*.52+.03+rc*.07,p[14]+dl[2]*.52-rc*.05,w);C.dF2=dir.clone();C.dF2.y+=rc*.45;C.dF2.normalize()}
   else{ // corpo de lado, coronha no ombro, cano na linha da mira; o coice é o do vídeo
    sample('polT',e==='mira'&&t>pm?.86+(t-pm)*1.2:.74,B,false);if(this.arma.longa||this.armaId==='espingarda'){for(const j of UP)for(let q=0;q<3;q++)p[j*3+q]=mix(p[j*3+q],B[j*3+q]-B[q]+p[q],w);if(this.anda<.3)for(const j of PERNAS)for(let q=0;q<3;q++)p[j*3+q]=mix(p[j*3+q],B[j*3+q],w*(1-this.anda))}fixLen(p);
    const sx=p[15]*.55+p[12]*.05,sy=p[16]-.045,sz=p[17],L=this.arma.curta?[.42,.40]:[.24,.56],dy=rc*.30,d=[dl[0],dl[1]+dy,dl[2]],ld=Math.hypot(...d);for(let q=0;q<3;q++)d[q]/=ld;
    ik(p,5,7,9,11,.29,.26,sx+d[0]*(L[0]-rc*.06),sy+d[1]*L[0],sz+d[2]*(L[0]-rc*.06),w);ik(p,4,6,8,10,.29,.26,sx+d[0]*L[1]+.01,sy+d[1]*L[1]-.02,sz+d[2]*L[1],w);
    p[54]=mix(p[54],sx+.02,w*.45);C.dF=wl(d).normalize();C.nF=V(0,1,0).addScaledVector(C.dF,-C.dF.y).normalize();this.dL=d}}
  // lança girando na frente do corpo
  if(e==='golpe'&&this.m.helice){const w=smooth(t/.12)*(1-smooth((t-1.16)/.2)),a=-1.2+smooth(clamp(t/1.2,0,1)*.9+.05)*TAU*2.75;ik(p,5,7,9,11,.29,.26,-.02,1.36+.05*Math.sin(a),.46,w);ik(p,4,6,8,10,.29,.26,.05,1.36-.05*Math.sin(a),.46,w);const d=[.12,Math.cos(a),Math.sin(a)];C.dF=wl(d).normalize();C.nF=wl([1,0,0]).addScaledVector(C.dF,-.12).normalize();C.desl=-.42*w;this.dL=d;usou=true}
  // arma de fogo longa fora da mira: cano para baixo, pronta ou cruzada no peito correndo
  else if(!usou&&nm>.02&&LONGAS[this.armaId]&&(e==='livre'||e==='dor'||e==='usa')){const S0=nm<.99?p.slice():null,d=Pegada.livre(this,p,dt),q0=S0&&lerpP(S0,p,nm,p),D=this.dL||d,k=1-Math.exp(-dt*14);this.dL=D.map((v,i)=>mix(v,d[i],k));const q=Math.hypot(...this.dL)||1;this.dL=this.dL.map(v=>v/q);C.dF=wl(this.dL);const u=V(0,1,0);C.nF=u.addScaledVector(C.dF,-u.dot(C.dF)).normalize()}
  // arma longa segue a linha entre as duas mãos gravadas
  else if(this.est.maos2&&nm>.5&&!usou&&!['fora','escala','borda','furtivo','clipe','preso','montado'].includes(e)){let d=[p[24]-p[27],p[25]-p[28],p[26]-p[29]],l=Math.hypot(...d);const solto=e==='livre'&&!this.emLuta&&!this.agacha,lan=this.armaId==='lanca'||this.armaId==='arpao';
   if(solto||e==='rolar'&&this.jt&&this.jt.r.estrela||l<.12||this.cor>.5)d=lan?(this.cor>.5?[.1,.35,.9]:solto?[.03,1,.10]:this.dL||[0,.2,1]):this.cor>.5?[.75,.55,.45]:solto?[.02,-.86,.5]:this.dL||[.6,-.4,.6];else if(lan&&e==='golpe'){const w=smooth((t-this.m.pre*.3)/(this.m.pre*.6)),yy=al?clamp((ya-p[28])*.5,-.35,.25):0;d=d.map((v,i)=>mix(v/l,[0,yy,1][i],w))}else if(lan&&e==='livre')d=[d[0]/l*.3,.12,1];
   l=Math.hypot(...d)||1;d=d.map(v=>v/l);const D=this.dL||d,k=1-Math.exp(-dt*(e==='golpe'?26:14));this.dL=D.map((v,i)=>mix(v,d[i],k));const q=Math.hypot(...this.dL)||1;this.dL=this.dL.map(v=>v/q);C.dF=wl(this.dL);const up0=Math.abs(this.dL[1])>.9?wl([0,0,1]):V(0,1,0);C.nF=up0.addScaledVector(C.dF,-up0.dot(C.dF)).normalize();
   if(!solto&&this.cor<.6&&!(e==='rolar')){const g=lan?.40:.34;ik(p,4,6,8,10,.29,.26,p[27]+this.dL[0]*g,p[28]+this.dL[1]*g+.02,p[29]+this.dL[2]*g,.95*(1-this.cor))}}
  // segunda mão no cabo
  if(!usou&&nm>.02&&!this.est.maos2&&this.est.duas&&C.dArma&&!['fora','rolar','escala','borda','furtivo','clipe','preso'].includes(e)&&!(e==='golpe'&&(this.m.perna||this.m.pega||this.m.segura))){const d=lw(C.dArma),w=(1-this.cor*.95)*(1-this.gW*.4),q=.30;ik(p,4,6,8,10,.29,.26,p[27]+d[0]*q,p[28]+d[1]*q,p[29]+d[2]*q,w*.95*nm)}
  if(nm>.02&&nm<.98&&e!=='golpe'&&e!=='habil')Mov.busca(this,p);
  if(e==='usa'){const w=Math.sin(Math.PI*clamp(t/.7,0,1));ik(p,4,6,8,10,.29,.26,p[54]+.02,p[55]-.05,p[56]+.13,w);rotUp(p,0,-.25*w,CAB,3)}
  if(e==='montado'){if(!(this.monta&&this.monta.M.pose)){const hy=p[1];for(const [h,k2,a2,o2,s] of[[1,12,14,16,1],[2,13,15,17,-1]]){p[k2*3]=s*.5;p[k2*3+1]=hy-.1;p[k2*3+2]=.35;ik(p,h,k2,a2,o2,.44,.43,s*.36,hy-.66,.10,1);p[o2*3]=p[a2*3]+s*.03;p[o2*3+1]=p[a2*3+1]-.02;p[o2*3+2]=p[a2*3+2]+.165}rotUp(p,0,this.galope?.22:.05);const atk=this.golpeM>0;for(const [a,b,c,h,s] of EIXOS)if(!(atk&&s<0))ik(p,a,b,c,h,.29,.26,s*.09,hy+.26,.42,1);if(atk){const u=1-this.golpeM/.5;ik(p,5,7,9,11,.29,.26,-.55+.3*Math.sin(u*3),hy+mix(.75,.05,smooth(u)),mix(-.1,.4,smooth(u)),1)}}if(this.monta)Montaria.pose(this,p,t)}
  if(e==='ar'&&this.mergulho){const w=clamp(-this.vy*.12+.5,0,1);rotUp(p,0,.35*w);ik(p,5,7,9,11,.29,.26,-.12,p[1]+mix(1.0,.35,w),mix(.05,.50,w),.95);ik(p,4,6,8,10,.29,.26,.10,p[1]+mix(.98,.38,w),mix(.05,.48,w),.95)}
  {const h=Math.min(dt,.03);this.rxv+=(-150*this.rx-15*this.rxv)*h;this.rx+=this.rxv*h;this.ryv+=(-150*this.ry-15*this.ryv)*h;this.ry+=this.ryv*h;this.rzv+=(-150*this.rz-15*this.rzv)*h;this.rz+=this.rzv*h;this.hxv+=(-150*this.hx-15*this.hxv)*h;this.hx+=this.hxv*h}
  if(Math.abs(this.rx)>.001)rotUp(p,0,this.rx);if(Math.abs(this.ry)>.001)rotUp(p,1,this.ry);if(Math.abs(this.rz)>.001)rotUp(p,2,this.rz);if(Math.abs(this.hx)>.001)rotUp(p,0,this.hx,CAB,3);
  if(e==='golpe'&&this.m.tiros){const M=this.m,T0=M.tiros[0]-.13,w=smooth((t-T0)/.12)*(1-smooth((t-M.tiros[M.tiros.length-1]-.14)/.16));if(w>.01){const y=ya-.05,rc=M.tiros.reduce((m,h)=>t>h?Math.max(m,1-(t-h)*7):m,0);ik(p,4,6,8,10,.29,.26,.03,p[13]+(y-p[13])*.4+rc*.05,p[14]+.52-rc*.05,w);const d=wl([0,(y-p[25])/Math.max(.6,dist)+rc*.35,1]);C.dF2=d.normalize()}}
  // inclina para dentro da curva e joga o peso ao arrancar e ao frear
  {const L=e==='livre',vf=this.wx*sn+this.wz*cs,ac=clamp((vf-(this.vfA||0))/Math.max(dt,.004),-22,22);this.vfA=vf;const k=1-Math.exp(-dt*7);this.incl+=((L&&this.anda>.3&&!this.travado?clamp(gy*this.sp*.011,-.24,.24):0)-this.incl)*k;this.pes=(this.pes||0)+((L?clamp(ac*.012,-.13,.13):0)-(this.pes||0))*(1-Math.exp(-dt*9));if(Math.abs(this.pes)>.004)rotUp(p,0,this.pes);
   if(Math.abs(this.incl)>.004){const c=Math.cos(this.incl),s=Math.sin(this.incl);for(let k=0;k<60;k+=3){const x=p[k],y=p[k+1];p[k]=x*c+y*s;p[k+1]=y*c-x*s}}}
  // transição com embalo: a pose antiga continua o próprio movimento enquanto some
  if(this.bl<1){const w=smooth(this.bl),d=this.blD*this.bl*(1-.5*this.bl),pr=this.prev,ve=this.vel;for(let k=0;k<60;k++){const a=pr[k]+ve[k]*d;p[k]=a+(p[k]-a)*w}fixLen(p)}
  let oy=0;const mo=this.moto&&this.moto.u;if(mo&&this.moto.monta){oy=this.moto.oy}else if(e==='montado'){oy=-(this.mHy??p[1])}else{if(e==='golpe'&&this.m.salto)oy=this.m.salto*Math.sin(Math.PI*clamp((t-this.m.pre*.30)/(this.m.pre*.66),0,1));if(e==='esquiva'&&this.jt&&this.jt.salto)oy=this.jt.salto*Math.sin(Math.PI*clamp((t/this.jt.eD-.25)/.5,0,1));if(e==='habil')oy=this.hbo.oy||0;if(e!=='ar'&&e!=='escala'&&e!=='borda'&&e!=='pisada'&&e!=='habil'&&e!=='nada'&&e!=='ato')pes(p,e==='golpe'&&this.m.perna?(this.clip==='chute'||this.m.perna==='D'?2:1):e==='rolar'||e==='tombo'||e==='esquiva'&&jt&&jt.estrela?3:0);if(!(e==='habil'&&this.hbo.solto)&&e!=='nada'&&e!=='borda'&&e!=='escala'&&!(e==='ato'&&this.semChao))ground(p);if(e==='ar')oy=Mov.arAlt(this,p);if(duo===2)oy=this.duoY||0;if(e==='ato'){oy=this.atY||0;this.atY=0}if(e==='pisada')oy=this.sobe||0;if(e==='golpe'&&this.m.pulo)oy=this.m.pulo*Math.sin(Math.PI*clamp((t-this.m.pre*.2)/(this.m.pre*.8),0,1))}this.ante.set(this.last);this.last.set(p);this.idt=dt>0?1/dt:0;
  if(perto&&this.chao&&!mo&&(e==='livre'||e==='golpe'||e==='dor'||e==='mira'||e==='usa'||e==='parry')&&this.ag<.3)this.prendePe(p,dt,cs,sn,es);else this.pt[0].on=this.pt[1].on=0,this.pt[0].ox=this.pt[0].oz=this.pt[1].ox=this.pt[1].oz=0;
  // inclinação do terreno não afunda o pé
  for(let j=0;j<20;j++){const x=p[j*3]*es,z=p[j*3+2]*es;this.J[j].set(this.x+x*cs+z*sn,this.y+(p[j*3+1]+oy)*es,this.z-x*sn+z*cs)}
  C.y0=this.y;if(this.armaId==='bolsa'||this.moto)Bolsa.passo(this,dt);let ol=null;const al2=al||this.olha;if(al2&&al2.hp>0&&e!=='rolar'&&e!=='fora'&&e!=='clipe'&&e!=='tombo'&&!(e==='esquiva'&&jt&&jt.estrela)&&(al2.x-this.x)*sn+(al2.z-this.z)*cs>-.3&&(al2.x-this.x)**2+(al2.z-this.z)**2<120){const al=al2;ol=(this._o||(this._o=V())).set(al.x,al.y+(al.altura||1.5),al.z)}C.update(this.J,dt,ol);if(this.armaId==='arco'||C.corda)Corda.passo(this,this.est.mira&&this.mw>.1&&['livre','mira'].includes(e)?this.pux||0:0);if(this.moto)Moto.poe(this,dt);if(this.adg)Gesto.passa(this)}
 // pé no chão fica no chão: guarda o ponto de apoio no mundo e dá um passinho quando o corpo se afasta demais
 prendePe(p,dt,cs,sn,es){this.rp=Math.max(0,(this.rp||0)-dt);const lim=this.estado==='golpe'?.09:this.cor>.4?.30:this.anda>.35?.21:this.rp>0?.045:.20,ch=this.estado==='golpe'&&this.m.perna?(this.clip==='chute'||this.m.perna==='D'?1:0):-1;
  for(let i=0;i<2;i++){const L=this.pt[i],O=this.pt[1-i],a=(14+i)*3,h=p[a+1];const nx=this.x+(p[a]*cs+p[a+2]*sn)*es,nz=this.z+(p[a+2]*cs-p[a]*sn)*es,ve=Math.hypot(nx-(L.nx??nx),nz-(L.nz??nz))/Math.max(dt,.004);L.nx=nx;L.nz=nz;const apoia=h<.13&&i!==ch&&(L.on||ve<this.sp*.35+.6);
   // ponto guardado, visto do corpo
   if(L.on){const wx=(L.x-this.x)/es,wz=(L.z-this.z)/es,ox=wx*cs-wz*sn-p[a],oz=wx*sn+wz*cs-p[a+2],d=Math.sqrt(ox*ox+oz*oz);if(d>.9){L.on=0;L.ox=L.oz=0}else{L.ox=ox;L.oz=oz;if(!apoia)L.on=0;else if(d>lim&&(!O.ps||d>lim*1.7)){L.on=0;L.ps=1}}}
   else{const k=Math.exp(-dt*(L.ps?11:14));L.ox*=k;L.oz*=k;const d=Math.abs(L.ox)+Math.abs(L.oz);if(L.ps&&d<.05||!apoia)L.ps=0;if(apoia&&!L.ps){const x=(p[a]+L.ox)*es,z=(p[a+2]+L.oz)*es;L.x=this.x+x*cs+z*sn;L.z=this.z-x*sn+z*cs;L.on=1}}
   const d=Math.sqrt(L.ox*L.ox+L.oz*L.oz);if(d>.004)ik(p,1+i,12+i,14+i,16+i,.44,.43,p[a]+L.ox,h+(L.ps?Math.min(.08,d*.55):0),p[a+2]+L.oz,1)}}
}
// ---------- nadar e mergulhar ----------
// y é a altura dos pés; na superfície o corpo fica em SUPN
const SUPN=-.60;
Humano.prototype.nada=function(dt){const mm=Math.min(1,Math.hypot(this.mv.x,this.mv.z)),fundo=Mundo.chao(this.x,this.z,this.y+.4),sub=this.y<SUPN-.35;this.dsh=Math.max(0,(this.dsh||0)-dt);this.atA=Math.max(0,(this.atA||0)-dt);const cor=this.corre&&mm>.5&&this.st>2,v=(cor?4.4:2.9)*(this.traje?1.35:1)*this.velX*(this.dsh>0?2.3:1)*(this.lento>0?.6:1);if(cor)this.st=Math.max(0,this.st-dt*7);else this.st=Math.min(100,this.st+dt*14);
 const k=1-Math.exp(-dt*(this.dsh>0?14:4));this.wx+=((mm>.08?this.mv.x*v:0)-this.wx)*k;this.wz+=((mm>.08?this.mv.z*v:0)-this.wz)*k;let vy=(this.sobeA||0)*2.8+(sub||this.sobeA<0?(this.mvy||0)*v:0);this.vn=(this.vn||0)+(vy-(this.vn||0))*(1-Math.exp(-dt*5));
 if(mm>.08)this.yaw+=giroAte(this.yaw,Math.atan2(this.mv.x,this.mv.z))*(1-Math.exp(-dt*6));const fr=Math.exp(-dt*4);this.vx*=fr;this.vz*=fr;this.x+=(this.wx+this.vx)*dt;this.z+=(this.wz+this.vz)*dt;this.sp=Math.hypot(this.wx,this.wz);Mundo.colide(this,.34,this.y);this.x=clamp(this.x,-462,462);this.z=clamp(this.z,-462,546);
 this.y+=this.vn*dt;if(!sub&&!(this.sobeA<0))this.y+=(SUPN+Math.sin(this.fase*1.7)*.03-this.y)*(1-Math.exp(-dt*3));if(this.y>SUPN+.04){this.y=SUPN+.04;this.vn=Math.min(0,this.vn)}if(this.y<fundo+.02)this.y=fundo+.02;
 this.submerso=this.y<SUPN-.5;this.respira(dt);if(this.estado!=='nada')return;
 if(this.buf&&(this.buf==='leve'||this.buf==='pesado')&&this.atA<=0){this.atA=.55;this.buf=null;if(this.aoGolpeAgua)this.aoGolpeAgua()}if(this.buf==='rolar'&&this.dsh<=0&&this.st>14){this.st-=14;this.dsh=.35;this.inv=.35;this.buf=null}
 if(fundo>-1.02&&this.y>SUPN-.5){this.y=fundo;this.go('livre');this.blD=.3;this.chao=true;this.vy=0;this.submerso=false}this.t+=0;this.anda=this.cor=0;this.anima(dt)};
Humano.prototype.poseNada=function(p,t){sample('paradoA',.2,p,false);const v=clamp(this.sp/2.2+Math.abs(this.vn||0)*.25,0,1);this.nv=(this.nv||0)+(v-(this.nv||0))*.08;const w=this.nv;this.nf=(this.nf||0)+(.045+.055*w*(this.dsh>0?1.8:1));const f=this.nf,sub=this.submerso;
 for(let k=1;k<60;k+=3)p[k]-=.45;const hy=p[1];
 for(const [a,b,c,h,s] of EIXOS){const u=f*(sub?.75:1)+(sub?0:(s>0?0:Math.PI)),sx=p[a*3],sy=p[a*3+1];// superfície: crawl; embaixo: nado de peito
  const cx=sub?s*mix(.30,.12+.42*Math.max(0,Math.sin(u)),w):s*mix(.40,.20,w),cy=sub?sy+mix(-.1+.08*Math.sin(u),.46*Math.cos(u),w):sy+mix(-.12+.10*Math.sin(u),.50*Math.cos(u),w),cz=sub?mix(.32,.10+.16*Math.sin(u+1),w):mix(.30,.42*Math.sin(u)+.05,w);ik(p,a,b,c,h,.29,.26,cx,cy,cz,1)}
 for(const [h,k,a,o,s] of PES){const u=f*(sub?1.5:2.6)+(s>0?0:Math.PI),A=mix(.16,.26,w);ik(p,h,k,a,o,.44,.43,s*mix(.20,.10,w),hy-mix(.62,.80,w)+(sub?.05:0),Math.sin(u)*A,1);p[o*3]=p[a*3];p[o*3+1]=p[a*3+1]-.12;p[o*3+2]=p[a*3+2]+.10}
 const inc=mix(.18,1.42,w)-(sub?clamp((this.vn||0)/Math.max(1,this.sp+1),-1,1)*.75*w:0);if(this.atA>0){const u=1-this.atA/.55;ik(p,5,7,9,11,.29,.26,-.05,p[16]+mix(-.1,.48,Math.sin(Math.min(1,u*1.6)*Math.PI)),.28,1)}rotUp(p,0,inc,TODAS);rotUp(p,0,-inc*.45,CAB,3);if(!sub&&w>.3)rotUp(p,1,Math.sin(f)*.25*w,TODAS)};
// ---------- gestos dos moradores ----------
const _mao=(p,s,x,y,z,w=1)=>{const e=s>0?0:1;ik(p,4+e,6+e,8+e,10+e,.29,.26,x,p[1]+y,z,w)};
const ATOS={
 conversa(p,t){const a=Math.sin(t*2.3),b=Math.sin(t*1.7+1);_mao(p,1,.24+.06*b,.30+.10*Math.max(0,a),.32);_mao(p,-1,-.24-.05*a,.28+.12*Math.max(0,b),.32);rotUp(p,1,a*.08);rotUp(p,0,.04*b)},
 acena(p,t){_mao(p,-1,-.34+.14*Math.sin(t*7),.86,.12);_mao(p,1,.26,.02,.06);rotUp(p,2,-.05)},
 aponta(p,t){_mao(p,-1,-.10,.46,.52);_mao(p,1,.20,.05,-.02);rotUp(p,0,.03*Math.sin(t*2))},
 cruza(p,t){_mao(p,1,-.10,.30,.20);_mao(p,-1,.10,.34,.24);rotUp(p,0,-.03+.02*Math.sin(t*1.4))},
 pensa(p,t){_mao(p,-1,-.04,.56,.17);_mao(p,1,-.06,.26,.18);rotUp(p,0,.10+.03*Math.sin(t*1.1));rotUp(p,1,.12*Math.sin(t*.6))},
 quadril(p,t){_mao(p,1,.20,.12,.02);_mao(p,-1,-.20,.12,.02);rotUp(p,1,.10*Math.sin(t*.8))},
 reza(p,t){_mao(p,1,.02,.40,.26);_mao(p,-1,-.02,.40,.26);rotUp(p,0,.22+.02*Math.sin(t))},
 comemora(p,t){const j=Math.abs(Math.sin(t*5));for(let k=1;k<60;k+=3)p[k]+=j*.06;_mao(p,1,.26,.88+.08*j,.10);_mao(p,-1,-.26,.88+.08*j,.10)},
 danca(p,t){const a=Math.sin(t*4.2),b=Math.cos(t*4.2);for(let k=0;k<60;k+=3)p[k]+=a*.05;for(const [h,k,q,o,s] of PES){const u=Math.max(0,s*a);ik(p,h,k,q,o,.44,.43,s*.12+a*.10,.07+u*.10,s*b*.12,1)}_mao(p,1,.26+.05*b,.42+.06*a,.26);_mao(p,-1,-.20,.22-.05*a,.28);rotUp(p,1,b*.24);rotUp(p,2,a*.08)},
 varre(p,t){const a=Math.sin(t*2.6);_mao(p,-1,-.14+.12*a,.36,.24);_mao(p,1,.06+.20*a,.10,.32);rotUp(p,1,a*.22);rotUp(p,0,.16)},
 capina(p,t){const u=(t*.75)%1,k=u<.55?smooth(u/.55):1-smooth((u-.55)/.18);_mao(p,-1,-.10,mix(.05,.78,k),mix(.46,.10,k));_mao(p,1,.04,mix(-.05,.62,k),mix(.54,.26,k));rotUp(p,0,mix(.42,-.06,k))},
 pesca(p,t){const a=Math.sin(t*1.1);_mao(p,-1,-.06,.24+.03*a,.36);_mao(p,1,.02,.14,.26);rotUp(p,0,-.03+.02*a)},
 toca(p,t){const a=Math.sin(t*8);_mao(p,1,.30,.36,.22);_mao(p,-1,-.06,.12+.06*a,.24);rotUp(p,1,.10*Math.sin(t*2));rotUp(p,0,.05)},
 senta(p,t,h){const d=p[1]-.46;for(let k=1;k<60;k+=3)p[k]-=d;for(const [a,k,q,o,s] of PES){p[k*3+2]+=.5;ik(p,a,k,q,o,.44,.43,s*.14,.07,.44,1);p[o*3+1]=p[q*3+1]-.04;p[o*3+2]=p[q*3+2]+.16}_mao(p,1,.14,.10+.02*Math.sin(t),.30);_mao(p,-1,-.14,.10,.30);rotUp(p,0,.10+.03*Math.sin(t*.9))},
 ajoelha(p,t){const d=p[1]-.50;for(let k=1;k<60;k+=3)p[k]-=d;ik(p,1,12,14,16,.44,.43,.12,.07,.32,1);p[39+1]=.1;ik(p,2,13,15,17,.44,.43,-.12,.08,-.36,1);_mao(p,-1,-.05,.02,.42);_mao(p,1,.12,.20,.32);rotUp(p,0,.34)},
 treme(p,t){const a=Math.sin(t*26)*.012;for(let k=0;k<60;k+=3)p[k]+=a;_mao(p,1,-.06,.42,.16);_mao(p,-1,.06,.42,.18);rotUp(p,0,.26)},
 pega(p,t){const w=Math.sin(Math.PI*clamp(t/.9,0,1));_mao(p,-1,-.10,mix(.05,-.30,w),mix(.1,.46,w));rotUp(p,0,.85*w)},
 flutua(p,t){for(let k=1;k<60;k+=3)p[k]+=.05*Math.sin(t*2);_mao(p,1,.42,.42,.05);_mao(p,-1,-.42,.42,.05);rotUp(p,0,-.18)}};
Humano.A=P();Humano.B=P();Humano.C=P();
