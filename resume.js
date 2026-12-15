// 그래픽이나 애니메이션 없이, 인쇄할 때 페이지 제목만 파일 이름에 맞춰요.
(function(){var t=document.title;addEventListener('beforeprint',function(){document.title='이력서_고나은';});addEventListener('afterprint',function(){document.title=t;});})();
