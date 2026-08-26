(function(){
  const field = document.getElementById('petals');
  if(!field) return;
  const COUNT = 16;
  for(let i=0;i<COUNT;i++){
    const p = document.createElement('div');
    p.className = 'petal';
    const size = 8 + Math.random()*10;
    p.style.width = size+'px';
    p.style.height = size*0.75+'px';
    p.style.left = Math.random()*100+'vw';
    p.style.setProperty('--drift', (Math.random()*100-50)+'px');
    p.style.animationDuration = (10 + Math.random()*10)+'s';
    p.style.animationDelay = (Math.random()*12)+'s';
    field.appendChild(p);
  }
})();
