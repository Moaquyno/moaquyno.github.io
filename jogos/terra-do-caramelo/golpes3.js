// Golpes novos, gravados em poses-chave. Entram como fecho dos combos.
{const Z=(n,b,k)=>{CLIPS[n]=HabFx.grava(b,k)};
 // giro: abre o braço, roda o corpo inteiro e corta na volta
 Z('giroN',{},[[0,{}],[.26,{D:[-118,8,.50,1],T:[-20,6,0,-52],q:[0,.86,-.04],C:[2,30]},.3],[.46,{G:[0,250,0],D:[-60,4,.58,.8],T:[0,12,0,10],p:0},.1],[.58,{G:[0,360,0],D:[52,-4,.58,.5],T:[14,16,0,46],q:[0,.82,.12],e:[.18,0,.34,10,0]},.1],[.74,{G:[0,360,0],D:[70,-14,.5,.4]},.8],[1.0,{G:[0,360,0],D:[-20,-14,.36,.4],T:[0,7,0,-8],q:[0,.89,0],e:[.15,0,.17,12,0]}]]);
 // de baixo para cima: agacha, sobe cortando e sai do chão
 Z('sobeN',{},[[0,{}],[.24,{D:[-34,-62,.50,.4],T:[0,34,0,-30],q:[0,.70,.04],C:[-14,0]},.3],[.42,{D:[-6,74,.60,.3],T:[0,-12,0,30],q:[0,1.04,.16],e:[.14,.10,.22,12,20],d:[-.14,.08,-.02,-20,30],C:[-20,0]},.1],[.60,{D:[10,80,.56,.3],q:[0,.92,.18],e:[.14,0,.26,12,0],d:[-.14,0,-.04,-24,6]},.7],[.92,{}]]);
 // joelhada: puxa com as duas mãos e sobe o joelho
 Z('joelhoN',{},[[0,{}],[.20,{E:[18,34,.46,.6],D:[-18,34,.46,.6],T:[0,-4,0,0],q:[0,.90,.04]},.3],[.36,{E:[12,-6,.30,.6],D:[-12,-6,.30,.6],T:[0,24,0,0],q:[0,.95,.20],d:[-.04,.60,.40,0,46],C:[10,0]},.1],[.50,{d:[-.04,.56,.36,0,46]},.8],[.84,{}]]);
 // estocada dupla com passo à frente
 Z('avancaN',{},[[0,{}],[.20,{D:[-40,-4,.26,.8],T:[-10,8,0,-34],q:[0,.84,-.04]},.3],[.34,{D:[-2,4,.62,.2],T:[8,20,0,36],q:[0,.78,.30],e:[.16,0,.52,8,0]},.1],[.48,{D:[-36,0,.30,.8],T:[-6,12,0,-20],q:[0,.80,.32]},.3],[.60,{D:[2,-8,.62,.2],T:[8,24,0,40],q:[0,.76,.46],e:[.16,0,.66,8,0]},.1],[.74,{D:[2,-8,.60,.2]},.8],[1.05,{}]]);
 Object.assign(GOLPES,{giroN:{c:'giroN',pre:.50,act:.14,rec:.36,f:1.9,st:17,al:1.25,av:.7,alvo:'cabeca',kb:4.2,stun:.55,arma:1,aberto:1},
  sobeN:{c:'sobeN',pre:.36,act:.10,rec:.42,f:1.6,st:15,al:1.15,av:.8,alvo:'cabeca',kb:3.4,stun:.6,arma:1,alto:1},
  joelhoN:{c:'joelhoN',pre:.32,act:.10,rec:.38,f:1.8,st:13,al:1.0,av:.7,alvo:'barriga',perna:1,kb:3,stun:.6},
  avancaN:{c:'avancaN',pre:.30,act:.34,rec:.36,toques:[.34,.60],f:1.0,st:17,al:1.3,av:1.5,alvo:'barriga',kb:2.6,stun:.45,arma:1,ponta:1}});
 // três golpes leves seguidos terminam num golpe novo
 ESTILO.lamina.l=['leve','leve','giroN'];ESTILO.chata.l=['leve','leve','sobeN'];ESTILO.haste.l=['estoca','estoca','avancaN'];ESTILO.grande.l=['varreG','varreG','giroN'];KIT.facao.l=['facao1','facao1','sobeN','giroN'];KIT.lanca.l=['lanca1','lanca1','avancaN']}
