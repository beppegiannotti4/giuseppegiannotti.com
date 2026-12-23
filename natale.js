/* Look natalizio. Dall'8 dicembre al 6 gennaio (ora di Roma) ogni pagina prende data-season="natale" su <html>:
   accento rosso (style.css), agrifoglio accanto al nome, neve dietro il testo, augurio in home, icona rossa.
   Fuori da quelle date non fa nulla: si accende e si spegne da solo, ogni anno.
   Prova fuori stagione: ?natale nell'indirizzo lo accende, ?natale=no lo spegne. */
(function(){
  var md,q=location.search;
  try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    md=p.filter(function(x){return x.type==='month'})[0].value+'-'+p.filter(function(x){return x.type==='day'})[0].value}
  catch(e){var t=new Date();md=('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
  var on=md>='12-08'||md<='01-06';
  if(/[?&]natale=no(&|$)/.test(q))on=false;else if(/[?&]natale(=|&|$)/.test(q))on=true;
  if(!on)return;

  document.documentElement.setAttribute('data-season','natale');

  /* Icona: la G su fondo rosso. Si toglie il rimando al .ico perché il browser prenda l'SVG. */
  var ico=document.querySelector('link[rel="icon"][type="image/svg+xml"]');
  if(ico){ico.href='/favicon-natale.svg';var old=document.querySelector('link[rel="icon"][sizes]');if(old)old.parentNode.removeChild(old)}

  var HOLLY='<svg class="agrifoglio" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 27" aria-hidden="true" focusable="false">'+
    '<g fill="var(--holly)">'+
    '<g transform="translate(19.4 22.6) rotate(-143)"><path d="M0 0Q1.48-.62 2.96-3.47 5.55-1.32 8.14-5.6 10.73-1.57 13.32-4.14 15.91-.75 18.5 0 15.91.75 13.32 4.14 10.73 1.57 8.14 5.6 5.55 1.32 2.96 3.47 1.48.62 0 0Z"/><path d="M1.5 0H16" fill="none" stroke="var(--bg)" stroke-opacity=".55" stroke-width=".55" stroke-linecap="round"/></g>'+
    '<g transform="translate(20.6 22.6) rotate(-37)"><path d="M0 0Q1.48-.62 2.96-3.47 5.55-1.32 8.14-5.6 10.73-1.57 13.32-4.14 15.91-.75 18.5 0 15.91.75 13.32 4.14 10.73 1.57 8.14 5.6 5.55 1.32 2.96 3.47 1.48.62 0 0Z"/><path d="M1.5 0H16" fill="none" stroke="var(--bg)" stroke-opacity=".55" stroke-width=".55" stroke-linecap="round"/></g>'+
    '</g><g fill="var(--accent)"><circle cx="17.5" cy="23.6" r="2.5"/><circle cx="22.5" cy="23.6" r="2.5"/><circle cx="20" cy="19.6" r="2.5"/></g></svg>';

  function ready(f){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',f)}else{f()}}

  ready(function(){
    /* Agrifoglio accanto al nome, in testata */
    var brand=document.querySelector('header.site .brand');
    if(brand)brand.insertAdjacentHTML('beforeend',HOLLY);

    /* Augurio sopra il verso, solo in home: Buon Natale fino a Santo Stefano, poi Buon anno fino all'Epifania */
    var verse=document.querySelector('.hero h1');
    if(verse){
      var a=document.createElement('p');a.className='eyebrow auguri';
      a.textContent=(md>='12-08'&&md<='12-26')?'Buon Natale':'Buon anno';
      verse.parentNode.insertBefore(a,verse);
    }

    /* Neve: pochi fiocchi lenti (un cristallo ogni tre, gli altri punti), dietro il testo. Niente neve per chi ha chiesto al sistema meno movimento.
       In fondo alla pagina c'è «Ferma la neve»; la scelta vale per la visita (sessionStorage, nessun cookie). */
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var box=null,btn=document.createElement('button');
    function get(){try{return sessionStorage.getItem('neve')}catch(e){return null}}
    function set(v){try{sessionStorage.setItem('neve',v)}catch(e){}}
    function start(){
      if(box)return;
      box=document.createElement('div');box.className='neve';box.setAttribute('aria-hidden','true');
      var m=window.innerWidth<640,n=m?18:36,h='',i,c,s,t;
      for(i=0;i<n;i++){
        c=i%3===0;s=(c?(m?8:9)+Math.random()*(m?5:7):2.5+Math.random()*3).toFixed(1);t=(c?20:16)+Math.random()*18;
        h+='<i'+(c?' class="c"':'')+' style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+s+'px;height:'+s+'px;opacity:'+((c?.45:.3)+Math.random()*.4).toFixed(2)+
          ';animation-duration:'+t.toFixed(1)+'s,'+(4+Math.random()*5).toFixed(1)+'s;animation-delay:-'+(Math.random()*t).toFixed(1)+'s,-'+(Math.random()*5).toFixed(1)+'s"></i>';
      }
      box.innerHTML=h;document.body.appendChild(box);btn.textContent='Ferma la neve';
    }
    function stop(){if(box){box.parentNode.removeChild(box);box=null}btn.textContent='Fai nevicare'}
    btn.type='button';btn.className='neve-btn';
    btn.addEventListener('click',function(){if(box){stop();set('no')}else{start();set('si')}});
    if(get()==='no'){stop()}else{start()}
    var foot=document.querySelector('footer');
    if(foot){var sp=document.createElement('span');sp.appendChild(btn);foot.appendChild(sp)}
  });
})();
