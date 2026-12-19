(function(){
  var sec=document.getElementById('games'); if(!sec) return;
  var chips=[].slice.call(sec.querySelectorAll('[data-filter]')), cats=[].slice.call(sec.querySelectorAll('.cat')), games=[].slice.call(sec.querySelectorAll('.game'));
  var input=sec.querySelector('.game-search input'), none=sec.querySelector('.no-games'), filter='all';
  games.forEach(function(g){
    var p=g.querySelector('.words p'); if(!p) return;
    g._text=(g.textContent||'').toLowerCase();
    requestAnimationFrame(function(){ if(p.scrollHeight>p.clientHeight+2){ var b=document.createElement('button'); b.type='button'; b.className='more'; b.textContent='More'; b.setAttribute('aria-expanded','false'); b.onclick=function(){ var o=g.classList.toggle('open'); b.textContent=o?'Less':'More'; b.setAttribute('aria-expanded',o); }; p.parentNode.appendChild(b); } });
  });
  function apply(){
    var q=(input.value||'').trim().toLowerCase(), shown=0;
    games.forEach(function(g){ var ok=(filter==='all'||(filter==='new'?g.hasAttribute('data-new'):g.getAttribute('data-cat')===filter))&&(!q||g._text.indexOf(q)>=0); g.hidden=!ok; if(ok) shown++; });
    cats.forEach(function(c){ c.hidden=!c.querySelector('.game:not([hidden])'); });
    none.hidden=shown>0;
  }
  chips.forEach(function(c){ c.addEventListener('click',function(){ filter=c.getAttribute('data-filter'); if(c.classList.contains('linkish')) input.value=''; chips.forEach(function(x){ x.classList.toggle('on', x.classList.contains('chip') && x.getAttribute('data-filter')===filter); }); apply(); var bar=sec.querySelector('.game-bar'); if(bar.getBoundingClientRect().top<0||window.scrollY>bar.offsetTop) bar.scrollIntoView({behavior:'smooth',block:'start'}); }); });
  input.addEventListener('input',apply);
})();
