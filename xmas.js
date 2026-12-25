/* Christmas falling gifts + snow (inner pages). Guarded by xmas-on. */
(function(){
  if(!document.body.classList.contains('xmas-on')) return;
  var fall=document.getElementById('xmasFall'); if(!fall) return;
  var GIFTS=['🎁','🎀','🔔','⭐','🎄','🎅'];
  var SNOW=['❄️','❅','❆'];
  function spawn(){
    if(document.hidden) return;
    var snow=Math.random()<0.5;
    var el=document.createElement('span'); el.className='xm-drop';
    el.textContent = snow?SNOW[Math.random()*SNOW.length|0]:GIFTS[Math.random()*GIFTS.length|0];
    var size=snow?(9+Math.random()*9):(17+Math.random()*16);
    el.style.left=(Math.random()*100)+'vw'; el.style.fontSize=size+'px';
    el.style.setProperty('--r',(Math.random()*720-360)+'deg');
    var dur=snow?(7+Math.random()*6):(6+Math.random()*5);
    el.style.animationDuration=dur+'s';
    fall.appendChild(el);
    setTimeout(function(){if(el&&el.parentNode)el.parentNode.removeChild(el);},dur*1000+250);
  }
  setInterval(spawn,470);
})();

/* New Year 2027 countdown — independent of xmas-on (chalta hai 1 Jan tak) */
(function(){
  if(!document.body.classList.contains('newyear-on')) return;
  var el=document.getElementById('nyCountdown'); if(!el) return;
  var D=document.getElementById('nyD'),H=document.getElementById('nyH'),M=document.getElementById('nyM'),S=document.getElementById('nyS');
  var target=new Date(2027,0,1,0,0,0).getTime();
  function p(n){return (n<10?'0':'')+n;}
  var iv=setInterval(tick,1000);
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){ el.querySelector('.ny-cd-title').textContent='\uD83C\uDF89 Happy New Year 2027! \uD83C\uDF89'; D.textContent='00';H.textContent='00';M.textContent='00';S.textContent='00'; clearInterval(iv); return; }
    var s=Math.floor(diff/1000); var d=Math.floor(s/86400); s-=d*86400; var h=Math.floor(s/3600); s-=h*3600; var m=Math.floor(s/60); s-=m*60;
    D.textContent=p(d);H.textContent=p(h);M.textContent=p(m);S.textContent=p(s);
  }
  tick();
})();
