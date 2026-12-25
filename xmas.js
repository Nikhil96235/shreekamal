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
