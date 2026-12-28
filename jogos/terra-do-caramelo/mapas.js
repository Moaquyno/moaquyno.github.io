// Dois mapas no mesmo jogo. Trocar de mapa guarda as listas de um e põe as do outro no lugar; o relevo e as construções são refeitos em cima
const Mapas=(()=>{let n=0;const A={BIOMAS,LUGARES,VILAS,CIDADES,NPCS,ESTR:Mundo.ESTR,AR:Grafico.AR},O={FAUNA:FAUNA_MAPA,CHEFES},c=f=>{const r={};for(const k in f)r[k]=f[k];return r};
 const V={BIOMAS:AVESSO.BIOMAS,LUGARES:AVESSO.LUGARES,VILAS:AVESSO.VILAS,CIDADES:AVESSO.CIDADES,NPCS:AVESSO.NPCS,ESTR:AVESSO.ESTR,AR:AVESSO.AR},D=[{},{}];
 for(const k in A){D[0][k]=A[k].slice();D[1][k]=V[k].slice()}for(const k in O){D[0][k]=c(O[k]);D[1][k]=c(AVESSO[k])}
 return{get n(){return n},D,
 poe(m){n=m;for(const k in A){A[k].length=0;A[k].push(...D[m][k])}for(const k in O){for(const q in O[k])delete O[k][q];Object.assign(O[k],D[m][k])}Mundo.reinicia(m?AVESSO.CF:null);Rota.limpa();Povo.limpa();Grafico.forca=null;Grafico.serras.forEach((s,i)=>{s.visible=i===(m?1:0)})},
 // em que mapa acontece o passo atual de uma missão
 de(id){const M=MISSOES[id],s=Hist.pas(id);return(s&&s.mp)??(M&&M.mp)??0},
 // onde fica a passagem para o outro mapa
 porta(){const p=Mundo.pontos.find(p=>p.t==='portal');return p?[p.x,p.z]:[0,0]}}})();
