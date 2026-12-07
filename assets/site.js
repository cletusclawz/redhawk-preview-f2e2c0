// Redhawk shared behavior (all pages)
(function(){
  const nav=document.getElementById('nav');
  const solid=()=>nav&&nav.classList.toggle('solid',scrollY>40||document.body.classList.contains('inner')&&scrollY>10);
  addEventListener('scroll',solid,{passive:true});solid();
  // mobile menu
  if(nav){
    const ul=nav.querySelector('ul');const b=document.createElement('button');
    b.className='mtoggle';b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');b.innerHTML='<span></span><span></span>';
    nav.querySelector('.wrap').appendChild(b);
    b.addEventListener('click',()=>{const o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
    ul.addEventListener('click',e=>{if(e.target.closest('a'))nav.classList.remove('open')});
  }
  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
  // reveal
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});els.forEach(el=>io.observe(el))}
  else els.forEach(el=>el.classList.add('on'));
  // preview forms: never send anything
  document.querySelectorAll('form[data-preview]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;f.classList.add('sent');f.querySelector('.done').scrollIntoView({behavior:'smooth',block:'center'})}));
})();

/* live events from The Events Calendar (WordPress) */
(function(){var box=document.querySelector('[data-live-events]');if(!box||!window.fetch)return;
fetch(box.getAttribute('data-live-events'),{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(d){
 if(!d||!d.events||!d.events.length)return;var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 var t=document.createElement('textarea');box.innerHTML=d.events.map(function(e){var p=e.start_date.split(/[- :]/),dt=new Date(+p[0],p[1]-1,+p[2],+p[3],+p[4]);
  t.innerHTML=e.title;var ti=t.value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),h=dt.getHours(),tm=((h%12)||12)+':'+('0'+dt.getMinutes()).slice(-2)+(h<12?' AM':' PM');
  return '<a href="'+encodeURI(e.url)+'"><div class="dt"><small>'+D[dt.getDay()]+'</small>'+M[dt.getMonth()]+' '+dt.getDate()+'</div><div class="act">'+ti+'</div><div class="tm"><b>'+tm+'</b>Live on stage</div></a>'}).join('')
}).catch(function(){})})();

/* Band-night loops: autoplay when visible; tap-to-play fallback (iPhone Low Power Mode blocks autoplay) */
(function(){
  var vids=[].slice.call(document.querySelectorAll('.crowd-vid'));
  if(!vids.length) return;
  vids.forEach(function(v){
    v.muted=true; v.setAttribute('muted',''); v.playsInline=true;
    var fig=v.closest('figure'); var btn=document.createElement('button');
    btn.type='button'; btn.className='vid-play'; btn.setAttribute('aria-label','Play video'); btn.innerHTML='&#9654;';
    fig.appendChild(btn);
    function tryPlay(){ var p=v.play(); if(p&&p.catch){ p.then(function(){fig.classList.remove('needs-tap');}).catch(function(){fig.classList.add('needs-tap');}); } }
    btn.addEventListener('click',function(){ v.play(); fig.classList.remove('needs-tap'); });
    fig.addEventListener('click',function(){ if(v.paused){ v.play(); fig.classList.remove('needs-tap'); } });
    v.addEventListener('playing',function(){ fig.classList.remove('needs-tap'); });
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) tryPlay(); else v.pause(); }); },{threshold:.25}).observe(v);
    } else tryPlay();
  });
})();
