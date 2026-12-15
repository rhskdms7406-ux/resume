(function(){
  var status=document.getElementById('status'),timer;
  function announce(t){clearTimeout(timer);status.textContent=t;status.hidden=false;timer=setTimeout(function(){status.hidden=true;},3500);}
  var copy=document.querySelector('.copy-email');
  if(copy)copy.addEventListener('click',function(e){var v=e.currentTarget.dataset.email;
    (navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){announce('이메일 주소를 복사했어요.');},function(){announce('이메일 주소를 길게 눌러 복사해 주세요.');});});
  document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print();});});
  // 스크롤 위치에 맞춰 메뉴 강조 (포트폴리오와 같은 aria-current 방식)
  var links=[].slice.call(document.querySelectorAll('.site-nav a[data-section]'));
  if('IntersectionObserver'in window&&links.length){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;
      links.forEach(function(a){a.toggleAttribute('aria-current',a.dataset.section===en.target.id);});});},{rootMargin:'-45% 0px -50% 0px'});
    links.forEach(function(a){var s=document.getElementById(a.dataset.section);if(s)io.observe(s);});
  }
  // 등장 애니메이션
  var rs=document.querySelectorAll('.reveal');
  if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var ro=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');ro.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'});
    rs.forEach(function(r){r.classList.add('will-reveal');ro.observe(r);});
  }
  addEventListener('beforeprint',function(){rs.forEach(function(r){r.classList.add('visible');});});
})();
