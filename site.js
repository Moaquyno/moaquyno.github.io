(function(){
  var C=window.GMKB||{},$=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  function marca(bs,b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}

  // filtro dos jogos
  var fs=$$('[data-filtro]'),js=$$('[data-tipo]'),dupla=$('.dupla');
  fs.forEach(function(b){b.addEventListener('click',function(){
    marca(fs,b);var f=b.dataset.filtro;
    js.forEach(function(j){j.hidden=f!=='todos'&&j.dataset.tipo!==f});
    dupla.classList.toggle('so',f!=='todos');
  })});

  // caras do Aru
  var cs=$$('[data-cara]'),cara=$('#cara'),fala=$('#fala span'),pronto={};
  function carrega(k){if(!pronto[k]){pronto[k]=new Image();pronto[k].src='/img/aru-'+k+'.webp'}return pronto[k]}
  cs.forEach(function(b){
    b.addEventListener('pointerenter',function(){carrega(b.dataset.cara)});
    b.addEventListener('click',function(){
      var k=b.dataset.cara,im=carrega(k);marca(cs,b);fala.textContent=b.dataset.fala;
      function troca(){if(b.getAttribute('aria-pressed')!=='true')return;cara.src=im.src;cara.alt='Aru '+b.textContent.toLowerCase();cara.classList.remove('troca');void cara.offsetWidth;cara.classList.add('troca')}
      if(im.complete)troca();else im.onload=troca;
    });
  });

  // apoio
  var rs=$$('input[name=valor]'),outro=$('#outro'),bot=$('#apoiar'),aviso=$('#aviso');
  function valor(){
    var t=outro.value.trim();
    if(t){var n=parseFloat(t.replace(/\./g,'').replace(',','.'));return n>0?n:NaN}
    var r=rs.filter(function(x){return x.checked})[0];return r?+r.value:NaN}
  function mostra(){
    if(!C.patreon)return;
    var v=valor();
    if(isNaN(v)){bot.removeAttribute('href');bot.setAttribute('aria-disabled','true');bot.textContent='Escolha um valor';aviso.textContent='Escreva só números, por exemplo 15 ou 7,50.';return}
    var s='R$ '+(v%1?v.toFixed(2).replace('.',','):v);
    bot.href=C.patreon;bot.target='_blank';bot.rel='noopener';bot.removeAttribute('aria-disabled');bot.textContent='Apoiar com '+s+' por mês';
    aviso.textContent='No Patreon, escolha a opção de valor personalizado e escreva '+s+'. Ele mostra o total antes de cobrar.'}
  rs.forEach(function(r){r.addEventListener('change',function(){outro.value='';mostra()})});
  outro.addEventListener('input',function(){outro.value=outro.value.replace(/[^\d.,]/g,'');if(outro.value)rs.forEach(function(r){r.checked=false});else rs[1].checked=true;mostra()});
  $('#apoio').addEventListener('submit',function(e){e.preventDefault()});
  mostra();

  // anúncios: só carregam depois que a conta do AdSense existir
  var A=C.adsense||{};
  if(/^ca-pub-\d{10,}$/.test(A.cliente||'')){
    var tem=0;window.adsbygoogle=window.adsbygoogle||[];window.adsbygoogle.requestNonPersonalizedAds=1;
    $$('[data-anuncio]').forEach(function(el){
      var id=(A.espacos||{})[el.dataset.anuncio];if(!id)return;tem=1;el.hidden=false;
      el.innerHTML='<small>Anúncio</small><ins class="adsbygoogle" style="display:block" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      var ins=el.querySelector('ins');ins.dataset.adClient=A.cliente;ins.dataset.adSlot=id;window.adsbygoogle.push({});
    });
    var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
    s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+A.cliente;document.head.appendChild(s);
  }
})();
